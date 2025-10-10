require('dotenv').config();
const express = require('express');
const cors = require('cors');
const connectDB = require('./config/db');

// Connect to Database
connectDB();

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// Define Routes
app.use('/api/trends', require('./routes/trendsRoutes'));
app.use('/api/analyze', require('./routes/analyzeRoutes'));
app.use('/api/competitors', require('./routes/competitorRoutes'));
app.use('/api/strategy', require('./routes/strategyRoutes'));
app.use('/api/history', require('./routes/historyRoutes'));


const PORT = process.env.PORT || 3001;
app.listen(PORT, () => console.log(`✅ Server running on port ${PORT}`));