import express from 'express';
import { createServer } from 'http';
import { Server as SocketIOServer } from 'socket.io';
import cors from 'cors';
import helmet from 'helmet';
import rateLimit from 'express-rate-limit';
import dotenv from 'dotenv';
import connectDB from './utils/database.js';
import { errorHandler } from './middleware/validation.js';
import authRoutes from './api/auth.js';
import questionRoutes from './api/questions.js';
import sessionRoutes from './api/sessions.js';
dotenv.config();
const app = express();
const server = createServer(app);
const io = new SocketIOServer(server, {
cors: {
origin: process.env.FRONTEND_URL || "http:
methods: ["GET", "POST"]
}
});
app.set('io', io);
connectDB();
app.use(helmet({
contentSecurityPolicy: {
directives: {
defaultSrc: ["'self'"],
styleSrc: ["'self'", "'unsafe-inline'"],
scriptSrc: ["'self'"],
imgSrc: ["'self'", "data:", "https:"],
},
},
}));
app.use(cors({
origin: process.env.FRONTEND_URL || "http:
credentials: true
}));
const limiter = rateLimit({
windowMs: 15 * 60 * 1000,
max: 500,
message: {
error: 'Too many requests from this IP, please try again later.',
retryAfter: '15 minutes'
},
standardHeaders: true,
legacyHeaders: false,
skip: (req) => {
return req.path.startsWith('/socket.io/');
}
});
const authLimiter = rateLimit({
windowMs: 15 * 60 * 1000,
max: 50,
message: {
error: 'Too many authentication attempts, please try again later.',
retryAfter: '15 minutes'
},
standardHeaders: true,
legacyHeaders: false,
});
app.use('/api', limiter);
app.use('/api/auth', authLimiter);
app.use(express.json({ limit: '10mb' }));
app.use(express.urlencoded({ extended: true }));
app.set('trust proxy', 1);
app.use('/api/auth', authRoutes);
app.use('/api/questions', questionRoutes);
app.use('/api/sessions', sessionRoutes);
app.get('/api/health', (req, res) => {
res.json({
status: 'OK',
timestamp: new Date().toISOString(),
uptime: process.uptime()
});
});
app.use('/api/*', (req, res) => {
res.status(404).json({ error: 'API endpoint not found' });
});
io.on('connection', (socket) => {
console.log(`User connected: ${socket.id}`);
const token = socket.handshake.auth?.token || socket.handshake.headers?.authorization?.replace('Bearer ', '');
if (token) {
try {
console.log(`Authenticated user connected: ${socket.id}`);
} catch (error) {
console.log(`Unauthenticated connection: ${socket.id}`);
}
}
socket.on('joinSession', (sessionId) => {
socket.join(`session-${sessionId}`);
console.log(`Socket ${socket.id} joined session: ${sessionId}`);
socket.to(`session-${sessionId}`).emit('userJoined', {
message: 'A user joined the session'
});
});
socket.on('leaveSession', (sessionId) => {
socket.leave(`session-${sessionId}`);
console.log(`Socket ${socket.id} left session: ${sessionId}`);
});
socket.on('typing', (data) => {
socket.to(`session-${data.sessionId}`).emit('userTyping', {
userId: data.userId,
isTyping: data.isTyping
});
});
socket.on('disconnect', () => {
console.log(`User disconnected: ${socket.id}`);
});
socket.on('error', (error) => {
console.error('Socket.io error:', error);
});
});
app.use(errorHandler);
const PORT = process.env.PORT || 3001;
server.listen(PORT, () => {
console.log(`Server running on port ${PORT}`);
console.log(`Environment: ${process.env.NODE_ENV || 'development'}`);
});