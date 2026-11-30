/**
 * backend/src/app.js
 * 
 * Express application configuration and middleware pipeline.
 * Configures essential security headers, strict cross-origin resource sharing,
 * body size limits, health monitoring, and sanitized error responses.
 */

const express = require('express');
const cors = require('cors');
const helmet = require('helmet');

const app = express();

// Apply security headers to safeguard HTTP traffic against common web exploits
app.use(helmet());

// Configure Cross-Origin Resource Sharing (CORS) with strict origin whitelisting
// This ensures only our verified frontend domain can make API requests
const allowedOrigin = process.env.FRONTEND_ORIGIN || 'http://localhost:5173';
app.use(cors({
  origin: (origin, callback) => {
    // Allow requests with no origin (like mobile apps, curl, or server-to-server tests)
    if (!origin || origin === allowedOrigin) {
      return callback(null, true);
    }
    return callback(new Error('CORS policy: Not allowed by Access-Control-Allow-Origin'));
  },
  credentials: true
}));

// Limit request body size to 10 kilobytes to prevent memory exhaustion / denial of service
app.use(express.json({ limit: '10kb' }));

// Health check endpoint for uptime monitors and deployment verification
app.get('/api/health', (req, res) => {
  res.status(200).json({
    status: 'ok',
    timestamp: new Date().toISOString(),
    service: 'Workshop and Certification Platform'
  });
});

// Centralized error handling middleware ensuring no raw stack traces leak to users
app.use((err, req, res, next) => {
  const statusCode = err.status || (err.message.includes('CORS') ? 403 : 500);
  res.status(statusCode).json({
    error: err.message || 'Internal Server Error'
  });
});

module.exports = app;
