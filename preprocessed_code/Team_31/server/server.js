require('dotenv').config();
const express = require('express');
const cors = require('cors');
const connectDB = require('./config/db.js');
const http = require('http');
const { Server } = require("socket.io");
connectDB();
const app = express();
const server = http.createServer(app);
const io = new Server(server, {
cors: {
origin: ["http:
methods: ["GET", "POST"]
}
});
const PORT = process.env.PORT || 5001;
app.use(cors());
app.use(express.json());
app.get('/api', (req, res) => {
res.json({ message: "Hello from the VidyaVichar server!" });
});
io.on('connection', (socket) => {
console.log(`A user connected: ${socket.id}`);
socket.on('disconnect', () => {
console.log(`User disconnected: ${socket.id}`);
});
});
app.use('/api/questions', require('./routes/questions')(io));
server.listen(PORT, () => {
console.log(`Server running on port ${PORT}`);
});