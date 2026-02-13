// models/Prediction.js
const mongoose = require('mongoose');

const predictionSchema = new mongoose.Schema({
  templeId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Temple',
    required: [true, 'Temple ID is required']
  },
  templeName: {
    type: String,
    required: [true, 'Temple name is required'],
    trim: true
  },
  date: {
    type: Date,
    required: [true, 'Prediction date is required'],
    index: true
  },
  predictedVisitors: {
    type: Number,
    required: [true, 'Predicted visitor count is required'],
    min: [0, 'Visitor count cannot be negative']
  },
  confidenceScore: {
    type: Number,
    default: 0.8,
    min: [0, 'Confidence score cannot be negative'],
    max: [1, 'Confidence score cannot exceed 1']
  },
  festival: {
    name: String,
    impact: {
      type: Number,
      default: 1.0
    }
  },
  riskLevel: {
    type: String,
    enum: {
      values: ['🟢 Normal', '🟡 Moderate', '🔴 High'],
      message: 'Risk level must be Normal, Moderate, or High'
    },
    default: '🟢 Normal'
  },
  recommendations: [{
    type: String,
    trim: true
  }],
  weatherImpact: {
    type: Number,
    default: 0
  },
  historicalAverage: {
    type: Number,
    default: 0
  },
  isActive: {
    type: Boolean,
    default: true
  }
}, {
  timestamps: true
});

// Compound index for efficient queries
predictionSchema.index({ templeId: 1, date: 1 });
predictionSchema.index({ date: 1, riskLevel: 1 });
predictionSchema.index({ riskLevel: 1 });

// Virtual for formatted date
predictionSchema.virtual('formattedDate').get(function() {
  return this.date.toISOString().split('T')[0];
});

// Instance method to get risk color
predictionSchema.methods.getRiskColor = function() {
  const colors = {
    '🟢 Normal': 'green',
    '🟡 Moderate': 'orange', 
    '🔴 High': 'red'
  };
  return colors[this.riskLevel] || 'gray';
};

// Static method to find high-risk predictions
predictionSchema.statics.findHighRisk = function(startDate, endDate) {
  return this.find({
    date: { $gte: startDate, $lte: endDate },
    riskLevel: '🔴 High',
    isActive: true
  }).populate('templeId', 'name location capacity');
};

// Static method to get predictions for a date range
predictionSchema.statics.getDateRangePredictions = function(templeId, startDate, endDate) {
  return this.find({
    templeId,
    date: { $gte: startDate, $lte: endDate },
    isActive: true
  }).sort({ date: 1 });
};

// Pre-save middleware to auto-calculate risk level
predictionSchema.pre('save', function(next) {
  // Simple risk calculation based on predicted visitors
  if (this.predictedVisitors > 20000) {
    this.riskLevel = '🔴 High';
    this.recommendations = [
      'Activate emergency protocols',
      'Deploy maximum security staff', 
      'Implement virtual queuing',
      'Coordinate with traffic police'
    ];
  } else if (this.predictedVisitors > 10000) {
    this.riskLevel = '🟡 Moderate';
    this.recommendations = [
      'Deploy additional staff',
      'Activate queue management',
      'Send crowd advisories'
    ];
  } else {
    this.riskLevel = '🟢 Normal';
    this.recommendations = ['Standard operations'];
  }
  
  next();
});

module.exports = mongoose.model('Prediction', predictionSchema);