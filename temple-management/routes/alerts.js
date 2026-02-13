// temple-management/routes/alerts.js
const express = require('express');
const router = express.Router();
const database = require('../config/database');

// Get alerts for a temple
router.get('/temple/:templeId', async (req, res) => {
  try {
    const { ObjectId } = require('mongodb');
    const { status } = req.query;
    
    const alertsCollection = database.getCollection('alerts');
    
    let query = { templeId: new ObjectId(req.params.templeId) };
    if (status) {
      query.status = status;
    }
    
    const alerts = await alertsCollection.find(query)
      .sort({ createdAt: -1 })
      .toArray();
    
    res.json(alerts);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Create new alert
router.post('/', async (req, res) => {
  try {
    const alert = req.body;
    alert.createdAt = new Date();
    alert.status = alert.status || 'active';
    
    const alertsCollection = database.getCollection('alerts');
    const result = await alertsCollection.insertOne(alert);
    
    res.json({ 
      success: true, 
      insertedId: result.insertedId,
      alert 
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

module.exports = router;