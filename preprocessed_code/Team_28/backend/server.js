const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const path = require('path');
require('dotenv').config();
const authRoutes = require('./routes/auth');
const classRoutes = require('./routes/classes');
const questionRoutes = require('./routes/questions');
const errorHandler = require('./utils/errorHandler');
const app = express();
const PORT = process.env.PORT || 5000;
app.use(cors());
app.use(express.json({ limit: '10mb' }));
app.use(express.urlencoded({ extended: false, limit: '10mb' }));
mongoose.connect(process.env.MONGODB_URI || 'mongodb:
useNewUrlParser: true,
useUnifiedTopology: true,
})
.then(() => console.log('MongoDB connected'))
.catch(err => console.log('MongoDB connection error:', err));
app.use('/api/auth', authRoutes);
app.use('/api/classes', classRoutes);
app.use('/api/questions', questionRoutes);
app.use(errorHandler);
const server = app.listen(PORT, () => {
console.log(`Server running on port ${PORT}`);
});