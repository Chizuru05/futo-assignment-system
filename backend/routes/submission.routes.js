const express = require('express');
const router = express.Router();
const { authMiddleware, requireRole } = require('../middleware/auth');
const upload = require('../middleware/upload');
const submissionController = require('../controllers/submission.controller');
const exportController = require('../controllers/export.controller');
const Submission = require('../models/Submission');
const Assignment = require('../models/Assignment');

const staffOnly = requireRole(['lecturer', 'admin']);

// Allow only the owner, the assignment's lecturer, or an admin
const canAccess = async (req, res, next) => {
    try {
        const id = req.params.submissionId || req.params.id;
        const submission = /^[0-9a-fA-F]{24}$/.test(id) ? await Submission.findById(id) : null;

        if (!submission) {
            return res.status(404).json({ success: false, message: 'Submission not found' });
        }

        if (req.user.role === 'admin') return next();
        if (req.user.role === 'student' && submission.studentId.toString() === req.user.id) return next();

        if (req.user.role === 'lecturer') {
            const assignment = await Assignment.findById(submission.assignmentId);
            if (assignment && assignment.lecturerId.toString() === req.user.id) return next();
        }

        res.status(403).json({ success: false, message: 'Access denied' });
    } catch (error) {
        console.error('Access check error:', error);
        res.status(500).json({ success: false, message: 'Server error' });
    }
};

router.use(authMiddleware);

// Routes without IDs come first
router.get('/my-submissions', submissionController.getMySubmissions);
router.get('/pending-count', staffOnly, submissionController.getPendingCount);
router.get('/lecturer/all', staffOnly, submissionController.getAllSubmissionsForLecturer);
router.get('/lecturer/export', staffOnly, exportController.exportCourseResults);

// Routes with IDs
router.get('/assignment/:assignmentId', staffOnly, submissionController.getAssignmentSubmissions);
router.get('/:submissionId/download/:fileIndex', canAccess, submissionController.downloadFile);
router.get('/:id', canAccess, submissionController.getSubmissionById);

router.post('/', requireRole(['student']), upload.array('files', 5), submissionController.submitAssignment);
router.put('/:submissionId/grade', staffOnly, submissionController.gradeSubmission);
router.post('/:submissionId/notify', staffOnly, canAccess, submissionController.resendNotification);

module.exports = router;