import React, { useState, useEffect } from 'react';
import { Target, Loader, Bot } from 'lucide-react';

export default function StrategyGenerator({ selectedFocus, analysisInsights }) {
  const [formData, setFormData] = useState({
    focus: '',
    audience: 'Tech Enthusiasts',
    goal: 'Increase brand awareness',
    platforms: ['YouTube', 'Twitter'],
  });
  const [strategy, setStrategy] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    if (analysisInsights && analysisInsights.analysis) {
      setFormData(prev => ({ 
        ...prev, 
        focus: analysisInsights.analysis.summary.substring(0, 150) 
      }));
    } else if (selectedFocus) {
      setFormData(prev => ({ 
        ...prev, 
        focus: selectedFocus 
      }));
    }
  }, [selectedFocus, analysisInsights]);

  const handleGenerate = async () => {
    const { focus, audience, goal, platforms } = formData;
    if (!focus || !audience || !goal || platforms.length === 0) {
      return setError('Please fill in all fields and select at least one platform.');
    }
    setIsLoading(true);
    setError('');
    setStrategy(null);

    try {
      const response = await fetch('http://localhost:3001/api/strategy', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });
      if (!response.ok) {
        const errData = await response.json();
        throw new Error(errData.error || 'Failed to generate strategy');
      }
      const data = await response.json();
      setStrategy(data);
    } catch (err) {
      setError(err.message);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="component-wrapper">
      {!selectedFocus && !analysisInsights && (
        <div className="callout-info">
          Select a trend from 'Trend Discovery' or analyze content from 'Content Analyzer' to auto-populate the focus, or enter your own topic below.
        </div>
      )}

      <div className="form-grid">
        <div className="form-field full-span">
          <label className="form-label">Topic / Focus</label>
          <textarea
            value={formData.focus}
            onChange={(e) => setFormData({ ...formData, focus: e.target.value })}
            className="form-textarea"
            disabled={isLoading}
            rows={3}
            placeholder="What topic do you want to create content about?"
          />
        </div>
        <div className="form-field">
          <label className="form-label">Target Audience</label>
          <input
            type="text"
            value={formData.audience}
            onChange={(e) => setFormData({ ...formData, audience: e.target.value })}
            className="form-input"
            disabled={isLoading}
            placeholder="Who is your target audience?"
          />
        </div>
        <div className="form-field">
          <label className="form-label">Primary Goal</label>
          <select
            value={formData.goal}
            onChange={(e) => setFormData({ ...formData, goal: e.target.value })}
            className="form-input"
            disabled={isLoading}
          >
            <option>Increase brand awareness</option>
            <option>Drive website traffic</option>
            <option>Generate leads</option>
            <option>Build a community</option>
          </select>
        </div>
      </div>
      
      <button onClick={handleGenerate} disabled={isLoading} className="generate-button">
        <Bot size={20} />
        <span>{isLoading ? 'AI is Thinking...' : 'Generate AI Strategy'}</span>
      </button>

      {error && <div className="error-message">{error}</div>}
      {isLoading && (
        <div className="loading-state">
          <div className="loader-spinner"></div>
          <p>Generating a custom content strategy...</p>
        </div>
      )}

      {strategy && (
        <div className="strategy-section">
          <div className="analysis-card featured">
            <h4>📄 {strategy.blogTitle}</h4>
            <p>{strategy.summary}</p>
          </div>
          <div className="strategy-details-grid">
             <div className="analysis-card">
                <h5>📅 Posting Frequency</h5>
                <p className="strategy-detail-value">{strategy.postFrequency}</p>
            </div>
            <div className="analysis-card">
                <h5>⏰ Best Times to Post</h5>
                 <div className="tag-group">
                  {strategy.bestTimes.map((time, idx) => <span key={idx} className="tag time-tag">{time}</span>)}
                </div>
            </div>
             <div className="analysis-card">
                <h5>🎬 Recommended Formats</h5>
                 <div className="tag-group">
                  {strategy.formats.map((format, idx) => <span key={idx} className="tag format-tag">{format}</span>)}
                </div>
            </div>
          </div>
          <div className="analysis-card">
            <h5>🗓️ Content Calendar (Sample)</h5>
            <ul className="calendar-list">
              {strategy.calendar.slice(0, 5).map((idea, i) => <li key={i}><strong>{idea.title}:</strong> {idea.description}</li>)}
            </ul>
          </div>
        </div>
      )}
    </div>
  );
}