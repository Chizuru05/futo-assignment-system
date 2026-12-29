const express = require('express');
const router = express.Router();
const { authMiddleware, requireRole } = require('../middleware/auth');
const courseController = require('../controllers/course.controller');
const lecturerCourseController = require('../controllers/lecturerCourse.controller');
const studentEnrollmentController = require('../controllers/studentEnrollment.controller');

const adminOnly = requireRole(['admin']);
const lecturerOnly = requireRole(['lecturer']);
const studentOnly = requireRole(['student']);

router.use(authMiddleware);

// Course management
router.get('/courses/level', courseController.getCoursesByLevel);
router.get('/courses/all', courseController.getAllCourses);
router.post('/courses', adminOnly, courseController.createCourse);
router.post('/courses/bulk', adminOnly, courseController.bulkCreateCourses);
router.get('/courses/:id', courseController.getCourseById);
router.put('/courses/:id', adminOnly, courseController.updateCourse);
router.delete('/courses/:id', adminOnly, courseController.deleteCourse);

// Lecturer course registration
router.get('/lecturer/courses/available', lecturerOnly, lecturerCourseController.getAvailableCourses);
router.post('/lecturer/courses/register', lecturerOnly, lecturerCourseController.registerCourses);
router.get('/lecturer/my-courses', lecturerOnly, lecturerCourseController.getMyCourses);
router.get('/lecturer/courses/:courseId', lecturerOnly, lecturerCourseController.getCourseDetails);
router.put('/lecturer/courses/:courseId/status', lecturerOnly, lecturerCourseController.updateCourseStatus);
router.delete('/lecturer/unregister-course', lecturerOnly, lecturerCourseController.unregisterCourse);
router.delete('/lecturer/unregister-courses/bulk', lecturerOnly, lecturerCourseController.bulkUnregisterCourses);

// Lecturer student management
router.get('/lecturer/students', lecturerOnly, lecturerCourseController.getMyStudents);
router.get('/lecturer/student/:studentId', lecturerOnly, lecturerCourseController.getStudentDetails);

// Student course registration
router.get('/student/courses/available', studentEnrollmentController.getAvailableCourses);
router.post('/student/courses/register', studentOnly, studentEnrollmentController.registerCourses);
router.get('/student/my-courses', studentEnrollmentController.getMyCourses);
router.delete('/student/drop-course', studentOnly, studentEnrollmentController.dropCourse);

module.exports = router;