const express = require('express');
const cors = require('cors');
const mongoose = require('mongoose');
require('dotenv').config();
const app = express();
const port = process.env.PORT || 5000;
app.use(cors({
origin: 'http:
credentials: true
}));
app.use(express.json());
const uri = process.env.MONGO_URI || 'mongodb:
mongoose.connect(uri);
const connection = mongoose.connection;
connection.once('open', () => {
console.log("MongoDB database connection established successfully");
});
connection.on('error', (err) => {
console.error('MongoDB connection error:', err);
});
const questionsRouter = require('./routes/questions');
const usersRouter = require('./routes/users');
const classesRouter = require('./routes/classes');
app.use('/api/questions', questionsRouter);
app.use('/api/users', usersRouter);
app.use('/api/classes', classesRouter);
app.listen(port, () => {
console.log(`Server is running on port: ${port}`);
});