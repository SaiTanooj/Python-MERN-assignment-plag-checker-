module.exports = (io) => {
const { setIo } = require("../socket");
setIo(io);
io.on("connection", (socket) => {
console.log("🔌 socket connected:", socket.id);
socket.on("joinSession", (sessionId) => {
socket.join(sessionId);
console.log(`→ socket ${socket.id} joined session ${sessionId}`);
});
socket.on("leaveSession", (sessionId) => {
socket.leave(sessionId);
console.log(`← socket ${socket.id} left session ${sessionId}`);
});
socket.on("disconnect", () => {
console.log("❌ socket disconnected:", socket.id);
});
});
};