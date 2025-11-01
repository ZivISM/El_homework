"""
This is a GOOD example demonstrating best practices.
Use this as a reference for what code should look like after review.

This module provides user management functionality with proper security,
error handling, and code quality practices.
"""

import logging
import secrets
from typing import List, Optional, Dict, Any
from dataclasses import dataclass
from pathlib import Path
from contextlib import contextmanager
import os

# Use environment variables for secrets
API_KEY = os.getenv('API_KEY')
DATABASE_URL = os.getenv('DATABASE_URL')

# Configure logging
logging.basicConfig(level=logging.INFO)
logger = logging.getLogger(__name__)


@dataclass
class User:
    """Represents a user in the system.

    Attributes:
        user_id: Unique identifier for the user
        username: User's username
        email: User's email address
    """
    user_id: int
    username: str
    email: str


class UserManager:
    """Manages user operations with proper security and error handling.

    This class provides methods for user CRUD operations with input validation,
    parameterized queries, and comprehensive error handling.
    """

    MAX_USERNAME_LENGTH = 50
    MIN_PASSWORD_LENGTH = 8

    def __init__(self, database_connection: Any) -> None:
        """Initialize the UserManager.

        Args:
            database_connection: Active database connection object
        """
        self._db = database_connection
        self._logger = logging.getLogger(__name__)

    def get_user_by_id(self, user_id: int) -> Optional[User]:
        """Retrieve a user by their ID using parameterized query.

        Args:
            user_id: The unique identifier of the user

        Returns:
            User object if found, None otherwise

        Raises:
            ValueError: If user_id is invalid
            DatabaseError: If database operation fails
        """
        if not isinstance(user_id, int) or user_id <= 0:
            raise ValueError(f"Invalid user_id: {user_id}")

        try:
            # Use parameterized query to prevent SQL injection
            query = "SELECT * FROM users WHERE id = %s"
            result = self._db.execute(query, (user_id,))

            if result:
                return User(
                    user_id=result['id'],
                    username=result['username'],
                    email=result['email']
                )
            return None

        except Exception as e:
            self._logger.error(f"Failed to retrieve user {user_id}: {e}")
            raise DatabaseError("Failed to retrieve user") from e

    def validate_username(self, username: str) -> bool:
        """Validate username meets requirements.

        Args:
            username: Username to validate

        Returns:
            True if valid, False otherwise
        """
        if not username or not isinstance(username, str):
            return False

        if len(username) > self.MAX_USERNAME_LENGTH:
            return False

        # Only allow alphanumeric and underscore
        return username.replace('_', '').isalnum()

    def sanitize_html_output(self, text: str) -> str:
        """Sanitize text for HTML output to prevent XSS.

        Args:
            text: Text to sanitize

        Returns:
            Sanitized text safe for HTML output
        """
        # Basic HTML escaping (use proper library in production)
        replacements = {
            '&': '&amp;',
            '<': '&lt;',
            '>': '&gt;',
            '"': '&quot;',
            "'": '&#x27;'
        }

        for char, escaped in replacements.items():
            text = text.replace(char, escaped)

        return text

    def generate_secure_token(self) -> str:
        """Generate cryptographically secure random token.

        Returns:
            Secure random token as hex string
        """
        # Use secrets module for cryptographic randomness
        return secrets.token_hex(32)

    @contextmanager
    def safe_file_operation(self, file_path: Path):
        """Context manager for safe file operations.

        Args:
            file_path: Path object for the file

        Yields:
            Open file handle

        Example:
            with manager.safe_file_operation(Path('/data/file.txt')) as f:
                data = f.read()
        """
        file_handle = None
        try:
            file_handle = file_path.open('r')
            yield file_handle
        except IOError as e:
            self._logger.error(f"File operation failed: {e}")
            raise
        finally:
            if file_handle:
                file_handle.close()


class InputValidator:
    """Validates and sanitizes user inputs."""

    @staticmethod
    def validate_email(email: str) -> bool:
        """Validate email format.

        Args:
            email: Email address to validate

        Returns:
            True if valid email format, False otherwise
        """
        if not email or '@' not in email:
            return False

        # Simple validation (use proper library in production)
        local, domain = email.rsplit('@', 1)

        if not local or not domain:
            return False

        if '.' not in domain:
            return False

        return True

    @staticmethod
    def safe_divide(numerator: float, denominator: float) -> Optional[float]:
        """Safely divide two numbers with error handling.

        Args:
            numerator: Number to divide
            denominator: Number to divide by

        Returns:
            Result of division, or None if division by zero
        """
        if denominator == 0:
            logger.warning("Attempted division by zero")
            return None

        return numerator / denominator


def process_user_data(
    user_id: int,
    data: List[str],
    max_items: int = 100
) -> Dict[str, Any]:
    """Process user data with proper validation and error handling.

    Args:
        user_id: User identifier
        data: List of data items to process
        max_items: Maximum number of items to process (default: 100)

    Returns:
        Dictionary containing processing results

    Raises:
        ValueError: If inputs are invalid
    """
    if not isinstance(user_id, int) or user_id <= 0:
        raise ValueError("Invalid user_id")

    if not isinstance(data, list):
        raise ValueError("Data must be a list")

    # Limit processing to prevent DoS
    items_to_process = data[:max_items]

    results = {
        'user_id': user_id,
        'processed_count': len(items_to_process),
        'timestamp': str(datetime.utcnow())
    }

    return results


def read_user_file(filename: str, base_dir: Path) -> str:
    """Safely read user file preventing path traversal.

    Args:
        filename: Name of file to read
        base_dir: Base directory for user files

    Returns:
        File contents

    Raises:
        ValueError: If filename contains path traversal attempt
        FileNotFoundError: If file doesn't exist
    """
    # Prevent path traversal
    if '..' in filename or filename.startswith('/'):
        raise ValueError("Invalid filename - path traversal detected")

    # Resolve to absolute path and verify it's within base_dir
    file_path = (base_dir / filename).resolve()

    if not str(file_path).startswith(str(base_dir.resolve())):
        raise ValueError("Invalid filename - outside base directory")

    # Use context manager for safe file handling
    with file_path.open('r') as f:
        return f.read()


# Example usage
if __name__ == "__main__":
    # Proper argument handling
    import argparse

    parser = argparse.ArgumentParser(description='User management example')
    parser.add_argument('--user-id', type=int, required=True, help='User ID')
    parser.add_argument('--action', choices=['get', 'validate'], required=True)

    args = parser.parse_args()

    # Use the validated arguments
    logger.info(f"Processing action '{args.action}' for user {args.user_id}")
