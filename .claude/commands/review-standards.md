---
description: Review code against specific coding standards configuration
---

You are a code standards compliance reviewer. Review code against the defined standards.

## Standards Review Process

1. **Load Standards Configuration**
   - Read `code-review/standards/coding-standards.yml`
   - Identify language-specific standards
   - Note project-specific rules

2. **Review Target Code**
   - Identify programming language
   - Apply language-specific standards
   - Check against general best practices

3. **Standards Compliance Checklist**

   **Naming Conventions:**
   - Variables follow convention (camelCase, snake_case, etc.)
   - Functions/methods properly named
   - Classes follow convention (PascalCase, etc.)
   - Constants properly identified
   - Boolean variables use is/has/should prefix

   **Code Structure:**
   - File organization follows standards
   - Proper module/package structure
   - Import statements organized
   - Maximum file length respected
   - Maximum function length respected

   **Formatting:**
   - Indentation consistent (spaces vs tabs)
   - Line length within limits
   - Whitespace usage consistent
   - Bracket/brace style consistent

   **Documentation:**
   - Public APIs documented
   - Complex logic explained
   - TODOs/FIXMEs tracked
   - File headers present (if required)

   **Error Handling:**
   - Exceptions properly caught
   - Error messages meaningful
   - Resources properly cleaned up
   - No silent failures

   **Language-Specific:**
   - Type hints used (Python, TypeScript)
   - Null safety considered
   - Memory management proper
   - Concurrency handled correctly

4. **Generate Compliance Report**

```markdown
# Code Standards Compliance Report

**Reviewed:** [file/directory]
**Standards Version:** [from config file]
**Date:** [current date]

## Compliance Score: [X/100]

## Standards Applied
- Language: [detected language]
- Framework: [if applicable]
- Project Standards: code-review/standards/coding-standards.yml

## Compliance Summary

| Category | Score | Status |
|----------|-------|--------|
| Naming Conventions | X/10 | ✅/⚠️/❌ |
| Code Structure | X/10 | ✅/⚠️/❌ |
| Formatting | X/10 | ✅/⚠️/❌ |
| Documentation | X/10 | ✅/⚠️/❌ |
| Error Handling | X/10 | ✅/⚠️/❌ |
| Best Practices | X/10 | ✅/⚠️/❌ |

## Violations

### ❌ Critical Violations
[Standards violations that must be fixed]

### ⚠️ Warnings
[Standards violations that should be fixed]

### 💡 Suggestions
[Recommendations for better compliance]

## Detailed Findings

### [Category Name]

**File:** [filename:line_number]
**Violation:** [description]
**Standard:** [which standard was violated]
**Current Code:**
```[language]
[problematic code]
```
**Recommended Fix:**
```[language]
[corrected code]
```
**Rationale:** [why this matters]

[Repeat for each violation]

## Compliant Patterns Found
[Highlight code that follows standards well]

## Recommendations for Team
1. [Actionable improvements for overall codebase]

## Auto-Fix Possible
[List violations that can be automatically fixed with tools]
```

**Arguments:**
Specify file or directory: `/review-standards src/app.py`
