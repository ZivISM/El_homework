# Quick Start Guide - Claude Code Review

Get started with Claude Code review in 5 minutes!

## 🚀 1-Minute Setup

```bash
# 1. The slash commands are ready to use!
cd /path/to/your/project

# 2. Test with an example
/review code-review/examples/bad_example.py

# 3. Review your own code
/review src/
```

That's it! The slash commands are already configured in `.claude/commands/`

---

## Basic Usage

### Review a Single File

```bash
/review src/app.py
```

**What you'll get:**
- Code quality analysis
- Security vulnerabilities
- Best practice violations
- Actionable recommendations

### Security Review

```bash
/review-security src/
```

**Focus areas:**
- SQL injection
- XSS vulnerabilities
- Hard-coded secrets
- Authentication issues

### Standards Check

```bash
/review-standards .
```

**Verifies:**
- Naming conventions
- Code formatting
- Documentation
- Language best practices

### PR Review

```bash
/review-pr
```

**Analyzes:**
- All changed files
- Breaking changes
- Test coverage
- Documentation updates

---

## Common Workflows

### Workflow 1: Quick File Check

```bash
# Edit file
vim src/app.py

# Quick review
/review src/app.py

# Fix issues
# ...

# Commit
git add src/app.py
git commit -m "fix: address code review findings"
```

### Workflow 2: Pre-PR Review

```bash
# Review all changes
/review-pr

# Fix critical issues
# ...

# Run tests
pytest

# Create PR
git push
```

### Workflow 3: Security Audit

```bash
# Full security scan
/review-security .

# Review report
# Fix critical security issues

# Re-scan to verify
/review-security .
```

---

## Install Pre-commit Hook (Optional)

Automatically check code before each commit:

```bash
# Install
ln -s ../../code-review/scripts/pre-commit-review.sh .git/hooks/pre-commit
chmod +x .git/hooks/pre-commit

# Now every commit will be checked!
git commit -m "your message"
```

The hook checks for:
- ✅ Hard-coded secrets
- ✅ Debugging statements
- ✅ Merge conflicts
- ✅ File sizes
- ✅ TODO format

---

## Example: Review the Examples

Try reviewing the example files to see how it works:

### Bad Example (Many Issues)

```bash
/review code-review/examples/bad_example.py
```

**Expected findings:**
- 🔴 Hard-coded credentials (line 9-11)
- 🔴 SQL injection (line 17)
- 🔴 Command injection (line 30)
- 🔴 eval() usage (line 40)
- 🟡 No error handling (line 20)
- 🔵 Poor naming (line 14)

### Good Example (Best Practices)

```bash
/review code-review/examples/good_example.py
```

**Expected findings:**
- ✅ Excellent error handling
- ✅ Proper input validation
- ✅ Parameterized queries
- ✅ Good documentation
- ⚪ Minor suggestions only

---

## Interpret Review Results

### Severity Levels

- 🔴 **Critical** - Must fix immediately (security, data loss)
- 🟡 **Warning** - Should fix before merge (bugs, quality)
- 🔵 **Info** - Consider fixing (style, optimization)

### Priority Actions

1. **First:** Fix all 🔴 Critical issues
2. **Second:** Address 🟡 Warnings
3. **Third:** Consider 🔵 Suggestions
4. **Fourth:** Apply lessons learned

---

## Customize for Your Team

### Update Standards

```bash
# Edit coding standards
vim code-review/standards/coding-standards.yml
```

Example customization:

```yaml
python:
  naming:
    variables: "camelCase"  # Change from snake_case

  functions:
    max_lines: 100  # Increase from 50
```

### Add Project-Specific Rules

```yaml
custom_rules:
  - name: "Use logger not print"
    pattern: "print\\("
    severity: warning
    message: "Use logging.info() instead of print()"
```

---

## CI/CD Integration (5 minutes)

### GitHub Actions

```bash
# Copy workflow file
cp code-review/ci-integration/github-actions-review.yml \
   .github/workflows/code-review.yml

# Commit and push
git add .github/workflows/code-review.yml
git commit -m "ci: add code review workflow"
git push
```

Now every PR gets automatic review! ✅

### GitLab CI

```bash
# Copy CI configuration
cp code-review/ci-integration/gitlab-ci-review.yml \
   .gitlab-ci.yml

# Commit and push
git add .gitlab-ci.yml
git commit -m "ci: add code review pipeline"
git push
```

---

## Tips for Best Results

### 1. Review Small Changes

```bash
# Good - Review specific file
/review src/new_feature.py

# Avoid - Reviewing too much at once
/review .  # Only use for final checks
```

### 2. Review as You Code

```bash
# Write function
def process_user(user_id):
    ...

# Immediate review
/review src/user.py

# Fix issues while fresh
```

### 3. Use Appropriate Review Type

```bash
# For auth/security code
/review-security src/auth.py

# For general code
/review src/utils.py

# For standards check
/review-standards .
```

### 4. Read the Full Report

Don't just look at the count:
- Read the rationale
- Understand the risk
- Learn from explanations

---

## Troubleshooting

### "Command not found"

```bash
# Check if commands exist
ls .claude/commands/review.md

# If not, they're in code-review directory
# Commands should be in .claude/commands/
```

### "Too many issues"

Start with one file:

```bash
# Instead of
/review .

# Try
/review src/main.py  # Review one file
```

### "Don't understand the feedback"

```bash
# Compare with good example
/review code-review/examples/good_example.py

# See what good code looks like
```

---

## Next Steps

1. ✅ Run your first review: `/review src/`
2. ✅ Fix one critical issue
3. ✅ Install pre-commit hook
4. ✅ Add to CI/CD pipeline
5. ✅ Read full docs in `code-review/README.md`

---

## Quick Reference

```bash
# Review commands
/review [path]              # General review
/review-security [path]     # Security focus
/review-standards [path]    # Standards check
/review-pr                  # PR review

# Scripts
./code-review/scripts/run-review.sh --type security
./code-review/scripts/pre-commit-review.sh

# Configuration
code-review/standards/coding-standards.yml
code-review/standards/security-checklist.yml
```

---

## Examples to Try

```bash
# 1. Review a bad example
/review code-review/examples/bad_example.py

# 2. Review a good example
/review code-review/examples/good_example.py

# 3. Review your code
/review src/

# 4. Security scan
/review-security .

# 5. Standards check
/review-standards src/
```

---

## Get Help

- Full documentation: `code-review/README.md`
- Standards reference: `code-review/standards/coding-standards.yml`
- Security checklist: `code-review/standards/security-checklist.yml`
- Examples: `code-review/examples/`

---

**Ready to start? Try this command:**

```bash
/review code-review/examples/bad_example.py
```

Happy reviewing! 🎉
