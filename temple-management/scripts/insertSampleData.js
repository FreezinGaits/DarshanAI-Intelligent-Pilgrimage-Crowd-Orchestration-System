// scripts/insertSampleData.js
const { MongoClient } = require('mongodb');

const uri = "mongodb://localhost:27017/temple_management";

// Sample real-time data entries
const sampleRealtimeData = [
  {
    templeName: "Somnath Temple",
    timestamp: new Date("2024-01-15T08:00:00Z"),
    currentCount: 450,
    queueLength: 5,
    averageWaitTime: 10,
    source: "manual",
    enteredBy: "staff_001",
    confidence: 0.95,
    location: "main_gate",
    notes: "Morning headcount - normal crowd",
    weather: {
      condition: "Sunny",
      temperature: 28
    }
  },
  {
    templeName: "Somnath Temple", 
    timestamp: new Date("2024-01-15T10:30:00Z"),
    currentCount: 1250,
    queueLength: 25,
    averageWaitTime: 25,
    source: "manual",
    enteredBy: "staff_001", 
    confidence: 0.90,
    location: "main_gate",
    notes: "Peak morning hours - moderate crowd",
    weather: {
      condition: "Sunny",
      temperature: 32
    }
  },
  {
    templeName: "Somnath Temple",
    timestamp: new Date("2024-01-15T14:00:00Z"),
    currentCount: 800,
    queueLength: 8,
    averageWaitTime: 12,
    source: "manual",
    enteredBy: "staff_002",
    confidence: 0.92,
    location: "main_gate",
    notes: "Afternoon lull - light crowd",
    weather: {
      condition: "Partly Cloudy",
      temperature: 34
    }
  },
  {
    templeName: "Dwarka Temple",
    timestamp: new Date("2024-01-15T09:15:00Z"),
    currentCount: 600,
    queueLength: 12,
    averageWaitTime: 15,
    source: "manual", 
    enteredBy: "staff_003",
    confidence: 0.93,
    location: "east_gate",
    notes: "Steady morning flow",
    weather: {
      condition: "Clear",
      temperature: 30
    }
  },
  {
    templeName: "Ambaji Temple",
    timestamp: new Date("2024-01-15T11:45:00Z"),
    currentCount: 950,
    queueLength: 18,
    averageWaitTime: 20,
    source: "manual",
    enteredBy: "staff_001",
    confidence: 0.91,
    location: "main_entrance",
    notes: "Approaching noon peak",
    weather: {
      condition: "Sunny",
      temperature: 31
    }
  }
];

// Sample alert data
const sampleAlerts = [
  {
    templeName: "Somnath Temple",
    type: "prediction_alert",
    severity: "medium",
    message: "High crowd predicted for Makar Sankranti (23,362 visitors expected)",
    predictedCount: 23362,
    predictedDate: new Date("2025-01-14"),
    currentOccupancy: 1250,
    capacity: 5000,
    actionsTaken: ["scheduled_extra_staff", "prepared_virtual_queue"],
    status: "active",
    acknowledgedBy: "admin_001"
  },
  {
    templeName: "Dwarka Temple",
    type: "maintenance_alert", 
    severity: "low",
    message: "Parking lot maintenance scheduled for next week",
    predictedCount: null,
    predictedDate: null,
    currentOccupancy: 600,
    capacity: 4000,
    actionsTaken: ["notified_security", "posted_signage"],
    status: "acknowledged",
    acknowledgedBy: "manager_002"
  },
  {
    templeName: "Ambaji Temple",
    type: "weather_alert",
    severity: "medium", 
    message: "Heavy rain forecast for weekend - expect lower turnout",
    predictedCount: 2800,
    predictedDate: new Date("2025-01-18"),
    currentOccupancy: 950,
    capacity: 3500,
    actionsTaken: ["prepared_rain_shelters", "checked_drainage"],
    status: "active",
    acknowledgedBy: null
  }
];

// Additional sample predictions for more dates
const additionalPredictions = [
  // Somnath Temple - More dates
  {
    templeName: "Somnath Temple",
    date: new Date("2025-01-15"),
    predictedVisitors: 8500,
    riskLevel: "🟢 Normal",
    recommendations: ["Standard operations"],
    confidenceScore: 0.84,
    historicalAverage: 8200
  },
  {
    templeName: "Somnath Temple",
    date: new Date("2025-01-20"),
    predictedVisitors: 9200,
    riskLevel: "🟢 Normal", 
    recommendations: ["Standard operations"],
    confidenceScore: 0.83,
    historicalAverage: 8900
  },
  {
    templeName: "Somnath Temple",
    date: new Date("2025-02-14"),
    predictedVisitors: 15600,
    festival: { name: "Maha Shivaratri", impact: 1.8 },
    riskLevel: "🟡 Moderate",
    recommendations: ["Deploy additional staff", "Extended opening hours"],
    confidenceScore: 0.87,
    historicalAverage: 14500
  },
  
  // Dwarka Temple - More dates
  {
    templeName: "Dwarka Temple",
    date: new Date("2025-01-15"),
    predictedVisitors: 7200,
    riskLevel: "🟢 Normal",
    recommendations: ["Standard operations"],
    confidenceScore: 0.82,
    historicalAverage: 7000
  },
  {
    templeName: "Dwarka Temple", 
    date: new Date("2025-01-25"),
    predictedVisitors: 6800,
    riskLevel: "🟢 Normal",
    recommendations: ["Standard operations"],
    confidenceScore: 0.81,
    historicalAverage: 6500
  },
  
  // Ambaji Temple predictions
  {
    templeName: "Ambaji Temple",
    date: new Date("2025-09-26"),
    predictedVisitors: 2900,
    riskLevel: "🟢 Normal",
    recommendations: ["Standard operations"],
    confidenceScore: 0.85,
    historicalAverage: 2700
  },
  {
    templeName: "Ambaji Temple",
    date: new Date("2025-01-14"),
    predictedVisitors: 18700,
    festival: { name: "Makar Sankranti", impact: 2.3 },
    riskLevel: "🟡 Moderate",
    recommendations: ["Deploy additional staff", "Activate queue management"],
    confidenceScore: 0.86,
    historicalAverage: 16500
  },
  {
    templeName: "Ambaji Temple",
    date: new Date("2025-03-08"),
    predictedVisitors: 6200,
    riskLevel: "🟢 Normal",
    recommendations: ["Standard operations"],
    confidenceScore: 0.83,
    historicalAverage: 5800
  },
  {
    templeName: "Ambaji Temple",
    date: new Date("2025-10-15"),
    predictedVisitors: 23400,
    festival: { name: "Navratri", impact: 3.0 },
    riskLevel: "🔴 High",
    recommendations: [
      "Activate emergency protocols",
      "Maximum security deployment",
      "Coordinate with traffic police"
    ],
    confidenceScore: 0.91,
    historicalAverage: 21000
  }
];

async function insertSampleData() {
  const client = new MongoClient(uri);
  
  try {
    await client.connect();
    console.log('Connected to MongoDB for sample data insertion');
    
    const db = client.db();
    
    // Get temple IDs
    const temples = await db.collection('temples').find({}).toArray();
    const templeMap = {};
    temples.forEach(temple => {
      templeMap[temple.name] = temple._id;
    });
    
    console.log('Temples found:', Object.keys(templeMap));
    
    let totalInserted = 0;
    
    // 1. Insert real-time data
    const realtimeDataWithIds = sampleRealtimeData.map(entry => ({
      ...entry,
      templeId: templeMap[entry.templeName],
      createdAt: new Date()
    }));
    
    const realtimeCollection = db.collection('realtime_data');
    const realtimeResult = await realtimeCollection.insertMany(realtimeDataWithIds);
    console.log(`✅ Inserted ${realtimeResult.insertedCount} real-time data entries`);
    totalInserted += realtimeResult.insertedCount;
    
    // 2. Insert alerts
    const alertsWithIds = sampleAlerts.map(alert => ({
      ...alert,
      templeId: templeMap[alert.templeName],
      createdAt: new Date(),
      updatedAt: new Date()
    }));
    
    const alertsCollection = db.collection('alerts');
    const alertsResult = await alertsCollection.insertMany(alertsWithIds);
    console.log(`✅ Inserted ${alertsResult.insertedCount} alert entries`);
    totalInserted += alertsResult.insertedCount;
    
    // 3. Insert additional predictions
    const predictionsWithIds = additionalPredictions.map(prediction => ({
      ...prediction,
      templeId: templeMap[prediction.templeName],
      createdAt: new Date(),
      updatedAt: new Date(),
      isActive: true
    }));
    
    const predictionsCollection = db.collection('predictions');
    const predictionsResult = await predictionsCollection.insertMany(predictionsWithIds);
    console.log(`✅ Inserted ${predictionsResult.insertedCount} additional predictions`);
    totalInserted += predictionsResult.insertedCount;
    
    // 4. Insert some sample staff headcount entries for today
    const staffHeadcounts = [
      {
        templeId: templeMap["Somnath Temple"],
        timestamp: new Date(),
        currentCount: 1100,
        source: "manual",
        enteredBy: "Rajesh Kumar",
        confidence: 0.96,
        location: "main_gate",
        notes: "Current headcount - steady flow"
      },
      {
        templeId: templeMap["Dwarka Temple"],
        timestamp: new Date(),
        currentCount: 750,
        source: "manual", 
        enteredBy: "Amit Patel",
        confidence: 0.94,
        location: "east_gate",
        notes: "Afternoon headcount"
      }
    ];
    
    const headcountResult = await realtimeCollection.insertMany(staffHeadcounts);
    console.log(`✅ Inserted ${headcountResult.insertedCount} staff headcount entries`);
    totalInserted += headcountResult.insertedCount;
    
    // Display summary
    console.log('\n📊 Sample Data Insertion Summary:');
    console.log(`   📍 Real-time data: ${realtimeResult.insertedCount} entries`);
    console.log(`   🚨 Alerts: ${alertsResult.insertedCount} entries`);
    console.log(`   📈 Predictions: ${predictionsResult.insertedCount} entries`);
    console.log(`   👥 Headcounts: ${headcountResult.insertedCount} entries`);
    console.log(`   💾 Total inserted: ${totalInserted} documents`);
    
    // Show sample queries that can be run
    console.log('\n🔍 Sample Queries to Test:');
    console.log('   Get current occupancy: GET /api/realtime/temple/TEMPLE_ID/current');
    console.log('   Get temple predictions: GET /api/predictions/temple/TEMPLE_ID');
    console.log('   Submit headcount: POST /api/realtime/manual-count');
    console.log('   Staff login: POST /api/staff/login');
    
  } catch (error) {
    console.error('❌ Error inserting sample data:', error);
  } finally {
    await client.close();
  }
}

// Run if this file is executed directly
if (require.main === module) {
  insertSampleData();
}

module.exports = insertSampleData;