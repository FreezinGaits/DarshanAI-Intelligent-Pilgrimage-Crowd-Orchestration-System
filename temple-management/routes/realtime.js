// temple-management/routes/realtime.js

const express = require('express');
const router = express.Router();
const database = require('../config/database');
const { ObjectId } = require('mongodb'); // FIX: Require ObjectId once at the top

// Manual headcount entry (POST /api/realtime/manual-count)
router.post('/manual-count', async (req, res) => {
  try {
    const { templeId, currentCount, source = "manual", notes = "" } = req.body;
    
    const realtimeData = {
      // FIX APPLIED HERE: Using the 'new' keyword with the imported ObjectId
      templeId: new ObjectId(templeId), 
      timestamp: new Date(),
      currentCount: parseInt(currentCount),
      source,
      enteredBy: req.body.enteredBy || "system",
      confidence: source === "manual" ? 0.9 : 0.7,
      notes
    };
    
    const realtimeCollection = database.getCollection('realtime_data');
    const result = await realtimeCollection.insertOne(realtimeData);
    
    res.json({ success: true, insertedId: result.insertedId });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Get current occupancy (GET /api/realtime/temple/:templeId/current)
router.get('/temple/:templeId/current', async (req, res) => {
  try {
    // FIX APPLIED HERE: Removed the redundant 'require' inside the route, 
    // relying on the top-level import.
    const realtimeCollection = database.getCollection('realtime_data');
    
    const latestData = await realtimeCollection
      .find({ templeId: new ObjectId(req.params.templeId) })
      .sort({ timestamp: -1 })
      .limit(1)
      .toArray();
    
    res.json(latestData[0] || { currentCount: 0, timestamp: new Date() });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

module.exports = router;