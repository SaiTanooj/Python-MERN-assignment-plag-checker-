import mongoose from 'mongoose';
import { z } from 'zod';
export const questionValidationSchema = z.object({
text: z.string().min(1, 'Question text is required').max(500, 'Question too long'),
sessionId: z.string().min(1, 'Session ID is required'),
course: z.string().min(1, 'Course is required').max(100, 'Course name too long')
});
export const questionUpdateSchema = z.object({
status: z.enum(['unanswered', 'answered', 'important'], 'Invalid status'),
isImportant: z.boolean().optional()
}).partial();
const questionSchema = new mongoose.Schema({
text: {
type: String,
required: true,
trim: true,
maxlength: 500
},
author: {
type: mongoose.Schema.Types.ObjectId,
ref: 'User',
required: true
},
sessionId: {
type: String,
required: true,
trim: true
},
course: {
type: String,
required: true,
trim: true,
maxlength: 100
},
status: {
type: String,
enum: ['unanswered', 'answered', 'important'],
default: 'unanswered'
},
isImportant: {
type: Boolean,
default: false
},
color: {
type: String,
enum: ['yellow', 'pink', 'blue', 'green', 'purple'],
default: 'yellow'
},
displayOrder: {
type: Number,
default: 0
},
lectureDate: {
type: Date,
default: Date.now
},
isActive: {
type: Boolean,
default: true
},
metadata: {
ipAddress: String,
userAgent: String
}
}, {
timestamps: true
});
questionSchema.index({ author: 1, sessionId: 1, text: 1 }, { unique: true });
questionSchema.index({ sessionId: 1, createdAt: -1 });
questionSchema.index({ status: 1, isImportant: -1 });
questionSchema.index({ course: 1, lectureDate: -1 });
questionSchema.index({ isActive: 1 });
questionSchema.pre(/^find/, function() {
this.populate('author', 'name email role');
});
export const Question = mongoose.model('Question', questionSchema);