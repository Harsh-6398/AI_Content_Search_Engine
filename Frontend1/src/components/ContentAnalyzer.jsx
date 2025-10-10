import React, { useState } from 'react';

export default function ContentAnalyzer() {
  const [url, setUrl] = useState('');
  const [analysis, setAnalysis] = useState(null);
  const [platformContent, setPlatformContent] = useState([]);
  const [metrics, setMetrics] = useState(null);
  const [platform, setPlatform] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');

  const handleAnalyze = async () => {
    if (!url.trim()) return setError('Please enter a URL to analyze');
    setIsLoading(true);
    setError('');
    // Mock analysis for demo purposes
    setTimeout(() => {
        setPlatform('youtube');
        setMetrics({ views: 1200000, likes: 65000, comments: 4200 });
        setAnalysis({
            summary: "This content effectively uses a strong hook and clear visuals to explain a complex topic, resulting in high engagement.",
            tones: ["Informative", "Engaging", "Authoritative"],
            keyTakeaways: ["Use clear visuals for complex data.", "Ask direct questions to the audience.", "End with a strong call-to-action."],
            engagementTriggers: ["Controversial question", "Giveaway", "User-generated content prompt"]
        });
        setIsLoading(false);
    }, 2000);
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter' && !isLoading && url.trim()) handleAnalyze();
  };

  const formatNumber = (num) => {
    if (num >= 1000000) return (num / 1000000).toFixed(1) + 'M';
    if (num >= 1000) return (num / 1000).toFixed(1) + 'K';
    return num;
  };

  return (
    <div className="component-container">
      <div className="input-group">
        <input
          type="text"
          value={url}
          onChange={(e) => setUrl(e.target.value)}
          onKeyPress={handleKeyPress}
          placeholder="https://youtube.com/watch?v=..."
          className="component-input"
          disabled={isLoading}
        />
        <button
          onClick={handleAnalyze}
          disabled={isLoading || !url.trim()}
          className="component-button"
        >
          {isLoading ? '...' : 'Analyze'}
        </button>
      </div>

      {error && <div className="error-box">{error}</div>}
      {isLoading && <div className="loader"><div className="spinner"></div>Analyzing...</div>}

      {metrics && (
        <div className="metrics-grid">
          {platform === 'youtube' && (
            <>
              <div className="metric-card metric-card--views">
                <div className="metric-card__value">{formatNumber(metrics.views)}</div>
                <div className="metric-card__label">Views</div>
              </div>
              <div className="metric-card metric-card--likes">
                <div className="metric-card__value">{formatNumber(metrics.likes)}</div>
                <div className="metric-card__label">Likes</div>
              </div>
              <div className="metric-card metric-card--comments">
                <div className="metric-card__value">{formatNumber(metrics.comments)}</div>
                <div className="metric-card__label">Comments</div>
              </div>
              <div className="metric-card metric-card--engagement">
                <div className="metric-card__value">{((metrics.likes / metrics.views) * 100).toFixed(1)}%</div>
                <div className="metric-card__label">Engagement</div>
              </div>
            </>
          )}
        </div>
      )}

      {analysis && (
        <div className="analysis-results">
          <div className="analysis-card analysis-card--summary">
            <h4>📝 Summary</h4>
            <p>{analysis.summary}</p>
          </div>
          <div className="analysis-grid">
            <div className="analysis-card">
              <h5>🎭 Tones</h5>
              <div className="tag-group">
                {analysis.tones.map((tone, idx) => <span key={idx} className="tag tag--purple">{tone}</span>)}
              </div>
            </div>
            <div className="analysis-card">
              <h5>🎯 Engagement Triggers</h5>
               <ul className="checklist">
                {analysis.engagementTriggers.map((trigger, idx) => <li key={idx}>{trigger}</li>)}
              </ul>
            </div>
          </div>
          <div className="analysis-card analysis-card--takeaways">
            <h4>💡 Key Takeaways</h4>
            <ul className="checklist checklist--numbered">
              {analysis.keyTakeaways.map((takeaway, idx) => <li key={idx}>{takeaway}</li>)}
            </ul>
          </div>
        </div>
      )}
    </div>
  );
}