import mongoose from 'mongoose';
const CourseMappingSchema = new mongoose.Schema({
courseName: {
type: String,
required: true,
unique: true
},
instructorEmail: {
type: [String],
},
taEmail: {
type: [String],
},
studentEmail: {
type: [String],
},
});
const coursemappings = mongoose.model("coursemappings", CourseMappingSchema);
export default coursemappings;