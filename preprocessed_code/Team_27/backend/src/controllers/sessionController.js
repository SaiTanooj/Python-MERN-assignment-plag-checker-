const Session = require("../models/Session");
const Participant = require("../models/Participant");
const { getIo } = require("../socket");
exports.createSession = async (req, res) => {
try {
const { courseName } = req.body;
const isInstructor = (req.user.courses || []).some(c => c.courseName === courseName && c.isInstructor);
if (!isInstructor) return res.status(403).json({ message: "Only instructor can create session for this course" });
const existingActiveSession = await Session.findOne({
courseName: courseName,
status: "live"
});
if (existingActiveSession) {
return res.status(409).json({
message: "A live session already exists for this course. Please end the current session before creating a new one.",
existingSession: {
sessionId: existingActiveSession.sessionId,
createdBy: existingActiveSession.createdBy,
startAt: existingActiveSession.startAt
}
});
}
const session = new Session({
sessionId: `${courseName.replace(/\s+/g, "_")}_${Date.now()}`,
courseName,
createdBy: { id: req.user.id, name: req.user.name }
});
await session.save();
const io = getIo();
if (io) io.to(courseName).emit("session:created", session);
res.json(session);
} catch (err) {
res.status(500).json({ message: "Error creating session", error: err.message });
}
};
exports.endSession = async (req, res) => {
try {
const { sessionId } = req.params;
const session = await Session.findOne({ sessionId });
if (!session) return res.status(404).json({ message: "Session not found" });
const isInstructor = (req.user.courses || []).some(c => c.courseName === session.courseName && c.isInstructor);
if (!isInstructor) return res.status(403).json({ message: "Only instructor can end this session" });
session.status = "completed";
session.endAt = new Date();
await session.save();
const io = getIo();
if (io) io.to(sessionId).emit("session:ended", session);
res.json(session);
} catch (err) {
res.status(500).json({ message: "Error ending session", error: err.message });
}
};
exports.getMySessions = async (req, res) => {
try {
const courseNames = (req.user.courses || []).map(c => c.courseName);
const sessions = await Session.find({ courseName: { $in: courseNames } }).sort({ createdAt: -1 });
res.json(sessions);
} catch (err) {
res.status(500).json({ message: "Error fetching sessions", error: err.message });
}
};
exports.getActiveSession = async (req, res) => {
try {
const { courseName } = req.params;
const hasAccess = (req.user.courses || []).some(c => c.courseName === courseName && c.enrolled);
if (!hasAccess) {
return res.status(403).json({ message: "Not enrolled in this course" });
}
const activeSession = await Session.findOne({
courseName: courseName,
status: "live"
});
if (!activeSession) {
return res.status(404).json({ message: "No active session found for this course" });
}
res.json(activeSession);
} catch (err) {
res.status(500).json({ message: "Error fetching active session", error: err.message });
}
};