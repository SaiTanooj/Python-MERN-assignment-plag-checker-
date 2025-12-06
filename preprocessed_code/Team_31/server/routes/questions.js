const express = require('express');
const router = express.Router();
const {
createQuestion,
getQuestions,
updateQuestion,
clearBoard
} = require('../controllers/questionsController');
module.exports = (io) => {
router.get('/', getQuestions);
router.post('/', createQuestion(io));
router.patch('/:id', updateQuestion(io));
router.delete('/', clearBoard(io));
return router;
};