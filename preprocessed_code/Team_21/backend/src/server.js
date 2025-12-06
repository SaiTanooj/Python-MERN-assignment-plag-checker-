const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const dotenv = require('dotenv');
const cookieParser = require('cookie-parser');
const authRoutes = require('./routes/auth');
const questionRoutes = require('./routes/questions');
const lectureRoutes = require('./routes/lecture');
const { initSocket } = require('./socket');
dotenv.config();
const app = express();
app.use(express.json());
app.use(cookieParser());
app.use(cors({
origin: 'http:
credentials: true,
}));
app.use('/auth', authRoutes);
app.use('/api/questions', questionRoutes);
app.use('/api/lecture', lectureRoutes);
app.get('/', (req, res) => {
res.send('VidyaVichar backend running...');
});
const MONGO_URI = process.env.MONGO_URI || 'mongodb:
mongoose.connect(MONGO_URI, { useNewUrlParser: true, useUnifiedTopology: true })
.then(() => console.log('✅ MongoDB connected'))
.catch(err => console.error('❌ MongoDB connection error:', err));
const PORT = process.env.PORT || 5000;
const server = app.listen(PORT, () => {
console.log(`🚀 Server running on port ${PORT}`);
});
initSocket(server);