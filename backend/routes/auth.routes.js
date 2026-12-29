const express = require('express');
const router = express.Router();
const authController = require('../controllers/auth.controller');
const lecturerApplicationController = require('../controllers/lecturerApplication.controller');
const { authMiddleware } = require('../middleware/auth');

// Public registration creates students only
const studentOnly = (req, res, next) => {
    if (req.body?.role !== 'student') {
        return res.status(403).json({ success: false, message: 'Only students can register here' });
    }
    next();
};

// Public routes
router.post('/register', studentOnly, authController.register);
router.post('/verify-otp', authController.verifyOTP);
router.post('/resend-otp', authController.resendOTP);
router.post('/login', authController.login);
router.post('/lecturer-apply', lecturerApplicationController.applyLecturer);

// Protected routes
router.post('/logout', authController.logout);
router.get('/me', authMiddleware, authController.getCurrentUser);

module.exports = router;