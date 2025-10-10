const { fetchYouTube, fetchReddit } = require('../services/dataFetcherService');

exports.getTrends = async (req, res) => {
  const { topic = 'general' } = req.query;
  try {
    const tasks = [fetchReddit(topic), fetchYouTube(topic)];
    const results = await Promise.all(tasks);
    const items = results.flat().filter(Boolean).sort((a, b) => b.score - a.score);
    res.json({ items: items.slice(0, 15) });
  } catch (error) {
    console.error('Trend Discovery Error:', error);
    res.status(500).json({ error: 'Failed to fetch trends' });
  }
};
