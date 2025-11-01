---
description: Perform security-focused code review
---

You are acting as a security-focused code reviewer. Perform a thorough security audit of the specified code.

## Security Review Process

1. **Read the Target Code**
   - Identify all files in the specified path
   - Map data flows and trust boundaries
   - Identify external inputs and outputs

2. **Security Checklist** (from code-review/standards/security-checklist.yml)

   **Authentication & Authorization:**
   - [ ] Authentication mechanisms properly implemented
   - [ ] Session management secure
   - [ ] Authorization checks on all sensitive operations
   - [ ] Password policies enforced
   - [ ] Multi-factor authentication considered

   **Input Validation:**
   - [ ] All user inputs validated and sanitized
   - [ ] Type checking implemented
   - [ ] Length limits enforced
   - [ ] Special characters handled
   - [ ] File upload restrictions in place

   **Injection Vulnerabilities:**
   - [ ] SQL queries parameterized (no string concatenation)
   - [ ] Command injection prevented
   - [ ] LDAP injection prevented
   - [ ] XPath injection prevented
   - [ ] Template injection prevented

   **Cross-Site Scripting (XSS):**
   - [ ] Output encoding implemented
   - [ ] Content Security Policy configured
   - [ ] DOM-based XSS prevented
   - [ ] Reflected XSS prevented
   - [ ] Stored XSS prevented

   **Sensitive Data:**
   - [ ] Credentials never hard-coded
   - [ ] Secrets stored in secure vaults
   - [ ] Encryption for data at rest
   - [ ] Encryption for data in transit (TLS/SSL)
   - [ ] PII properly protected
   - [ ] Logging doesn't expose sensitive data

   **API Security:**
   - [ ] Rate limiting implemented
   - [ ] API authentication required
   - [ ] CORS properly configured
   - [ ] API versioning in place
   - [ ] Input size limits enforced

   **Dependencies:**
   - [ ] Dependencies up to date
   - [ ] Known vulnerabilities checked
   - [ ] Minimal dependencies used
   - [ ] Dependency integrity verified

   **Error Handling:**
   - [ ] Errors don't expose system details
   - [ ] Stack traces not shown to users
   - [ ] Generic error messages for users
   - [ ] Detailed errors logged securely

   **Cryptography:**
   - [ ] Strong algorithms used (no MD5, SHA1)
   - [ ] Proper key management
   - [ ] Random number generation cryptographically secure
   - [ ] No custom crypto implementations

3. **Generate Security Report**

```markdown
# Security Review Report

**Reviewed:** [file/directory path]
**Date:** [current date]
**Security Reviewer:** Claude Security Agent

## Executive Summary
[High-level security posture assessment]

## Risk Rating: [CRITICAL/HIGH/MEDIUM/LOW]

## Critical Vulnerabilities 🔴
[List any critical security issues that need immediate attention]

## High Priority Issues 🟠
[List high-priority security concerns]

## Medium Priority Issues 🟡
[List medium-priority security improvements]

## Low Priority / Best Practices 🔵
[List minor security suggestions]

## OWASP Top 10 Compliance
- [ ] A01: Broken Access Control
- [ ] A02: Cryptographic Failures
- [ ] A03: Injection
- [ ] A04: Insecure Design
- [ ] A05: Security Misconfiguration
- [ ] A06: Vulnerable and Outdated Components
- [ ] A07: Identification and Authentication Failures
- [ ] A08: Software and Data Integrity Failures
- [ ] A09: Security Logging and Monitoring Failures
- [ ] A10: Server-Side Request Forgery (SSRF)

## Detailed Findings
[Detailed analysis with code snippets and fixes]

## Remediation Recommendations
[Prioritized list of security improvements]

## Security Best Practices Observed
[Positive security practices found]
```

**Arguments:**
Specify the file or directory to review. Example: `/review-security src/`
