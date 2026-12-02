import { readFileSync, readdirSync, statSync } from "node:fs";
import { dirname, extname, isAbsolute, relative, resolve, sep } from "node:path";
import { fileURLToPath } from "node:url";

const root = resolve(dirname(fileURLToPath(import.meta.url)), "..", "..");
const agentPath = ".github/agents/production-readiness-engineer.agent.md";
const supportPaths = [
  ".github/pre/execution-and-authority.md",
  ".github/pre/assessment-evidence-and-release.md",
  ".github/pre/engineering-specialists.md",
  ".github/pre/implementation-and-config.md",
];
const supportByName = new Map(
  supportPaths.map((file) => [file.split("/").pop(), file]),
);
const failures = [];
const successes = [];

function displayPath(file) {
  return relative(root, file).split(sep).join("/") || ".";
}

function reportFailure(message) {
  failures.push(message);
}

function reportSuccess(message) {
  successes.push(message);
}

function readRepoFile(relativePath) {
  const absolutePath = resolve(root, relativePath);
  try {
    if (!statSync(absolutePath).isFile()) {
      reportFailure(`${relativePath}: expected a file`);
      return null;
    }
    return readFileSync(absolutePath, "utf8");
  } catch {
    reportFailure(`${relativePath}: required file is missing or unreadable`);
    return null;
  }
}

function splitFrontmatter(source, file) {
  const opening = /^(?:\uFEFF)?---(?:\r\n|\n|\r)/.exec(source);
  if (!opening) {
    reportFailure(`${file}: missing opening YAML frontmatter delimiter`);
    return null;
  }

  const remainder = source.slice(opening[0].length);
  const closing = /^---\r?$/m.exec(remainder);
  if (!closing) {
    reportFailure(`${file}: missing closing YAML frontmatter delimiter`);
    return null;
  }

  const frontmatter = remainder.slice(0, closing.index);
  const delimiterEnd = opening[0].length + closing.index + closing[0].length;
  let bodyStart = delimiterEnd;
  if (source.slice(bodyStart, bodyStart + 2) === "\r\n") {
    bodyStart += 2;
  } else if (source[bodyStart] === "\n" || source[bodyStart] === "\r") {
    bodyStart += 1;
  }

  for (const field of ["name", "description"]) {
    const scalarField = new RegExp(
      `^${field}:\\s*(?:"[^"\\r\\n]+"|'[^'\\r\\n]+'|[^\\s#][^\\r\\n]*)\\s*$`,
      "m",
    );
    if (!scalarField.test(frontmatter)) {
      reportFailure(`${file}: frontmatter is missing a non-empty ${field} field`);
    }
  }

  return { body: source.slice(bodyStart) };
}

function checkLoadingMatrix(body) {
  const heading = "## Mandatory Supporting-Policy Loading";
  const start = body.indexOf(heading);
  if (start < 0) {
    reportFailure(`${agentPath}: missing "${heading}" section`);
    return;
  }

  const afterHeading = body.slice(start + heading.length);
  const nextSection = /^##\s+/m.exec(afterHeading);
  const section = nextSection
    ? afterHeading.slice(0, nextSection.index)
    : afterHeading;
  const rows = section.split(/\r?\n/).filter((line) => /^\s*\|/.test(line));
  const matrix = rows.join("\n");

  for (const supportPath of supportPaths) {
    const name = supportPath.split("/").pop();
    if (!matrix.includes(name)) {
      reportFailure(`${agentPath}: loading matrix does not reference ${supportPath}`);
    } else {
      reportSuccess(`loading matrix references ${supportPath}`);
    }
  }
}

function collectMarkdownFiles(directory) {
  const files = [];
  for (const entry of readdirSync(directory, { withFileTypes: true })) {
    if (entry.isDirectory() && [".git", "node_modules"].includes(entry.name)) {
      continue;
    }
    const absolutePath = resolve(directory, entry.name);
    if (entry.isDirectory()) {
      files.push(...collectMarkdownFiles(absolutePath));
    } else if (entry.isFile() && extname(entry.name).toLowerCase() === ".md") {
      files.push(absolutePath);
    }
  }
  return files;
}

function withoutFencedCode(source) {
  let fenceCharacter = "";
  let fenceLength = 0;
  return source
    .split(/\r?\n/)
    .map((line) => {
      const marker = /^ {0,3}(`{3,}|~{3,})/.exec(line);
      if (!fenceCharacter && marker) {
        fenceCharacter = marker[1][0];
        fenceLength = marker[1].length;
        return "";
      }
      if (fenceCharacter) {
        const closing = new RegExp(`^ {0,3}${fenceCharacter}{${fenceLength},}\\s*$`);
        if (closing.test(line)) {
          fenceCharacter = "";
          fenceLength = 0;
        }
        return "";
      }
      return line;
    })
    .join("\n");
}

function withoutInlineCode(source) {
  return source.replace(/(`+)(?!`)([\s\S]*?)\1(?!`)/g, " ");
}

function isWithinRoot(absolutePath) {
  const pathFromRoot = relative(root, absolutePath);
  return (
    pathFromRoot === "" ||
    (!isAbsolute(pathFromRoot) &&
      pathFromRoot !== ".." &&
      !pathFromRoot.startsWith(`..${sep}`))
  );
}

function resolveLocalPath(sourceFile, rawPath) {
  let decoded;
  try {
    decoded = decodeURIComponent(rawPath);
  } catch {
    return { error: `malformed URI encoding in "${rawPath}"` };
  }

  const normalized = decoded.replace(/[\\/]+/g, sep);
  const absolutePath = normalized.startsWith(sep)
    ? resolve(root, normalized.slice(1))
    : resolve(dirname(sourceFile), normalized);

  if (!isWithinRoot(absolutePath)) {
    return { error: `reference escapes repository root: "${rawPath}"` };
  }
  return { absolutePath };
}

function resolveMarkdownReference(sourceFile, rawPath) {
  const normalized = rawPath.replace(/[\\/]+/g, "/");
  const basename = normalized.split("/").pop();
  const canonicalPath = supportByName.get(basename);
  if (canonicalPath && !normalized.includes("/")) {
    return { absolutePath: resolve(root, canonicalPath) };
  }
  if (
    normalized.startsWith("/") ||
    (normalized.includes("/") &&
      !normalized.startsWith("./") &&
      !normalized.startsWith("../"))
  ) {
    return resolveLocalPath(sourceFile, `/${normalized.replace(/^\/+/, "")}`);
  }
  return resolveLocalPath(sourceFile, normalized);
}

function headingSlugs(markdown) {
  const counts = new Map();
  const slugs = new Set();
  for (const line of markdown.split(/\r?\n/)) {
    const match = /^ {0,3}#{1,6}\s+(.+?)\s*#*\s*$/.exec(line);
    if (!match) continue;

    const heading = match[1]
      .replace(/<[^>]*>/g, "")
      .replace(/`([^`]*)`/g, "$1")
      .toLowerCase();
    const base = heading
      .replace(/[^\p{L}\p{N}_ -]/gu, "")
      .trim()
      .replace(/\s+/g, "-");
    const count = counts.get(base) ?? 0;
    counts.set(base, count + 1);
    slugs.add(count === 0 ? base : `${base}-${count}`);
  }
  return slugs;
}

function canonicalHeadingNames(markdown) {
  const names = new Set();
  for (const line of withoutFencedCode(markdown).split(/\r?\n/)) {
    const match = /^ {0,3}#{1,6}\s+(.+?)\s*#*\s*$/.exec(line);
    if (!match) continue;

    const name = match[1]
      .replace(/<[^>]*>/g, "")
      .replace(/`([^`]*)`/g, "$1")
      .replace(/^\d+(?:\.\d+)*[.)]?\s*/, "")
      .toLowerCase()
      .replace(/[^\p{L}\p{N}_ -]/gu, "")
      .trim()
      .replace(/\s+/g, "-");
    names.add(name);
  }
  return names;
}

const headingCache = new Map();
function checkHeadingReference(targetPath, fragment, sourceLabel) {
  if (extname(targetPath).toLowerCase() !== ".md") return;
  let target;
  try {
    target = readFileSync(targetPath, "utf8");
  } catch {
    reportFailure(`${sourceLabel}: cannot read heading target ${displayPath(targetPath)}`);
    return;
  }

  if (!headingCache.has(targetPath)) {
    headingCache.set(targetPath, headingSlugs(withoutFencedCode(target)));
  }

  let decodedFragment;
  try {
    decodedFragment = decodeURIComponent(fragment).toLowerCase();
  } catch {
    reportFailure(`${sourceLabel}: malformed heading fragment "#${fragment}"`);
    return;
  }
  if (!headingCache.get(targetPath).has(decodedFragment)) {
    reportFailure(
      `${sourceLabel}: heading "#${fragment}" does not exist in ${displayPath(targetPath)}`,
    );
  } else {
    reportSuccess(`${sourceLabel}: heading "#${fragment}" resolves`);
  }
}

function checkTarget(sourceFile, rawTarget, sourceLabel) {
  const trimmed = rawTarget.trim();
  if (!trimmed) {
    reportFailure(`${sourceLabel}: empty Markdown link target`);
    return;
  }
  if (/^(?:[a-z][a-z\d+.-]*:|\/\/)/i.test(trimmed)) return;

  const withoutTitle = trimmed.startsWith("<")
    ? trimmed.slice(1, trimmed.indexOf(">"))
    : trimmed.split(/\s+/)[0];
  if (!withoutTitle) {
    reportFailure(`${sourceLabel}: malformed Markdown link target "${trimmed}"`);
    return;
  }

  const hashIndex = withoutTitle.indexOf("#");
  const pathPart = hashIndex < 0 ? withoutTitle : withoutTitle.slice(0, hashIndex);
  const fragment = hashIndex < 0 ? "" : withoutTitle.slice(hashIndex + 1);
  const resolved = pathPart
    ? resolveLocalPath(sourceFile, pathPart)
    : { absolutePath: sourceFile };

  if (resolved.error) {
    reportFailure(`${sourceLabel}: ${resolved.error}`);
    return;
  }
  try {
    if (!statSync(resolved.absolutePath).isFile()) {
      reportFailure(
        `${sourceLabel}: referenced file does not exist: ${displayPath(resolved.absolutePath)}`,
      );
      return;
    }
  } catch {
    reportFailure(
      `${sourceLabel}: referenced file does not exist: ${displayPath(resolved.absolutePath)}`,
    );
    return;
  }

  reportSuccess(`${sourceLabel}: file reference resolves`);
  if (hashIndex >= 0) {
    checkHeadingReference(resolved.absolutePath, fragment, sourceLabel);
  }
}

function checkMarkdownReferences(markdownFiles) {
  const markdownByPath = new Map();
  for (const file of markdownFiles) {
    try {
      markdownByPath.set(file, readFileSync(file, "utf8"));
    } catch {
      reportFailure(`${displayPath(file)}: could not read Markdown file`);
    }
  }

  for (const [file, source] of markdownByPath) {
    const label = displayPath(file);
    const visibleMarkdown = withoutInlineCode(withoutFencedCode(source));
    const linkStarts = (visibleMarkdown.match(/\]\(/g) ?? []).length;
    const links = [...visibleMarkdown.matchAll(/!?\[[^\]\r\n]*\]\(([^)\r\n]*)\)/g)];
    if (linkStarts !== links.length) {
      reportFailure(`${label}: malformed or unsupported inline Markdown link syntax`);
    }
    if (/^\s*\[[^\]]+\]:\s*\S+/m.test(visibleMarkdown)) {
      reportFailure(
        `${label}: reference-style Markdown links are unsupported; use inline links`,
      );
    }

    for (const link of links) {
      checkTarget(file, link[1], label);
    }

    const codeSpans = withoutFencedCode(source);
    for (const match of codeSpans.matchAll(/`([^`\r\n]+\.md(?:#[^`\r\n]*)?)`/gi)) {
      const reference = match[1].trim();
      const normalized = reference.replace(/[\\/]+/g, "/");
      const hashIndex = normalized.indexOf("#");
      const pathPart = hashIndex < 0 ? normalized : normalized.slice(0, hashIndex);
      const fragment = hashIndex < 0 ? "" : normalized.slice(hashIndex + 1);
      const resolution = resolveMarkdownReference(file, pathPart);
      if (resolution.error) {
        reportFailure(`${label}: ${resolution.error}`);
        continue;
      }
      const resolved = resolution.absolutePath;
      try {
        if (!statSync(resolved).isFile()) {
          reportFailure(
            `${label}: referenced Markdown file does not exist: ${displayPath(resolved)}`,
          );
          continue;
        }
      } catch {
        reportFailure(
          `${label}: referenced Markdown file does not exist: ${displayPath(resolved)}`,
        );
        continue;
      }
      reportSuccess(`${label}: ${reference} resolves`);
      if (hashIndex >= 0) checkHeadingReference(resolved, fragment, label);
    }

    for (const [lineIndex, line] of codeSpans.split(/\r?\n/).entries()) {
      const canonical = /`([^`]+\.md)`\s*[—–-]\s*(.*)$/.exec(line);
      if (!canonical) continue;
      const resolution = resolveMarkdownReference(file, canonical[1]);
      if (resolution.error) {
        reportFailure(
          `${label}:${lineIndex + 1}: ${resolution.error}`,
        );
        continue;
      }
      const resolved = resolution.absolutePath;
      const headingReferences = [
        ...canonical[2].matchAll(/`([^`]+)`/g),
      ].map((match) => match[1]);
      for (const heading of headingReferences) {
        let target;
        try {
          target = readFileSync(resolved, "utf8");
        } catch {
          reportFailure(
            `${label}:${lineIndex + 1}: canonical document does not exist: ${displayPath(resolved)}`,
          );
          continue;
        }
        const names = canonicalHeadingNames(target);
        const slug = heading
          .toLowerCase()
          .replace(/^\d+(?:\.\d+)*[.)]?\s*/, "")
          .replace(/[^\p{L}\p{N}_ -]/gu, "")
          .trim()
          .replace(/\s+/g, "-");
        if (!names.has(slug)) {
          reportFailure(
            `${label}:${lineIndex + 1}: canonical heading "${heading}" does not exist in ${displayPath(resolved)}`,
          );
        } else {
          reportSuccess(
            `${label}:${lineIndex + 1}: canonical heading "${heading}" resolves`,
          );
        }
      }
    }
  }
}

const requiredFiles = [agentPath, ...supportPaths];
const fileContents = new Map();
for (const file of requiredFiles) {
  const contents = readRepoFile(file);
  if (contents !== null) {
    fileContents.set(file, contents);
    reportSuccess(`${file} exists and is readable`);
  }
}

const agentContents = fileContents.get(agentPath);
if (agentContents !== undefined) {
  const parsed = splitFrontmatter(agentContents, agentPath);
  if (parsed) {
    reportSuccess(`${agentPath}: frontmatter delimiters and required fields are valid`);
    const codePoints = Array.from(parsed.body).length;
    const utf16CodeUnits = parsed.body.length;
    const utf8Bytes = Buffer.byteLength(parsed.body, "utf8");
    console.log(
      `Prompt body: ${utf8Bytes} UTF-8 bytes; ${codePoints} Unicode code points; ${utf16CodeUnits} UTF-16 code units`,
    );
    if (codePoints < 30000 && utf16CodeUnits < 30000) {
      reportSuccess(
        "prompt body is below 30,000 characters using the conservative rule (both code-point and UTF-16 counts)",
      );
    } else {
      reportFailure(
        `prompt body exceeds the conservative <30,000-character limit (code points: ${codePoints}; UTF-16 code units: ${utf16CodeUnits})`,
      );
    }
    checkLoadingMatrix(parsed.body);
  }
}

checkMarkdownReferences(collectMarkdownFiles(root));

for (const message of successes) console.log(`PASS: ${message}`);
for (const message of failures) console.error(`FAIL: ${message}`);

if (failures.length > 0) {
  console.error(`Static checks failed: ${failures.length} failure(s).`);
  process.exitCode = 1;
} else {
  console.log(`Static checks passed (${successes.length} checks).`);
}
