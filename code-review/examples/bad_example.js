// BAD JavaScript Example - Multiple issues to catch in review

// No strict mode
// No proper imports/exports

// Hard-coded secrets
const API_KEY = 'sk-1234567890abcdef';
const PASSWORD = 'admin123';

// Using var instead of const/let
var globalCounter = 0;

// No input validation, SQL injection vulnerability
function getUser(userId) {
    // String concatenation in SQL
    var query = "SELECT * FROM users WHERE id = " + userId;

    // No error handling
    var result = db.execute(query);
    return result;
}

// XSS vulnerability - no output encoding
function displayUserName(name) {
    document.getElementById('user').innerHTML = name;  // Dangerous!
}

// No parameter validation
function divide(a, b) {
    return a / b;  // Can return Infinity or NaN
}

// Using == instead of ===
function checkValue(val) {
    if (val == null) {  // Should use ===
        return false;
    }
    return true;
}

// Callback hell - should use async/await
function fetchData(id, callback) {
    db.getUser(id, function(user) {
        db.getPosts(user.id, function(posts) {
            db.getComments(posts[0].id, function(comments) {
                callback(comments);
            });
        });
    });
}

// No error handling in promise
function loadUser(id) {
    return fetch('/api/users/' + id)
        .then(res => res.json());
    // No .catch()!
}

// Mutable object as default parameter
function addItem(item, list = []) {
    list.push(item);
    return list;
}

// eval usage (dangerous)
function calculate(expression) {
    return eval(expression);  // Never use eval!
}

// No input sanitization
function createUrl(userInput) {
    return 'https://example.com/search?q=' + userInput;  // No encoding
}

// Weak random for security
function generateToken() {
    return Math.random().toString(36);  // Not cryptographically secure
}

// CSRF vulnerability - no token
function deleteAccount() {
    fetch('/api/account/delete', {
        method: 'DELETE'
    });
    // No CSRF token!
}

// Memory leak - event listener not removed
function setupButton() {
    var button = document.getElementById('btn');
    button.addEventListener('click', function() {
        // Large closure
        var bigData = new Array(1000000).fill('data');
        console.log(bigData);
    });
}

// No type checking
function processUser(user) {
    return user.name.toUpperCase();  // Will crash if user or name is undefined
}

// Synchronous file operation (blocks)
function readConfig() {
    return fs.readFileSync('/etc/config.json');
}

// No rate limiting
function handleRequest(req, res) {
    // Process every request without limits
    processExpensiveOperation();
    res.send('OK');
}

// Credentials in code
const dbConfig = {
    host: 'localhost',
    user: 'admin',
    password: 'admin123',  // Hard-coded!
    database: 'myapp'
};

// Command injection vulnerability
function runCommand(userInput) {
    const { exec } = require('child_process');
    exec('ls ' + userInput);  // Dangerous!
}

// No CORS configuration
app.use(function(req, res, next) {
    res.header('Access-Control-Allow-Origin', '*');  // Too permissive!
    next();
});

// Prototype pollution vulnerability
function merge(target, source) {
    for (let key in source) {
        target[key] = source[key];  // Can modify __proto__
    }
    return target;
}

// No authentication check
app.get('/admin/users', function(req, res) {
    // No auth check!
    res.json(getAllUsers());
});

// Sensitive data in logs
function login(username, password) {
    console.log('Login attempt:', username, password);  // Logging password!
    // ... auth logic
}

// No timeout on request
function apiCall(url) {
    return axios.get(url);  // No timeout - can hang forever
}

// Using innerHTML with user data
function showMessage(msg) {
    document.getElementById('msg').innerHTML = msg;  // XSS vulnerability
}

// No validation on file upload
app.post('/upload', function(req, res) {
    const file = req.files.upload;
    file.mv('/uploads/' + file.name);  // No validation!
});
