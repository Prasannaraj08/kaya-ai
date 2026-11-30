/**
 * backend/src/server.js
 * 
 * Main entry point that connects to the database and starts the HTTP server.
 * Reads environment configuration and listens on the configured network port.
 */

require('dotenv').config();
const app = require('./app');
const { connectDatabase } = require('./config/db');

const PORT = process.env.PORT || 5000;

// Connect to MongoDB database then start accepting incoming web requests
async function startServer() {
  try {
    const dbUri = await connectDatabase();
    console.log(`[INFO] Connected to MongoDB at: ${dbUri.split('@').pop()}`);

    app.listen(PORT, () => {
      console.log(`[INFO] Server running on port ${PORT}`);
      console.log(`[INFO] Allowed CORS origin: ${process.env.FRONTEND_ORIGIN || 'http://localhost:5173'}`);
    });
  } catch (error) {
    console.error('[ERROR] Failed to start server:', error.message);
    process.exit(1);
  }
}

// Start the server only if run directly from the command line
if (require.main === module) {
  startServer();
}

module.exports = { startServer };
