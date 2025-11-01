"""
This is a BAD example with multiple code quality, security, and best practice issues.
Use this file to test the code review workflow.
"""

import os
import sys
from subprocess import *

# Hard-coded credentials (SECURITY ISSUE)
API_KEY = "sk-1234567890abcdef"
DATABASE_PASSWORD = "admin123"
db_connection_string = "postgresql://admin:admin123@localhost/mydb"

# Bad function - too long, too complex, poor naming
def f(x,y,z):
    # Magic numbers
    if x > 100:
        # SQL Injection vulnerability
        query = "SELECT * FROM users WHERE id = " + str(x)
        # Execute without parameterization
        result = execute_sql(query)

    # No error handling
    file = open('/tmp/data.txt')
    data = file.read()
    # File not closed (resource leak)

    # Command injection vulnerability
    os.system("echo " + y)

    # Using eval (dangerous)
    result = eval(z)

    # No input validation
    return result

# Global variable (bad practice)
counter = 0

class MyClass:
    # No docstring
    def __init__(self):
        self.data = []

    # Method doing too much
    def process(self, user_input):
        global counter
        counter += 1

        # No type hints
        # XSS vulnerability - no output encoding
        html = "<div>" + user_input + "</div>"

        # Bare except (catches everything including KeyboardInterrupt)
        try:
            # Division by zero possible
            result = 10 / counter
        except:
            pass  # Silent failure

        # Password in plain text
        password = user_input

        # No sanitization
        self.data.append(user_input)

        return html

# Function with too many parameters
def complex_function(a, b, c, d, e, f, g, h):
    return a + b + c + d + e + f + g + h

# Dead code
def unused_function():
    pass

# Single letter variable names
a = 5
b = 10
c = a + b

# Nested loops (performance issue)
def slow_function(data):
    result = []
    for i in data:
        for j in data:
            for k in data:
                for l in data:
                    result.append(i + j + k + l)
    return result

# No input validation
def divide(x, y):
    return x / y  # Can raise ZeroDivisionError

# Mutable default argument
def append_to_list(item, my_list=[]):
    my_list.append(item)
    return my_list

# Path traversal vulnerability
def read_file(filename):
    with open('/var/www/uploads/' + filename, 'r') as f:
        return f.read()

# Weak random for security
import random
def generate_token():
    return str(random.randint(1000, 9999))  # Not cryptographically secure

# Main execution
if __name__ == "__main__":
    # No argument validation
    user_input = sys.argv[1]

    obj = MyClass()
    print(obj.process(user_input))
