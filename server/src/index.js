const express = require('express');
const mongoose = require('mongoose');
const http = require('http');
const socketIO = require('socket.io');
const cors = require('cors');
const helmet = require('helmet');
const morgan = require('morgan');
require('dotenv').config();

const app = express();
const server = http.createServer(app);
const io = socketIO(server, {
  cors: { origin: process.env.CLIENT_URL || 'http://localhost:5173' }
});

// Middleware
app.use(helmet());
app.use(cors());
app.use(express.json());
app.use(morgan('combined'));

// MongoDB connection
mongoose.connect(process.env.MONGODB_URI)
  .then(() => console.log('✅ MongoDB connected'))
  .catch(err => console.error('❌ MongoDB error:', err));

// Routes placeholder (will add later)
app.get('/api/health', (req, res) => res.json({ status: 'OK' }));

// Socket.io
io.on('connection', (socket) => {
  console.log('🟢 New client connected');
  socket.on('disconnect', () => console.log('🔴 Client disconnected'));
});

// Import routes
const userRoutes = require('./routes/users');
const resourceRoutes = require('./routes/resources');

app.use('/api/users', userRoutes);
app.use('/api/resources', resourceRoutes);

const PORT = process.env.PORT || 5000;
server.listen(PORT, () => console.log(`🚀 Server running on port ${PORT}`));
