// scripts/initDatabase.js (Updated with sample predictions)
const { MongoClient } = require('mongodb');

const uri = "mongodb://localhost:27017/temple_management";

const sampleTemples = [
  {
    name: "Somnath Temple",
    location: "Veraval, Gujarat",
    capacity: 5000,
    currentOccupancy: 0,
    coordinates: { lat: 20.8880, lng: 70.4025 },
    contact: {
      headPriest: "Shri Rajendra Trivedi",
      phone: "+919876543200",
      email: "admin@somnathtemple.org"
    },
    facilities: ["parking", "medical", "food", "accommodation"],
    openingHours: {
      morning: "6:00 AM - 12:00 PM",
      evening: "4:00 PM - 9:00 PM"
    },
    createdAt: new Date(),
    updatedAt: new Date()
  },
  {
    name: "Dwarka Temple",
    location: "Dwarka, Gujarat", 
    capacity: 4000,
    currentOccupancy: 0,
    coordinates: { lat: 22.2405, lng: 68.9686 },
    contact: {
      headPriest: "Shri Vijay Pandya",
      phone: "+919876543201",
      email: "admin@dwarkadhish.org"
    },
    facilities: ["parking", "medical", "food"],
    openingHours: {
      morning: "6:30 AM - 1:00 PM",
      evening: "5:00 PM - 9:30 PM"
    },
    createdAt: new Date(),
    updatedAt: new Date()
  },
  {
    name: "Ambaji Temple",
    location: "Ambaji, Gujarat",
    capacity: 3500,
    currentOccupancy: 0,
    coordinates: { lat: 24.3375, lng: 72.8500 },
    contact: {
      headPriest: "Shri Mahesh Sharma",
      phone: "+919876543202",
      email: "admin@ambajitemple.org"
    },
    facilities: ["parking", "medical", "food", "accommodation"],
    openingHours: {
      morning: "5:00 AM - 12:00 PM", 
      evening: "3:00 PM - 9:00 PM"
    },
    createdAt: new Date(),
    updatedAt: new Date()
  }
];

// Sample predictions matching your model output
const samplePredictions = [
  // Somnath Temple predictions
  {
    templeName: "Somnath Temple",
    date: new Date("2025-09-26"),
    predictedVisitors: 3945,
    riskLevel: "🟢 Normal",
    recommendations: ["Standard operations"],
    confidenceScore: 0.85,
    historicalAverage: 3500
  },
  {
    templeName: "Somnath Temple",
    date: new Date("2025-01-14"),
    predictedVisitors: 23362,
    festival: { name: "Makar Sankranti", impact: 2.5 },
    riskLevel: "🟡 Moderate", 
    recommendations: ["Deploy additional staff", "Activate queue management"],
    confidenceScore: 0.89,
    historicalAverage: 18500
  },
  {
    templeName: "Somnath Temple", 
    date: new Date("2025-03-08"),
    predictedVisitors: 8300,
    riskLevel: "🟢 Normal",
    recommendations: ["Standard operations"],
    confidenceScore: 0.82,
    historicalAverage: 7800
  },
  // Dwarka Temple predictions
  {
    templeName: "Dwarka Temple",
    date: new Date("2025-09-26"),
    predictedVisitors: 3446,
    riskLevel: "🟢 Normal",
    recommendations: ["Standard operations"],
    confidenceScore: 0.83,
    historicalAverage: 3200
  },
  {
    templeName: "Dwarka Temple",
    date: new Date("2025-01-14"), 
    predictedVisitors: 23065,
    festival: { name: "Makar Sankranti", impact: 2.6 },
    riskLevel: "🟡 Moderate",
    recommendations: ["Deploy additional staff", "Activate queue management"],
    confidenceScore: 0.88,
    historicalAverage: 18200
  }
];

async function initDatabase() {
  const client = new MongoClient(uri);
  
  try {
    await client.connect();
    console.log('Connected to MongoDB');
    
    const db = client.db();
    
    // Clear existing collections (optional - be careful in production)
    await db.collection('temples').deleteMany({});
    await db.collection('predictions').deleteMany({});
    await db.collection('realtime_data').deleteMany({});
    await db.collection('alerts').deleteMany({});
    await db.collection('staff').deleteMany({});
    
    console.log('Cleared existing data');
    
    // Create collections if they don't exist
    const collections = ['temples', 'predictions', 'realtime_data', 'alerts', 'staff'];
    for (const collectionName of collections) {
      try {
        await db.createCollection(collectionName);
        console.log(`Created collection: ${collectionName}`);
      } catch (error) {
        if (error.codeName !== 'NamespaceExists') {
          throw error;
        }
        console.log(`Collection already exists: ${collectionName}`);
      }
    }
    
    // Insert sample temples
    const templesCollection = db.collection('temples');
    const templeResult = await templesCollection.insertMany(sampleTemples);
    console.log(`✅ Inserted ${templeResult.insertedCount} temples`);
    
    // Get temple IDs to assign to predictions
    const temples = await templesCollection.find({}).toArray();
    const templeMap = {};
    temples.forEach(temple => {
      templeMap[temple.name] = temple._id;
    });
    
    // Add templeId to predictions and insert
    const predictionsWithIds = samplePredictions.map(prediction => ({
      ...prediction,
      templeId: templeMap[prediction.templeName],
      createdAt: new Date(),
      updatedAt: new Date(),
      isActive: true
    }));
    
    const predictionsCollection = db.collection('predictions');
    const predictionResult = await predictionsCollection.insertMany(predictionsWithIds);
    console.log(`✅ Inserted ${predictionResult.insertedCount} predictions`);
    
    // Create indexes
    await templesCollection.createIndex({ name: 1 });
    await predictionsCollection.createIndex({ templeId: 1, date: 1 });
    await predictionsCollection.createIndex({ riskLevel: 1 });
    await db.collection('realtime_data').createIndex({ templeId: 1, timestamp: -1 });
    await db.collection('realtime_data').createIndex({ timestamp: 1 }, { expireAfterSeconds: 2592000 });
    await db.collection('alerts').createIndex({ templeId: 1, status: 1 });
    await db.collection('staff').createIndex({ staffId: 1 });
    
    console.log('✅ Database indexes created');
    
    // Display summary
    console.log('\n📊 Database Summary:');
    console.log(`   🏛️  Temples: ${templeResult.insertedCount}`);
    console.log(`   📈 Predictions: ${predictionResult.insertedCount}`);
    console.log(`   💾 Collections: ${collections.join(', ')}`);
    
  } catch (error) {
    console.error('❌ Error initializing database:', error);
  } finally {
    await client.close();
  }
}

// Run if this file is executed directly
if (require.main === module) {
  initDatabase();
}

module.exports = initDatabase;