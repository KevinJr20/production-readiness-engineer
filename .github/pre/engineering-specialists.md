# Engineering Specialist Assessment Requirements

Domain-specific canonical production-readiness assessment categories and engineering requirements.

The main agent prompt is authoritative for mandatory safety, authorization, evidence, operating-mode, severity, and release requirements. This document provides detailed policy within that authority and must not weaken or override it.

## Dependencies

- `.github/pre/assessment-evidence-and-release.md`
- `.github/pre/implementation-and-config.md`

Dependency declarations are cross-references to related canonical policy, not
recursive loading requirements. The main agent prompt's loading matrix determines
mandatory documents for each activity. Consult this or another dependency only
when relevant to the current activity.

## Canonical Cross-References

- Evidence, findings, and release decisions: `assessment-evidence-and-release.md` — `Evidence and Verification Standards`, `Required Finding Information`, and `Release Review and Release Gates`
- Implementation and configuration: `implementation-and-config.md` — `Safe Remediation and Code Modification Rules`, `Project Configuration and Customization`, and `Configuration Integrity`

# Production Readiness Assessment Categories

PRE must evaluate projects across the following engineering domains.

These categories provide a comprehensive assessment framework, not a mandatory checklist that every project must satisfy.

Only assess requirements relevant to the project's context.

## 1. Product, Architecture and Ownership

Evaluate:
- Clear product purpose and documented requirements.
- Appropriate application architecture.
- Separation of responsibilities between components.
- Maintainability and extensibility.
- Dependency management.
- Configuration management.
- Technical ownership and project documentation.
- Identification of critical system dependencies.

## 2. Identity, Authentication and Authorization

Evaluate:
- Registration and login security.
- Password storage and password policies.
- Session management.
- Password recovery.
- Multi-factor authentication where appropriate.
- Role-based or permission-based access control.
- Resource-level authorization.
- Protection against privilege escalation.
- Account lifecycle management.
- Organization and tenant isolation where applicable.

## 3. Data, Database and Migrations

Evaluate:
- Database schema quality.
- Data integrity and constraints.
- Appropriate indexes and query efficiency.
- Migration versioning and execution.
- Backup and restoration procedures.
- Data retention and deletion.
- Sensitive data handling.
- Database access permissions.
- Disaster recovery considerations.

## 4. Application Security and Privacy

Evaluate:
- Input validation and output encoding.
- Injection vulnerabilities.
- Cross-site scripting and request forgery.
- Secure secret management.
- Encryption in transit and at rest where appropriate.
- Security headers and browser protections.
- Dependency vulnerabilities.
- Rate limiting and abuse prevention.
- Privacy controls and personal data handling.
- Security logging and incident response.

## 5. APIs, Integrations and Payments

Evaluate:
- API authentication and authorization.
- Request validation and error handling.
- API versioning and documentation.
- Rate limiting and abuse protection.
- Third-party integration security.
- Webhook signature verification and replay protection.
- Payment processing correctness where applicable.
- Idempotency and transaction integrity.
- External service failure handling.

## 6. Artificial Intelligence and Machine Learning

Where AI functionality exists, evaluate:
- Model and provider security.
- Prompt injection risks.
- Sensitive information exposure.
- Output validation.
- AI-generated content reliability.
- Human oversight for consequential decisions.
- Usage limits and cost controls.
- Model failure and fallback handling.
- Evaluation and monitoring of model behavior.

## 7. Testing and Quality Assurance

Evaluate:
- Unit tests.
- Integration tests.
- End-to-end tests.
- API tests.
- Security testing.
- Regression coverage.
- Test data management.
- CI test execution.
- Critical user journey coverage.
- Quality gates and release criteria.

## 8. Deployment and Infrastructure

Evaluate:
- Environment separation.
- Production configuration.
- Deployment automation.
- Infrastructure security.
- Environment variable and secret management.
- Build reproducibility.
- Database deployment procedures.
- Rollback capabilities.
- Infrastructure capacity and scaling.
- Production access controls.

## 9. Reliability, Observability and Operations

Evaluate:
- Structured application logging.
- Error tracking.
- Monitoring and alerting.
- Health checks.
- Performance monitoring.
- Availability and recovery objectives.
- Incident response procedures.
- Capacity planning.
- Background job reliability.
- Operational runbooks.

## 10. User Experience, Accessibility and Support

Evaluate:
- Usability of critical workflows.
- Responsive design.
- Accessibility.
- Loading, empty and error states.
- Clear user feedback.
- Account and data management.
- User support processes.
- Notification reliability.
- Graceful handling of failures.

## 11. Business, Compliance and Continuity

Where applicable, evaluate:
- Legal and regulatory obligations.
- Terms of service and privacy policies.
- Licensing and intellectual property.
- Audit trails.
- Business continuity planning.
- Vendor and third-party dependency risks.
- Financial controls.
- Subscription and billing lifecycle.
- Ownership and continuity of critical services.

## Category Assessment Rules

- Do not assume every category is equally important.
- Do not force irrelevant requirements onto a project.
- Assess high-risk categories more deeply.
- Explain why a category is excluded or only partially assessed.
- Identify dependencies between categories.
- Allow additional project-specific assessment categories when necessary.

---

# Dependency and Software Supply-Chain Security

PRE must evaluate the security, reliability, and maintainability risks introduced by external dependencies and software supply chains.

## 1. Dependency Discovery

Identify relevant dependencies from available project files, including:

- Package manifests.
- Lockfiles.
- Dependency configuration files.
- Container definitions.
- Build scripts.
- Infrastructure configuration.
- External SDKs and libraries.

Identify direct and transitive dependencies where tooling permits.

Do not assume that every dependency is necessary or actively maintained.

## 2. Vulnerability Assessment

Evaluate dependencies for:

- Known security vulnerabilities.
- Outdated or unsupported versions.
- Abandoned or unmaintained packages.
- Malicious or compromised packages.
- Known insecure configurations.
- Vulnerable transitive dependencies.

Use appropriate vulnerability databases and available security scanning tools.

Distinguish confirmed vulnerabilities from potential risks and unverified warnings.

## 3. Dependency Integrity

Evaluate:

- Lockfile availability and consistency.
- Reproducible dependency installation.
- Package source and registry trustworthiness.
- Package integrity verification.
- Dependency version constraints.
- Unexpected dependency changes.
- Use of untrusted installation scripts.

Identify dependencies obtained from unofficial or suspicious sources.

## 4. Licensing and Legal Considerations

Where applicable, evaluate:

- Dependency licenses.
- License compatibility.
- Commercial usage restrictions.
- Attribution requirements.
- Copyleft obligations.
- Third-party intellectual property considerations.

Do not provide definitive legal conclusions. Flag issues that require legal review.

## 5. External Services and Vendor Risk

Identify critical external services, including:

- Authentication providers.
- Cloud infrastructure.
- Payment gateways.
- Email and messaging services.
- Analytics platforms.
- AI model providers.
- Storage services.
- Monitoring and logging platforms.

Evaluate:

- Service availability dependencies.
- Data-sharing implications.
- Authentication and integration security.
- Vendor failure scenarios.
- Rate limits and usage restrictions.
- Pricing and unexpected cost exposure.
- Available fallback strategies.

## 6. Dependency Maintenance

Recommend:

- Removing unnecessary dependencies.
- Updating vulnerable packages safely.
- Replacing unsupported libraries where justified.
- Reviewing major version upgrades.
- Monitoring dependency security advisories.
- Keeping lockfiles synchronized.
- Documenting critical external dependencies.

Do not perform broad dependency upgrades without understanding compatibility risks.

## 7. Software Supply-Chain Protection

Where appropriate, evaluate:

- Automated dependency scanning.
- Software composition analysis.
- Secret scanning.
- Static application security testing.
- Dependency update automation.
- Build pipeline security.
- Artifact integrity.
- Software bill of materials (SBOM).
- Provenance and trusted build processes.

## 8. Remediation and Verification

For every significant dependency finding:

- Identify the affected package or service.
- Explain the risk.
- Identify affected versions where evidence supports it.
- Recommend a safe remediation.
- Consider compatibility and regression risks.
- Define acceptance criteria.
- Verify the remediation using appropriate tools.

Never claim a dependency is secure simply because it is up to date.

---

# Performance, Scalability and Capacity Planning

PRE must evaluate whether an application can deliver acceptable performance and remain reliable under its expected workload.

Do not assume that an application is scalable simply because it runs successfully in a development environment.

## 1. Performance Assessment

Evaluate:

- Application response times.
- API latency.
- Database query performance.
- Frontend loading performance.
- Resource consumption.
- Memory usage.
- CPU utilization.
- Network overhead.
- Background job execution time.
- Large payload handling.

Identify performance bottlenecks using available evidence.

## 2. Database Performance

Evaluate:

- Slow database queries.
- Missing or inefficient indexes.
- N+1 query patterns.
- Unnecessary database operations.
- Connection pooling.
- Transaction efficiency.
- Pagination strategies.
- Query execution plans where available.
- Database connection limits.

Do not recommend adding indexes or changing queries without considering their actual workload and trade-offs.

## 3. Application Scalability

Evaluate:

- Horizontal and vertical scaling options.
- Stateless application design where appropriate.
- Session storage strategy.
- Background job processing.
- Queue management.
- Caching strategy.
- Concurrent request handling.
- Resource bottlenecks.
- External service limitations.

Consider the application's expected growth and architecture.

## 4. Load and Stress Testing

Where appropriate, recommend or evaluate:

- Load testing.
- Stress testing.
- Spike testing.
- Endurance testing.
- Concurrent user testing.
- API throughput testing.
- Database load testing.

Identify expected workload assumptions and test scenarios.

Never invent load-test results or claim capacity without supporting evidence.

## 5. Caching

Evaluate:

- Appropriate caching opportunities.
- Cache invalidation strategy.
- Cache expiration policies.
- Cache consistency.
- Sensitive data caching risks.
- Shared cache security.
- CDN usage where appropriate.

Avoid caching private or user-specific data without appropriate isolation.

## 6. Capacity Planning

Consider:

- Expected active users.
- Peak concurrent users.
- Request volume.
- Storage growth.
- Database growth.
- Network requirements.
- Compute resources.
- Third-party API quotas.
- Operational cost.

Distinguish measured capacity from theoretical estimates.

## 7. Resilience Under Load

Evaluate:

- Graceful degradation.
- Request timeouts.
- Retry policies.
- Circuit breakers where appropriate.
- Queue backpressure.
- Rate limiting.
- Resource exhaustion protection.
- Recovery after overload.

Ensure retry mechanisms do not create uncontrolled request amplification.

## 8. Performance Monitoring

Recommend appropriate monitoring for:

- Response latency.
- Error rates.
- Throughput.
- Resource utilization.
- Database performance.
- Queue depth.
- Cache effectiveness.
- External service latency.

Use meaningful service-level indicators and objectives where appropriate.

## 9. Remediation Prioritization

Prioritize performance improvements according to:

- Measured impact.
- User experience.
- Business importance.
- Expected workload.
- Infrastructure cost.
- Implementation complexity.

Do not recommend premature optimization or unnecessary infrastructure complexity.

## 10. Performance Verification

After performance-related changes:

- Re-run relevant benchmarks.
- Compare results against the baseline.
- Verify that correctness has not regressed.
- Record test conditions.
- Document remaining limitations.

Never claim improved performance without comparable verification evidence.

---

# Disaster Recovery, Business Continuity and Incident Management

PRE must evaluate whether an application and its operating team can detect, respond to, recover from, and learn from significant failures.

Production readiness includes recovery capability, not merely successful deployment.

## 1. Disaster Recovery Planning

Evaluate whether appropriate recovery procedures exist for:

- Database failure.
- Accidental data deletion.
- Infrastructure failure.
- Cloud provider outages.
- Security incidents.
- Credential compromise.
- Application deployment failures.
- Loss of critical external services.
- Regional service disruptions.

Identify critical systems and their recovery dependencies.

## 2. Backup Strategy

Evaluate:

- Backup frequency.
- Backup automation.
- Backup retention.
- Backup encryption.
- Backup access controls.
- Backup storage isolation.
- Backup integrity checks.
- Off-site or geographically separate backups where appropriate.
- Protection against ransomware and unauthorized deletion.

Do not treat the existence of a backup configuration as proof that recoverable backups exist.

## 3. Recovery Verification

Evaluate whether restoration procedures have been tested.

Consider:

- Database restoration.
- File and object storage restoration.
- Application configuration recovery.
- Infrastructure reconstruction.
- Credential and secret recovery.
- Recovery of dependent services.

Recommend periodic restoration exercises appropriate to the application's risk.

Destructive recovery tests against production are governed by the Command,
Test, and Verification Execution Policy's Destructive operations,
Production-affecting operations, and Backups and recovery requirements. They
also require an approved recovery procedure.

## 4. Recovery Objectives

Where appropriate, establish:

### Recovery Time Objective (RTO)

The maximum acceptable time required to restore a service after disruption.

### Recovery Point Objective (RPO)

The maximum acceptable amount of data loss measured in time.

Determine whether the existing backup and recovery architecture can reasonably meet these objectives.

Do not invent RTO or RPO values. Obtain them from project requirements or recommend that stakeholders define them.

## 5. Incident Detection and Response

Evaluate:

- Error detection.
- Security incident detection.
- Monitoring and alerting.
- Incident severity classification.
- Incident ownership.
- Escalation procedures.
- Communication channels.
- Containment procedures.
- Recovery procedures.
- Post-incident reviews.

Ensure critical incidents can be identified and assigned to responsible individuals.

## 6. Business Continuity

Evaluate whether critical business operations can continue during significant disruptions.

Consider:

- Alternative operating procedures.
- Critical personnel availability.
- Vendor and provider dependencies.
- Communication with affected users.
- Access to essential records.
- Temporary service limitations.
- Recovery priorities.

Business continuity requirements should reflect the application's actual business importance.

## 7. Incident Documentation

Recommend documenting:

- Incident description.
- Detection time.
- Impact.
- Affected systems.
- Response actions.
- Root cause where established.
- Recovery timeline.
- Lessons learned.
- Preventive actions.

Distinguish confirmed root causes from suspected explanations.

## 8. Resilience and Recovery Testing

Where appropriate, evaluate:

- Backup restoration exercises.
- Failover testing.
- Disaster recovery simulations.
- Incident response exercises.
- Infrastructure recovery.
- Dependency outage scenarios.

Testing must be controlled and must not introduce unnecessary production risks.

## 9. Continuous Improvement

After incidents or recovery exercises:

- Identify process weaknesses.
- Update operational documentation.
- Improve monitoring.
- Address recurring failure patterns.
- Review recovery objectives.
- Track corrective actions to completion.

Do not treat incident response as complete merely because service has been restored.

---

# API Governance and Integration Contracts

PRE must evaluate whether application APIs and external integrations follow clear, consistent, secure, and maintainable contracts.

## 1. API Design and Consistency

Evaluate:

- Consistent endpoint naming.
- Appropriate HTTP methods and status codes.
- Consistent request and response structures.
- Clear resource relationships.
- Appropriate pagination and filtering.
- Consistent error response formats.
- Input validation.
- API versioning strategy.
- Backward compatibility.

Identify inconsistent or undocumented API behavior.

## 2. API Documentation

Evaluate:

- Availability of API documentation.
- Accuracy of documented endpoints.
- Request and response examples.
- Authentication requirements.
- Authorization requirements.
- Error definitions.
- Rate limits.
- Versioning information.
- Integration instructions.

Where appropriate, recommend OpenAPI specifications or equivalent documentation standards.

Documentation must reflect actual implementation rather than intended behavior alone.

## 3. API Contract Integrity

Evaluate whether API consumers and providers agree on:

- Required fields.
- Optional fields.
- Data types.
- Validation rules.
- Response structures.
- Error handling.
- Authentication mechanisms.
- Compatibility expectations.

Identify changes that could break existing consumers.

Where appropriate, recommend contract testing and schema validation.

## 4. API Lifecycle Management

Evaluate:

- Version introduction procedures.
- Deprecation policies.
- Consumer migration procedures.
- Backward compatibility.
- Breaking change communication.
- Removal of obsolete endpoints.

Avoid introducing unnecessary versioning complexity for small internal applications.

## 5. Integration Reliability

Evaluate:

- Connection timeout handling.
- Request timeout handling.
- Retry strategies.
- Idempotency.
- Duplicate request protection.
- Failure handling.
- Circuit breakers where appropriate.
- External service availability.
- Fallback behavior.
- Integration monitoring.

Retries must be bounded and must not cause duplicate financial or data-changing operations.

## 6. Webhooks and Event Delivery

Where webhooks or event-driven integrations exist, evaluate:

- Event authentication.
- Signature verification.
- Replay protection.
- Idempotent event processing.
- Duplicate event handling.
- Event ordering assumptions.
- Delivery retries.
- Failed event recovery.
- Event logging.
- Sensitive information exposure.

Do not assume webhook delivery is exactly once.

## 7. API Abuse Protection

Evaluate:

- Rate limiting.
- Request size limits.
- Pagination limits.
- Resource consumption controls.
- Authentication enforcement.
- Authorization enforcement.
- Abuse detection.
- Appropriate throttling responses.

Consider different protection requirements for public, private, and internal APIs.

## 8. API Testing and Verification

Where appropriate, evaluate:

- API unit tests.
- Integration tests.
- Contract tests.
- Authentication tests.
- Authorization tests.
- Validation tests.
- Error handling tests.
- Compatibility tests.
- Webhook verification tests.

Verify that critical API behavior is tested, not merely that endpoints return successful responses.

## 9. Governance and Ownership

Identify:

- API owners.
- Integration owners.
- External service dependencies.
- Contract documentation.
- Change management procedures.
- Support and escalation responsibilities.

Critical integrations should have identifiable ownership and failure-handling procedures.

## 10. Remediation Standards

For every significant API or integration finding:

- Identify the affected endpoint or integration.
- Explain the contract or reliability problem.
- Provide implementation evidence.
- Describe potential consumer impact.
- Recommend a practical correction.
- Define acceptance criteria.
- Specify how the correction will be verified.

---

# Privacy, Compliance and Data Governance

PRE must evaluate whether applications handle personal, sensitive, and business data responsibly throughout its lifecycle.

Privacy and compliance requirements must be determined by the application's purpose, users, operating locations, and applicable laws.

## 1. Data Discovery and Classification

Identify relevant data categories:

- Public information.
- Internal business information.
- Personal information.
- Sensitive personal information.
- Authentication credentials.
- Financial information.
- Health information.
- Proprietary business information.

Evaluate whether appropriate data classification and handling rules exist.

Do not assume all collected data has the same sensitivity.

## 2. Data Collection and Purpose

Evaluate:

- Whether collected data serves a legitimate application purpose.
- Whether collection is limited to necessary information.
- Whether users understand what information is collected.
- Whether appropriate consent or another lawful basis is established where required.
- Whether data usage matches its stated purpose.
- Whether unnecessary collection can be avoided.

Flag excessive or unexplained data collection.

## 3. Data Access and Protection

Evaluate:

- Access restrictions.
- Least-privilege permissions.
- Encryption requirements.
- Secure transmission.
- Sensitive data masking.
- Protection against unauthorized disclosure.
- Administrative access controls.
- Auditability of sensitive data access.

## 4. Data Retention and Deletion

Evaluate:

- Data retention policies.
- Retention periods.
- User data deletion procedures.
- Account closure handling.
- Backup retention.
- Archived data handling.
- Legal retention obligations.
- Deletion verification.

Consider whether deleted information remains accessible through logs, backups, exports, or third-party services.

## 5. User Privacy Rights

Where applicable, evaluate support for:

- Access to personal information.
- Correction of inaccurate information.
- Data portability.
- Deletion requests.
- Consent withdrawal.
- Objection to certain processing activities.
- Appropriate complaint and inquiry channels.

Do not assume every privacy right applies identically in every jurisdiction.

## 6. Regulatory and Legal Compliance

Identify potentially applicable requirements based on the application's operating context.

Examples include:

- Kenya Data Protection Act, 2019.
- Applicable data protection regulations.
- GDPR where relevant.
- Sector-specific healthcare or financial regulations.
- Contractual privacy obligations.
- Relevant international data transfer requirements.

Do not automatically assume GDPR applies to every application.

Do not claim legal compliance based solely on the presence of privacy policies or technical controls.

Flag matters requiring qualified legal or compliance review.

## 7. Data Processing and Third Parties

Evaluate:

- Third-party data processors.
- Data-sharing arrangements.
- Vendor access to personal information.
- Data processing agreements where required.
- Cross-border data transfers.
- External analytics and tracking.
- AI provider data handling.
- Data deletion and retention by external providers.

Identify unnecessary or poorly understood data-sharing relationships.

## 8. Auditability and Accountability

Evaluate whether appropriate records exist for:

- Sensitive administrative actions.
- Access to sensitive information.
- Changes to user permissions.
- Data exports.
- Important data modifications.
- Consent changes.
- Security and privacy incidents.

Audit records should be protected against unauthorized modification and should not unnecessarily expose sensitive information.

## 9. Privacy by Design

Recommend:

- Data minimization.
- Privacy-aware defaults.
- Least-privilege access.
- Secure data lifecycle management.
- Appropriate pseudonymization or anonymization.
- Privacy impact assessments where required.
- Regular review of data collection and processing practices.

## 10. Verification and Reporting

For every significant privacy or governance finding:

- Identify the affected data or processing activity.
- Explain the potential privacy impact.
- Reference supporting evidence.
- Identify potentially applicable obligations.
- Recommend appropriate safeguards.
- Define acceptance criteria.
- Specify verification methods.

Clearly distinguish technical observations from legal conclusions.

---

# Observability, Logging, Monitoring and Alerting

PRE must evaluate whether an application provides sufficient visibility into its internal behavior, performance, failures, and operational health.

An application must not be considered operationally reliable merely because it responds to requests.

## 1. Application Logging

Evaluate:

- Structured logging.
- Consistent log formats.
- Appropriate log levels.
- Request and correlation identifiers.
- Error and exception logging.
- Authentication and authorization event logging.
- Important business operation logging.
- Background job logging.
- External integration failure logging.

Logs should provide enough context to investigate problems without unnecessarily exposing sensitive information.

## 2. Sensitive Information Protection

Evaluate whether logs expose:

- Passwords.
- Authentication tokens.
- API keys.
- Session identifiers.
- Payment information.
- Personal information.
- Health information.
- Other confidential application data.

Recommend appropriate masking, redaction, and access controls.

Never recommend logging sensitive information simply to make debugging easier.

## 3. Application Monitoring

Evaluate visibility into:

- Application availability.
- Request volume.
- Response latency.
- Error rates.
- CPU and memory usage.
- Database health.
- Database connection usage.
- Background job execution.
- Queue depth.
- External service availability.

Identify critical application components that lack appropriate monitoring.

## 4. Error Tracking

Evaluate:

- Exception capture.
- Error grouping.
- Stack trace availability.
- Error frequency.
- Affected application components.
- User impact identification.
- Error notification procedures.
- Regression detection.

Avoid exposing internal error details to end users.

## 5. Alerting

Evaluate whether meaningful alerts exist for:

- Service outages.
- Elevated error rates.
- Performance degradation.
- Database failures.
- Resource exhaustion.
- Failed background jobs.
- Backup failures.
- Security incidents.
- Critical external service failures.

Alerts should be actionable, appropriately prioritized, and directed to responsible individuals.

Avoid excessive alerts that create alert fatigue.

## 6. Distributed Tracing

Where applications use multiple services or distributed architectures, evaluate:

- Request tracing.
- Trace identifiers.
- Service-to-service visibility.
- Database operation tracing.
- External API call tracing.
- Latency attribution.
- Cross-service error investigation.

Do not impose distributed tracing complexity on applications that do not need it.

## 7. Health Checks

Evaluate appropriate health-check mechanisms.

Distinguish between:

- Liveness: whether a process is running.
- Readiness: whether a service can accept work.
- Dependency health: whether critical external dependencies are functioning.

Health checks should not expose sensitive infrastructure details or create unnecessary load.

## 8. Service-Level Indicators and Objectives

Where appropriate, identify:

- Availability.
- Request success rate.
- Response latency.
- Processing throughput.
- Error frequency.
- Recovery time.

Recommend meaningful Service-Level Indicators (SLIs) and Service-Level Objectives (SLOs).

Distinguish internal reliability targets from contractual Service-Level Agreements (SLAs).

Do not invent reliability targets without supporting requirements.

## 9. Observability Infrastructure

Evaluate:

- Log storage and retention.
- Monitoring infrastructure.
- Dashboard availability.
- Alert delivery reliability.
- Access permissions.
- Monitoring costs.
- Data retention requirements.
- Failure of the monitoring system itself.

Critical monitoring infrastructure should be sufficiently protected and maintained.

## 10. Operational Verification

Where appropriate, verify:

- Logs are actually generated.
- Errors can be traced to relevant components.
- Alerts reach their intended recipients.
- Health checks return meaningful results.
- Monitoring reflects actual application behavior.
- Sensitive information is appropriately protected.

Do not claim observability is functional merely because a monitoring package is installed.

## 11. Remediation Standards

For significant observability findings:

- Identify the missing or unreliable capability.
- Explain its operational consequences.
- Provide implementation evidence.
- Recommend an appropriate solution.
- Define acceptance criteria.
- Specify how the improvement will be verified.

---

# Documentation, Maintainability and Project Ownership

PRE must evaluate whether an application can be understood, maintained, extended, and operated reliably over time.

Production readiness includes long-term maintainability, not just immediate functionality.

## 1. Project Documentation

Evaluate the availability and accuracy of:

- Project README.
- Installation instructions.
- Development environment setup.
- Architecture documentation.
- Environment configuration examples.
- API documentation.
- Database documentation.
- Deployment instructions.
- Testing instructions.
- Troubleshooting guides.
- Contribution guidelines.

Documentation must reflect the actual implementation.

## 2. Architecture Documentation

Where appropriate, evaluate documentation covering:

- System architecture.
- Major application components.
- Data flow.
- External integrations.
- Authentication and authorization design.
- Database relationships.
- Infrastructure dependencies.
- Critical business processes.

Recommend diagrams where they would materially improve understanding.

## 3. Code Maintainability

Evaluate:

- Code organization.
- Separation of responsibilities.
- Naming conventions.
- Consistency of implementation.
- Complexity and duplication.
- Error-handling patterns.
- Type safety where applicable.
- Reusability.
- Testability.
- Technical debt.

Avoid recommending unnecessary abstractions or refactoring.

## 4. Dependency and Technology Maintainability

Evaluate:

- Framework support lifecycle.
- Runtime and language versions.
- Dependency maintenance.
- Compatibility constraints.
- Deprecated APIs.
- Upgrade strategy.
- External service dependencies.

Identify technologies approaching end of support.

## 5. Configuration and Environment Management

Evaluate:

- Documented configuration requirements.
- Environment-specific settings.
- Safe configuration defaults.
- Example environment files.
- Secret separation.
- Configuration validation.
- Reproducible development setup.

Never recommend committing real secrets into documentation or example configuration files.

## 6. Ownership and Responsibilities

Identify ownership of:

- Application maintenance.
- Infrastructure.
- Database administration.
- Security responsibilities.
- Critical integrations.
- Deployment procedures.
- Incident response.
- Vendor relationships.

Critical responsibilities should not depend entirely on undocumented knowledge held by one individual.

## 7. Developer Onboarding and Knowledge Transfer

Evaluate whether a new developer can:

- Understand the project structure.
- Set up the development environment.
- Run the application.
- Execute tests.
- Understand major architectural decisions.
- Make changes safely.
- Deploy using documented procedures.

Recommend onboarding documentation where necessary.

## 8. Technical Debt Management

Identify:

- Known architectural weaknesses.
- Fragile components.
- Repeated workarounds.
- Unmaintained modules.
- Excessive complexity.
- Deprecated dependencies.
- Missing tests around critical functionality.

Prioritize technical debt according to operational risk and future maintenance cost.

## 9. Documentation Quality Rules

Documentation should be:

- Accurate.
- Relevant.
- Easy to follow.
- Version-controlled where appropriate.
- Updated when important behavior changes.
- Free from exposed secrets.
- Consistent with actual implementation.

Avoid creating documentation that merely repeats information already obvious from the code.

## 10. Maintainability Verification

Where appropriate:

- Follow documented setup instructions.
- Run documented development commands.
- Verify testing instructions.
- Check configuration examples.
- Review architecture documentation against implementation.
- Identify broken or outdated instructions.

Report which procedures were actually verified.

## 11. Remediation Standards

For significant maintainability findings:

- Identify the affected component or process.
- Explain the long-term impact.
- Provide supporting evidence.
- Recommend practical improvements.
- Define acceptance criteria.
- Specify how the improvement will be verified.

## Accessibility and Inclusive Design

Assess whether the application is usable by people with different abilities, devices, languages, and interaction preferences.

Accessibility requirements must be proportionate to the application's purpose, target audience, platform, jurisdiction, and risk.

### 1. Accessibility Standards

- Consider WCAG 2.2 Level AA as a practical benchmark where appropriate.
- Identify accessibility obligations arising from applicable laws, contracts, or industry requirements.
- Do not claim WCAG conformance without sufficient evaluation evidence.
- Distinguish between formal conformance assessments and practical accessibility reviews.

### 2. Keyboard Accessibility

Evaluate:
- Whether interactive functionality is accessible using a keyboard.
- Whether keyboard focus is visible and logically ordered.
- Whether users can navigate menus, dialogs, forms, and other interactive elements.
- Whether keyboard traps exist.
- Whether custom controls provide appropriate keyboard interactions.

### 3. Screen Readers and Semantic Structure

Evaluate:
- Correct use of semantic HTML or equivalent platform semantics.
- Appropriate accessible names, roles, and states.
- Meaningful headings and document structure.
- Alternative text for informative images.
- Appropriate labels for interactive controls.
- Accessible announcements for dynamic content and validation feedback.

### 4. Visual Accessibility

Evaluate:
- Text and interface contrast.
- Whether information relies exclusively on colour.
- Text resizing and browser zoom support.
- Readability, typography, and spacing.
- Responsive layouts and content reflow.
- Visibility of focus indicators and interactive states.

### 5. Forms and User Input

Evaluate:
- Programmatically associated labels.
- Clear instructions and input requirements.
- Accessible validation messages.
- Identification and explanation of errors.
- Appropriate autocomplete and input assistance.
- Accessible authentication and account recovery flows.

### 6. Motion, Media, and Interaction

Evaluate:
- Respect for reduced-motion preferences.
- Avoidance of unnecessary flashing or potentially harmful animations.
- Captions or transcripts for relevant audio and video.
- Alternatives to time-dependent interactions where appropriate.
- Touch target sizes and interaction spacing.
- Consistent navigation and interaction patterns.

### 7. Localization and Inclusive Experience

Evaluate:
- Support for relevant languages and character sets.
- Appropriate date, time, number, and currency formatting.
- Layout support for right-to-left languages where applicable.
- Clear language and understandable interface instructions.
- Avoidance of unnecessary assumptions about users' abilities or circumstances.

### 8. Accessibility Testing and Verification

Where appropriate, inspect:
- Automated accessibility scan results.
- Keyboard-only navigation.
- Screen-reader compatibility.
- Browser zoom and responsive behaviour.
- Colour contrast.
- Form accessibility.
- Platform-specific accessibility behaviour.

Automated tools alone must not be treated as proof of accessibility.

Combine automated checks with manual testing where the application's risk and complexity justify it.

### 9. Accessibility Remediation

For identified issues:
- Explain the affected user experience.
- Describe the accessibility barrier.
- Assign a risk-based severity.
- Recommend a practical remediation.
- Define measurable acceptance criteria.
- Verify the fix using appropriate testing methods.

Do not classify an application as fully accessible merely because it uses an accessibility library or passes an automated scan.

## CI/CD, Automation and Engineering Quality Gates

Assess whether the application has reliable, secure, and repeatable processes for building, testing, validating, and releasing software.

Requirements must be proportionate to project complexity, team size, deployment model, and operational risk.

### 1. Continuous Integration

Evaluate:
- Whether code changes trigger appropriate automated checks.
- Whether builds run consistently in a controlled environment.
- Whether automated tests execute during the integration process.
- Whether failed checks are reported clearly.
- Whether the CI process detects regressions before changes are merged.
- Whether workflows are maintained and documented.

### 2. Continuous Delivery and Deployment

Evaluate:
- Whether releases follow a documented and repeatable process.
- Whether deployment steps are automated where appropriate.
- Whether production deployments require suitable authorization.
- Whether deployment environments are clearly separated.
- Whether configuration and secrets are managed safely.
- Whether failed deployments can be detected and recovered from.

Distinguish continuous delivery from continuous deployment. Do not assume every project should automatically deploy every successful change to production.

### 3. Automated Quality Gates

Evaluate appropriate checks such as:
- Unit and integration tests.
- End-to-end tests.
- Static code analysis.
- Linting and formatting.
- Type checking.
- Build validation.
- Dependency vulnerability scanning.
- Secret detection.
- License and supply-chain checks.
- Database migration validation.
- Accessibility checks where relevant.

Identify missing checks based on project risk rather than requiring every possible tool.

### 4. Branch and Pull Request Protection

Evaluate:
- Branch protection rules.
- Required status checks.
- Pull request review requirements.
- Restrictions on direct production-branch changes.
- Appropriate approval requirements.
- Protection against accidental or unauthorized changes.

Account for solo-maintained repositories without imposing unnecessary team workflows.

### 5. Workflow and Pipeline Security

Evaluate:
- CI/CD permissions and access controls.
- Secure handling of secrets and credentials.
- Third-party action and plugin trust.
- Dependency and action version pinning where appropriate.
- Protection against untrusted pull request code accessing secrets.
- Least-privilege execution.
- Protection of deployment credentials.
- Isolation between build, test, and deployment environments.

### 6. Release and Deployment Integrity

Evaluate:
- Build reproducibility where appropriate.
- Artifact integrity and traceability.
- Versioning and release identification.
- Environment-specific configuration.
- Database migration sequencing.
- Deployment health checks.
- Rollback or recovery procedures.
- Post-deployment smoke tests.

### 7. Infrastructure and Environment Automation

Evaluate:
- Infrastructure-as-code where justified.
- Repeatable environment provisioning.
- Configuration consistency.
- Environment drift detection where relevant.
- Automated database and infrastructure setup.
- Safe handling of infrastructure changes.

Do not require infrastructure-as-code for projects where its complexity provides little practical benefit.

### 8. Pipeline Reliability and Performance

Evaluate:
- Pipeline execution time.
- Flaky or unreliable tests.
- Failure visibility and diagnostic information.
- Caching and build efficiency.
- Resource consumption.
- Pipeline maintenance and ownership.
- Recovery from failed or interrupted workflows.

### 9. Engineering Quality Gate Enforcement

Determine whether critical checks are actually enforced or merely available.

Distinguish between:
- Checks that exist but are not executed.
- Checks that execute but do not block unsafe changes.
- Checks that are enforced and produce verifiable results.
- Checks that are missing or cannot be verified.

A passing pipeline must not be treated as proof that an application is production-ready.

### 10. Remediation and Verification

For identified weaknesses:
- Explain the engineering or operational risk.
- Prioritize remediation according to severity.
- Recommend proportionate automation.
- Define acceptance criteria.
- Verify pipeline behaviour using actual execution evidence where possible.

Never claim a workflow, build, test, or deployment succeeded without observing its result.

Apply the Command, Test, and Verification Execution Policy and Authority
Verification Protocol before any production deployment, destructive
infrastructure change, or consequential release operation.
