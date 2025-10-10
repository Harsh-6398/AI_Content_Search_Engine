// --- UPDATED StrategyGenerator.jsx ---

import React, { useState, useEffect } from 'react';

// FIXED: Now accepts selectedFocus prop from parent (App.jsx via TrendDiscovery)
export default function StrategyGenerator({ selectedFocus }) {
  const [audience, setAudience] = useState('Gen Z');
  const [focus, setFocus] = useState('skincare tips');
  const [goal, setGoal] = useState('engagement');
  const [platforms, setPlatforms] = useState('instagram,youtube');
  const [strategy, setStrategy] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');
  const [showFullCalendar, setShowFullCalendar] = useState(false);

  // NEW: Update focus field when a trend is selected
  useEffect(() => {
    if (selectedFocus && selectedFocus.trim()) {
      setFocus(selectedFocus);
      // Clear previous strategy when new focus is set
      setStrategy(null);
      setError('');
    }
  }, [selectedFocus]);

  const handleGenerate = async () => {
    // Validate inputs
    if (!audience.trim() || !focus.trim() || !platforms.trim()) {
      setError('Please fill in all required fields');
      return;
    }

    setIsLoading(true);
    setError('');
    setStrategy(null);
    setShowFullCalendar(false);

    try {
      console.log('Generating strategy with:', {
        audience,
        focus,
        goal,
        platforms: platforms.split(',').map(p => p.trim())
      });

      const res = await fetch('http://localhost:3001/api/strategy', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ 
          audience: audience.trim(), 
          focus: focus.trim(), 
          goal: goal.trim(), 
          platforms: platforms.split(',').map(p => p.trim()).filter(p => p) 
        }),
      });

      if (!res.ok) {
        const errData = await res.json();
        throw new Error(errData.error || 'Failed to generate strategy');
      }

      const data = await res.json();
      console.log('Strategy received:', data);
      setStrategy(data);
    } catch (err) {
      console.error('Strategy generation error:', err);
      setError(err.message || 'Failed to generate strategy. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  // Handle Enter key in input fields
  const handleKeyPress = (e) => {
    if (e.key === 'Enter' && !isLoading) {
      handleGenerate();
    }
  };

  return (
    <div className="space-y-4">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {/* Audience Input */}
        <div>
          <label className="text-sm font-medium text-gray-700 block mb-1">
            Target Audience <span className="text-red-500">*</span>
          </label>
          <input 
            type="text" 
            value={audience} 
            onChange={(e) => setAudience(e.target.value)}
            onKeyPress={handleKeyPress}
            placeholder="e.g., Gen Z, Millennials, Small business owners" 
            className="w-full p-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            disabled={isLoading}
          />
        </div>

        {/* Focus Input */}
        <div>
          <label className="text-sm font-medium text-gray-700 block mb-1">
            Topic / Focus <span className="text-red-500">*</span>
          </label>
          <input 
            type="text" 
            value={focus} 
            onChange={(e) => setFocus(e.target.value)}
            onKeyPress={handleKeyPress}
            placeholder="e.g., skincare tips, AI automation, fitness" 
            className="w-full p-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            disabled={isLoading}
          />
        </div>

        {/* Platforms Input */}
        <div>
          <label className="text-sm font-medium text-gray-700 block mb-1">
            Platforms <span className="text-red-500">*</span>
          </label>
          <input 
            type="text" 
            value={platforms} 
            onChange={(e) => setPlatforms(e.target.value)}
            onKeyPress={handleKeyPress}
            placeholder="instagram,youtube,tiktok (comma-separated)" 
            className="w-full p-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            disabled={isLoading}
          />
          <p className="text-xs text-gray-500 mt-1">Separate multiple platforms with commas</p>
        </div>

        {/* Goal Select */}
        <div>
          <label className="text-sm font-medium text-gray-700 block mb-1">
            Primary Goal <span className="text-red-500">*</span>
          </label>
          <select 
            value={goal} 
            onChange={(e) => setGoal(e.target.value)} 
            className="w-full p-2 border border-gray-300 rounded-md bg-white focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            disabled={isLoading}
          >
            <option value="engagement">Engagement (Likes, Comments, Shares)</option>
            <option value="awareness">Brand Awareness (Reach, Impressions)</option>
            <option value="traffic">Website Traffic (Clicks, Conversions)</option>
            <option value="growth">Audience Growth (Followers, Subscribers)</option>
          </select>
        </div>
      </div>

      {/* Generate Button */}
      <button 
        onClick={handleGenerate} 
        disabled={isLoading || !audience.trim() || !focus.trim() || !platforms.trim()}
        className="w-full px-4 py-3 bg-blue-600 text-white font-medium rounded-md hover:bg-blue-700 disabled:bg-gray-400 disabled:cursor-not-allowed transition-colors"
      >
        {isLoading ? '🔄 Generating Strategy...' : '✨ Generate 30-Day Strategy'}
      </button>

      {/* Error Message */}
      {error && (
        <div className="p-3 bg-red-50 border border-red-200 rounded-md">
          <p className="text-red-600 text-sm">⚠️ {error}</p>
        </div>
      )}
      
      {/* Strategy Results */}
      {strategy && (
        <div className="space-y-4 pt-4 border-t-2 border-gray-200">
          {/* Title and Summary */}
          <div className="bg-gradient-to-r from-blue-50 to-indigo-50 p-4 rounded-lg">
            <h4 className="font-bold text-lg text-gray-800 mb-2">
              📄 {strategy.blogTitle}
            </h4>
            <p className="text-gray-700 text-sm leading-relaxed">{strategy.summary}</p>
          </div>

          {/* Strategy Details Grid */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
            {/* Formats */}
            {strategy.formats && strategy.formats.length > 0 && (
              <div className="bg-purple-50 p-3 rounded-md">
                <p className="font-semibold text-purple-900 text-xs mb-1">📱 Content Formats</p>
                <p className="text-gray-700 text-sm">{strategy.formats.join(', ')}</p>
              </div>
            )}

            {/* Frequency */}
            {strategy.postFrequency && (
              <div className="bg-green-50 p-3 rounded-md">
                <p className="font-semibold text-green-900 text-xs mb-1">📅 Post Frequency</p>
                <p className="text-gray-700 text-sm">{strategy.postFrequency}</p>
              </div>
            )}

            {/* Best Times */}
            {strategy.bestTimes && strategy.bestTimes.length > 0 && (
              <div className="bg-yellow-50 p-3 rounded-md">
                <p className="font-semibold text-yellow-900 text-xs mb-1">⏰ Best Times</p>
                <p className="text-gray-700 text-sm">{strategy.bestTimes.join(', ')}</p>
              </div>
            )}
          </div>

          {/* Content Calendar */}
          {strategy.calendar && strategy.calendar.length > 0 && (
            <div className="bg-white border border-gray-200 rounded-lg p-4">
              <h5 className="font-bold text-gray-800 mb-3 flex items-center">
                <span className="mr-2">📆</span>
                30-Day Content Calendar
                <span className="ml-2 text-xs bg-blue-100 text-blue-800 px-2 py-1 rounded">
                  {strategy.calendar.length} days
                </span>
              </h5>
              
              <ul className="space-y-2">
                {(showFullCalendar ? strategy.calendar : strategy.calendar.slice(0, 5)).map((idea, i) => (
                  <li key={i} className="flex items-start text-sm text-gray-700 p-2 hover:bg-gray-50 rounded">
                    <span className="font-bold text-blue-600 mr-2 min-w-[60px]">Day {i + 1}:</span>
                    <span>{idea}</span>
                  </li>
                ))}
              </ul>
              
              {/* Show More/Less Button */}
              {strategy.calendar.length > 5 && (
                <button 
                  onClick={() => setShowFullCalendar(!showFullCalendar)} 
                  className="mt-3 text-blue-600 hover:text-blue-800 text-sm font-semibold flex items-center"
                >
                  {showFullCalendar ? (
                    <>▲ Show Less</>
                  ) : (
                    <>▼ Show All {strategy.calendar.length} Days</>
                  )}
                </button>
              )}
            </div>
          )}
        </div>
      )}
    </div>
  );
}

// --- END OF UPDATED StrategyGenerator.jsx ---