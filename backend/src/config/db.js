/**
 * backend/src/config/db.js
 * 
 * Manages the MongoDB database connection for the backend application.
 * Connects to MongoDB Atlas in production or an in-memory MongoDB instance
 * during local development and testing, so developers don't need cloud credentials to build.
 */

const mongoose = require('mongoose');

// Internal reference to an in-memory MongoDB instance if launched locally
let memoryServerInstance = null;

// Connects Mongoose to either MongoDB Atlas or an in-memory test instance
async function connectDatabase(overrideUri) {
  const isTestOrLocal = process.env.NODE_ENV === 'test' || process.env.USE_MEMORY_DB === 'true';
  let targetUri = overrideUri || process.env.MONGO_URI;

  // Use in-memory MongoDB when explicitly requested or during automated tests
  if (isTestOrLocal || !targetUri || targetUri.includes('localhost') || targetUri.includes('127.0.0.1')) {
    try {
      const { MongoMemoryServer } = require('mongodb-memory-server');
      if (!memoryServerInstance) {
        memoryServerInstance = await MongoMemoryServer.create({
          instance: { launchTimeout: 60000 }
        });
      }
      targetUri = memoryServerInstance.getUri();
    } catch {
      // Fallback if memory server is unavailable in the environment
    }
  }

  // Connect Mongoose to the selected database URI
  await mongoose.connect(targetUri, {
    serverSelectionTimeoutMS: 5000
  });

  return targetUri;
}

// Disconnects Mongoose and stops the in-memory server if one was running
async function disconnectDatabase() {
  if (mongoose.connection.readyState !== 0) {
    await mongoose.disconnect();
  }
  if (memoryServerInstance) {
    await memoryServerInstance.stop();
    memoryServerInstance = null;
  }
}

// Clears all collections in the current database (useful for resetting test runs)
async function clearDatabase() {
  if (mongoose.connection.readyState === 1) {
    const collections = mongoose.connection.collections;
    for (const key of Object.keys(collections)) {
      await collections[key].deleteMany({});
    }
  }
}

module.exports = {
  connectDatabase,
  disconnectDatabase,
  clearDatabase
};
