// models/RealtimeData.js
const mongoose = require('mongoose');

const realtimeDataSchema = new mongoose.Schema({
  templeId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Temple',
    required: [true, 'Temple ID is required']
  },
  timestamp: {
    type: Date,
    default: Date.now,
    index: true
  },
  currentCount: {
    type: Number,
    required: [true, 'Current count is required'],
    min: [0, 'Count cannot be negative']
  },
  queueLength: {
    type: Number,
    default: 0,
    min: 0
  },
  averageWaitTime: {
    type: Number, // in minutes
    default: 0,
    min: 0
  },
  source: {
    type: String,
    enum: ['manual', 'sensor', 'estimated'],
    default: 'manual'
  },
  enteredBy: {
    type: String,
    default: 'system'
  },
  confidence: {
    type: Number,
    default: 0.8,
    min: 0,
    max: 1
  },
  location: {
    type: String,
    trim: true
  },
  notes: {
    type: String,
    trim: true
  },
  weather: {
    condition: String,
    temperature: Number
  }
});

// TTL index to automatically remove data after 30 days (2592000 seconds)
realtimeDataSchema.index({ timestamp: 1 }, { expireAfterSeconds: 2592000 });

// Index for efficient queries
realtimeDataSchema.index({ templeId: 1, timestamp: -1 });
realtimeDataSchema.index({ timestamp: -1 });

// Virtual for occupancy percentage (requires population)
realtimeDataSchema.virtual('occupancyPercentage').get(function() {
  // This would work if temple is populated
  if (this.populated('templeId') && this.templeId.capacity > 0) {
    return Math.round((this.currentCount / this.templeId.capacity) * 100);
  }
  return null;
});

// Static method to get latest data for a temple
realtimeDataSchema.statics.getLatestForTemple = function(templeId) {
  return this.findOne({ templeId })
    .sort({ timestamp: -1 })
    .populate('templeId', 'name capacity')
    .limit(1);
};

// Static method to get data for time range
realtimeDataSchema.statics.getTimeRangeData = function(templeId, startTime, endTime) {
  return this.find({
    templeId,
    timestamp: { $gte: startTime, $lte: endTime }
  }).sort({ timestamp: 1 });
};

// Instance method to check if data indicates crowding
realtimeDataSchema.methods.isCrowded = function() {
  if (this.populated('templeId') && this.templeId.capacity > 0) {
    const occupancy = (this.currentCount / this.templeId.capacity) * 100;
    return occupancy > 80;
  }
  return false;
};

module.exports = mongoose.model('RealtimeData', realtimeDataSchema);