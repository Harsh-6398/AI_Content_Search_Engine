import React, { useState, useEffect } from 'react';

export default function StrategyGenerator({ selectedFocus }) {
  const [audience, setAudience] = useState('Gen Z');
  const [focus, setFocus] = useState('skincare tips');
  const [strategy, setStrategy] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    if (selectedFocus && selectedFocus.trim()) {
      setFocus(selectedFocus);
      setStrategy(null);
      setError('');
    }
  }, [selectedFocus]);

  const handleGenerate = async () => {
    if (!audience.trim() || !focus.trim()) return setError('Please fill in all fields');
    setIsLoading(true);
    setError('');
    // Mock strategy generation
    setTimeout(() => {
        setStrategy({
            blogTitle: `A 30-Day Content Strategy for "${focus}" on TikTok`,
            summary: "This strategy focuses on short-form video content to maximize engagement and build a community around your topic.",
            calendar: ["Day 1: Viral Hook Challenge", "Day 2: Q&A Session", "Day 3: Behind the Scenes", "Day 4: Tutorial", "Day 5: User-Generated Content Feature"]
        });
        setIsLoading(false);
    }, 2000);
  };

  return (
    <div className="component-container">
      <div className="form-grid">
        <div className="form-group">
          <label className="form-label">Target Audience</label>
          <input 
            type="text" 
            value={audience} 
            onChange={(e) => setAudience(e.target.value)}
            className="form-input"
            disabled={isLoading}
          />
        </div>
        <div className="form-group">
          <label className="form-label">Topic / Focus</label>
          <input 
            type="text" 
            value={focus} 
            onChange={(e) => setFocus(e.target.value)}
            className="form-input"
            disabled={isLoading}
          />
        </div>
      </div>
      <button 
        onClick={handleGenerate} 
        disabled={isLoading || !audience.trim() || !focus.trim()}
        className="component-button form-button--full"
      >
        {isLoading ? 'Generating...' : 'Generate 30-Day Strategy'}
      </button>

      {error && <div className="error-box">{error}</div>}
      {isLoading && <div className="loader"><div className="spinner"></div>Generating Strategy...</div>}

      {strategy && (
        <div className="strategy-results">
            <div className="analysis-card analysis-card--summary">
              <h4>📄 {strategy.blogTitle}</h4>
              <p>{strategy.summary}</p>
            </div>
            <div className="analysis-card">
              <h5>📆 Content Calendar (First 5 Days)</h5>
              <ul className="checklist checklist--numbered">
                {strategy.calendar.map((idea, i) => <li key={i}>{idea}</li>)}
              </ul>
            </div>
        </div>
      )}
    </div>
  );
}