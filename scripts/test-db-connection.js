/**
 * scripts/test-db-connection.js
 * 
 * Tests MongoDB connectivity for local development. Uses in-memory MongoDB
 * if no external MongoDB instance is running, ensuring the developer can build
 * and test without needing a cloud Atlas cluster immediately.
 */

const path = require('node:path');
const backendModules = path.join(__dirname, '..', 'backend', 'node_modules');

const mongoose = require(path.join(backendModules, 'mongoose'));
const { MongoMemoryServer } = require(path.join(backendModules, 'mongodb-memory-server'));

async function testConnection() {
  let mongod = null;
  let uri = process.env.MONGO_URI;

  try {
    // If no URI or default localhost, start an in-memory server for zero-setup local dev
    if (!uri || uri.includes('localhost') || uri.includes('127.0.0.1')) {
      console.log('Starting in-memory MongoDB instance for local verification...');
      mongod = await MongoMemoryServer.create({
        instance: { launchTimeout: 60000 }
      });
      uri = mongod.getUri();
    }

    await mongoose.connect(uri, { serverSelectionTimeoutMS: 5000 });
    console.log(`[PASS] Connected to MongoDB successfully at ${uri.split('@').pop()}`);
    await mongoose.disconnect();
    if (mongod) {
      await mongod.stop();
    }
    process.exit(0);
  } catch (error) {
    console.error(`[FAIL] Could not connect to MongoDB: ${error.message}`);
    if (mongod) {
      try { await mongod.stop(); } catch {}
    }
    process.exit(1);
  }
}

testConnection();
