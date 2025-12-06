const Question = require('../models/Question');
const mongoose = require('mongoose');
const createQuestion = (io) => async (req, res) => {
try {
const { text, author } = req.body;
if (!text || !author) {
return res.status(400).json({ message: "Text and author are required" });
}
const existingQuestion = await Question.findOne({
text: { $regex: new RegExp(`^${text.trim()}$`, 'i') }
});
if (existingQuestion) {
return res.status(409).json({ message: "This question has already been asked." });
}
const question = await Question.create({ text, author });
io.emit('newQuestion', question);
res.status(201).json(question);
} catch (err) {
res.status(500).json({ message: err.message });
}
};
const getQuestions = async (req, res) => {
try {
const { status, isImportant, author, sort = '-createdAt', isArchived } = req.query;
const filter = {};
if (isArchived !== undefined) {
filter.isArchived = isArchived === 'true';
} else {
filter.isArchived = false;
}
if (status && ['unanswered', 'answered'].includes(status)) {
filter.status = status;
}
if (isImportant !== undefined) {
filter.isImportant = isImportant === 'true';
}
if (author) {
filter.author = { $regex: author, $options: 'i' };
}
const allowedSortFields = ['createdAt', '-createdAt', 'updatedAt', '-updatedAt', 'author', '-author'];
const sortOption = allowedSortFields.includes(sort) ? sort : '-createdAt';
const questions = await Question.find(filter).sort(sortOption);
res.status(200).json({
message: "Questions retrieved successfully",
count: questions.length,
data: questions
});
} catch (err) {
console.error('ERROR fetching questions:', err);
res.status(500).json({ message: 'Server error while fetching questions.' });
}
};
const updateQuestion = (io) => async (req, res) => {
try {
const { id } = req.params;
const { status, isImportant } = req.body;
if (!mongoose.Types.ObjectId.isValid(id)) {
return res.status(400).json({ message: "Invalid id format" });
}
if (status && !['answered', 'unanswered'].includes(status)) {
return res.status(400).json({ message: "Invalid status value" });
}
const updateData = {};
if (status) updateData.status = status;
if (typeof isImportant === 'boolean') updateData.isImportant = isImportant;
if (Object.keys(updateData).length === 0) {
return res.status(400).json({ message: "Nothing to update" });
}
const question = await Question.findByIdAndUpdate(id, updateData, { new: true, runValidators: true });
if (!question) {
return res.status(404).json({ message: "Question not found" });
}
io.emit('questionUpdated', question);
res.status(200).json(question);
} catch (err) {
res.status(500).json({ message: err.message });
}
};
const clearBoard = (io) => async (req, res) => {
try {
await Question.updateMany({ isArchived: false }, { $set: { isArchived: true } });
io.emit('boardCleared');
res.status(200).json({ message: "All questions cleared" });
} catch (err) {
res.status(500).json({ message: err.message });
}
};
module.exports = {
createQuestion,
getQuestions,
updateQuestion,
clearBoard
};