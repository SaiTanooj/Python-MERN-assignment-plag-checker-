const router = require('express').Router();
const Class = require('../models/class.model');
const User = require('../models/user.model');
const { auth, isTeacher } = require('../middleware/auth');
router.post('/create', auth, isTeacher, async (req, res) => {
try {
const { className, subject } = req.body;
if (!className || !subject) {
return res.status(400).json({ msg: "Please provide class name and subject." });
}
const existingClass = await Class.findOne({ teacher: req.user.id, isActive: true });
if (existingClass) {
return res.status(400).json({ msg: "You already have an active class. Please deactivate the current class first." });
}
const newClass = new Class({
className,
subject,
teacher: req.user.id
});
const savedClass = await newClass.save();
await User.findByIdAndUpdate(req.user.id, { classId: savedClass._id });
res.status(201).json({
message: 'Class created successfully',
class: {
id: savedClass._id,
className: savedClass.className,
subject: savedClass.subject,
classCode: savedClass.classCode,
teacher: savedClass.teacher
}
});
} catch (err) {
res.status(500).json({ error: err.message });
}
});
router.post('/join', auth, async (req, res) => {
try {
const { classCode } = req.body;
if (!classCode) {
return res.status(400).json({ msg: "Please provide class code." });
}
if (req.user.role !== 'student') {
return res.status(400).json({ msg: "Only students can join classes." });
}
const user = await User.findById(req.user.id);
if (user.classId) {
return res.status(400).json({ msg: "You are already in a class." });
}
const targetClass = await Class.findOne({ classCode: classCode.toUpperCase(), isActive: true });
if (!targetClass) {
return res.status(404).json({ msg: "Invalid class code or class is not active." });
}
targetClass.students.push(req.user.id);
await targetClass.save();
await User.findByIdAndUpdate(req.user.id, { classId: targetClass._id });
res.json({
message: 'Successfully joined class',
class: {
id: targetClass._id,
className: targetClass.className,
subject: targetClass.subject,
classCode: targetClass.classCode
}
});
} catch (err) {
res.status(500).json({ error: err.message });
}
});
router.get('/my-class', auth, async (req, res) => {
try {
const user = await User.findById(req.user.id).populate('classId');
if (!user.classId) {
return res.status(404).json({ msg: "You are not associated with any class." });
}
const classData = await Class.findById(user.classId._id)
.populate('teacher', 'username')
.populate('students', 'username')
.populate('teachingAssistants', 'username');
res.json({
class: {
id: classData._id,
className: classData.className,
subject: classData.subject,
classCode: classData.classCode,
teacher: classData.teacher,
students: classData.students,
studentCount: classData.students.length,
teachingAssistants: classData.teachingAssistants
}
});
} catch (err) {
res.status(500).json({ error: err.message });
}
});
router.get('/all', auth, isTeacher, async (req, res) => {
try {
const classes = await Class.find({ teacher: req.user.id })
.populate('students', 'username')
.populate('teachingAssistants', 'username')
.sort({ createdAt: -1 });
res.json(classes.map(cls => ({
id: cls._id,
className: cls.className,
subject: cls.subject,
classCode: cls.classCode,
studentCount: cls.students.length,
isActive: cls.isActive,
teachingAssistants: cls.teachingAssistants,
createdAt: cls.createdAt
})));
} catch (err) {
res.status(500).json({ error: err.message });
}
});
router.patch('/deactivate/:id', auth, isTeacher, async (req, res) => {
try {
const classId = req.params.id;
const targetClass = await Class.findOne({ _id: classId, teacher: req.user.id });
if (!targetClass) {
return res.status(404).json({ msg: "Class not found or you don't have permission to modify it." });
}
targetClass.isActive = false;
await targetClass.save();
await User.updateMany(
{ _id: { $in: targetClass.students } },
{ $unset: { classId: 1 } }
);
if (targetClass.teachingAssistants && targetClass.teachingAssistants.length > 0) {
await User.updateMany(
{ _id: { $in: targetClass.teachingAssistants } },
{ $unset: { classId: 1 } }
);
}
await User.findByIdAndUpdate(req.user.id, { $unset: { classId: 1 } });
res.json({ message: 'Class deactivated successfully' });
} catch (err) {
res.status(500).json({ error: err.message });
}
});
router.delete('/leave', auth, async (req, res) => {
try {
if (req.user.role !== 'student') {
return res.status(400).json({ msg: "Only students can leave classes." });
}
const user = await User.findById(req.user.id);
if (!user.classId) {
return res.status(400).json({ msg: "You are not in any class." });
}
await Class.findByIdAndUpdate(user.classId, {
$pull: { students: req.user.id }
});
await User.findByIdAndUpdate(req.user.id, { $unset: { classId: 1 } });
res.json({ message: 'Successfully left the class' });
} catch (err) {
res.status(500).json({ error: err.message });
}
});
router.post('/assign-ta', auth, isTeacher, async (req, res) => {
try {
const { username } = req.body;
if (!username) {
return res.status(400).json({ msg: 'Please provide TA\'s username.' });
}
const targetClass = await Class.findOne({ teacher: req.user.id, isActive: true });
if (!targetClass) {
return res.status(400).json({ msg: 'You do not have an active class.' });
}
const taUser = await User.findOne({ username: username.trim() });
if (!taUser) {
return res.status(404).json({ msg: 'TA user not found.' });
}
if (taUser.role !== 'ta') {
return res.status(400).json({ msg: 'The specified user is not a TA.' });
}
if (taUser.classId && taUser.classId.toString() !== targetClass._id.toString()) {
return res.status(400).json({ msg: 'This TA is already assigned to another class.' });
}
const alreadyIn = targetClass.teachingAssistants?.some(id => id.toString() === taUser._id.toString());
if (!alreadyIn) {
targetClass.teachingAssistants = targetClass.teachingAssistants || [];
targetClass.teachingAssistants.push(taUser._id);
await targetClass.save();
}
if (!taUser.classId) {
await User.findByIdAndUpdate(taUser._id, { classId: targetClass._id });
}
const populated = await Class.findById(targetClass._id)
.populate('teachingAssistants', 'username');
res.json({
message: 'TA assigned successfully',
teachingAssistants: populated.teachingAssistants
});
} catch (err) {
res.status(500).json({ error: err.message });
}
});
router.delete('/remove-ta/:taId', auth, isTeacher, async (req, res) => {
try {
const { taId } = req.params;
const targetClass = await Class.findOne({ teacher: req.user.id, isActive: true });
if (!targetClass) {
return res.status(400).json({ msg: 'You do not have an active class.' });
}
await Class.findByIdAndUpdate(targetClass._id, {
$pull: { teachingAssistants: taId }
});
const taUser = await User.findById(taId);
if (taUser && taUser.classId && taUser.classId.toString() === targetClass._id.toString()) {
await User.findByIdAndUpdate(taId, { $unset: { classId: 1 } });
}
const populated = await Class.findById(targetClass._id)
.populate('teachingAssistants', 'username');
res.json({
message: 'TA removed successfully',
teachingAssistants: populated?.teachingAssistants || []
});
} catch (err) {
res.status(500).json({ error: err.message });
}
});
module.exports = router;