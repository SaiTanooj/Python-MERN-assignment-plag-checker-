require("dotenv").config();
const express = require("express");
const connectDB = require("./config/database");
const { configureCORS } = require("./middleware/cors");
const { errorHandler, notFound } = require("./middleware/errorHandler");
const {
apiRateLimit,
securityHeaders,
requestLogger,
} = require("./middleware/security");
const courseRoutes = require("./routes/courses");
const sessionRoutes = require("./routes/sessions");
const questionRoutes = require("./routes/questions");
const app = express();
connectDB();
app.set("trust proxy", 1);
app.use(securityHeaders);
if (process.env.NODE_ENV === "development") {
app.use(requestLogger);
}
app.use(configureCORS());
app.use(express.json({ limit: "10mb" }));
app.use(express.urlencoded({ extended: true, limit: "10mb" }));
app.use("/api/", apiRateLimit);
app.get("/health", (req, res) => {
res.status(200).json({
success: true,
message: "VidyaVichara API is running",
timestamp: new Date().toISOString(),
version: "1.0.0",
});
});
app.use("/api/courses", courseRoutes);
app.use("/api/sessions", sessionRoutes);
app.use("/api/questions", questionRoutes);
app.get("/", (req, res) => {
res.status(200).json({
success: true,
message: "Welcome to VidyaVichara API",
description:
"Classroom Q&A Sticky Board - Real-time question management for educational environments",
version: "1.0.0",
endpoints: {
health: "/health",
courses: "/api/courses",
sessions: "/api/sessions",
questions: "/api/questions",
},
documentation: "See README.md for API documentation",
});
});
app.use(notFound);
app.use(errorHandler);
const PORT = process.env.PORT || 5000;
const server = app.listen(PORT, () => {
console.log(`
🚀 VidyaVichara API Server is running!
📍 Environment: ${process.env.NODE_ENV || "development"}
🌐 URL: http:
📊 Health Check: http:
📚 API Base: http:
`);
});
process.on("unhandledRejection", (err, promise) => {
console.error("Unhandled Promise Rejection:", err.message);
server.close(() => {
process.exit(1);
});
});
process.on("uncaughtException", (err) => {
console.error("Uncaught Exception:", err.message);
console.error(err.stack);
process.exit(1);
});
process.on("SIGTERM", () => {
console.log("SIGTERM received. Shutting down gracefully...");
server.close(() => {
console.log("Process terminated");
});
});
module.exports = app;