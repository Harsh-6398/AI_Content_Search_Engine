const Strategy = require('../models/strategyModel');
exports.getHistory = async (req, res) => {
  try {
    const strategies = await Strategy.find().sort({ createdAt: -1 });
    res.json(strategies);
  } catch (error) { res.status(500).json({ error: 'Failed to fetch history' }); }
};