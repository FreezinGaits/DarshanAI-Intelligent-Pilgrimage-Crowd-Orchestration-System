// temple-management/routes/admin.js
const express = require('express');
const router = express.Router();
const database = require('../config/database');

// Get database stats
router.get('/stats', async (req, res) => {
    try {
        const stats = {
            temples: await database.getCollection('temples').countDocuments(),
            predictions: await database.getCollection('predictions').countDocuments(),
            realtime_data: await database.getCollection('realtime_data').countDocuments(),
            alerts: await database.getCollection('alerts').countDocuments(),
            staff: await database.getCollection('staff').countDocuments()
        };
        res.json(stats);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

// View all data from a collection
router.get('/collection/:collectionName', async (req, res) => {
    try {
        const { collectionName } = req.params;
        const data = await database.getCollection(collectionName).find({}).toArray();
        res.json(data);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

module.exports = router;