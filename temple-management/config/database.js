const { MongoClient } = require('mongodb');

class Database {
  constructor() {
    this.uri = process.env.MONGODB_URI || "mongodb://localhost:27017/temple_management";
    this.client = null;
    this.db = null;
  }

  async connect() {
    try {
      this.client = new MongoClient(this.uri);
      await this.client.connect();
      this.db = this.client.db();
      console.log('✅ MongoDB Connected successfully');
      return this.db;
    } catch (error) {
      console.error('❌ MongoDB connection error:', error);
      throw error;
    }
  }

  async disconnect() {
    if (this.client) {
      await this.client.close();
      console.log('MongoDB disconnected');
    }
  }

  getCollection(collectionName) {
    if (!this.db) {
      throw new Error('Database not connected. Call connect() first.');
    }
    return this.db.collection(collectionName);
  }
}

module.exports = new Database();



















// config/database-mongoose.js (Alternative)
// const mongoose = require('mongoose');

// const connectDB = async () => {
//   try {
//     const conn = await mongoose.connect(process.env.MONGODB_URI);
//     console.log(`✅ MongoDB Connected: ${conn.connection.host}`);
//   } catch (error) {
//     console.error('❌ Database connection error:', error);
//     process.exit(1);
//   }
// };

// module.exports = connectDB;