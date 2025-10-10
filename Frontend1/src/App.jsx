import React, { useState, useEffect } from 'react';
import { Sparkles, TrendingUp, Microscope, Target, Users, Search, Loader, ArrowRight } from 'lucide-react';

// Mock fetcher for demo (replace with real API calls)
const mockFetcher = (url) => {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve({
        items: [
          { keyword: "AI Content Tools", platform: "YouTube", score: 95 },
          { keyword: "Marketing Automation", platform: "TikTok", score: 88 },
          { keyword: "SEO Optimization", platform: "Instagram", score: 82 },
          { keyword: "Video Editing AI", platform: "Twitter", score: 76 },
        ]
      });
    }, 1500);
  });
};

// TrendDiscovery Component
function TrendDiscovery({ onTopicSelect }) {
  const [topic, setTopic] = useState('ai content strategy');
  const [searchTerm, setSearchTerm] = useState(topic);
  const [data, setData] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);

  const handleSearch = async () => {
    setIsLoading(true);
    setError(null);
    try {
      const result = await mockFetcher(`/api/trends?topic=${encodeURIComponent(topic)}`);
      setData(result);
      setSearchTerm(topic);
    } catch (err) {
      setError(err);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="component-wrapper">
      <div className="search-bar">
        <input
          type="text"
          value={topic}
          onChange={(e) => setTopic(e.target.value)}
          onKeyPress={(e) => e.key === 'Enter' && handleSearch()}
          placeholder="Enter a topic to discover trends..."
          className="search-input"
        />
        <button onClick={handleSearch} disabled={isLoading} className="search-button">
          {isLoading ? <Loader className="spinning" size={20} /> : <Search size={20} />}
          <span>{isLoading ? 'Searching...' : 'Search'}</span>
        </button>
      </div>

      {isLoading && (
        <div className="loading-state">
          <div className="loader-spinner"></div>
          <p>Discovering trending topics...</p>
        </div>
      )}

      {error && <div className="error-message">Failed to fetch trends. Please try again.</div>}

      {data && !isLoading && (
        <div className="trends-grid">
          {Array.isArray(data.items) && data.items.length > 0 ? (
            data.items.map((item, index) => (
              <div 
                key={index} 
                className="trend-card"
                onClick={() => onTopicSelect(item.keyword)}
              >
                <div className="trend-card-header">
                  <h3 className="trend-keyword">{item.keyword}</h3>
                  <div className="trend-score">{item.score}</div>
                </div>
                <div className="trend-meta">
                  <span className="trend-platform">{item.platform}</span>
                  <ArrowRight size={16} className="trend-arrow" />
                </div>
              </div>
            ))
          ) : (
            <p className="no-results">No trends found for this topic.</p>
          )}
        </div>
      )}
    </div>
  );
}

// ContentAnalyzer Component
function ContentAnalyzer() {
  const [url, setUrl] = useState('');
  const [analysis, setAnalysis] = useState(null);
  const [metrics, setMetrics] = useState(null);
  const [platform, setPlatform] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');

  const handleAnalyze = async () => {
    if (!url.trim()) return setError('Please enter a URL to analyze');
    setIsLoading(true);
    setError('');
    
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

  const formatNumber = (num) => {
    if (num >= 1000000) return (num / 1000000).toFixed(1) + 'M';
    if (num >= 1000) return (num / 1000).toFixed(1) + 'K';
    return num;
  };

  return (
    <div className="component-wrapper">
      <div className="search-bar">
        <input
          type="text"
          value={url}
          onChange={(e) => setUrl(e.target.value)}
          onKeyPress={(e) => e.key === 'Enter' && !isLoading && url.trim() && handleAnalyze()}
          placeholder="https://youtube.com/watch?v=..."
          className="search-input"
          disabled={isLoading}
        />
        <button
          onClick={handleAnalyze}
          disabled={isLoading || !url.trim()}
          className="search-button"
        >
          {isLoading ? <Loader className="spinning" size={20} /> : <Microscope size={20} />}
          <span>{isLoading ? 'Analyzing...' : 'Analyze'}</span>
        </button>
      </div>

      {error && <div className="error-message">{error}</div>}
      
      {isLoading && (
        <div className="loading-state">
          <div className="loader-spinner"></div>
          <p>Analyzing content performance...</p>
        </div>
      )}

      {metrics && (
        <div className="metrics-grid">
          <div className="metric-card metric-views">
            <div className="metric-icon">👁️</div>
            <div className="metric-value">{formatNumber(metrics.views)}</div>
            <div className="metric-label">Views</div>
          </div>
          <div className="metric-card metric-likes">
            <div className="metric-icon">❤️</div>
            <div className="metric-value">{formatNumber(metrics.likes)}</div>
            <div className="metric-label">Likes</div>
          </div>
          <div className="metric-card metric-comments">
            <div className="metric-icon">💬</div>
            <div className="metric-value">{formatNumber(metrics.comments)}</div>
            <div className="metric-label">Comments</div>
          </div>
          <div className="metric-card metric-engagement">
            <div className="metric-icon">📊</div>
            <div className="metric-value">{((metrics.likes / metrics.views) * 100).toFixed(1)}%</div>
            <div className="metric-label">Engagement</div>
          </div>
        </div>
      )}

      {analysis && (
        <div className="analysis-section">
          <div className="analysis-card featured">
            <h4>📝 Summary</h4>
            <p>{analysis.summary}</p>
          </div>
          
          <div className="analysis-grid">
            <div className="analysis-card">
              <h5>🎭 Content Tones</h5>
              <div className="tag-group">
                {analysis.tones.map((tone, idx) => (
                  <span key={idx} className="tag">{tone}</span>
                ))}
              </div>
            </div>
            
            <div className="analysis-card">
              <h5>🎯 Engagement Triggers</h5>
              <ul className="insight-list">
                {analysis.engagementTriggers.map((trigger, idx) => (
                  <li key={idx}>{trigger}</li>
                ))}
              </ul>
            </div>
          </div>
          
          <div className="analysis-card">
            <h4>💡 Key Takeaways</h4>
            <ul className="takeaway-list">
              {analysis.keyTakeaways.map((takeaway, idx) => (
                <li key={idx}>{takeaway}</li>
              ))}
            </ul>
          </div>
        </div>
      )}
    </div>
  );
}

// StrategyGenerator Component
function StrategyGenerator({ selectedFocus }) {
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
    <div className="component-wrapper">
      <div className="form-grid">
        <div className="form-field">
          <label className="form-label">Target Audience</label>
          <input 
            type="text" 
            value={audience} 
            onChange={(e) => setAudience(e.target.value)}
            className="form-input"
            disabled={isLoading}
            placeholder="e.g., Gen Z, Millennials, Professionals"
          />
        </div>
        <div className="form-field">
          <label className="form-label">Topic / Focus</label>
          <input 
            type="text" 
            value={focus} 
            onChange={(e) => setFocus(e.target.value)}
            className="form-input"
            disabled={isLoading}
            placeholder="e.g., skincare tips, tech reviews"
          />
        </div>
      </div>
      
      <button 
        onClick={handleGenerate} 
        disabled={isLoading || !audience.trim() || !focus.trim()}
        className="generate-button"
      >
        <Target size={20} />
        <span>{isLoading ? 'Generating Strategy...' : 'Generate 30-Day Strategy'}</span>
      </button>

      {error && <div className="error-message">{error}</div>}
      
      {isLoading && (
        <div className="loading-state">
          <div className="loader-spinner"></div>
          <p>Creating your personalized strategy...</p>
        </div>
      )}

      {strategy && (
        <div className="strategy-section">
          <div className="analysis-card featured">
            <h4>📄 {strategy.blogTitle}</h4>
            <p>{strategy.summary}</p>
          </div>
          
          <div className="analysis-card">
            <h5>📆 Content Calendar (First 5 Days)</h5>
            <ul className="calendar-list">
              {strategy.calendar.map((idea, i) => (
                <li key={i}>{idea}</li>
              ))}
            </ul>
          </div>
        </div>
      )}
    </div>
  );
}

// CompetitorTracker Component
function CompetitorTracker() {
  const [topic, setTopic] = useState('tech reviews');
  const [competitors, setCompetitors] = useState(null);
  const [isLoading, setIsLoading] = useState(false);

  const handleSearch = () => {
    setIsLoading(true);
    setTimeout(() => {
      const data = [
        { name: 'TechFlow', engagement: 85, videos: 120 },
        { name: 'GadgetPro', engagement: 78, videos: 95 },
        { name: 'FutureTech', engagement: 92, videos: 150 },
        { name: 'ReviewHub', engagement: 70, videos: 110 },
      ];
      setCompetitors(data);
      setIsLoading(false);
    }, 2000);
  };

  return (
    <div className="component-wrapper">
      <div className="search-bar">
        <input
          type="text"
          value={topic}
          onChange={(e) => setTopic(e.target.value)}
          onKeyPress={(e) => e.key === 'Enter' && handleSearch()}
          placeholder="Enter a topic to find competitors..."
          className="search-input"
          disabled={isLoading}
        />
        <button
          onClick={handleSearch}
          disabled={isLoading || !topic.trim()}
          className="search-button"
        >
          {isLoading ? <Loader className="spinning" size={20} /> : <Users size={20} />}
          <span>{isLoading ? 'Searching...' : 'Find Competitors'}</span>
        </button>
      </div>

      {isLoading && (
        <div className="loading-state">
          <div className="loader-spinner"></div>
          <p>Finding top competitors...</p>
        </div>
      )}

      {competitors && (
        <div className="competitors-section">
          <h4 className="section-title">📊 Performance Comparison</h4>
          <div className="competitors-grid">
            {competitors.map((comp, idx) => (
              <div key={idx} className="competitor-card">
                <h5 className="competitor-name">{comp.name}</h5>
                <div className="competitor-stats">
                  <div className="stat">
                    <span className="stat-label">Engagement Score</span>
                    <div className="stat-bar">
                      <div className="stat-fill" style={{width: `${comp.engagement}%`}}></div>
                    </div>
                    <span className="stat-value">{comp.engagement}/100</span>
                  </div>
                  <div className="stat">
                    <span className="stat-label">Total Videos</span>
                    <span className="stat-value stat-value-large">{comp.videos}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

// Main App Component
function App() {
  const [activeTab, setActiveTab] = useState('trends');
  const [selectedFocus, setSelectedFocus] = useState('');

  const handleTopicSelect = (topic) => {
    setSelectedFocus(topic);
    setActiveTab('strategy');
  };

  const tabs = [
    { id: 'trends', label: 'Trend Discovery', icon: TrendingUp },
    { id: 'analyze', label: 'Content Analyzer', icon: Microscope },
    { id: 'strategy', label: 'Strategy Generator', icon: Target },
    { id: 'competitors', label: 'Competitor Intel', icon: Users },
  ];

  const ActiveComponent = () => {
    switch (activeTab) {
      case 'trends': return <TrendDiscovery onTopicSelect={handleTopicSelect} />;
      case 'analyze': return <ContentAnalyzer />;
      case 'strategy': return <StrategyGenerator selectedFocus={selectedFocus} />;
      case 'competitors': return <CompetitorTracker />;
      default: return null;
    }
  };

  return (
    <>
      <style>{`
        /* =====================================================
           CRITICAL RESET - Fixes the centering issue
           ===================================================== */
        
        html, body, #root {
          margin: 0 !important;
          padding: 0 !important;
          width: 100% !important;
          height: auto !important;
          min-height: 100vh !important;
        }

        body {
          display: block !important;
          place-items: unset !important;
          text-align: left !important;
          font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', 'Roboto', 'Oxygen', 'Ubuntu', 'Cantarell', sans-serif !important;
          background: #0f172a !important;
          color: #1e293b !important;
          line-height: 1.6 !important;
          -webkit-font-smoothing: antialiased !important;
          -moz-osx-font-smoothing: grayscale !important;
          overflow-x: hidden !important;
        }

        * {
          box-sizing: border-box;
        }

        /* =====================================================
           MAIN APP LAYOUT
           ===================================================== */
        
        .app-root {
          width: 100%;
          min-height: 100vh;
          background: linear-gradient(135deg, #1e3a8a 0%, #7c3aed 50%, #db2777 100%);
          position: relative;
        }

        .app-root::before {
          content: '';
          position: absolute;
          top: 0;
          left: 0;
          right: 0;
          bottom: 0;
          background: 
            radial-gradient(circle at 20% 30%, rgba(59, 130, 246, 0.2) 0%, transparent 50%),
            radial-gradient(circle at 80% 70%, rgba(236, 72, 153, 0.2) 0%, transparent 50%);
          pointer-events: none;
        }

        /* =====================================================
           HEADER
           ===================================================== */
        
        .header {
          width: 100%;
          background: rgba(255, 255, 255, 0.95);
          backdrop-filter: blur(20px);
          box-shadow: 0 4px 30px rgba(0, 0, 0, 0.15);
          position: sticky;
          top: 0;
          z-index: 100;
          animation: slideDown 0.6s cubic-bezier(0.16, 1, 0.3, 1);
        }

        @keyframes slideDown {
          from {
            opacity: 0;
            transform: translateY(-100%);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        .header-content {
          max-width: 1400px;
          margin: 0 auto;
          padding: 1.25rem 2rem;
          display: flex;
          align-items: center;
          gap: 1rem;
        }

        .logo-icon {
          width: 50px;
          height: 50px;
          background: linear-gradient(135deg, #3b82f6 0%, #8b5cf6 50%, #ec4899 100%);
          border-radius: 14px;
          display: flex;
          align-items: center;
          justify-content: center;
          color: white;
          box-shadow: 0 10px 25px rgba(59, 130, 246, 0.4);
          animation: pulse 2s ease-in-out infinite;
        }

        @keyframes pulse {
          0%, 100% { transform: scale(1); }
          50% { transform: scale(1.05); }
        }

        .logo-text {
          font-size: 1.75rem;
          font-weight: 800;
          background: linear-gradient(135deg, #3b82f6 0%, #8b5cf6 50%, #ec4899 100%);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
        }

        /* =====================================================
           MAIN CONTAINER
           ===================================================== */
        
        .main-container {
          width: 100%;
          max-width: 1400px;
          margin: 0 auto;
          padding: 2.5rem 2rem;
          position: relative;
          z-index: 1;
        }

        .page-header {
          text-align: center;
          margin-bottom: 3rem;
          animation: fadeInUp 0.8s ease-out 0.2s both;
        }

        @keyframes fadeInUp {
          from {
            opacity: 0;
            transform: translateY(30px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        .page-title {
          font-size: clamp(2rem, 5vw, 3rem);
          font-weight: 900;
          color: white;
          margin-bottom: 0.75rem;
          text-shadow: 0 4px 20px rgba(0, 0, 0, 0.3);
          letter-spacing: -0.02em;
        }

        .page-subtitle {
          font-size: clamp(1rem, 2.5vw, 1.25rem);
          color: rgba(255, 255, 255, 0.95);
          font-weight: 400;
        }

        /* =====================================================
           TABS NAVIGATION
           ===================================================== */
        
        .tabs-container {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
          gap: 1rem;
          margin-bottom: 2.5rem;
          animation: fadeInUp 0.8s ease-out 0.4s both;
        }

        .tab-button {
          padding: 1.25rem 1.75rem;
          background: rgba(255, 255, 255, 0.1);
          backdrop-filter: blur(10px);
          border: 2px solid rgba(255, 255, 255, 0.2);
          border-radius: 16px;
          color: white;
          font-weight: 600;
          font-size: 1rem;
          cursor: pointer;
          transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 0.75rem;
          position: relative;
          overflow: hidden;
        }

        .tab-button::before {
          content: '';
          position: absolute;
          top: 0;
          left: -100%;
          width: 100%;
          height: 100%;
          background: linear-gradient(90deg, transparent, rgba(255, 255, 255, 0.2), transparent);
          transition: left 0.5s;
        }

        .tab-button:hover::before {
          left: 100%;
        }

        .tab-button:hover {
          background: rgba(255, 255, 255, 0.2);
          border-color: rgba(255, 255, 255, 0.4);
          transform: translateY(-3px);
          box-shadow: 0 12px 35px rgba(0, 0, 0, 0.2);
        }

        .tab-button.active {
          background: white;
          color: #3b82f6;
          border-color: white;
          box-shadow: 0 15px 45px rgba(0, 0, 0, 0.3);
          transform: translateY(-2px);
        }

        /* =====================================================
           CONTENT CARD
           ===================================================== */
        
        .content-card {
          width: 100%;
          background: rgba(255, 255, 255, 0.98);
          backdrop-filter: blur(20px);
          border-radius: 24px;
          padding: 3rem;
          box-shadow: 0 25px 70px rgba(0, 0, 0, 0.3);
          animation: fadeInUp 0.8s ease-out 0.6s both;
          min-height: 400px;
        }

        /* =====================================================
           COMPONENT WRAPPER
           ===================================================== */
        
        .component-wrapper {
          display: flex;
          flex-direction: column;
          gap: 2.5rem;
        }

        /* =====================================================
           SEARCH BAR
           ===================================================== */
        
        .search-bar {
          display: flex;
          gap: 1rem;
          align-items: stretch;
          flex-wrap: wrap;
        }

        .search-input {
          flex: 1;
          min-width: 250px;
          padding: 1.25rem 1.75rem;
          border: 2px solid #e2e8f0;
          border-radius: 14px;
          font-size: 1rem;
          background: white;
          color: #1e293b;
          transition: all 0.3s ease;
          font-family: inherit;
        }

        .search-input::placeholder {
          color: #94a3b8;
        }

        .search-input:focus {
          outline: none;
          border-color: #3b82f6;
          box-shadow: 0 0 0 4px rgba(59, 130, 246, 0.15);
        }

        .search-input:disabled {
          background: #f8fafc;
          cursor: not-allowed;
          opacity: 0.6;
        }

        .search-button {
          padding: 1.25rem 2.5rem;
          background: linear-gradient(135deg, #3b82f6 0%, #8b5cf6 100%);
          color: white;
          border: none;
          border-radius: 14px;
          font-weight: 700;
          font-size: 1rem;
          cursor: pointer;
          display: flex;
          align-items: center;
          gap: 0.75rem;
          transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
          box-shadow: 0 10px 25px rgba(59, 130, 246, 0.4);
          white-space: nowrap;
        }

        .search-button:hover:not(:disabled) {
          transform: translateY(-3px);
          box-shadow: 0 15px 35px rgba(59, 130, 246, 0.5);
        }

        .search-button:active:not(:disabled) {
          transform: translateY(-1px);
        }

        .search-button:disabled {
          opacity: 0.6;
          cursor: not-allowed;
          transform: none;
        }

        .spinning {
          animation: spin 1s linear infinite;
        }

        @keyframes spin {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }

        /* =====================================================
           LOADING STATE
           ===================================================== */
        
        .loading-state {
          text-align: center;
          padding: 4rem 2rem;
        }

        .loader-spinner {
          width: 60px;
          height: 60px;
          border: 5px solid #e2e8f0;
          border-top-color: #3b82f6;
          border-radius: 50%;
          margin: 0 auto 1.5rem;
          animation: spin 0.8s linear infinite;
        }

        .loading-state p {
          color: #64748b;
          font-weight: 600;
          font-size: 1.125rem;
        }

        /* =====================================================
           ERROR MESSAGE
           ===================================================== */
        
        .error-message {
          background: linear-gradient(135deg, #ef4444, #dc2626);
          color: white;
          padding: 1.25rem 1.75rem;
          border-radius: 14px;
          font-weight: 600;
          box-shadow: 0 10px 25px rgba(239, 68, 68, 0.3);
        }

        /* =====================================================
           TRENDS GRID
           ===================================================== */
        
        .trends-grid {
          display: grid;
          grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));
          gap: 1.5rem;
        }

        .trend-card {
          background: linear-gradient(135deg, #ffffff 0%, #f8f9fa 100%);
          border: 2px solid #e2e8f0;
          border-radius: 18px;
          padding: 2rem;
          cursor: pointer;
          transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
          position: relative;
          overflow: hidden;
        }

        .trend-card::before {
          content: '';
          position: absolute;
          top: 0;
          left: 0;
          right: 0;
          bottom: 0;
          background: linear-gradient(135deg, #3b82f6, #8b5cf6);
          opacity: 0;
          transition: opacity 0.3s ease;
        }

        .trend-card:hover::before {
          opacity: 0.06;
        }

        .trend-card:hover {
          transform: translateY(-6px) scale(1.02);
          border-color: #3b82f6;
          box-shadow: 0 20px 50px rgba(59, 130, 246, 0.25);
        }

        .trend-card-header {
          display: flex;
          justify-content: space-between;
          align-items: flex-start;
          margin-bottom: 1.25rem;
          position: relative;
          z-index: 1;
        }

        .trend-keyword {
          font-size: 1.25rem;
          font-weight: 700;
          color: #1e293b;
          line-height: 1.3;
          flex: 1;
          padding-right: 1rem;
        }

        .trend-score {
          background: linear-gradient(135deg, #3b82f6, #8b5cf6);
          color: white;
          padding: 0.35rem 0.9rem;
          border-radius: 20px;
          font-weight: 800;
          font-size: 0.875rem;
          box-shadow: 0 4px 12px rgba(59, 130, 246, 0.3);
          flex-shrink: 0;
        }

        .trend-meta {
          display: flex;
          justify-content: space-between;
          align-items: center;
          position: relative;
          z-index: 1;
        }

        .trend-platform {
          color: #64748b;
          font-weight: 600;
          font-size: 0.9375rem;
        }

        .trend-arrow {
          color: #3b82f6;
          transition: transform 0.3s ease;
        }

        .trend-card:hover .trend-arrow {
          transform: translateX(6px);
        }

        .no-results {
          grid-column: 1 / -1;
          text-align: center;
          padding: 3rem;
          color: #64748b;
          font-size: 1.125rem;
        }

        /* =====================================================
           METRICS GRID
           ===================================================== */
        
        .metrics-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(180px, 1fr));
          gap: 1.5rem;
        }

        .metric-card {
          background: linear-gradient(135deg, #ffffff 0%, #f8f9fa 100%);
          border-radius: 18px;
          padding: 2rem 1.5rem;
          text-align: center;
          border: 3px solid;
          transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
          position: relative;
          overflow: hidden;
        }

        .metric-card::before {
          content: '';
          position: absolute;
          top: 0;
          left: 0;
          width: 100%;
          height: 4px;
          background: linear-gradient(90deg, transparent, currentColor, transparent);
          opacity: 0;
          transition: opacity 0.3s;
        }

        .metric-card:hover::before {
          opacity: 1;
        }

        .metric-card:hover {
          transform: translateY(-8px);
          box-shadow: 0 20px 50px rgba(0, 0, 0, 0.15);
        }

        .metric-views { border-color: #3b82f6; color: #3b82f6; }
        .metric-likes { border-color: #ec4899; color: #ec4899; }
        .metric-comments { border-color: #8b5cf6; color: #8b5cf6; }
        .metric-engagement { border-color: #10b981; color: #10b981; }

        .metric-icon {
          font-size: 2rem;
          margin-bottom: 0.5rem;
          filter: grayscale(0.2);
        }

        .metric-value {
          font-size: 2.5rem;
          font-weight: 900;
          color: inherit;
          margin-bottom: 0.5rem;
          line-height: 1;
        }

        .metric-label {
          color: #64748b;
          font-weight: 600;
          font-size: 0.875rem;
          text-transform: uppercase;
          letter-spacing: 0.05em;
        }

        /* =====================================================
           ANALYSIS SECTION
           ===================================================== */
        
        .analysis-section,
        .strategy-section,
        .competitors-section {
          display: flex;
          flex-direction: column;
          gap: 1.5rem;
        }

        .analysis-card {
          background: linear-gradient(135deg, #f8fafc 0%, #ffffff 100%);
          border-radius: 18px;
          padding: 2rem;
          border-left: 4px solid #3b82f6;
          box-shadow: 0 4px 20px rgba(0, 0, 0, 0.05);
          transition: all 0.3s ease;
        }

        .analysis-card:hover {
          box-shadow: 0 8px 30px rgba(0, 0, 0, 0.1);
          transform: translateX(4px);
        }

        .analysis-card.featured {
          background: linear-gradient(135deg, rgba(59, 130, 246, 0.05) 0%, rgba(139, 92, 246, 0.05) 100%);
          border-left: 4px solid #8b5cf6;
        }

        .analysis-card h4,
        .analysis-card h5 {
          margin-bottom: 1rem;
          color: #1e293b;
        }

        .analysis-card h4 {
          font-size: 1.5rem;
          font-weight: 700;
        }

        .analysis-card h5 {
          font-size: 1.125rem;
          font-weight: 600;
        }

        .analysis-card p {
          color: #475569;
          line-height: 1.8;
          font-size: 1.0625rem;
        }

        .analysis-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
          gap: 1.5rem;
        }

        /* =====================================================
           TAGS
           ===================================================== */
        
        .tag-group {
          display: flex;
          flex-wrap: wrap;
          gap: 0.75rem;
        }

        .tag {
          background: linear-gradient(135deg, #3b82f6, #8b5cf6);
          color: white;
          padding: 0.5rem 1.25rem;
          border-radius: 20px;
          font-size: 0.875rem;
          font-weight: 600;
          box-shadow: 0 4px 12px rgba(59, 130, 246, 0.2);
          transition: all 0.3s ease;
        }

        .tag:hover {
          transform: translateY(-2px);
          box-shadow: 0 6px 16px rgba(59, 130, 246, 0.3);
        }

        /* =====================================================
           LISTS
           ===================================================== */
        
        .insight-list,
        .takeaway-list,
        .calendar-list {
          list-style: none;
          display: flex;
          flex-direction: column;
          gap: 0.75rem;
        }

        .insight-list li,
        .takeaway-list li,
        .calendar-list li {
          padding: 1rem 1.25rem 1rem 3rem;
          background: rgba(59, 130, 246, 0.05);
          border-radius: 12px;
          color: #334155;
          font-weight: 500;
          position: relative;
          transition: all 0.3s ease;
          border-left: 3px solid transparent;
        }

        .insight-list li:hover,
        .takeaway-list li:hover,
        .calendar-list li:hover {
          background: rgba(59, 130, 246, 0.1);
          border-left-color: #3b82f6;
          transform: translateX(4px);
        }

        .insight-list li::before,
        .takeaway-list li::before {
          content: '✓';
          position: absolute;
          left: 1rem;
          color: #3b82f6;
          font-weight: 700;
          font-size: 1.25rem;
        }

        .calendar-list li::before {
          content: '📅';
          position: absolute;
          left: 1rem;
          font-size: 1.25rem;
        }

        /* =====================================================
           FORM FIELDS
           ===================================================== */
        
        .form-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
          gap: 1.5rem;
        }

        .form-field {
          display: flex;
          flex-direction: column;
          gap: 0.75rem;
        }

        .form-label {
          font-weight: 700;
          color: #334155;
          font-size: 0.875rem;
          text-transform: uppercase;
          letter-spacing: 0.05em;
        }

        .form-input {
          padding: 1.25rem 1.5rem;
          border: 2px solid #e2e8f0;
          border-radius: 14px;
          font-size: 1rem;
          background: white;
          color: #1e293b;
          transition: all 0.3s ease;
          font-family: inherit;
        }

        .form-input::placeholder {
          color: #94a3b8;
        }

        .form-input:focus {
          outline: none;
          border-color: #3b82f6;
          box-shadow: 0 0 0 4px rgba(59, 130, 246, 0.15);
        }

        .form-input:disabled {
          background: #f8fafc;
          cursor: not-allowed;
          opacity: 0.6;
        }

        .generate-button {
          width: 100%;
          padding: 1.5rem 2rem;
          background: linear-gradient(135deg, #3b82f6 0%, #8b5cf6 100%);
          color: white;
          border: none;
          border-radius: 14px;
          font-weight: 700;
          font-size: 1.125rem;
          cursor: pointer;
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 0.75rem;
          transition: all 0.3s ease;
          margin-top: 1rem;
          box-shadow: 0 10px 25px rgba(59, 130, 246, 0.4);
        }

        .generate-button:hover:not(:disabled) {
          transform: translateY(-3px);
          box-shadow: 0 15px 40px rgba(59, 130, 246, 0.5);
        }

        .generate-button:active:not(:disabled) {
          transform: translateY(-1px);
        }

        .generate-button:disabled {
          opacity: 0.6;
          cursor: not-allowed;
          transform: none;
        }

        /* =====================================================
           COMPETITORS SECTION
           ===================================================== */
        
        .section-title {
          font-size: 1.75rem;
          font-weight: 700;
          color: #1e293b;
          margin-bottom: 1.5rem;
        }

        .competitors-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
          gap: 1.5rem;
        }

        .competitor-card {
          background: linear-gradient(135deg, #f8fafc 0%, #ffffff 100%);
          border-radius: 18px;
          padding: 2rem;
          border: 2px solid #e2e8f0;
          transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
          position: relative;
          overflow: hidden;
        }

        .competitor-card::before {
          content: '';
          position: absolute;
          top: 0;
          left: 0;
          width: 4px;
          height: 100%;
          background: linear-gradient(180deg, #3b82f6, #8b5cf6);
          transform: scaleY(0);
          transition: transform 0.3s ease;
        }

        .competitor-card:hover::before {
          transform: scaleY(1);
        }

        .competitor-card:hover {
          transform: translateY(-6px);
          border-color: #3b82f6;
          box-shadow: 0 20px 50px rgba(59, 130, 246, 0.2);
        }

        .competitor-name {
          font-size: 1.5rem;
          font-weight: 700;
          color: #1e293b;
          margin-bottom: 1.5rem;
        }

        .competitor-stats {
          display: flex;
          flex-direction: column;
          gap: 1.25rem;
        }

        .stat {
          display: flex;
          flex-direction: column;
          gap: 0.5rem;
        }

        .stat-label {
          font-size: 0.875rem;
          font-weight: 600;
          color: #64748b;
          text-transform: uppercase;
          letter-spacing: 0.05em;
        }

        .stat-bar {
          height: 10px;
          background: #e2e8f0;
          border-radius: 10px;
          overflow: hidden;
          position: relative;
        }

        .stat-fill {
          height: 100%;
          background: linear-gradient(90deg, #3b82f6, #8b5cf6);
          border-radius: 10px;
          transition: width 0.8s cubic-bezier(0.4, 0, 0.2, 1);
          position: relative;
        }

        .stat-fill::after {
          content: '';
          position: absolute;
          top: 0;
          left: 0;
          right: 0;
          bottom: 0;
          background: linear-gradient(90deg, transparent, rgba(255, 255, 255, 0.3), transparent);
          animation: shimmer 2s infinite;
        }

        @keyframes shimmer {
          0% { transform: translateX(-100%); }
          100% { transform: translateX(100%); }
        }

        .stat-value {
          font-size: 1.25rem;
          font-weight: 700;
          color: #3b82f6;
        }

        .stat-value-large {
          font-size: 2rem;
        }

        /* =====================================================
           RESPONSIVE DESIGN
           ===================================================== */
        
        @media (max-width: 768px) {
          .header-content {
            padding: 1rem;
          }

          .logo-icon {
            width: 40px;
            height: 40px;
          }

          .logo-text {
            font-size: 1.25rem;
          }

          .main-container {
            padding: 1.5rem 1rem;
          }

          .page-header {
            margin-bottom: 2rem;
          }

          .content-card {
            padding: 1.5rem;
          }

          .tabs-container {
            grid-template-columns: 1fr;
            gap: 0.75rem;
          }

          .tab-button {
            padding: 1rem 1.5rem;
          }

          .search-bar {
            flex-direction: column;
          }

          .search-input,
          .search-button {
            width: 100%;
          }

          .trends-grid,
          .metrics-grid,
          .analysis-grid,
          .competitors-grid,
          .form-grid {
            grid-template-columns: 1fr;
          }

          .metric-value {
            font-size: 2rem;
          }

          .analysis-card h4 {
            font-size: 1.25rem;
          }

          .competitor-name {
            font-size: 1.25rem;
          }
        }

        @media (max-width: 480px) {
          .page-title {
            font-size: 1.75rem;
          }

          .page-subtitle {
            font-size: 0.9375rem;
          }

          .content-card {
            padding: 1.25rem;
            border-radius: 16px;
          }

          .tab-button {
            padding: 0.875rem 1.25rem;
            font-size: 0.9375rem;
          }

          .metric-icon {
            font-size: 1.5rem;
          }

          .metric-value {
            font-size: 1.75rem;
          }
        }

        /* =====================================================
           SMOOTH SCROLL & ACCESSIBILITY
           ===================================================== */
        
        @media (prefers-reduced-motion: no-preference) {
          html {
            scroll-behavior: smooth;
          }
        }

        @media (prefers-reduced-motion: reduce) {
          *,
          *::before,
          *::after {
            animation-duration: 0.01ms !important;
            animation-iteration-count: 1 !important;
            transition-duration: 0.01ms !important;
          }
        }

        /* Focus styles for accessibility */
        button:focus-visible,
        input:focus-visible {
          outline: 3px solid #3b82f6;
          outline-offset: 2px;
        }
      `}</style>

      <div className="app-root">
        <header className="header">
          <div className="header-content">
            <div className="logo-icon">
              <Sparkles size={24} />
            </div>
            <h1 className="logo-text">AI Strategy Engine</h1>
          </div>
        </header>

        <main className="main-container">
          <div className="page-header">
            <h1 className="page-title">Content Strategy Dashboard</h1>
            <p className="page-subtitle">AI-powered insights for your content success</p>
          </div>

          <nav className="tabs-container">
            {tabs.map(tab => {
              const Icon = tab.icon;
              return (
                <button
                  key={tab.id}
                  className={`tab-button ${activeTab === tab.id ? 'active' : ''}`}
                  onClick={() => setActiveTab(tab.id)}
                >
                  <Icon size={20} />
                  <span>{tab.label}</span>
                </button>
              );
            })}
          </nav>

          <div className="content-card">
            <ActiveComponent />
          </div>
        </main>
      </div>
    </>
  );
}

export default App;