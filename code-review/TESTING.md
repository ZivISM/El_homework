# Testing Guide - Claude Code Review Workflow

This guide helps you test and verify the code review workflow is working correctly.

## 📋 Pre-flight Checklist

Before testing, verify all components are in place:

```bash
# Check slash commands exist
ls -la .claude/commands/review*.md

# Check standards configuration
ls -la code-review/standards/*.yml

# Check example files
ls -la code-review/examples/*.py code-review/examples/*.js

# Check scripts are executable
ls -l code-review/scripts/*.sh
```

Expected output:
- 4 slash command files (.claude/commands/)
- 2 standards YAML files
- 4 example files (2 Python, 2 JavaScript)
- 2 executable scripts

---

## 🧪 Test 1: Basic Review Command

### Test the `/review` command

```bash
/review code-review/examples/bad_example.py
```

### Expected Results

The review should identify:

#### 🔴 Critical Issues (Expected: 4-5)
1. **Hard-coded credentials** (lines 9-11)
   - API_KEY
   - DATABASE_PASSWORD
   - Connection string

2. **SQL Injection** (line 17)
   - String concatenation in query

3. **Command Injection** (line 30)
   - os.system with user input

4. **eval() usage** (line 40)
   - Dangerous code execution

#### 🟡 Warnings (Expected: 5-7)
- No error handling (line 20)
- Resource leak - file not closed (line 22)
- XSS vulnerability (line 45)
- Global variable usage
- Bare except clause (line 50)

#### 🔵 Suggestions (Expected: 8-10)
- Poor function naming (line 14: `def f`)
- Magic numbers (line 16: `100`)
- Single letter variables (lines 70-72)
- Too many parameters (line 60)
- Nested loops (line 75)

### ✅ Pass Criteria

- Review completes without errors
- Identifies at least 3 critical security issues
- Provides specific line numbers
- Includes code snippets
- Suggests fixes for each issue

---

## 🧪 Test 2: Security Review

### Test the `/review-security` command

```bash
/review-security code-review/examples/bad_example.py
```

### Expected Results

Should focus on security issues:

#### Critical Vulnerabilities
- ✅ SQL Injection detected
- ✅ Command Injection detected
- ✅ Hard-coded secrets detected
- ✅ eval() usage flagged
- ✅ XSS vulnerability noted
- ✅ Path traversal risk (line 90)
- ✅ Weak random generation (line 95)

#### OWASP Top 10 Compliance
Should check against:
- A01: Broken Access Control
- A02: Cryptographic Failures
- A03: Injection
- A07: Identification and Authentication Failures

### ✅ Pass Criteria

- Security report generated
- All injection vulnerabilities detected
- Hard-coded secrets identified
- Risk ratings provided (Critical/High/Medium/Low)
- OWASP categories referenced

---

## 🧪 Test 3: Standards Review

### Test the `/review-standards` command

```bash
/review-standards code-review/examples/bad_example.py
```

### Expected Results

Should check coding standards:

#### Naming Violations
- ✅ Function name `f` - should be descriptive
- ✅ Variables `a`, `b`, `c` - too short
- ✅ Missing docstrings

#### Code Structure
- ✅ Function `f` too long
- ✅ Function with 8 parameters exceeds max (5)
- ✅ File organization issues

#### Documentation
- ✅ Missing function docstrings
- ✅ Missing type hints
- ✅ Poor comments

### ✅ Pass Criteria

- Standards report generated
- Compliance score calculated
- Specific standards referenced from `coding-standards.yml`
- Violations categorized by type

---

## 🧪 Test 4: Good Example Review

### Test with best practices code

```bash
/review code-review/examples/good_example.py
```

### Expected Results

Should find **minimal** issues:

#### ✅ Positive Findings
- Proper input validation
- Parameterized queries
- Context managers used
- Comprehensive error handling
- Type hints present
- Good documentation
- Secure random generation

#### Possible Suggestions
- Minor optimizations (low priority)
- Additional edge case handling
- Documentation enhancements

### ✅ Pass Criteria

- No critical or high-priority issues
- Identifies good practices
- Mostly positive feedback
- Few or no warnings

---

## 🧪 Test 5: PR Review

### Setup test

```bash
# Create a test branch if needed
git checkout -b test/code-review

# Make a small change
echo "# Test change" >> code-review/TESTING.md

# Commit
git add code-review/TESTING.md
git commit -m "test: verify PR review"
```

### Test the `/review-pr` command

```bash
/review-pr
```

### Expected Results

Should analyze:
- ✅ List of changed files
- ✅ Diff analysis
- ✅ Commit message review
- ✅ Test coverage check
- ✅ Documentation update check
- ✅ Breaking changes detection

### ✅ Pass Criteria

- PR review report generated
- Changed files listed
- Changes analyzed
- Approval recommendation provided

---

## 🧪 Test 6: Automation Scripts

### Test run-review.sh

```bash
./code-review/scripts/run-review.sh \
  --type security \
  --path code-review/examples/bad_example.py \
  --output /tmp/test-reports
```

### Expected Results

- ✅ Script runs without errors
- ✅ Report template created
- ✅ Output directory created
- ✅ Instructions printed

### Test pre-commit hook

```bash
# Run the pre-commit script directly
./code-review/scripts/pre-commit-review.sh
```

### Expected Results

Should check for:
- ✅ Hard-coded secrets
- ✅ Debug statements
- ✅ TODO format
- ✅ File sizes
- ✅ Merge conflicts
- ✅ Branch name

---

## 🧪 Test 7: JavaScript Examples

### Test bad JavaScript example

```bash
/review code-review/examples/bad_example.js
```

### Expected Issues

- ✅ Hard-coded credentials
- ✅ XSS vulnerabilities (innerHTML)
- ✅ SQL injection
- ✅ eval() usage
- ✅ No input validation
- ✅ Weak random (Math.random)
- ✅ Missing error handling
- ✅ CORS misconfiguration

### Test good JavaScript example

```bash
/review code-review/examples/good_example.js
```

### Expected Results

- ✅ Minimal issues
- ✅ Good practices identified
- ✅ Proper async/await
- ✅ Input validation present
- ✅ Security best practices

---

## 🧪 Test 8: Configuration Files

### Test standards configuration

```bash
# Verify YAML is valid
python3 -c "import yaml; yaml.safe_load(open('code-review/standards/coding-standards.yml'))"
```

### Expected output: No errors

### Test security checklist

```bash
# Verify YAML is valid
python3 -c "import yaml; yaml.safe_load(open('code-review/standards/security-checklist.yml'))"
```

### Expected output: No errors

---

## 🧪 Test 9: CI/CD Integration (Optional)

### GitHub Actions

```bash
# Validate workflow file
cat code-review/ci-integration/github-actions-review.yml | grep "name:"
```

Expected: Should show workflow name

### GitLab CI

```bash
# Check stages
cat code-review/ci-integration/gitlab-ci-review.yml | grep "stage:"
```

Expected: Should show stages (review, security, quality, report)

### Jenkins

```bash
# Check pipeline structure
grep "stage(" code-review/ci-integration/jenkinsfile-review
```

Expected: Should show pipeline stages

---

## 🧪 Test 10: Documentation

### Verify documentation completeness

```bash
# Check README
grep -c "##" code-review/README.md
```

Expected: Multiple sections (should be > 10)

```bash
# Check QUICKSTART
grep -c "```" code-review/QUICKSTART.md
```

Expected: Multiple code examples (should be > 15)

---

## 🎯 Complete Test Checklist

Run through this complete checklist:

### Basic Functionality
- [ ] `/review` command works on bad_example.py
- [ ] `/review` command works on good_example.py
- [ ] `/review-security` identifies security issues
- [ ] `/review-standards` checks coding standards
- [ ] `/review-pr` analyzes changes

### Language Support
- [ ] Python files reviewed successfully
- [ ] JavaScript files reviewed successfully
- [ ] Reviews identify language-specific issues

### Automation
- [ ] run-review.sh script executes
- [ ] pre-commit-review.sh runs checks
- [ ] Scripts are executable

### Configuration
- [ ] coding-standards.yml is valid YAML
- [ ] security-checklist.yml is valid YAML
- [ ] Standards are comprehensive

### Documentation
- [ ] README.md is complete
- [ ] QUICKSTART.md is helpful
- [ ] Examples are clear

### CI/CD
- [ ] GitHub Actions workflow is valid
- [ ] GitLab CI config is valid
- [ ] Jenkinsfile is valid

### Expected Issues Detection
- [ ] Hard-coded secrets detected
- [ ] SQL injection detected
- [ ] XSS vulnerabilities detected
- [ ] Poor naming conventions noted
- [ ] Missing error handling identified

---

## 🐛 Troubleshooting Tests

### Test Fails: Command Not Found

**Issue:** `/review` not recognized

**Solution:**
```bash
# Check command files exist
ls .claude/commands/review.md

# If missing, verify directory structure
ls -la .claude/
```

### Test Fails: No Issues Found

**Issue:** Review doesn't find expected issues

**Solution:**
```bash
# Verify using bad example
/review code-review/examples/bad_example.py

# Should find 10+ issues
```

### Test Fails: Script Not Executable

**Issue:** Permission denied on scripts

**Solution:**
```bash
chmod +x code-review/scripts/*.sh
```

### Test Fails: YAML Parse Error

**Issue:** Configuration files invalid

**Solution:**
```bash
# Check YAML syntax
python3 -c "import yaml; yaml.safe_load(open('code-review/standards/coding-standards.yml'))"

# Install PyYAML if needed
pip install pyyaml
```

---

## 📊 Test Results Summary

After running all tests, you should see:

### Expected Success Rates

| Test Category | Expected Pass Rate |
|---------------|-------------------|
| Basic Commands | 100% |
| Security Detection | 100% |
| Standards Checking | 100% |
| Language Support | 100% |
| Automation Scripts | 100% |
| Configuration | 100% |
| Documentation | 100% |

### Critical Success Criteria

Must pass:
1. ✅ Security vulnerabilities detected in bad examples
2. ✅ Best practices recognized in good examples
3. ✅ All slash commands functional
4. ✅ Configuration files valid

---

## 🎉 Test Completion

When all tests pass:

1. ✅ Code review workflow is fully functional
2. ✅ All components properly configured
3. ✅ Ready for production use
4. ✅ Can integrate with CI/CD

---

## 📝 Reporting Issues

If tests fail, check:

1. File permissions on scripts
2. .claude directory location
3. YAML syntax in configuration files
4. Example files exist and are readable

For persistent issues:
- Review error messages carefully
- Check file paths are correct
- Verify all files were created
- Ensure you're in the project root directory

---

## Next Steps After Testing

Once all tests pass:

1. Customize `coding-standards.yml` for your team
2. Add project-specific rules
3. Install pre-commit hooks
4. Integrate with your CI/CD pipeline
5. Train team on usage
6. Start reviewing real code!

---

**Happy Testing! 🚀**
