import CourseMapping from "../models/courseMappingModel.js";
async function uploadInstructorMapping(courseName, instructorEmail) {
try {
const result = await CourseMapping.findOneAndUpdate(
{ courseName: courseName },
{
$addToSet: { instructorEmail: instructorEmail }
},
{
new: true,
upsert: true,
runValidators: true,
}
);
return {
courseName: result.courseName,
status: result ? 'Updated/Created' : 'Failed'
};
} catch (error) {
console.error(`Error processing course mapping for ${courseName}:`, error);
throw new Error(`Failed to upload instructor mapping: ${error.message}`);
}
}
async function uploadTAMapping(courseName, taEmail) {
try {
const result = await CourseMapping.findOneAndUpdate(
{ courseName: courseName },
{
$addToSet: { taEmail: taEmail }
},
{
new: true,
upsert: true,
runValidators: true,
}
);
return {
courseName: result.courseName,
status: result ? 'Updated/Created' : 'Failed'
};
} catch (error) {
console.error(`Error processing TA mapping for ${courseName}:`, error);
throw new Error(`Failed to upload TA mapping: ${error.message}`);
}
}
async function uploadStudentMapping(courseName, studentEmail) {
try {
const result = await CourseMapping.findOneAndUpdate(
{ courseName: courseName },
{
$addToSet: { studentEmail: studentEmail }
},
{
new: true,
upsert: true,
runValidators: true,
}
);
return {
courseName: result.courseName,
status: result ? 'Updated/Created' : 'Failed'
};
} catch (error) {
console.error(`Error processing student mapping for ${courseName}:`, error);
throw new Error(`Failed to upload student mapping: ${error.message}`);
}
}
export default {
uploadInstructorMapping,
uploadTAMapping,
uploadStudentMapping
};