import express from 'express';
import courseController from '../controller/courseMappingController.js';
const router = express.Router();
router.get('/student/:email', async (req, res) => {
try {
const { email } = req.params;
const courses = await courseController.getStudentCourses(email);
res.status(200).json(courses);
} catch (error) {
res.status(500).json({ message: error.message });
}
});
router.get('/instructor/:email', async (req, res) => {
try {
const { email } = req.params;
const courses = await courseController.getInstructorCourses(email);
res.status(200).json(courses);
} catch (error) {
res.status(500).json({ message: error.message });
}
});
router.get('/ta/:email', async (req, res) => {
try {
const { email } = req.params;
const courses = await courseController.getTACourses(email);
res.status(200).json(courses);
} catch (error) {
res.status(500).json({ message: error.message });
}
});
router.patch("/archive", async (req, res) => {
const { courseName, instructorEmail } = req.query;
try {
const updatedQuestion = await courseController.endLiveSession(instructorEmail, courseName);
res.status(200).json(updatedQuestion);
} catch (error) {
res.status(500).json({ message: error.message });
}
});
export default router;