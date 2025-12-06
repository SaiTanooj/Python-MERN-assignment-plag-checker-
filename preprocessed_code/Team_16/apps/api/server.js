import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import http from "http";
import { Server } from "socket.io";
import cookieParser from "cookie-parser";
import jwt from "jsonwebtoken";
import connectDB from "./config/db.js";
import questionsRouter from "./routes/questions.js";
import roomsRouter from "./routes/rooms.js";
import authRouter from "./routes/auth.js";
import { protect } from "./middleware/auth.js";
dotenv.config();
const app = express();
app.use(cors({ origin: "http:
app.use(express.json());
app.use(cookieParser());
const PORT = process.env.PORT || 3001;
const MONGODB_URI =
process.env.MONGODB_URI || "mongodb:
await connectDB(MONGODB_URI);
app.use("/api/questions", protect, questionsRouter);
app.use("/api/rooms", protect, roomsRouter);
app.use("/api/auth", authRouter);
app.get("/", (req, res) => res.send("VidyaVichar API running"));
const server = http.createServer(app);
const io = new Server(server, {
cors: {
origin: "http:
methods: ["GET", "POST"],
credentials: true,
},
});
app.set("io", io);
io.use(async (socket, next) => {
try {
console.log(socket.handshake.auth);
const token = socket.handshake.auth.token;
if (!token) {
return next(new Error("Authentication error"));
}
const decoded = jwt.verify(token, process.env.JWT_SECRET || "secret");
const User = (await import("./models/User.js")).default;
const user = await User.findById(decoded.id).select("-password");
if (!user) {
return next(new Error("Authentication error"));
}
socket.user = user;
next();
} catch (error) {
next(new Error("Authentication error"));
}
});
io.on("connection", (socket) => {
console.log("Client connected:", socket.id, "User:", socket.user.username);
socket.on("postQuestion", async (data) => {
try {
if (socket.user.role !== "student") {
socket.emit("error", { message: "Only students can post questions" });
return;
}
const { roomId, question } = data;
if (!roomId || !question || !question.trim()) {
socket.emit("error", { message: "Room ID and question are required" });
return;
}
const Room = (await import("./models/Room.js")).default;
const room = await Room.findOne({ roomId });
if (!room) {
socket.emit("error", { message: "Room not found" });
return;
}
const Question = (await import("./models/Question.js")).default;
const existing = await Question.findOne({
text: question.trim(),
roomId,
});
if (existing) {
socket.emit("error", { message: "Duplicate question in this room" });
return;
}
const newQuestion = new Question({
roomId,
text: question.trim(),
author: socket.user.username,
});
await newQuestion.save();
io.emit("questionPosted", newQuestion);
} catch (error) {
console.error("Error posting question:", error);
socket.emit("error", { message: "Failed to post question" });
}
});
socket.on("manageQuestion", async (data) => {
if (socket.user.role !== "faculty") {
socket.emit("error", { message: "Only faculty can manage questions" });
return;
}
const { roomId, questionId, status, answer, priority } = data;
const Question = (await import("./models/Question.js")).default;
try {
const update = {};
if (status && ["answered", "rejected"].includes(status))
update.status = status;
if (answer !== undefined) update.answer = answer;
if (priority && ["important", "normal"].includes(priority))
update.priority = priority;
const question = await Question.findByIdAndUpdate(questionId, update, {
new: true,
});
if (question) {
io.emit("updateQuestion", question);
}
} catch (error) {
console.error("Error managing question:", error);
socket.emit("error", { message: "Failed to manage question" });
}
});
socket.on("disconnect", () => console.log("Client disconnected:", socket.id));
});
server.listen(PORT, () => console.log(`Server listening on ${PORT}`));