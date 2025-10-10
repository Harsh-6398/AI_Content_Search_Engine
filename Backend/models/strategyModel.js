const mongoose = require('mongoose');

const StrategySchema = new mongoose.Schema({
  summary: { type: String },
  blogTitle: { type: String },
  formats: [String],
  postFrequency: String,
  bestTimes: [String],
  calendar: [String],
  createdAt: {
    type: Date,
    default: Date.now,
  },
});

module.exports = mongoose.model('Strategy', StrategySchema);