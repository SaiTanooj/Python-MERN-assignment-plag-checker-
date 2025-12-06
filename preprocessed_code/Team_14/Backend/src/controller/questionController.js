import Question from "../models/questionsModel.js";
async function getQuestionsByCourseAndInstructor(courseName, instructorEmail) {
try {
const pipeline = [
{
$match: {
courseName: courseName,
instructorEmail: instructorEmail
}
},
{
$lookup: {
from: 'users',
localField: 'askedByEmail',
foreignField: 'email',
as: 'askerDetails'
}
},
{
$unwind: '$askerDetails'
},
{
$project: {
questionId: '$_id',
question: 1,
questionAskedByName: '$askerDetails.userName',
questionAnswered: 1,
isLive: 1,
courseName: 1,
createdAt: 1,
answeredAt: 1
}
},
{
$sort: {
createdAt: 1
}
}
];
const questions = await Question.aggregate(pipeline);
return questions;
} catch (error) {
console.error("Error fetching questions:", error);
throw new Error(`Could not retrieve question list. Details: ${error.message}`);
}
}
async function getTACourseQuestions(courseName, taEmail) {
try {
const instructorEmails = ['sai@example.com', 'john@example.com' ];
const pipeline = [
{
$match: {
courseName: courseName,
instructorEmail: { $in: ["sai@example.com"] },
isLive: false
}
},
{
$lookup: {
from: 'users',
localField: 'askedByEmail',
foreignField: 'email',
as: 'askerDetails'
}
},
{
$unwind: '$askerDetails'
},
{
$project: {
questionId: '$_id',
question: 1,
questionAskedByName: '$askerDetails.userName',
questionAnswered: 1,
isLive: 1,
courseName: 1,
createdAt: 1
}
},
{
$sort: {
createdAt: 1
}
}
];
const questions = await Question.aggregate(pipeline);
return questions;
} catch (error) {
console.error("Error fetching TA questions:", error);
throw new Error(`Could not retrieve TA question list. Details: ${error.message}`);
}
}
async function createNewQuestion(questionData) {
try {
const newQuestion = await Question.create({
question: questionData.question,
askedByEmail: questionData.askedByEmail,
courseName: questionData.courseName,
instructorEmail: questionData.instructorEmail,
questionAnswered: false,
isLive: true,
});
return newQuestion;
} catch (error) {
console.error("Error creating new question:", error);
throw new Error(`Could not submit question. Details: ${error.message}`);
}
}
async function markQuestionAsAnswered(questionId) {
console.log("markQuestionAsAnswered received questionId:", questionId);
try {
const updatedQuestion = await Question.findOneAndUpdate(
{ _id: questionId },
{
$set: {
questionAnswered: true,
answeredAt: new Date()
}
},
{ new: true }
);
if (!updatedQuestion) {
throw new Error(`Question with ID ${questionId} not found.`);
}
return updatedQuestion;
} catch (error) {
console.error(`Error marking question ${questionId} as answered:`, error);
throw new Error(`Could not mark question as answered. Details: ${error.message}`);
}
}
export async function clearAnswered(courseName, instructorEmail) {
if (!courseName || !instructorEmail) {
throw new Error("courseName and instructorEmail are required.");
}
try {
const result = await Question.deleteMany({
courseName: courseName,
instructorEmail: instructorEmail,
questionAnswered: true
});
return result;
} catch (error) {
throw new Error("Server error: " + error.message);
}
}
export { getQuestionsByCourseAndInstructor, getTACourseQuestions, createNewQuestion, markQuestionAsAnswered};