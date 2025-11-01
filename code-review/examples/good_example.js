/**
 * GOOD JavaScript Example - Demonstrates best practices
 *
 * This module shows proper security, error handling, and code quality practices
 * for modern JavaScript/Node.js applications.
 */

'use strict';

const crypto = require('crypto');
const { promisify } = require('util');
const fs = require('fs').promises;
const path = require('path');

// Use environment variables for secrets
const API_KEY = process.env.API_KEY;
const DATABASE_URL = process.env.DATABASE_URL;

// Constants
const MAX_USERNAME_LENGTH = 50;
const TOKEN_BYTES = 32;
const REQUEST_TIMEOUT_MS = 5000;

/**
 * User class representing a user entity
 */
class User {
    /**
     * @param {number} id - User ID
     * @param {string} username - Username
     * @param {string} email - User email
     */
    constructor(id, username, email) {
        this.id = id;
        this.username = username;
        this.email = email;
    }
}

/**
 * UserManager class with proper security and error handling
 */
class UserManager {
    /**
     * @param {Object} dbConnection - Database connection object
     */
    constructor(dbConnection) {
        this._db = dbConnection;
    }

    /**
     * Get user by ID using parameterized query
     * @param {number} userId - User ID to retrieve
     * @returns {Promise<User|null>} User object or null if not found
     * @throws {Error} If database operation fails
     */
    async getUserById(userId) {
        // Input validation
        if (!Number.isInteger(userId) || userId <= 0) {
            throw new Error('Invalid user ID');
        }

        try {
            // Parameterized query prevents SQL injection
            const query = 'SELECT * FROM users WHERE id = ?';
            const result = await this._db.execute(query, [userId]);

            if (result.length === 0) {
                return null;
            }

            return new User(
                result[0].id,
                result[0].username,
                result[0].email
            );
        } catch (error) {
            console.error(`Failed to retrieve user ${userId}:`, error.message);
            throw new Error('Database operation failed');
        }
    }

    /**
     * Validate username format
     * @param {string} username - Username to validate
     * @returns {boolean} True if valid
     */
    validateUsername(username) {
        if (typeof username !== 'string' || !username) {
            return false;
        }

        if (username.length > MAX_USERNAME_LENGTH) {
            return false;
        }

        // Only allow alphanumeric and underscore
        return /^[a-zA-Z0-9_]+$/.test(username);
    }

    /**
     * Sanitize HTML output to prevent XSS
     * @param {string} text - Text to sanitize
     * @returns {string} Sanitized text
     */
    sanitizeHtml(text) {
        const map = {
            '&': '&amp;',
            '<': '&lt;',
            '>': '&gt;',
            '"': '&quot;',
            "'": '&#x27;',
            '/': '&#x2F;'
        };

        return text.replace(/[&<>"'/]/g, char => map[char]);
    }

    /**
     * Generate cryptographically secure random token
     * @returns {Promise<string>} Secure random token
     */
    async generateSecureToken() {
        return new Promise((resolve, reject) => {
            crypto.randomBytes(TOKEN_BYTES, (err, buffer) => {
                if (err) {
                    reject(err);
                } else {
                    resolve(buffer.toString('hex'));
                }
            });
        });
    }
}

/**
 * Input validation utilities
 */
class InputValidator {
    /**
     * Validate email format
     * @param {string} email - Email to validate
     * @returns {boolean} True if valid
     */
    static validateEmail(email) {
        if (typeof email !== 'string' || !email) {
            return false;
        }

        // RFC 5322 simplified regex
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return emailRegex.test(email);
    }

    /**
     * Safely divide two numbers
     * @param {number} numerator
     * @param {number} denominator
     * @returns {number|null} Result or null if invalid
     */
    static safeDivide(numerator, denominator) {
        if (denominator === 0) {
            console.warn('Division by zero attempted');
            return null;
        }

        if (!Number.isFinite(numerator) || !Number.isFinite(denominator)) {
            return null;
        }

        return numerator / denominator;
    }
}

/**
 * Fetch data with proper async/await and error handling
 * @param {number} userId - User ID
 * @returns {Promise<Object>} User data with posts and comments
 */
async function fetchUserData(userId) {
    try {
        const user = await db.getUser(userId);
        const posts = await db.getPosts(user.id);
        const comments = await db.getComments(posts[0].id);

        return {
            user,
            posts,
            comments
        };
    } catch (error) {
        console.error('Failed to fetch user data:', error);
        throw error;
    }
}

/**
 * Safe API call with timeout and error handling
 * @param {string} url - URL to fetch
 * @returns {Promise<Object>} Response data
 */
async function apiCall(url) {
    const controller = new AbortController();
    const timeout = setTimeout(() => {
        controller.abort();
    }, REQUEST_TIMEOUT_MS);

    try {
        const response = await fetch(url, {
            signal: controller.signal,
            headers: {
                'Authorization': `Bearer ${API_KEY}`
            }
        });

        if (!response.ok) {
            throw new Error(`HTTP ${response.status}: ${response.statusText}`);
        }

        return await response.json();
    } catch (error) {
        if (error.name === 'AbortError') {
            throw new Error('Request timeout');
        }
        throw error;
    } finally {
        clearTimeout(timeout);
    }
}

/**
 * Safely read file preventing path traversal
 * @param {string} filename - File to read
 * @param {string} baseDir - Base directory
 * @returns {Promise<string>} File contents
 */
async function readUserFile(filename, baseDir) {
    // Prevent path traversal
    if (filename.includes('..') || path.isAbsolute(filename)) {
        throw new Error('Invalid filename - path traversal detected');
    }

    const filePath = path.join(baseDir, filename);
    const resolvedPath = path.resolve(filePath);
    const resolvedBase = path.resolve(baseDir);

    // Ensure file is within base directory
    if (!resolvedPath.startsWith(resolvedBase)) {
        throw new Error('Invalid filename - outside base directory');
    }

    try {
        return await fs.readFile(resolvedPath, 'utf8');
    } catch (error) {
        console.error(`Failed to read file ${filename}:`, error.message);
        throw new Error('File read failed');
    }
}

/**
 * Express middleware with CSRF protection
 */
function csrfProtection(req, res, next) {
    const token = req.headers['x-csrf-token'];

    if (!token || !validateCsrfToken(token, req.session)) {
        return res.status(403).json({ error: 'Invalid CSRF token' });
    }

    next();
}

/**
 * Express middleware with authentication
 */
function authenticate(req, res, next) {
    const token = req.headers.authorization?.split(' ')[1];

    if (!token) {
        return res.status(401).json({ error: 'Authentication required' });
    }

    try {
        const decoded = verifyToken(token);
        req.user = decoded;
        next();
    } catch (error) {
        return res.status(401).json({ error: 'Invalid token' });
    }
}

/**
 * Rate limiting middleware
 */
const rateLimit = require('express-rate-limit');

const limiter = rateLimit({
    windowMs: 15 * 60 * 1000, // 15 minutes
    max: 100, // limit each IP to 100 requests per windowMs
    message: 'Too many requests from this IP'
});

/**
 * Proper CORS configuration
 */
const cors = require('cors');

const corsOptions = {
    origin: process.env.ALLOWED_ORIGINS?.split(',') || [],
    methods: ['GET', 'POST', 'PUT', 'DELETE'],
    allowedHeaders: ['Content-Type', 'Authorization'],
    credentials: true
};

/**
 * Safe object merge preventing prototype pollution
 * @param {Object} target
 * @param {Object} source
 * @returns {Object} Merged object
 */
function safeMerge(target, source) {
    const result = { ...target };

    for (const key of Object.keys(source)) {
        // Prevent prototype pollution
        if (key === '__proto__' || key === 'constructor' || key === 'prototype') {
            continue;
        }
        result[key] = source[key];
    }

    return result;
}

/**
 * File upload with validation
 */
async function handleFileUpload(req, res) {
    const file = req.files?.upload;

    if (!file) {
        return res.status(400).json({ error: 'No file uploaded' });
    }

    // Validate file type
    const allowedTypes = ['image/jpeg', 'image/png', 'image/gif'];
    if (!allowedTypes.includes(file.mimetype)) {
        return res.status(400).json({ error: 'Invalid file type' });
    }

    // Validate file size (5MB max)
    const maxSize = 5 * 1024 * 1024;
    if (file.size > maxSize) {
        return res.status(400).json({ error: 'File too large' });
    }

    // Generate safe filename
    const ext = path.extname(file.name);
    const safeFilename = crypto.randomBytes(16).toString('hex') + ext;
    const uploadPath = path.join('/uploads', safeFilename);

    try {
        await file.mv(uploadPath);
        res.json({ filename: safeFilename });
    } catch (error) {
        console.error('Upload failed:', error);
        res.status(500).json({ error: 'Upload failed' });
    }
}

// Export modules properly
module.exports = {
    User,
    UserManager,
    InputValidator,
    fetchUserData,
    apiCall,
    readUserFile,
    csrfProtection,
    authenticate,
    limiter,
    corsOptions
};
