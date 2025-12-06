const express = require('express');
const cors = require('cors');
const cookieParser = require('cookie-parser');
const connectDB = require('./config/db');
const authRoutes = require('./routes/auth.routes');
const userRoutes = require('./routes/user.routes');
const app = express();
connectDB();
const corsOptions = {
origin: true,
credentials: true,
optionsSuccessStatus: 200
};
app.use(cors(corsOptions));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cookieParser());
app.get('/', (req, res) => {
res.json({
message: 'Welcome to Vidya Vichar API',
version: '1.0.0',
endpoints: {
auth: '/api/auth',
users: '/api/users'
}
});
});
app.use('/api/auth', authRoutes);
app.use('/api/users', userRoutes);
app.use('*', (req, res) => {
res.status(404).json({
success: false,
message: 'Route not found'
});
});
app.use((err, req, res, next) => {
console.error(err.stack);
if (err.name === 'ValidationError') {
const errors = Object.values(err.errors).map(e => e.message);
return res.status(400).json({
success: false,
message: 'Validation Error',
errors
});
}
if (err.code === 11000) {
return res.status(400).json({
success: false,
message: 'Duplicate field value entered'
});
}
if (err.name === 'JsonWebTokenError') {
return res.status(401).json({
success: false,
message: 'Invalid token'
});
}
if (err.name === 'TokenExpiredError') {
return res.status(401).json({
success: false,
message: 'Token expired'
});
}
res.status(500).json({
success: false,
message: 'Something went wrong!',
error: process.env.NODE_ENV === 'development' ? err.message : 'Internal server error'
});
});
module.exports = app;