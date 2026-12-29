const express = require('express');
const router = express.Router();
const settingsController = require('../controllers/settings.controller');
const { authMiddleware, requireRole } = require('../middleware/auth');

router.get('/', authMiddleware, settingsController.getSettings);
router.put('/', authMiddleware, requireRole(['admin']), settingsController.updateSettings);

module.exports = router;