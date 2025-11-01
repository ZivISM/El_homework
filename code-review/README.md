# Claude Code Review Agent Workflow

Complete end-to-end code review automation using Claude Code's intelligent review capabilities.

## 📋 Table of Contents

- [Overview](#overview)
- [Quick Start](#quick-start)
- [Architecture](#architecture)
- [Slash Commands](#slash-commands)
- [Standards Configuration](#standards-configuration)
- [Usage Examples](#usage-examples)
- [CI/CD Integration](#cicd-integration)
- [Best Practices](#best-practices)
- [Troubleshooting](#troubleshooting)

---

## Overview

This comprehensive code review workflow leverages Claude Code to provide:

- **🔒 Security Analysis** - Detect vulnerabilities, secrets, and security anti-patterns
- **✨ Code Quality** - Enforce coding standards and best practices
- **📊 Standards Compliance** - Verify adherence to team/language standards
- **🔄 PR Reviews** - Automated pull request analysis
- **🤖 CI/CD Integration** - Seamless integration with GitHub Actions, GitLab CI, Jenkins

### What Makes This Different?

Unlike traditional linters that only check syntax, Claude Code provides:
- Context-aware recommendations
- Security vulnerability analysis
- Architecture and design feedback
- Human-level code understanding
- Actionable improvement suggestions

---

## Quick Start

### 1. Review a File or Directory

```bash
# General code review
/review src/app.py

# Security-focused review
/review-security src/

# Standards compliance check
/review-standards .

# Pull request review
/review-pr
```

### 2. Run Automated Review Script

```bash
# General review
./code-review/scripts/run-review.sh --path src/

# Security review with custom output
./code-review/scripts/run-review.sh \
  --type security \
  --path src/app.py \
  --output ./my-reports
```

### 3. Install Pre-commit Hook

```bash
# Install the pre-commit hook
ln -s ../../code-review/scripts/pre-commit-review.sh .git/hooks/pre-commit

# Make it executable
chmod +x .git/hooks/pre-commit
```

---

## Architecture

```
code-review/
├── .claude/commands/           # Custom slash commands
│   ├── review.md              # General code review
│   ├── review-security.md     # Security-focused review
│   ├── review-standards.md    # Standards compliance
│   └── review-pr.md          # Pull request review
│
├── standards/                 # Coding standards configuration
│   ├── coding-standards.yml   # Language-specific standards
│   └── security-checklist.yml # Security requirements
│
├── examples/                  # Sample code for testing
│   ├── bad_example.py        # Code with issues (demo)
│   ├── good_example.py       # Best practices (reference)
│   ├── bad_example.js        # JavaScript issues
│   └── good_example.js       # JavaScript best practices
│
├── templates/                 # Review report templates
│   └── review-template.md    # Standard report format
│
├── scripts/                   # Automation scripts
│   ├── run-review.sh         # Review automation
│   └── pre-commit-review.sh  # Git pre-commit hook
│
├── ci-integration/            # CI/CD configurations
│   ├── github-actions-review.yml
│   ├── gitlab-ci-review.yml
│   └── jenkinsfile-review
│
└── README.md                  # This file
```

---

## Slash Commands

### `/review [path]`

**Purpose:** Comprehensive code review covering quality, security, and best practices.

**Usage:**
```bash
/review src/app.py           # Review single file
/review src/                 # Review directory
/review .                    # Review entire project
```

**What it checks:**
- ✅ Code organization and structure
- ✅ Naming conventions
- ✅ Error handling
- ✅ Security vulnerabilities
- ✅ Performance issues
- ✅ Testing coverage
- ✅ Documentation quality

**Output:** Detailed report with severity ratings (Critical/Warning/Info)

---

### `/review-security [path]`

**Purpose:** In-depth security analysis focusing on vulnerabilities and threats.

**Usage:**
```bash
/review-security src/auth.py
/review-security api/
```

**What it checks:**
- 🔒 SQL injection vulnerabilities
- 🔒 XSS vulnerabilities
- 🔒 Hard-coded secrets
- 🔒 Authentication/authorization issues
- 🔒 Input validation
- 🔒 Encryption practices
- 🔒 OWASP Top 10 compliance

**Output:** Security report with risk ratings (Critical/High/Medium/Low)

---

### `/review-standards [path]`

**Purpose:** Verify code adheres to defined coding standards.

**Usage:**
```bash
/review-standards src/
```

**What it checks:**
- 📏 Naming conventions (variables, functions, classes)
- 📏 Code formatting (indentation, line length)
- 📏 File structure and organization
- 📏 Documentation requirements
- 📏 Language-specific best practices
- 📏 Project-specific rules

**Configuration:** Based on `standards/coding-standards.yml`

**Output:** Compliance report with scoring

---

### `/review-pr`

**Purpose:** Comprehensive pull request review.

**Usage:**
```bash
/review-pr              # Compare with main
/review-pr develop      # Compare with develop
```

**What it checks:**
- 🔄 Changed files analysis
- 🔄 Breaking changes detection
- 🔄 Test coverage for changes
- 🔄 Documentation updates
- 🔄 Code quality of changes
- 🔄 Security implications

**Output:** PR review report with approval recommendation

---

## Standards Configuration

### Coding Standards (`standards/coding-standards.yml`)

Defines language-specific and project-wide coding standards:

```yaml
python:
  naming:
    variables: "snake_case"
    functions: "snake_case"
    classes: "PascalCase"

  type_hints:
    required: true

  functions:
    max_lines: 50
    max_parameters: 5
```

**Supported languages:**
- Python
- JavaScript/TypeScript
- Go
- Java
- SQL
- Docker
- Kubernetes

**Customization:**
Edit `standards/coding-standards.yml` to match your team's standards.

---

### Security Checklist (`standards/security-checklist.yml`)

Comprehensive security requirements based on OWASP Top 10:

```yaml
authentication:
  - id: AUTH-001
    severity: critical
    check: "Strong password policy enforced"

injection:
  - id: INJ-001
    severity: critical
    check: "Parameterized queries used"
```

**Categories:**
- Authentication & Authorization
- Input Validation
- Injection Prevention
- XSS Prevention
- Sensitive Data Protection
- Cryptography
- API Security
- Dependencies

---

## Usage Examples

### Example 1: Review Before Commit

```bash
# Run pre-commit checks
./code-review/scripts/pre-commit-review.sh

# If issues found, review with Claude Code
/review src/modified_file.py

# Fix issues and commit
git add .
git commit -m "fix: address code review findings"
```

### Example 2: Security Audit

```bash
# Run security-focused review
/review-security .

# Check for hard-coded secrets
grep -r "password\s*=" --include="*.py"

# Review security report and fix critical issues
```

### Example 3: PR Review Workflow

```bash
# Create feature branch
git checkout -b feature/new-feature

# Make changes...
# ...

# Run review before creating PR
/review-pr

# Address feedback
# ...

# Create pull request
git push -u origin feature/new-feature
```

### Example 4: Automated Reviews in CI

```yaml
# .github/workflows/review.yml
name: Code Review
on: [pull_request]
jobs:
  review:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - name: Run automated checks
        run: ./code-review/scripts/run-review.sh --type security
```

---

## CI/CD Integration

### GitHub Actions

```bash
# Copy to your project
cp code-review/ci-integration/github-actions-review.yml \
   .github/workflows/code-review.yml
```

**Features:**
- Runs on PR and push events
- Security scanning (Bandit, Safety)
- Linting (Pylint, ESLint)
- Automated PR comments
- Artifact uploads

### GitLab CI

```bash
# Copy to your project
cp code-review/ci-integration/gitlab-ci-review.yml \
   .gitlab-ci.yml
```

**Features:**
- Multi-stage pipeline
- Parallel quality checks
- Complexity analysis
- MR comments
- Comprehensive reports

### Jenkins

```bash
# Copy to your project
cp code-review/ci-integration/jenkinsfile-review \
   Jenkinsfile
```

**Features:**
- Parameterized builds
- Quality gates
- Artifact archiving
- Email notifications

---

## Best Practices

### 1. Review Early and Often

- Review code in small chunks
- Use `/review` on individual files as you write
- Don't wait until PR time

### 2. Address Critical Issues First

Priority order:
1. 🔴 **Critical**: Security vulnerabilities, data loss risks
2. 🟡 **High**: Bugs, major code quality issues
3. 🔵 **Medium**: Standards violations, performance
4. ⚪ **Low**: Style suggestions, optimizations

### 3. Customize Standards

Edit `standards/coding-standards.yml` to match your team's conventions:

```yaml
global:
  file:
    max_line_length: 100  # Your team's preference

python:
  docstrings:
    style: "NumPy"  # Your preferred style
```

### 4. Combine Automated and Manual Reviews

- Use automation for consistent checks
- Use Claude Code for context-aware review
- Use human reviewers for architecture decisions

### 5. Track and Learn

- Keep review reports in your repository
- Create issues for repeated patterns
- Update standards based on findings

---

## Example Workflow

### Daily Development

```bash
# 1. Start work
git checkout -b feature/my-feature

# 2. Write code
vim src/my_feature.py

# 3. Quick review while developing
/review src/my_feature.py

# 4. Fix issues found
# ...

# 5. Before commit
./code-review/scripts/pre-commit-review.sh

# 6. Commit
git commit -m "feat: add new feature"
```

### Before Creating PR

```bash
# 1. Run comprehensive review
/review .

# 2. Security check
/review-security .

# 3. Standards compliance
/review-standards .

# 4. Fix all critical issues
# ...

# 5. Run tests
pytest

# 6. Create PR
git push -u origin feature/my-feature
```

### Reviewing a PR

```bash
# 1. Checkout PR branch
git checkout pr-branch

# 2. Run PR review
/review-pr

# 3. Review changed files individually
/review src/changed_file.py

# 4. Provide feedback
# ...
```

---

## Testing the Workflow

### Test with Example Files

```bash
# Review bad example (should find many issues)
/review code-review/examples/bad_example.py

# Review good example (should have minimal issues)
/review code-review/examples/good_example.py

# Compare the reports
```

### Expected Findings in bad_example.py

- 🔴 Hard-coded credentials
- 🔴 SQL injection vulnerability
- 🔴 Command injection vulnerability
- 🔴 Use of eval()
- 🟡 No input validation
- 🟡 Resource leaks
- 🟡 Poor error handling
- 🔵 Magic numbers
- 🔵 Poor naming conventions

### Expected Findings in good_example.py

- ✅ Proper input validation
- ✅ Parameterized queries
- ✅ Context managers for resources
- ✅ Comprehensive error handling
- ✅ Type hints
- ✅ Clear documentation

---

## Troubleshooting

### Slash Command Not Found

**Problem:** `/review` command doesn't work

**Solution:**
```bash
# Ensure commands are in correct location
ls -la .claude/commands/review.md

# If missing, copy from this repository
cp -r code-review/.claude .
```

### Pre-commit Hook Not Running

**Problem:** Hook doesn't execute on commit

**Solution:**
```bash
# Make hook executable
chmod +x .git/hooks/pre-commit

# Verify it's linked correctly
ls -la .git/hooks/pre-commit
```

### CI Pipeline Failing

**Problem:** CI review pipeline fails

**Solution:**
```bash
# Check dependencies are installed
pip install bandit safety pylint

# Test locally first
./code-review/scripts/run-review.sh --type security
```

---

## Advanced Configuration

### Custom Review Rules

Create custom rules in `standards/coding-standards.yml`:

```yaml
custom_rules:
  - name: "No print statements in production"
    pattern: "print\\("
    severity: warning
    files: ["*.py"]
    exclude: ["test_*.py"]
```

### Integration with Issue Tracker

```bash
# Generate GitHub issue from review
/review src/app.py > review-report.md

# Create issue from report
gh issue create --title "Code Review Findings" \
                --body-file review-report.md \
                --label "code-quality"
```

### Scheduled Reviews

```yaml
# .github/workflows/scheduled-review.yml
on:
  schedule:
    - cron: '0 0 * * 1'  # Every Monday

jobs:
  weekly-review:
    runs-on: ubuntu-latest
    steps:
      - name: Full codebase review
        run: /review .
```

---

## Contributing

To improve this code review workflow:

1. Add new standards to `coding-standards.yml`
2. Enhance security checks in `security-checklist.yml`
3. Create additional slash commands in `.claude/commands/`
4. Improve CI/CD integrations
5. Add examples for more languages

---

## Resources

### Documentation
- `standards/coding-standards.yml` - Full standards reference
- `standards/security-checklist.yml` - Security requirements
- `templates/review-template.md` - Report template

### Examples
- `examples/bad_example.py` - Common mistakes
- `examples/good_example.py` - Best practices
- `examples/bad_example.js` - JavaScript issues
- `examples/good_example.js` - JavaScript best practices

### Tools
- `scripts/run-review.sh` - Manual review automation
- `scripts/pre-commit-review.sh` - Git hook

### CI/CD
- `ci-integration/github-actions-review.yml`
- `ci-integration/gitlab-ci-review.yml`
- `ci-integration/jenkinsfile-review`

---

## Support

For issues or questions:

1. Check the examples in `examples/`
2. Review the standards in `standards/`
3. Test with sample files
4. Check CI/CD logs

---

## License

This code review workflow is provided as-is for use with Claude Code.

---

**Happy Reviewing! 🚀**

*Built with Claude Code - Intelligent code review for modern development teams*
