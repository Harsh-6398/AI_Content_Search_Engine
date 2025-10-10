// --- FIXED strategyController.js ---

const { generateStrategy } = require('../services/aiService');
const Strategy = require('../models/strategyModel');

exports.createStrategy = async (req, res) => {
  const { audience, focus, goal, platforms } = req.body;
  
  // Detailed validation
  if (!audience || audience.trim().length === 0) {
    return res.status(400).json({ error: 'Audience is required' });
  }
  if (!focus || focus.trim().length === 0) {
    return res.status(400).json({ error: 'Topic focus is required' });
  }
  if (!goal || goal.trim().length === 0) {
    return res.status(400).json({ error: 'Goal is required' });
  }
  if (!platforms || !Array.isArray(platforms) || platforms.length === 0) {
    return res.status(400).json({ error: 'At least one platform is required' });
  }

  try {
    console.log('🎯 Generating strategy with params:', {
      audience: audience.substring(0, 50),
      focus: focus.substring(0, 50),
      goal,
      platforms
    });

    // Generate strategy using AI
    const strategyData = await generateStrategy(
      audience.trim(), 
      focus.trim(), 
      goal.trim(), 
      platforms
    );

    // Validate the strategy data before saving
    if (!strategyData || typeof strategyData !== 'object') {
      throw new Error('Invalid strategy data received from AI service');
    }

    // Ensure all required fields exist
    const validatedData = {
      summary: strategyData.summary || 'Strategy generated successfully',
      blogTitle: strategyData.blogTitle || `${focus} Content Strategy`,
      formats: Array.isArray(strategyData.formats) ? strategyData.formats : ['General Content'],
      postFrequency: strategyData.postFrequency || '3-4 posts per week',
      bestTimes: Array.isArray(strategyData.bestTimes) ? strategyData.bestTimes : ['12:00 PM'],
      calendar: Array.isArray(strategyData.calendar) ? strategyData.calendar : []
    };

    console.log(`✅ Strategy generated with ${validatedData.calendar.length} calendar items`);

    // Save to database
    const newStrategy = new Strategy(validatedData);
    await newStrategy.save();
    
    console.log('✅ Strategy saved to database with ID:', newStrategy._id);
    
    res.status(201).json(validatedData);

  } catch (error) {
    console.error('❌ Strategy Generation Error:', error);
    
    // More specific error messages
    if (error.message.includes('AI') || error.message.includes('JSON')) {
      res.status(500).json({ 
        error: 'AI service encountered an error. Please try again.',
        details: process.env.NODE_ENV === 'development' ? error.message : undefined
      });
    } else if (error.name === 'ValidationError') {
      res.status(400).json({ 
        error: 'Invalid strategy data',
        details: error.message
      });
    } else {
      res.status(500).json({ 
        error: 'Failed to generate strategy. Please try again.',
        details: process.env.NODE_ENV === 'development' ? error.message : undefined
      });
    }
  }
};

// --- END OF FIXED strategyController.js ---