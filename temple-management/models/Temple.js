// models/Temple.js
const mongoose = require('mongoose');

const templeSchema = new mongoose.Schema({
  name: {
    type: String,
    required: [true, 'Temple name is required'],
    unique: true,
    trim: true
  },
  location: {
    type: String,
    required: [true, 'Location is required'],
    trim: true
  },
  capacity: {
    type: Number,
    required: [true, 'Capacity is required'],
    min: [1, 'Capacity must be at least 1']
  },
  currentOccupancy: {
    type: Number,
    default: 0,
    min: 0
  },
  coordinates: {
    lat: {
      type: Number,
      required: true
    },
    lng: {
      type: Number,
      required: true
    }
  },
  contact: {
    headPriest: {
      type: String,
      trim: true
    },
    phone: {
      type: String,
      trim: true
    },
    email: {
      type: String,
      trim: true,
      lowercase: true
    }
  },
  facilities: [{
    type: String,
    trim: true
  }],
  openingHours: {
    morning: {
      type: String,
      default: '6:00 AM - 12:00 PM'
    },
    evening: {
      type: String,
      default: '4:00 PM - 9:00 PM'
    }
  },
  isActive: {
    type: Boolean,
    default: true
  }
}, {
  timestamps: true // Adds createdAt and updatedAt automatically
});

// Index for better query performance
templeSchema.index({ name: 1 });
templeSchema.index({ location: 1 });
templeSchema.index({ isActive: 1 });

// Virtual for occupancy percentage
templeSchema.virtual('occupancyPercentage').get(function() {
  return this.capacity > 0 ? Math.round((this.currentOccupancy / this.capacity) * 100) : 0;
});

// Instance method to check if temple is crowded
templeSchema.methods.isCrowded = function() {
  return this.occupancyPercentage > 80;
};

// Static method to find temples by location
templeSchema.statics.findByLocation = function(location) {
  return this.find({ 
    location: new RegExp(location, 'i'),
    isActive: true 
  });
};

module.exports = mongoose.model('Temple', templeSchema);