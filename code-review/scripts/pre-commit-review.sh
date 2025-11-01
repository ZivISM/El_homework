#!/bin/bash

###############################################################################
# Pre-commit Code Review Hook
#
# This script runs automated checks before allowing a commit.
# Install: ln -s ../../code-review/scripts/pre-commit-review.sh .git/hooks/pre-commit
###############################################################################

set -e

# Colors
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
NC='\033[0m'

echo -e "${YELLOW}Running pre-commit code review checks...${NC}"
echo ""

# Get list of staged files
STAGED_FILES=$(git diff --cached --name-only --diff-filter=ACM)

if [ -z "$STAGED_FILES" ]; then
    echo -e "${GREEN}No files to review.${NC}"
    exit 0
fi

echo "Files to be reviewed:"
echo "$STAGED_FILES"
echo ""

# Initialize check status
CHECKS_PASSED=true

###############################################################################
# Check 1: No hard-coded secrets
###############################################################################
echo -e "${YELLOW}[1/6] Checking for hard-coded secrets...${NC}"

SECRET_PATTERNS=(
    "password\s*=\s*['\"]"
    "api_key\s*=\s*['\"]"
    "secret\s*=\s*['\"]"
    "token\s*=\s*['\"][^{]"
    "AWS_SECRET"
    "private_key"
)

for file in $STAGED_FILES; do
    if [ -f "$file" ]; then
        for pattern in "${SECRET_PATTERNS[@]}"; do
            if grep -iE "$pattern" "$file" > /dev/null 2>&1; then
                echo -e "${RED}✗ Potential secret found in $file${NC}"
                grep -inE "$pattern" "$file"
                CHECKS_PASSED=false
            fi
        done
    fi
done

if [ "$CHECKS_PASSED" = true ]; then
    echo -e "${GREEN}✓ No hard-coded secrets detected${NC}"
fi
echo ""

###############################################################################
# Check 2: No console.log or print debugging statements
###############################################################################
echo -e "${YELLOW}[2/6] Checking for debugging statements...${NC}"

DEBUG_PASSED=true
for file in $STAGED_FILES; do
    if [ -f "$file" ]; then
        case "$file" in
            *.js|*.ts)
                if grep -n "console\.log" "$file" > /dev/null 2>&1; then
                    echo -e "${RED}✗ console.log found in $file${NC}"
                    grep -n "console\.log" "$file"
                    DEBUG_PASSED=false
                fi
                ;;
            *.py)
                if grep -n "print(" "$file" | grep -v "def print" > /dev/null 2>&1; then
                    echo -e "${YELLOW}⚠ print() found in $file (verify if intentional)${NC}"
                fi
                ;;
        esac
    fi
done

if [ "$DEBUG_PASSED" = true ]; then
    echo -e "${GREEN}✓ No debugging statements found${NC}"
fi
echo ""

###############################################################################
# Check 3: No TODO/FIXME without proper format
###############################################################################
echo -e "${YELLOW}[3/6] Checking TODO/FIXME format...${NC}"

TODO_PASSED=true
for file in $STAGED_FILES; do
    if [ -f "$file" ]; then
        # Check for TODO without author
        if grep -n "TODO:" "$file" | grep -v "TODO(.*)" > /dev/null 2>&1; then
            echo -e "${YELLOW}⚠ TODO without author in $file${NC}"
            echo "  Use format: TODO(author): description"
            TODO_PASSED=false
        fi
    fi
done

if [ "$TODO_PASSED" = true ]; then
    echo -e "${GREEN}✓ TODO/FIXME format is correct${NC}"
fi
echo ""

###############################################################################
# Check 4: File size check
###############################################################################
echo -e "${YELLOW}[4/6] Checking file sizes...${NC}"

SIZE_PASSED=true
MAX_FILE_SIZE=500  # lines

for file in $STAGED_FILES; do
    if [ -f "$file" ]; then
        case "$file" in
            *.py|*.js|*.ts|*.java|*.go)
                lines=$(wc -l < "$file")
                if [ "$lines" -gt "$MAX_FILE_SIZE" ]; then
                    echo -e "${YELLOW}⚠ Large file: $file ($lines lines)${NC}"
                    echo "  Consider splitting files larger than $MAX_FILE_SIZE lines"
                    SIZE_PASSED=false
                fi
                ;;
        esac
    fi
done

if [ "$SIZE_PASSED" = true ]; then
    echo -e "${GREEN}✓ File sizes are reasonable${NC}"
fi
echo ""

###############################################################################
# Check 5: Check for merge conflict markers
###############################################################################
echo -e "${YELLOW}[5/6] Checking for merge conflict markers...${NC}"

CONFLICT_PASSED=true
for file in $STAGED_FILES; do
    if [ -f "$file" ]; then
        if grep -n "^<<<<<<< " "$file" > /dev/null 2>&1; then
            echo -e "${RED}✗ Merge conflict markers found in $file${NC}"
            CONFLICT_PASSED=false
            CHECKS_PASSED=false
        fi
    fi
done

if [ "$CONFLICT_PASSED" = true ]; then
    echo -e "${GREEN}✓ No merge conflict markers${NC}"
fi
echo ""

###############################################################################
# Check 6: Prevent committing to main/master
###############################################################################
echo -e "${YELLOW}[6/6] Checking branch...${NC}"

BRANCH=$(git rev-parse --abbrev-ref HEAD)
if [ "$BRANCH" = "main" ] || [ "$BRANCH" = "master" ]; then
    echo -e "${RED}✗ Direct commits to $BRANCH are not allowed${NC}"
    echo "  Please create a feature branch"
    exit 1
fi

echo -e "${GREEN}✓ Branch check passed (on $BRANCH)${NC}"
echo ""

###############################################################################
# Summary
###############################################################################
echo "=================================================="
if [ "$CHECKS_PASSED" = true ]; then
    echo -e "${GREEN}All pre-commit checks passed!${NC}"
    echo "=================================================="
    exit 0
else
    echo -e "${RED}Some checks failed!${NC}"
    echo "=================================================="
    echo ""
    echo "Please fix the issues above before committing."
    echo "To bypass this check (not recommended): git commit --no-verify"
    echo ""
    exit 1
fi
