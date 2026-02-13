// temple-management/routes/temples.js
const express = require('express');
const router = express.Router();
const database = require('../config/database');

// Get all temples
router.get('/', async (req, res) => {
  try {
    const templesCollection = database.getCollection('temples');
    const temples = await templesCollection.find({}).toArray();
    res.json(temples);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Get temple by ID
router.get('/:id', async (req, res) => {
  try {
    const { ObjectId } = require('mongodb');
    const templesCollection = database.getCollection('temples');
    const temple = await templesCollection.findOne({ _id: new ObjectId(req.params.id) });
    
    if (!temple) {
      return res.status(404).json({ error: 'Temple not found' });
    }
    
    res.json(temple);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Update temple occupancy
router.patch('/:id/occupancy', async (req, res) => {
  try {
    const { ObjectId } = require('mongodb');
    const { currentOccupancy } = req.body;
    
    const templesCollection = database.getCollection('temples');
    const result = await templesCollection.updateOne(
      { _id: new ObjectId(req.params.id) },
      { $set: { currentOccupancy, updatedAt: new Date() } }
    );
    
    res.json({ success: true, modifiedCount: result.modifiedCount });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

module.exports = router;