import CourseMapping from "../models/courseMappingModel.js";
import Question from "../models/questionsModel.js";
async function getStudentCourses(studentUserEmail) {
try {
const pipeline = [
{
$unwind: '$studentEmail'
},
{
$match: {
studentEmail: studentUserEmail
}
},
{
$lookup: {
from: 'users',
localField: 'instructorEmail',
foreignField: 'email',
as: 'instructorDetails'
}
},
{
$project: {
_id: 0,
courseName: 1,
instructorNames: {
$map: {
input: '$instructorDetails',
as: 'detail',
in: '$$detail.userName'
}
},
}
}
];
const courses = await CourseMapping.aggregate(pipeline);
return courses;
} catch (error) {
console.error("Error fetching student courses:", error);
throw new Error('Could not retrieve course information.');
}
}
async function getInstructorCourses(instructorUserEmail) {
try {
const pipeline = [
{
$match: {
instructorEmail: instructorUserEmail
}
},
{
$lookup: {
from: 'users',
localField: 'instructorEmail',
foreignField: 'email',
as: 'instructorDetails'
}
},
{
$project: {
_id: 0,
courseName: 1,
instructorNames: {
$map: {
input: '$instructorDetails',
as: 'detail',
in: '$$detail.userName'
}
},
}
}
];
const courses = await CourseMapping.aggregate(pipeline);
return courses;
} catch (error) {
console.error("Error fetching instructor courses:", error);
throw new Error(`Could not retrieve instructor course information. Details: ${error.message}`);
}
}
async function getTACourses(taUserEmail) {
try {
const pipeline = [
{
$match: {
taEmail: taUserEmail
}
},
{
$lookup: {
from: 'users',
localField: 'instructorEmail',
foreignField: 'email',
as: 'instructorDetails'
}
},
{
$project: {
_id: 0,
courseName: 1,
instructorNames: {
$map: {
input: '$instructorDetails',
as: 'detail',
in: '$$detail.userName'
}
},
}
}
];
const courses = await CourseMapping.aggregate(pipeline);
return courses;
} catch (error) {
console.error("Error fetching TA courses:", error);
throw new Error(`Could not retrieve TA course information. Details: ${error.message}`);
}
}
async function endLiveSession(instructorEmail, courseName) {
try {
const result = await Question.updateMany(
{
isLive: true,
instructorEmail: instructorEmail,
courseName: courseName
},
{ $set: { isLive: false } }
);
return result;
} catch (error) {
console.error("Error ending live session:", error);
throw new Error(`Could not update live questions. Details: ${error.message}`);
}
}
export default {
getStudentCourses,
getTACourses,
getInstructorCourses,
endLiveSession,
};