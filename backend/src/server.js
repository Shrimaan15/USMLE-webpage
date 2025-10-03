const express = require('express');
const http = require('http');
const dotenv = require('dotenv');
const { Server } = require("socket.io");
const sequelize = require('./src/config/database');
const path = require('path');

// Load environment variables from .env file
dotenv.config();

const app = express();
const server = http.createServer(app);
const io = new Server(server, {
    cors: {
        origin: "http://localhost:3000", // Frontend URL
        methods: ["GET", "POST"]
    }
});

// Middleware
app.use(express.json()); // For parsing application/json

// TODO: Import and use API routes here
// const authRoutes = require('./src/routes/auth');
// app.use('/api/auth', authRoutes);

// Real-time communication setup
io.on('connection', (socket) => {
    console.log(`A user connected: ${socket.id}`);

    // TODO: Implement Socket.IO handlers for AI tutor and quiz timers

    socket.on('disconnect', () => {
        console.log(`User disconnected: ${socket.id}`);
    });
});

// Database synchronization
async function startServer() {
    try {
        await sequelize.authenticate();
        console.log('Database connection has been established successfully.');
        
        // This will create the tables if they don't exist
        // In production, we'd use migrations
        // await sequelize.sync({ force: true }); // Use { force: true } to drop and re-create tables (for development)
        await sequelize.sync(); 
        console.log('Database tables synchronized.');

        const PORT = process.env.PORT || 5000;
        server.listen(PORT, () => console.log(`Server running on port ${PORT}`));
    } catch (error) {
        console.error('Unable to connect to the database:', error);
        process.exit(1); // Exit with error code
    }
}

startServer();

// In backend/server.js
const authRoutes = require('./src/routes/auth');
// ...
app.use('/api/auth', authRoutes);
// ...