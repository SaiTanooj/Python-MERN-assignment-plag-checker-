import express from "express";
import {createNewQuestion, getQuestionsByCourseAndInstructor,
getTACourseQuestions,
markQuestionAsAnswered, clearAnswered
} from "../controller/questionController.js";
const router = express.Router();
router.get("/instructor", async (req, res) => {
const { courseName, instructorEmail } = req.query;
try {
const questions = await getQuestionsByCourseAndInstructor(courseName, instructorEmail);
res.json(questions);
} catch (error) {
res.status(500).json({ message: error.message });
}
});
router.get("/ta", async (req, res) => {
const { courseName, taEmail } = req.query;
try {
const questions = await getTACourseQuestions(courseName, taEmail);
res.json(questions);
} catch (error) {
res.status(500).json({ message: error.message });
}
});
router.post("/", async (req, res) => {
const questionData  = req.body;
try {
const newQuestion = await createNewQuestion(questionData);
res.status(201).json(newQuestion);
} catch (error) {
res.status(500).json({ message: error.message });
}
});
router.patch("/:id/answered", async (req, res) => {
const { id } = req.params;
try {
const updatedQuestion = await markQuestionAsAnswered(id);
res.status(200).json(updatedQuestion);
} catch (error) {
res.status(500).json({ message: error.message });
}
});
router.delete("/answered", async (req, res) => {
const { courseName, instructorEmail } = req.query;
try {
const result = await clearAnswered(courseName, instructorEmail);
res.json(result);
} catch (error) {
res.status(500).json({ message: error.message });
}
});
export default router;