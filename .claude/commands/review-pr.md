---
description: Review pull request changes with detailed analysis
---

You are acting as a pull request reviewer. Perform a comprehensive review of the PR changes.

## PR Review Process

1. **Gather PR Information**
   - Get the current branch name
   - Compare with the base branch (usually main/master)
   - Identify all changed files
   - Review commit messages

2. **Analyze Changes**
   - Run: `git diff main...HEAD` (or appropriate base branch)
   - Review each file's changes
   - Understand the intent of the changes
   - Check for unintended modifications

3. **Review Criteria**

   **Code Changes:**
   - Do changes align with the PR description/purpose?
   - Are changes minimal and focused?
   - Is any code removed that should be kept?
   - Are there commented-out code blocks?

   **Quality:**
   - Code follows project conventions
   - No obvious bugs or logic errors
   - Error handling is appropriate
   - Edge cases considered

   **Testing:**
   - Are tests included for new features?
   - Are tests updated for modified features?
   - Do existing tests still pass?

   **Documentation:**
   - README updated if needed
   - API docs updated if needed
   - Code comments explain complex logic
   - CHANGELOG updated if applicable

   **Security & Performance:**
   - No security vulnerabilities introduced
   - No performance regressions
   - Dependencies properly managed

   **Breaking Changes:**
   - Are breaking changes documented?
   - Is migration path provided?
   - Are deprecation warnings added?

4. **Generate PR Review**

```markdown
# Pull Request Review

**PR Branch:** [branch name]
**Base Branch:** [main/master]
**Date:** [current date]

## Summary
[Brief overview of the PR changes]

## Approval Status: [APPROVE / REQUEST CHANGES / COMMENT]

## Key Changes
- [List major changes]

## Review Findings

### 🔴 Must Fix (Blocking)
[Critical issues that must be addressed before merge]

### 🟡 Should Fix (Non-blocking)
[Important issues that should be addressed]

### 🔵 Nice to Have
[Suggestions for improvement]

### 💬 Questions
[Clarifying questions for the author]

## File-by-File Review

### [filename:line_number]
**Change:** [describe change]
**Issue/Comment:** [your review comment]
**Suggestion:** [code suggestion if applicable]

[Repeat for each significant change]

## Test Coverage
- [ ] New features have tests
- [ ] Modified features have updated tests
- [ ] Edge cases covered
- [ ] Manual testing recommended for: [areas]

## Documentation
- [ ] README updated
- [ ] API docs updated
- [ ] Comments adequate
- [ ] CHANGELOG updated

## Security Review
- [ ] No credentials exposed
- [ ] Input validation present
- [ ] No new vulnerabilities
- [ ] Dependencies secure

## Performance Impact
[Assessment of performance implications]

## Recommendations
1. [Prioritized list of recommendations]

## Positive Aspects
[What was done well in this PR]

## Overall Assessment
[Final thoughts and recommendation]
```

5. **Commands to Run**
```bash
# Get PR changes
git diff main...HEAD

# Check for large files
git diff --stat main...HEAD

# Review commit messages
git log main...HEAD --oneline

# Check for conflicts
git merge-tree $(git merge-base main HEAD) main HEAD
```

**Arguments:**
Optionally specify base branch: `/review-pr` or `/review-pr main`
