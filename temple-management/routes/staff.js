// temple-management/routes/staff.js
const express = require('express');
const router = express.Router();
const database = require('../config/database');

// Staff login for manual headcount
router.post('/login', async (req, res) => {
  try {
    const { staffId, password, templeId } = req.body;
    
    const staffCollection = database.getCollection('staff');
    const staff = await staffCollection.findOne({ 
      staffId, 
      templeId: new require('mongodb').ObjectId(templeId) 
    });
    
    if (staff && staff.password === password) {
      res.json({ 
        success: true, 
        staff: { 
          id: staff._id, 
          name: staff.name, 
          role: staff.role,
          templeId: staff.templeId
        } 
      });
    } else {
      res.status(401).json({ error: 'Invalid credentials' });
    }
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Staff headcount submission
router.post('/:staffId/headcount', async (req, res) => {
  try {
    const { templeId, count, location, notes } = req.body;
    
    const staffCollection = database.getCollection('staff');
    const staff = await staffCollection.findOne({ 
      _id: new require('mongodb').ObjectId(req.params.staffId),
      templeId: new require('mongodb').ObjectId(templeId)
    });
    
    if (!staff) {
      return res.status(403).json({ error: 'Staff not authorized for this temple' });
    }
    
    const realtimeCollection = database.getCollection('realtime_data');
    await realtimeCollection.insertOne({
      templeId: new require('mongodb').ObjectId(templeId),
      timestamp: new Date(),
      currentCount: parseInt(count),
      source: "manual",
      enteredBy: staff.name,
      confidence: 0.95,
      location,
      notes
    });
    
    res.json({ success: true, message: 'Headcount submitted successfully' });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

module.exports = router;