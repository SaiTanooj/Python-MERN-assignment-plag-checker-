import mongoose from "mongoose";
const QuestionSchema = new mongoose.Schema({
question: {
type: String,
required: true,
},
askedByEmail: {
type: String,
required: true,
},
courseName: {
type: String,
required: true,
},
instructorEmail: {
type: String,
required: true,
},
questionAnswered: {
type: Boolean,
default: false,
},
isLive: {
type: Boolean,
default: false,
},
answeredAt: {
type: Date,
},
}, { timestamps: true });
const Questions = mongoose.model("questions", QuestionSchema);
export default Questions;