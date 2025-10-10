import React, { useState, useEffect } from 'react';
import { Microscope, Loader, ExternalLink } from 'lucide-react';

export default function ContentAnalyzer({ trendToAnalyze, onAnalysisComplete }) {
  const [analysisData, setAnalysisData] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');
  const [manualUrl, setManualUrl] = useState('');

  // Main analysis function
  const performAnalysis = async (requestBody) => {
    setIsLoading(true);
    setError('');
    setAnalysisData(null);

    try {
      const response = await fetch('http://localhost:3001/api/analyze', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(requestBody),
      });

      if (!response.ok) {
        const errData = await response.json();
        throw new Error(errData.error || 'Analysis failed');
      }

      const data = await response.json();
      setAnalysisData(data);
      if (onAnalysisComplete) {
        onAnalysisComplete(data);
      }
    } catch (err) {
      setError(err.message);
    } finally {
      setIsLoading(false);
    }
  };

  // Effect to automatically trigger analysis when a trend is passed in
  useEffect(() => {
    if (trendToAnalyze) {
      if (trendToAnalyze.url) {
        // It's a specific piece of content (YouTube video, Reddit post)
        performAnalysis({ url: trendToAnalyze.url });
      } else if (trendToAnalyze.keyword) {
        // It's a general trend topic
        performAnalysis({ content: trendToAnalyze.keyword });
      }
    }
  }, [trendToAnalyze]);

  // Handler for the manual URL input
  const handleManualAnalyze = () => {
    if (manualUrl.trim()) {
      performAnalysis({ url: manualUrl.trim() });
    } else {
      setError('Please enter a YouTube or Reddit URL');
    }
  };
  
  const formatNumber = (num) => {
    if (!num) return '0';
    if (num >= 1000000) return (num / 1000000).toFixed(1) + 'M';
    if (num >= 1000) return (num / 1000).toFixed(1) + 'K';
    return num.toString();
  };

  const MetricCard = ({ label, value, icon }) => (
    <div className={`metric-card metric-${label.toLowerCase()}`}>
      <div className="metric-icon">{icon}</div>
      <div className="metric-value">{value}</div>
      <div className="metric-label">{label}</div>
    </div>
  );

  return (
    <div className="component-wrapper">
      <div className="callout-info">
        {trendToAnalyze 
          ? `Analyzing trend: "${trendToAnalyze.keyword}"`
          : "Select a trend from 'Trend Discovery' to analyze, or paste a URL below."
        }
      </div>

      <div className="search-bar">
        <input
          type="text"
          value={manualUrl}
          onChange={(e) => setManualUrl(e.target.value)}
          onKeyPress={(e) => e.key === 'Enter' && handleManualAnalyze()}
          placeholder="Or paste a YouTube/Reddit URL for manual analysis..."
          className="search-input"
        />
        <button onClick={handleManualAnalyze} disabled={isLoading} className="search-button">
          {isLoading ? <Loader className="spinning" size={20} /> : <Microscope size={20} />}
          <span>{isLoading ? 'Analyzing...' : 'Analyze Manually'}</span>
        </button>
      </div>
      
      {isLoading && (
        <div className="loading-state">
          <div className="loader-spinner"></div>
          <p>Performing deep AI analysis...</p>
        </div>
      )}
      {error && <div className="error-message">{error}</div>}

      {analysisData && (
        <div className="analysis-container">
          <h3 className="section-title">
            {analysisData.metrics && Object.keys(analysisData.metrics).length > 0 ? 'Content Deep Dive' : 'General Trend Analysis'}
          </h3>

          {/* Metrics only show for URL analysis */}
          {analysisData.metrics && Object.keys(analysisData.metrics).length > 0 && (
            <div className="metrics-grid">
              {analysisData.metrics.views && <MetricCard label="Views" value={formatNumber(analysisData.metrics.views)} icon="👁️" />}
              {analysisData.metrics.likes && <MetricCard label="Likes" value={formatNumber(analysisData.metrics.likes)} icon="❤️" />}
              {analysisData.metrics.upvotes && <MetricCard label="Upvotes" value={formatNumber(analysisData.metrics.upvotes)} icon="🔼" />}
              {analysisData.metrics.comments && <MetricCard label="Comments" value={formatNumber(analysisData.metrics.comments)} icon="💬" />}
            </div>
          )}

          <div className="analysis-section">
            <div className="analysis-card featured">
              <h4>🔍 AI Summary</h4>
              <p>{analysisData.analysis.summary}</p>
            </div>
            <div className="analysis-grid">
              <div className="analysis-card">
                <h5>🎭 Content Tones</h5>
                <div className="tag-group">
                  {analysisData.analysis.tones.map((tone, idx) => <span key={idx} className="tag format-tag">{tone}</span>)}
                </div>
              </div>
              <div className="analysis-card">
                <h5>🎯 Engagement Triggers</h5>
                <ul className="insight-list">
                  {analysisData.analysis.engagementTriggers.map((trigger, idx) => <li key={idx}>{trigger}</li>)}
                </ul>
              </div>
            </div>
            <div className="analysis-card">
              <h4>💡 Key Takeaways</h4>
              <ul className="takeaway-list">
                {analysisData.analysis.keyTakeaways.map((takeaway, idx) => <li key={idx}>{takeaway}</li>)}
              </ul>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}