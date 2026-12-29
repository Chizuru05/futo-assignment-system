const express = require('express');
const router = express.Router();
const { authMiddleware, requireRole } = require('../middleware/auth');
const assignmentController = require('../controllers/assignment.controller');

const staffOnly = requireRole(['lecturer', 'admin']);

router.use(authMiddleware);

// Lecturer routes
router.post('/', staffOnly, assignmentController.createAssignment);
router.get('/lecturer', staffOnly, assignmentController.getLecturerAssignments);
router.get('/course/:courseCode', assignmentController.getCourseAssignments);
router.put('/:id', staffOnly, assignmentController.updateAssignment);
router.delete('/:id', staffOnly, assignmentController.deleteAssignment);

// Student routes
router.get('/all', assignmentController.getStudentAssignments);
router.get('/:id', assignmentController.getAssignmentById);

module.exports = router;