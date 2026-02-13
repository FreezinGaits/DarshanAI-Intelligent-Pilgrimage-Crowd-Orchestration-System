// temple-management/routes/predictions.js
const express = require('express');
const router = express.Router();
const database = require('../config/database');

// Get predictions for a temple
router.get('/temple/:templeId', async (req, res) => {
  try {
    const { ObjectId } = require('mongodb');
    const { startDate, endDate } = req.query;
    
    const predictionsCollection = database.getCollection('predictions');
    
    let query = { templeId: new ObjectId(req.params.templeId) };
    
    if (startDate && endDate) {
      query.date = {
        $gte: new Date(startDate),
        $lte: new Date(endDate)
      };
    }
    
    const predictions = await predictionsCollection.find(query)
      .sort({ date: 1 })
      .toArray();
    
    res.json(predictions);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Create new prediction
router.post('/', async (req, res) => {
  try {
    const prediction = req.body;
    prediction.createdAt = new Date();
    
    const predictionsCollection = database.getCollection('predictions');
    const result = await predictionsCollection.insertOne(prediction);
    
    res.json({ 
      success: true, 
      insertedId: result.insertedId,
      prediction 
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Bulk insert predictions
router.post('/bulk', async (req, res) => {
  try {
    const predictions = req.body.map(pred => ({
      ...pred,
      createdAt: new Date()
    }));
    
    const predictionsCollection = database.getCollection('predictions');
    const result = await predictionsCollection.insertMany(predictions);
    
    res.json({ 
      success: true, 
      insertedCount: result.insertedCount 
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

module.exports = router;