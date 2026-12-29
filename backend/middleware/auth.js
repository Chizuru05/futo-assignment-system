const jwt = require('jsonwebtoken');
const User = require('../models/User');

// Stop the server at startup if the secret is missing
if (!process.env.JWT_SECRET) {
    throw new Error('JWT_SECRET is not set');
}

const authMiddleware = async (req, res, next) => {
    try {
        const token = req.header('Authorization')?.replace('Bearer ', '');

        if (!token) {
            return res.status(401).json({ success: false, message: 'No token provided. Please login.' });
        }

        const decoded = jwt.verify(token, process.env.JWT_SECRET);
        const user = await User.findById(decoded.id).select('-password');

        if (!user) {
            return res.status(401).json({ success: false, message: 'User not found. Please login again.' });
        }

        if (decoded.role && user.role !== decoded.role) {
            return res.status(403).json({ success: false, message: 'Role mismatch. Please login again.' });
        }

        req.user = user;
        req.token = token;
        next();
    } catch (error) {
        console.error('Auth error:', error.message);

        let message = 'Authentication failed. Please login.';
        if (error.name === 'JsonWebTokenError') message = 'Invalid token. Please login again.';
        if (error.name === 'TokenExpiredError') message = 'Token expired. Please login again.';

        res.status(401).json({ success: false, message });
    }
};

const requireRole = (roles) => (req, res, next) => {
    if (!req.user) {
        return res.status(401).json({ success: false, message: 'Authentication required' });
    }
    if (!roles.includes(req.user.role)) {
        return res.status(403).json({ success: false, message: `Access denied. ${roles.join(' or ')} role required.` });
    }
    next();
};

module.exports = { authMiddleware, requireRole };