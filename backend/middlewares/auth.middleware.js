const jwt = require('jsonwebtoken');

// In production, ALWAYS load this from your .env file
const JWT_SECRET = process.env.JWT_SECRET || 'your_super_secret_jwt_key_here';

const authenticateToken = (req, res, next) => {
    // Expected header format: "Authorization: Bearer <TOKEN>"
    const authHeader = req.headers['authorization'];
    const token = authHeader && authHeader.split(' ')[1];

    if (!token) {
        return res.status(401).json({ message: 'Access Denied: No token provided' });
    }

    jwt.verify(token, JWT_SECRET, (err, decodedUser) => {
        if (err) {
            // 403 Forbidden means the token is either expired or tampered with
            return res.status(403).json({ message: 'Invalid or expired token' });
        }
        
        // Attach the decoded user information to the request for downstream use
        req.user = decodedUser;
        next();
    });
};

module.exports = authenticateToken;