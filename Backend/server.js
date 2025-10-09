require('dotenv').config(); // Loads environment variables from .env file

const express = require('express');
const cors = require('cors');

// Import routes
const analyzeRoutes = require('./routes/analyze');
const competitorsRoutes = require('./routes/competitors');
const generateStrategyRoutes = require('./routes/generate-strategy');
const trendsRoutes = require('./routes/trends');

const app = express();
const PORT = process.env.PORT || 3001;

// Middleware
app.use(cors());
app.use(express.json());

// Define API endpoints
app.use('/api/analyze', analyzeRoutes);
app.use('/api/competitors', competitorsRoutes);
app.use('/api/generate-strategy', generateStrategyRoutes);
app.use('/api/trends', trendsRoutes);

// Start the server
app.listen(PORT, () => {
  console.log(`✅ Backend server running on http://localhost:${PORT}`);
});