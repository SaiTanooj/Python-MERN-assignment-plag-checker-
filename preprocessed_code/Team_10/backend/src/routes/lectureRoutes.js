import express from 'express';
import { protect, authorize } from '../middleware/authMiddleware.js';
import { createLecture, changeLectureStatus , getLectures} from '../controller/lectureController.js';
const router = express.Router();
router.post('/', protect, authorize('teacher'), createLecture);
router.get('/', protect, getLectures);
router.patch('/:id/status', protect, authorize('teacher'), changeLectureStatus);
export default router;