const mongoose = require('mongoose');
const questionSchema = new mongoose.Schema({
text: {
type: String,
required: true,
trim: true
},
author: {
type: String,
default: 'Anonymous Student'
},
classId: {
type: mongoose.Schema.Types.ObjectId,
ref: 'Class',
required: true
},
status: {
type: String,
enum: ['unanswered', 'answered', 'important', 'archived'],
default: 'unanswered'
},
color: {
type: String,
default: '#FFE135'
}
}, {
timestamps: true
});
questionSchema.index({ text: 1, classId: 1 }, { unique: true });
module.exports = mongoose.model('Question', questionSchema);