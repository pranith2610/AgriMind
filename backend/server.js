const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');
const http = require('http'); // 1. Import HTTP module explicitly for Socket.io
const { Server } = require("socket.io"); // 2. Import Socket.io

const apiRoutes = require('./routes/apiRoutes');
const errorHandler = require('./utils/errorHandler');
const connectDB = require('./database/db'); // 3. Import MongoDB connect

dotenv.config();

// Connect to MongoDB
connectDB();

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Http server and websocket integration
const server = http.createServer(app);
const io = new Server(server, { cors: { origin: '*' } });

// Expose io object to whole app via req.app.get('io')
app.set('io', io);

// Socket Real-time Alerts Simulation
io.on('connection', (socket) => {
    console.log(`Client Connected to Alerts: ${socket.id}`);
    
    // Send a periodic simulated alert
    const timer = setInterval(() => {
        socket.emit('alert', { 
            title: 'Weather Warning', 
            message: 'High wind speeds predicted in next 6 hours in your region.'
        });
    }, 60000); // 1 minute warning
    
    socket.on('disconnect', () => {
        console.log('Client disconnected', socket.id);
        clearInterval(timer);
    });
});

// Routing
app.use('/api', apiRoutes);

// Health Check
app.get('/health', (req, res) => {
    res.status(200).json({ status: 'OK', message: 'Agri-Smart Backend Running smoothly!' });
});

// Centralized error handling
app.use(errorHandler);

// Step 11: Real-time Alert listening
server.listen(PORT, () => {
    console.log(`Server (HTTP + WS) is running on http://localhost:${PORT}`);
});
