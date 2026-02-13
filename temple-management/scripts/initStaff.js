// scripts/initStaff.js
const { MongoClient } = require('mongodb');

const uri = "mongodb://localhost:27017/temple_management";

const sampleStaff = [
  {
    staffId: "staff_001",
    name: "Rajesh Kumar",
    role: "security_head",
    password: "simple123", // In production, use bcrypt hashing
    permissions: ["submit_headcount", "view_reports"],
    contact: "+919876543210",
    isActive: true,
    createdAt: new Date()
  },
  {
    staffId: "staff_002", 
    name: "Priya Sharma",
    role: "admin_assistant",
    password: "simple123",
    permissions: ["submit_headcount", "manage_alerts"],
    contact: "+919876543211",
    isActive: true,
    createdAt: new Date()
  },
  {
    staffId: "staff_003",
    name: "Amit Patel", 
    role: "gate_manager",
    password: "simple123",
    permissions: ["submit_headcount"],
    contact: "+919876543212",
    isActive: true,
    createdAt: new Date()
  }
];

async function initStaff() {
  const client = new MongoClient(uri);
  
  try {
    await client.connect();
    console.log('Connected to MongoDB for staff initialization');
    
    const db = client.db();
    
    // Get temple IDs to assign staff to temples
    const temples = await db.collection('temples').find({}).toArray();
    console.log('Found temples:', temples.map(t => t.name));
    
    // Assign staff to temples
    const staffWithTempleIds = sampleStaff.map((staff, index) => ({
      ...staff,
      templeId: temples[index % temples.length]._id, // Distribute staff among temples
      templeName: temples[index % temples.length].name
    }));
    
    // Insert staff data
    const staffCollection = db.collection('staff');
    const result = await staffCollection.insertMany(staffWithTempleIds);
    
    console.log(`✅ Inserted ${result.insertedCount} staff members`);
    console.log('Staff members:');
    staffWithTempleIds.forEach(staff => {
      console.log(`   👤 ${staff.name} (${staff.role}) - ${staff.templeName}`);
    });
    
  } catch (error) {
    console.error('❌ Error initializing staff data:', error);
  } finally {
    await client.close();
  }
}

// Run if this file is executed directly
if (require.main === module) {
  initStaff();
}

module.exports = initStaff;