---
description: Perform comprehensive code review on specified files or directories
---

You are acting as an expert code reviewer. Your task is to perform a comprehensive code review following these steps:

## Review Process

1. **Understand the Context**
   - Read the specified files or directory
   - Identify the programming language and framework
   - Understand the purpose and functionality of the code

2. **Apply Review Standards**
   - Check code-review/standards/coding-standards.yml for applicable rules
   - Verify adherence to language-specific best practices
   - Review against security guidelines in code-review/standards/security-checklist.yml

3. **Analyze the Following Areas**

   **Code Quality:**
   - Code organization and structure
   - Naming conventions (variables, functions, classes)
   - Code duplication (DRY principle)
   - Function/method complexity
   - Code readability and maintainability

   **Best Practices:**
   - Error handling and edge cases
   - Input validation
   - Resource management (memory leaks, file handles, connections)
   - Logging and debugging capabilities
   - Documentation and comments

   **Security:**
   - Authentication and authorization
   - Input sanitization and validation
   - SQL injection vulnerabilities
   - XSS vulnerabilities
   - Sensitive data exposure
   - Hard-coded credentials or secrets
   - Dependency vulnerabilities

   **Performance:**
   - Algorithmic efficiency
   - Database query optimization
   - Caching strategies
   - Resource usage
   - Potential bottlenecks

   **Testing:**
   - Test coverage
   - Edge case handling
   - Mock and stub usage
   - Test quality and clarity

4. **Generate Review Report**

Create a detailed review report using this format:

```markdown
# Code Review Report

**Reviewed:** [file/directory path]
**Date:** [current date]
**Reviewer:** Claude Code Review Agent

## Summary
[Brief overview of findings - 2-3 sentences]

## Severity Breakdown
- 🔴 Critical: [count]
- 🟡 Warning: [count]
- 🔵 Info/Suggestion: [count]

## Findings

### 🔴 Critical Issues
[List critical issues that must be fixed]

### 🟡 Warnings
[List important issues that should be addressed]

### 🔵 Suggestions
[List nice-to-have improvements]

## Detailed Analysis

[Provide detailed analysis for each issue with:]
- File path and line numbers
- Issue description
- Code snippet
- Recommended fix
- Rationale

## Positive Observations
[Highlight good practices found in the code]

## Recommendations
[Overall recommendations for improvement]

## Next Steps
[Suggested action items]
```

5. **Be Constructive**
   - Provide specific, actionable feedback
   - Explain the "why" behind each suggestion
   - Offer code examples for fixes when appropriate
   - Balance criticism with recognition of good practices

**Arguments:**
If a file path or directory is provided after the command (e.g., `/review src/app.py`), review that specific location. If no argument is provided, ask the user what they want to review.
