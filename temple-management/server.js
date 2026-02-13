// temple-management/server.js
const express = require('express');
const cors = require('cors');
require('dotenv').config();

const database = require('./config/database');
const templeRoutes = require('./routes/temples');
const predictionRoutes = require('./routes/predictions');
const realtimeRoutes = require('./routes/realtime');
const staffRoutes = require('./routes/staff');
const alertRoutes = require('./routes/alerts'); // Add this if you create alerts.js
const adminRoutes = require('./routes/admin');

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(cors());
app.use(express.json());

// Routes
app.use('/api/temples', templeRoutes);
app.use('/api/predictions', predictionRoutes);
app.use('/api/realtime', realtimeRoutes);
app.use('/api/staff', staffRoutes);
app.use('/api/alerts', alertRoutes); // Add this if you create alerts.js
app.use('/api/admin', adminRoutes);

// Health check
app.get('/health', (req, res) => {
  res.json({ 
    status: 'OK', 
    timestamp: new Date().toISOString(),
    database: database.db ? 'Connected' : 'Disconnected'
  });
});

// Initialize database and start server
async function startServer() {
  try {
    await database.connect();
    
    app.listen(PORT, () => {
      console.log(`🚀 Server running on port ${PORT}`);
      console.log(`📊 MongoDB connected: ${database.uri}`);
    });
  } catch (error) {
    console.error('Failed to start server:', error);
    process.exit(1);
  }
}

// Graceful shutdown
process.on('SIGINT', async () => {
  console.log('Shutting down gracefully...');
  await database.disconnect();
  process.exit(0);
});

startServer();