import React, { useState, useCallback, useMemo } from 'react';
import { Sparkles, TrendingUp, Microscope, Target, Users, Clock, User, LogIn, Search, Loader2, X, AlertTriangle, Eye, Heart, MessageCircle, ArrowUp, Zap, Link, Send } from 'lucide-react';

// --- Trend Discovery Component (Retained) ---
const TrendDiscovery = ({ onAnalyzeTrend }) => {
  const [query, setQuery] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [trends, setTrends] = useState([]);
  const [error, setError] = useState(null);

  const mockTrends = useMemo(() => [
    { id: 1, keyword: "Vertical Video Editing Tools", score: 92, platform: "YouTube", source: "Top 5 Tutorials", url: "https://youtube.com/watch?v=123" },
    { id: 2, keyword: "AI Ethics in Content Creation", score: 85, platform: "Reddit", source: "r/technology", url: "https://reddit.com/r/technology/ai_ethics" },
    { id: 3, keyword: "Decentralized Social Media", score: 78, platform: "YouTube", source: "Channel: FutureTech", url: "https://youtube.com/channel/futuretech" },
    { id: 4, keyword: "DIY Smart Home Security Hacks", score: 95, platform: "Reddit", source: "r/DIY", url: "https://reddit.com/r/DIY/smarthome" },
    { id: 5, keyword: "Micro-SaaS for Niche Markets", score: 98, platform: "Twitter/X", source: "Top 10 Influencers", url: "https://twitter.com/microsaas" },
    { id: 6, keyword: "Sustainable Fashion Trends", score: 88, platform: "YouTube", source: "Fashion Forward", url: "https://youtube.com/fashionforward" },
    { id: 7, keyword: "Web3 Gaming Revolution", score: 91, platform: "Reddit", source: "r/gaming", url: "https://reddit.com/r/gaming/web3" },
  ], []);

  const handleSearch = useCallback(() => {
    setIsLoading(true);
    setError(null);
    setTrends([]);
    setTimeout(() => {
      let results;
      if (query.toLowerCase().includes('error')) {
        setError("API limit reached. Please try again later.");
        results = [];
      } else if (query) {
        results = mockTrends.filter(t => t.keyword.toLowerCase().includes(query.toLowerCase()));
      } else {
        results = mockTrends; 
      }
      setTrends(results);
      setIsLoading(false);
    }, 1500);
  }, [query, mockTrends]);

  useState(() => {
    setTrends(mockTrends);
  }, [mockTrends]);

  return (
    <div className="component-wrapper">
      <h2 className="section-title"><TrendingUp size={24} /> Trend Search & Discovery</h2>
      <p className="section-subtitle">Find emerging topics across platforms to fuel your next content hit.</p>
      
      <div className="search-bar">
        <input 
          type="text" 
          className="search-input" 
          placeholder="Enter keyword or topic (e.g., 'web3 gaming', 'keto recipes')"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          onKeyDown={(e) => e.key === 'Enter' && handleSearch()}
        />
        <button 
          className="search-button" 
          onClick={handleSearch}
          disabled={isLoading}
        >
          {isLoading ? <Loader2 size={20} className="spinning" /> : <Search size={20} />}
          {isLoading ? 'Searching...' : 'Search Trends'}
        </button>
      </div>

      {error && <div className="error-message"><AlertTriangle size={20} style={{marginRight: '0.75rem'}} />{error}</div>}

      {isLoading && (
        <div className="loading-state">
          <div className="loader-spinner"></div>
          <p>Analyzing billions of data points...</p>
        </div>
      )}

      {!isLoading && trends.length > 0 && (
        <div className="platform-group">
          <h3 className="platform-title"><TrendingUp size={20} /> Latest Trends ({trends.length})</h3>
          <div className="trends-grid">
            {trends.map(trend => (
              <div key={trend.id} className="trend-card">
                <div className="trend-card-header">
                  <p className="trend-keyword">{trend.keyword}</p>
                  <span className="trend-score">{trend.score}</span>
                </div>
                <div className="trend-meta">
                  <span className="trend-source">{trend.platform} - {trend.source}</span>
                  <button 
                    className="analyze-button"
                    onClick={() => onAnalyzeTrend(trend)}
                  >
                    Analyze
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {!isLoading && trends.length === 0 && !error && (
        <div className="no-results">
          <X size={30} style={{marginBottom: '1rem'}}/>
          <p>No results found for "{query}". Try a different keyword!</p>
        </div>
      )}
    </div>
  );
};

// --- 2. Enhanced Content Analyzer Component ---
const ContentAnalyzer = ({ trendToAnalyze, onAnalysisComplete }) => {
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [showResults, setShowResults] = useState(false);
  const [topic, setTopic] = useState(trendToAnalyze ? trendToAnalyze.keyword : '');
  const [url, setUrl] = useState(trendToAnalyze ? trendToAnalyze.url : '');

  // Reset internal state when a new trend is selected
  React.useEffect(() => {
    setTopic(trendToAnalyze ? trendToAnalyze.keyword : '');
    setUrl(trendToAnalyze ? trendToAnalyze.url : '');
    setShowResults(false);
  }, [trendToAnalyze]);

  const mockAnalysis = useMemo(() => ({
    views: '2.4M',
    engagement: '186K',
    positiveRate: '94%',
    comments: '12.5K',
    insights: [
      'Peak engagement occurs on weekdays between 2-4 PM EST',
      'Tutorial-style content outperforms product reviews by 3x',
      'Videos under 10 minutes receive 40% more completion',
      'Strong correlation with productivity and efficiency themes'
    ],
    demographics: 'Primary: 25-34 years old, tech-savvy professionals',
    gap: 'Lack of beginner-friendly mobile editing tutorials'
  }), []);

  const handleAnalyze = () => {
    setIsAnalyzing(true);
    // Notify parent component that analysis is starting/complete
    if (onAnalysisComplete) onAnalysisComplete(mockAnalysis);
    
    setTimeout(() => {
      setIsAnalyzing(false);
      setShowResults(true);
    }, 2000);
  };

  return (
    <div className="component-wrapper">
      <h2 className="section-title"><Microscope size={24} /> Content Analyzer</h2>
      <p className="section-subtitle">Input a topic or content URL for a deep dive into performance metrics and patterns.</p>

      <div className="form-grid">
        <div className="form-field">
          <label className="form-label">Topic/Keyword</label>
          <input 
            type="text" 
            className="form-input" 
            value={topic} 
            onChange={(e) => setTopic(e.target.value)} 
            placeholder="e.g., Vertical Video Editing Tools"
            disabled={isAnalyzing}
          />
        </div>
        <div className="form-field">
          <label className="form-label">Source URL (Optional)</label>
          <input 
            type="text" 
            className="form-input" 
            value={url} 
            onChange={(e) => setUrl(e.target.value)} 
            placeholder="e.g., https://youtube.com/trend"
            disabled={isAnalyzing}
          />
        </div>
      </div>
      
      {!showResults && (
        <button 
          className="search-button" 
          onClick={handleAnalyze} 
          style={{width: '100%', marginTop: '1.5rem'}}
          disabled={isAnalyzing || !topic}
        >
          {isAnalyzing ? <Loader2 size={20} className="spinning" /> : <Microscope size={20} />}
          {isAnalyzing ? 'Running Deep Analysis...' : 'Start Deep Analysis'}
        </button>
      )}

      {isAnalyzing && (
        <div className="loading-state">
          <div className="loader-spinner"></div>
          <p>Running AI analysis on content patterns...</p>
        </div>
      )}

      {showResults && (
        <>
          <h3 className="section-title" style={{marginTop: '2rem', borderBottom: 'none'}}><Zap size={24} /> Analysis Complete</h3>
          <div className="metrics-grid">
            <div className="metric-card metric-views">
              <div className="metric-icon"><Eye size={28} color="#3b82f6" /></div>
              <div className="metric-value">{mockAnalysis.views}</div>
              <div className="metric-label">Total Views</div>
            </div>
            <div className="metric-card metric-likes">
              <div className="metric-icon"><Heart size={28} color="#ec4899" /></div>
              <div className="metric-value">{mockAnalysis.engagement}</div>
              <div className="metric-label">Engagement</div>
            </div>
            <div className="metric-card metric-upvotes">
              <div className="metric-icon"><ArrowUp size={28} color="#f97316" /></div>
              <div className="metric-value">{mockAnalysis.positiveRate}</div>
              <div className="metric-label">Positive Rate</div>
            </div>
            <div className="metric-card metric-comments">
              <div className="metric-icon"><MessageCircle size={28} color="#8b5cf6" /></div>
              <div className="metric-value">{mockAnalysis.comments}</div>
              <div className="metric-label">Comments</div>
            </div>
          </div>

          <div className="analysis-section">
            <div className="analysis-card featured">
              <h4 style={{marginTop: 0, color: '#1e293b'}}>Key Insights</h4>
              <ul className="insight-list">
                {mockAnalysis.insights.map((insight, i) => <li key={i}>{insight}</li>)}
              </ul>
            </div>
            <div className="analysis-grid">
              <div className="analysis-card">
                <h4 style={{marginTop: 0, color: '#1e293b'}}>Audience Demographics</h4>
                <p style={{color: '#64748b', margin: 0}}>{mockAnalysis.demographics}</p>
              </div>
              <div className="analysis-card">
                <h4 style={{marginTop: 0, color: '#1e293b'}}>Content Gap</h4>
                <p style={{color: '#64748b', margin: 0}}>{mockAnalysis.gap}</p>
              </div>
            </div>
          </div>
        </>
      )}
    </div>
  );
};

// --- 3. Enhanced Strategy Generator Component ---
const StrategyGenerator = ({ trend, analysis }) => {
  const [isGenerating, setIsGenerating] = useState(false);
  const [strategy, setStrategy] = useState(null);
  const [isSaved, setIsSaved] = useState(false);

  const handleGenerate = () => {
    setIsGenerating(true);
    setIsSaved(false);
    setTimeout(() => {
      setStrategy({
        trendKeyword: trend.keyword,
        format: 'YouTube Tutorial Series',
        duration: '8-12 minutes per video',
        topics: ['Getting Started Guide', 'Advanced Techniques', 'Common Mistakes'],
        seoKeywords: ['vertical video editing', 'mobile creator', 'quick cuts', 'short form trends'],
        distribution: ['YouTube Shorts', 'Instagram Reels', 'TikTok']
      });
      setIsGenerating(false);
    }, 2000);
  };
  
  const handleSave = () => {
    setIsSaved(true);
    // In a real app, this would send the 'strategy' object to a backend history API
    setTimeout(() => setIsSaved(false), 3000);
  };

  if (!trend || !analysis) {
    return (
      <div className="component-wrapper">
        <h2 className="section-title"><Target size={24} /> Strategy Generator</h2>
        <div className="callout-info">Complete an **Analysis** in Content Analyzer to unlock a custom strategy.</div>
      </div>
    );
  }

  return (
    <div className="component-wrapper">
      <h2 className="section-title"><Target size={24} /> Strategy Generator</h2>
      
      {!strategy && !isGenerating && (
        <>
          <div className="callout-info" style={{borderLeftColor: '#16a34a', marginBottom: '2rem'}}>
            Based on analysis of <strong>{trend.keyword}</strong>, your winning strategy is ready to be generated!
          </div>
          <button 
            className="generate-button" 
            onClick={handleGenerate}
          >
            <Target size={20} /> Generate Content Strategy
          </button>
        </>
      )}

      {isGenerating && (
        <div className="loading-state">
          <div className="loader-spinner" style={{borderColor: '#16a34a', borderTopColor: '#22c55e'}}></div>
          <p>Crafting your winning content strategy...</p>
        </div>
      )}

      {strategy && (
        <div className="analysis-section">
          <div className="analysis-card featured">
            <h4 style={{marginTop: 0, color: '#1e293b'}}>Recommended Strategy for: {strategy.trendKeyword}</h4>
            <div className="strategy-details-grid">
              <div>
                <label className="form-label">Content Format</label>
                <div className="strategy-detail-value">
                  <span className="tag format-tag">{strategy.format}</span>
                </div>
              </div>
              <div>
                <label className="form-label">Optimal Duration</label>
                <div className="strategy-detail-value">
                  <span className="tag time-tag">{strategy.duration}</span>
                </div>
              </div>
            </div>
          </div>
          
          <div className="analysis-card">
            <h4 style={{marginTop: 0, color: '#1e293b'}}>Content Calendar Topics</h4>
            <ul className="calendar-list">
              {strategy.topics.map((topic, idx) => (
                <li key={idx}><strong>Week {idx + 1}:</strong> {topic}</li>
              ))}
            </ul>
          </div>
          
          <div className="analysis-grid">
            <div className="analysis-card">
              <h4 style={{marginTop: 0, color: '#1e293b'}}>SEO & Tags</h4>
              <div className="tag-group">
                {strategy.seoKeywords.map((keyword, idx) => (
                  <span key={idx} className="tag topic-tag">{keyword}</span>
                ))}
              </div>
            </div>
            <div className="analysis-card">
              <h4 style={{marginTop: 0, color: '#1e293b'}}>Distribution Channels</h4>
              <div className="tag-group">
                {strategy.distribution.map((channel, idx) => (
                  <span key={idx} className="tag time-tag">{channel}</span>
                ))}
              </div>
            </div>
          </div>
          
          <button 
            className="generate-button" 
            onClick={handleSave}
            style={{ 
              background: isSaved ? 'linear-gradient(135deg, #10b981 0%, #34d399 100%)' : undefined,
              boxShadow: isSaved ? '0 10px 25px rgba(16, 185, 129, 0.4)' : undefined
            }}
          >
            {isSaved ? <Clock size={20} /> : <Zap size={20} />}
            {isSaved ? 'Strategy Saved to History!' : 'Save Strategy'}
          </button>
        </div>
      )}
    </div>
  );
};

// Competitor Tracker Component (Retained)
const CompetitorTracker = () => (
  <div className="component-wrapper">
    <h2 className="section-title"><Users size={24} /> Competitor Intel</h2>
    <div className="callout-info">Monitor content performance of key competitors to stay ahead.</div>
    <div className="competitors-grid" style={{marginTop: '2rem'}}>
      <div className="competitor-card">
        <div className="competitor-header">
          <h3 className="competitor-name">Tech Tutorial Pro</h3>
          <span className="platform-tag youtube">YouTube</span>
        </div>
        <div className="competitor-details">
          <div className="competitor-stat"><strong>Subscribers:</strong> 2.4M</div>
          <div className="competitor-stat"><strong>Avg Views:</strong> 450K per video</div>
          <div className="competitor-stat"><strong>Upload Frequency:</strong> 3x per week</div>
        </div>
      </div>
      <div className="competitor-card">
        <div className="competitor-header">
          <h3 className="competitor-name">Creative Studios</h3>
          <span className="platform-tag youtube">YouTube</span>
        </div>
        <div className="competitor-details">
          <div className="competitor-stat"><strong>Subscribers:</strong> 1.8M</div>
          <div className="competitor-stat"><strong>Avg Views:</strong> 320K per video</div>
          <div className="competitor-stat"><strong>Upload Frequency:</strong> 2x per week</div>
        </div>
      </div>
    </div>
  </div>
);

// History Component (Retained)
const History = () => {
  const [expandedId, setExpandedId] = useState(null);
  const historyItems = [
    { id: 1, title: "Vertical Video Editing Strategy", date: "Oct 10, 2025", format: "Tutorial Series", topics: 3, status: "Completed" },
    { id: 2, title: "AI Ethics Content Plan", date: "Oct 8, 2025", format: "Discussion Video", topics: 5, status: "In Progress" },
    { id: 3, title: "Micro-SaaS Market Entry Plan", date: "Sep 29, 2025", format: "Twitter Thread", topics: 1, status: "Completed" },
  ];

  return (
    <div className="component-wrapper">
      <h2 className="section-title"><Clock size={24} /> Strategy History</h2>
      <p className="section-subtitle">Review and re-deploy past content strategies and plans.</p>
      <div className="history-list">
        {historyItems.map(item => (
          <div key={item.id} className="history-item">
            <button 
              className="history-header"
              onClick={() => setExpandedId(expandedId === item.id ? null : item.id)}
            >
              <div className="history-title-section">
                <div className="history-title">{item.title}</div>
                <div className="history-date">Created: {item.date}</div>
              </div>
              <div style={{display: 'flex', gap: '1rem', alignItems: 'center'}}>
                 <span className={`tag ${item.status === 'Completed' ? 'generate-button' : 'time-tag'}`} style={{padding: '0.4rem 0.8rem', background: item.status === 'Completed' ? '#dcfce7' : '#fefce8', color: item.status === 'Completed' ? '#166534' : '#a16207'}}>{item.status}</span>
                 <span>{expandedId === item.id ? '−' : '+'}</span>
              </div>
            </button>
            {expandedId === item.id && (
              <div className="history-content">
                <p><strong>Content Format:</strong> {item.format}</p>
                <p><strong>Pieces Planned:</strong> {item.topics}</p>
                <button className="search-button" style={{padding: '0.75rem 1.5rem', width: 'auto', fontSize: '0.9rem'}}>
                    <Send size={16} /> Re-deploy Strategy
                </button>
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
};

// --- 1. Enhanced User Profile Component ---
const UserProfile = ({ user, onLogout }) => {
  const [accountName, setAccountName] = useState(user.name);
  const [primaryPlatform, setPrimaryPlatform] = useState('YouTube');
  
  return (
    <div className="component-wrapper" style={{ maxWidth: '700px', margin: '0 auto' }}>
      <h2 className="section-title" style={{ justifyContent: 'center' }}><User size={28} /> Account Settings</h2>
      <p className="section-subtitle" style={{textAlign: 'center'}}>Manage your profile, subscription, and service preferences.</p>

      <div className="analysis-card featured" style={{ textAlign: 'left', padding: '2.5rem' }}>
        <h4 style={{marginTop: 0, borderBottom: '1px solid #e2e8f0', paddingBottom: '0.75rem'}}>User & Identity</h4>
        <div className="form-grid">
          <div className="form-field">
            <label className="form-label">Name</label>
            <input 
              type="text" 
              className="form-input" 
              value={accountName} 
              onChange={(e) => setAccountName(e.target.value)}
            />
          </div>
          <div className="form-field">
            <label className="form-label">Email</label>
            <input 
              type="email" 
              className="form-input" 
              value={user.email} 
              disabled
            />
          </div>
        </div>

        <h4 style={{marginTop: '2rem', borderBottom: '1px solid #e2e8f0', paddingBottom: '0.75rem'}}>App Preferences</h4>
        <div className="form-grid">
          <div className="form-field">
            <label className="form-label">Primary Platform Focus</label>
            <select className="form-input" value={primaryPlatform} onChange={(e) => setPrimaryPlatform(e.target.value)}>
                <option value="YouTube">YouTube</option>
                <option value="Reddit">Reddit</option>
                <option value="Twitter/X">Twitter/X</option>
                <option value="Blog/SEO">Blog/SEO</option>
            </select>
          </div>
          <div className="form-field">
            <label className="form-label">API Usage Limit</label>
            <p className="strategy-detail-value">4,890 / 5,000 requests</p>
          </div>
        </div>

        <h4 style={{marginTop: '2rem', borderBottom: '1px solid #e2e8f0', paddingBottom: '0.75rem'}}>Subscription</h4>
        <div className="strategy-details-grid" style={{gridTemplateColumns: '1fr 1fr'}}>
          <div className="form-field">
            <label className="form-label">Tier</label>
            <p className="strategy-detail-value"><span className="tag format-tag">Pro Analyst</span></p>
          </div>
          <div className="form-field">
            <label className="form-label">Billing Date</label>
            <p className="strategy-detail-value">November 15, 2025</p>
          </div>
        </div>
        
        <button 
          className="search-button" 
          onClick={onLogout}
          style={{ background: 'linear-gradient(135deg, #ef4444 0%, #dc2626 100%)', marginTop: '2.5rem', width: '100%' }}
        >
          <LogIn size={20} style={{transform: 'rotate(180deg)'}}/> Log Out
        </button>
      </div>
    </div>
  );
};

// Login Component (Retained)
const Login = ({ onLogin }) => {
  const [email, setEmail] = useState('user@trendpilot.ai'); 
  const [password, setPassword] = useState('password123');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!email || !password) {
      setError("Please enter both email and password.");
      return;
    }
    
    setIsLoading(true);
    setError(null);

    setTimeout(() => {
      if (email === 'fail@test.com') {
        setError("Invalid credentials. Please try again.");
        setIsLoading(false);
      } else {
        const mockUser = { 
          name: "Alex ContentPro", 
          email: email
        };
        onLogin(mockUser);
      }
    }, 1500);
  };

  return (
    <div className="login-wrapper">
      <div className="content-card" style={{ maxWidth: '450px', padding: '3rem' }}>
        <div style={{ textAlign: 'center', marginBottom: '2rem' }}>
          <div className="logo-icon" style={{margin: '0 auto 1rem'}}><Sparkles size={28} /></div>
          <h2 className="logo-text" style={{fontSize: '2.25rem'}}>TrendPilot AI</h2>
        </div>
        
        <h3 className="section-title" style={{ justifyContent: 'center', borderBottom: 'none' }}><LogIn size={24} /> Welcome Back</h3>
        <p className="section-subtitle" style={{ textAlign: 'center', marginBottom: '2rem', marginTop: 0 }}>Sign in to access your dashboard.</p>

        {error && <div className="error-message" style={{ marginBottom: '1.5rem' }}>{error}</div>}

        <form onSubmit={handleSubmit} style={{display: 'flex', flexDirection: 'column', gap: '1.5rem'}}>
          <div className="form-field">
            <label className="form-label" htmlFor="email">Email Address</label>
            <input 
              id="email" 
              type="email" 
              className="form-input" 
              placeholder="your@email.com" 
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              disabled={isLoading}
            />
          </div>
          <div className="form-field">
            <label className="form-label" htmlFor="password">Password</label>
            <input 
              id="password" 
              type="password" 
              className="form-input" 
              placeholder="••••••••" 
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              disabled={isLoading}
            />
          </div>
          
          <button 
            type="submit" 
            className="search-button" 
            disabled={isLoading}
            style={{ marginTop: '0.5rem', width: '100%' }}
          >
            {isLoading ? <Loader2 size={20} className="spinning" /> : <LogIn size={20} />}
            {isLoading ? 'Authenticating...' : 'Sign In'}
          </button>
        </form>

        <p style={{ textAlign: 'center', marginTop: '1.5rem', color: '#64748b', fontSize: '0.9rem' }}>
          Hint: Use pre-filled credentials or try `fail@test.com` to see an error.
        </p>
      </div>
    </div>
  );
};

// Main App Component
function App() {
  const [appView, setAppView] = useState('login'); 
  const [user, setUser] = useState(null); 
  const [activeTab, setActiveTab] = useState('trends');
  const [selectedTrend, setSelectedTrend] = useState(null);
  const [analysisResult, setAnalysisResult] = useState(null);

  const handleLogin = (authenticatedUser) => {
    setUser(authenticatedUser);
    setAppView('dashboard');
    setActiveTab('trends'); 
    setSelectedTrend(null);
    setAnalysisResult(null);
  };

  const handleLogout = () => {
    setUser(null);
    setAppView('login');
    setActiveTab('trends'); 
    setSelectedTrend(null);
    setAnalysisResult(null);
  };

  const handleAnalyzeTrend = (trendItem) => {
    setSelectedTrend(trendItem);
    setAnalysisResult({ sentiment: 'Very Positive', engagementRate: 'High' }); // Mock data for strategy generator dependency
    setActiveTab('analyze'); 
  };
  
  const handleAnalysisComplete = (analysis) => {
    setAnalysisResult(analysis);
  };


  const tabs = [
    { id: 'trends', label: 'Trend Discovery', icon: TrendingUp },
    { id: 'analyze', label: 'Content Analyzer', icon: Microscope },
    { id: 'strategy', label: 'Strategy Generator', icon: Target },
    { id: 'competitors', label: 'Competitor Intel', icon: Users },
    { id: 'history', label: 'Strategy History', icon: Clock },
    { id: 'profile', label: 'Profile', icon: User },
  ];

  const ActiveComponent = () => {
    switch (activeTab) {
      case 'trends': 
        return <TrendDiscovery onAnalyzeTrend={handleAnalyzeTrend} />;
      case 'analyze': 
        return <ContentAnalyzer trendToAnalyze={selectedTrend} onAnalysisComplete={handleAnalysisComplete} />;
      case 'strategy': 
        return <StrategyGenerator trend={selectedTrend} analysis={analysisResult} />;
      case 'competitors': 
        return <CompetitorTracker />;
      case 'history':
        return <History />;
      case 'profile':
        return <UserProfile user={user} onLogout={handleLogout} />;
      default: 
        return null;
    }
  };

  if (appView === 'login') {
    return (
      <>
        <style>{`
          /* === Base Styles for Full Screen (Login View) === */
          * { margin: 0; padding: 0; box-sizing: border-box; }
          html, body, #root { width: 100%; min-height: 100vh; }
          body { 
            font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', 'Roboto', sans-serif;
            background: linear-gradient(135deg, #1e3a8a 0%, #7c3aed 50%, #db2777 100%);
            color: #1e293b;
            line-height: 1.6;
            -webkit-font-smoothing: antialiased;
            -moz-osx-font-smoothing: grayscale;
            position: relative;
          }
          body::before {
            content: '';
            position: fixed;
            top: 0;
            left: 0;
            right: 0;
            bottom: 0;
            background: radial-gradient(circle at 20% 30%, rgba(59, 130, 246, 0.2) 0%, transparent 50%),
                        radial-gradient(circle at 80% 70%, rgba(236, 72, 153, 0.2) 0%, transparent 50%);
            pointer-events: none;
            z-index: 0;
          }
          .login-wrapper {
            display: flex;
            align-items: center;
            justify-content: center;
            min-height: 100vh;
            padding: 2rem;
            width: 100%;
            position: relative;
            z-index: 1;
          }
          .content-card {
            background: rgba(255, 255, 255, 0.98);
            backdrop-filter: blur(20px);
            border-radius: 24px;
            box-shadow: 0 25px 70px rgba(0, 0, 0, 0.3);
            position: relative;
            z-index: 1;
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
            font-weight: 800;
            background: linear-gradient(135deg, #3b82f6 0%, #8b5cf6 50%, #ec4899 100%);
            -webkit-background-clip: text;
            -webkit-text-fill-color: transparent;
            background-clip: text;
          }
          .section-title {
            font-size: 1.5rem;
            font-weight: 700;
            color: #1e293b;
            display: flex;
            align-items: center;
            gap: 0.75rem;
          }
          .section-subtitle {
            color: #64748b;
            margin-top: 0.25rem;
          }
          .error-message {
            background: linear-gradient(135deg, #ef4444, #dc2626);
            color: white;
            padding: 1rem 1.5rem;
            border-radius: 14px;
            font-weight: 600;
            box-shadow: 0 10px 25px rgba(239, 68, 68, 0.3);
            display: flex;
            align-items: center;
          }
          .form-field {
            display: flex;
            flex-direction: column;
            gap: 0.5rem;
          }
          .form-label {
            font-weight: 700;
            color: #334155;
            font-size: 0.875rem;
            text-transform: uppercase;
            letter-spacing: 0.05em;
          }
          .form-input {
            padding: 1rem 1.5rem;
            border: 2px solid #e2e8f0;
            border-radius: 14px;
            font-size: 1rem;
            background: white;
            color: #1e293b;
            transition: all 0.3s ease;
            font-family: inherit;
          }
          .form-input:focus {
            outline: none;
            border-color: #3b82f6;
            box-shadow: 0 0 0 4px rgba(59, 130, 246, 0.15);
          }
          .form-input:disabled {
            opacity: 0.6;
            cursor: not-allowed;
          }
          .search-button {
            padding: 1rem 2rem;
            background: linear-gradient(135deg, #3b82f6 0%, #8b5cf6 100%);
            color: white;
            border: none;
            border-radius: 14px;
            font-weight: 700;
            font-size: 1rem;
            cursor: pointer;
            display: flex;
            align-items: center;
            justify-content: center;
            gap: 0.75rem;
            transition: all 0.3s;
            box-shadow: 0 10px 25px rgba(59, 130, 246, 0.4);
          }
          .search-button:hover:not(:disabled) {
            transform: translateY(-3px);
            box-shadow: 0 15px 35px rgba(59, 130, 246, 0.5);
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
        `}</style>
        <Login onLogin={handleLogin} />
      </>
    );
  }

  return (
    <>
      <style>{`
        /* === DASHBOARD STYLES (Adjusted for Sidebar) === */
        * { margin: 0; padding: 0; box-sizing: border-box; }
        html, body, #root { width: 100%; min-height: 100vh; }
        body { 
          font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', 'Roboto', sans-serif;
          background: #0f172a;
          color: #1e293b;
          line-height: 1.6;
          -webkit-font-smoothing: antialiased;
          -moz-osx-font-smoothing: grayscale;
        }
        .app-root {
          width: 100%;
          min-height: 100vh;
          background: linear-gradient(135deg, #1e3a8a 0%, #7c3aed 50%, #db2777 100%);
          position: relative;
          display: flex; /* NEW: Enable Flexbox for Sidebar + Main Content */
        }
        .app-root::before {
          content: '';
          position: absolute;
          top: 0;
          left: 0;
          right: 0;
          bottom: 0;
          background: radial-gradient(circle at 20% 30%, rgba(59, 130, 246, 0.2) 0%, transparent 50%),
                      radial-gradient(circle at 80% 70%, rgba(236, 72, 153, 0.2) 0%, transparent 50%);
          pointer-events: none;
        }
        
        /* --- Sidebar Styles --- */
        .sidebar {
          width: 250px; /* Fixed width for the sidebar */
          flex-shrink: 0;
          background: rgba(255, 255, 255, 0.95);
          backdrop-filter: blur(15px);
          box-shadow: 4px 0 30px rgba(0, 0, 0, 0.15);
          padding: 1.5rem 0;
          z-index: 50;
          display: flex;
          flex-direction: column;
          min-height: 100vh; /* Ensure it covers full height */
          position: sticky; 
          top: 0;
        }
        .sidebar-header {
            padding: 0 1.5rem 1.5rem;
            border-bottom: 1px solid #e2e8f0;
            margin-bottom: 1.5rem;
        }
        .sidebar-logo {
            display: flex;
            align-items: center;
            gap: 0.5rem;
        }

        .tab-button {
          padding: 1rem 1.5rem;
          background: transparent;
          border: none;
          color: #475569;
          font-weight: 600;
          font-size: 1rem;
          cursor: pointer;
          transition: all 0.2s;
          display: flex;
          align-items: center;
          gap: 0.75rem;
          text-align: left;
          width: 100%;
          border-left: 4px solid transparent;
        }
        .tab-button:hover {
          background: #f1f5f9;
          color: #3b82f6;
        }
        .tab-button.active {
          background: #e0e7ff;
          color: #1e3a8a;
          border-left-color: #3b82f6;
          box-shadow: none;
          transform: none;
        }
        /* End Sidebar Styles */

        /* --- Main Content Area --- */
        .dashboard-content-area {
            flex-grow: 1;
            padding: 0;
        }
        .header { 
            width: 100%;
            background: rgba(255, 255, 255, 0.1); 
            backdrop-filter: blur(10px);
            box-shadow: 0 4px 10px rgba(0, 0, 0, 0.15);
            position: relative;
            z-index: 10;
        }
        .header-content { 
            max-width: 100%;
            margin: 0;
            padding: 1.25rem 2rem; 
            color: white;
            justify-content: flex-end; 
        }
        .header .logo-text {
            display: none;
        }
        .header-info {
            margin-left: auto; 
            display: flex; 
            align-items: center; 
            gap: 1rem; 
            color: #f8fafc;
        }
        
        .main-container {
          width: 100%;
          max-width: 100%;
          margin: 0 auto;
          padding: 2.5rem;
          position: relative;
          z-index: 1;
        }
        .page-header {
            text-align: left;
            margin-bottom: 2rem;
            animation: none;
            padding-left: 0;
        }
        .page-header .page-title, .page-header .page-subtitle {
             color: white;
             text-shadow: 0 2px 10px rgba(0, 0, 0, 0.3);
        }
        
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
        
        /* Responsive adjustments for mobile */
        @media (max-width: 768px) {
            .app-root {
                flex-direction: column;
            }
            .sidebar {
                width: 100%;
                height: auto;
                position: relative;
                padding: 1rem 0;
                box-shadow: 0 4px 30px rgba(0, 0, 0, 0.15);
            }
            .sidebar-header {
                display: none;
            }
            .sidebar-nav {
                display: flex;
                flex-wrap: nowrap;
                overflow-x: auto;
                padding: 0 1rem;
                gap: 0.5rem;
            }
            .tab-button {
                flex-shrink: 0;
                padding: 0.75rem 1rem;
                border-left: none;
                border-bottom: 3px solid transparent;
            }
            .tab-button.active {
                border-left-color: transparent;
                border-bottom-color: #3b82f6;
            }
            .dashboard-content-area {
                padding: 1rem;
            }
            .main-container {
                padding: 1.5rem 1rem;
            }
        }
        
        /* All other styles (logo, form, buttons, cards, etc.) from the previous prompt are included here */
        .logo-icon { width: 50px; height: 50px; background: linear-gradient(135deg, #3b82f6 0%, #8b5cf6 50%, #ec4899 100%); border-radius: 14px; display: flex; align-items: center; justify-content: center; color: white; box-shadow: 0 10px 25px rgba(59, 130, 246, 0.4); animation: pulse 2s ease-in-out infinite; }
        @keyframes pulse { 0%, 100% { transform: scale(1); } 50% { transform: scale(1.05); } }
        .logo-text { font-size: 1.75rem; font-weight: 800; background: linear-gradient(135deg, #3b82f6 0%, #8b5cf6 50%, #ec4899 100%); -webkit-background-clip: text; -webkit-text-fill-color: transparent; background-clip: text; }
        .component-wrapper { display: flex; flex-direction: column; gap: 2.5rem; }
        .search-bar { display: flex; gap: 1rem; align-items: stretch; flex-wrap: wrap; }
        .search-input, .form-input { flex: 1; min-width: 250px; padding: 1.25rem 1.75rem; border: 2px solid #e2e8f0; border-radius: 14px; font-size: 1rem; background: white; color: #1e293b; transition: all 0.3s ease; font-family: inherit; }
        .search-input:focus, .form-input:focus { outline: none; border-color: #3b82f6; box-shadow: 0 0 0 4px rgba(59, 130, 246, 0.15); }
        .search-button { padding: 1.25rem 2.5rem; background: linear-gradient(135deg, #3b82f6 0%, #8b5cf6 100%); color: white; border: none; border-radius: 14px; font-weight: 700; font-size: 1rem; cursor: pointer; display: flex; align-items: center; justify-content: center; gap: 0.75rem; transition: all 0.3s; box-shadow: 0 10px 25px rgba(59, 130, 246, 0.4); white-space: nowrap; }
        .search-button:hover:not(:disabled) { transform: translateY(-3px); box-shadow: 0 15px 35px rgba(59, 130, 246, 0.5); }
        .search-button:disabled { opacity: 0.6; cursor: not-allowed; transform: none; }
        .loading-state { text-align: center; padding: 4rem 2rem; }
        .loader-spinner { width: 60px; height: 60px; border: 5px solid #e2e8f0; border-top-color: #3b82f6; border-radius: 50%; margin: 0 auto 1.5rem; animation: spin 0.8s linear infinite; }
        .loading-state p { color: #64748b; font-weight: 600; font-size: 1.125rem; }
        .error-message { background: linear-gradient(135deg, #ef4444, #dc2626); color: white; padding: 1.25rem 1.75rem; border-radius: 14px; font-weight: 600; box-shadow: 0 10px 25px rgba(239, 68, 68, 0.3); display: flex; align-items: center; }
        .no-results { text-align: center; padding: 3rem; color: #64748b; font-size: 1.125rem; display: flex; flex-direction: column; align-items: center; }
        .spinning { animation: spin 1s linear infinite; }
        @keyframes spin { from { transform: rotate(0deg); } to { transform: rotate(360deg); } }
        .section-title { font-size: 1.75rem; font-weight: 700; color: #1e293b; margin-bottom: 0.5rem; border-bottom: 3px solid #3b82f6; padding-bottom: 0.5rem; display: flex; align-items: center; gap: 0.75rem; }
        .section-subtitle { font-size: 1rem; color: #64748b; margin-top: -0.5rem; margin-bottom: 1.5rem; }
        .callout-info { background-color: #f0f5ff; border-left: 4px solid #3b82f6; padding: 1rem 1.5rem; border-radius: 8px; font-weight: 500; color: #1e3a8a; }
        .form-field { display: flex; flex-direction: column; gap: 0.75rem; }
        .form-label { font-weight: 700; color: #334155; font-size: 0.875rem; text-transform: uppercase; letter-spacing: 0.05em; }
        .generate-button { width: 100%; padding: 1.5rem 2rem; background: linear-gradient(135deg, #16a34a 0%, #22c55e 100%); color: white; border: none; border-radius: 14px; font-weight: 700; font-size: 1.125rem; cursor: pointer; display: flex; align-items: center; justify-content: center; gap: 0.75rem; transition: all 0.3s ease; margin-top: 1rem; box-shadow: 0 10px 25px rgba(22, 163, 74, 0.4); }
        .generate-button:hover { transform: translateY(-3px); box-shadow: 0 15px 35px rgba(22, 163, 74, 0.5); }
        .platform-group { background: linear-gradient(135deg, #f8fafc, #f1f5f9); padding: 2rem; border-radius: 16px; border: 1px solid #e2e8f0; }
        .platform-title { display: flex; align-items: center; gap: 0.75rem; font-size: 1.5rem; color: #334155; margin-bottom: 1.5rem; }
        .trends-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(280px, 1fr)); gap: 1.5rem; }
        .trend-card { background: #fff; border: 1px solid #e2e8f0; border-radius: 12px; padding: 1.5rem; cursor: pointer; transition: all 0.3s; border-left: 4px solid #dbeafe; }
        .trend-card:hover { transform: translateY(-5px); box-shadow: 0 10px 30px rgba(59, 130, 246, 0.1); border-left-color: #3b82f6; }
        .trend-card-header { display: flex; justify-content: space-between; align-items: flex-start; margin-bottom: 1.25rem; gap: 1rem; }
        .trend-keyword { font-weight: 600; font-size: 1.1rem; color: #1e293b; line-height: 1.4; }
        .trend-score { background: linear-gradient(135deg, #3b82f6, #8b5cf6); color: white; padding: 0.25rem 0.85rem; border-radius: 99px; font-weight: 700; font-size: 0.8rem; flex-shrink: 0; }
        .trend-meta { display: flex; justify-content: space-between; align-items: center; }
        .trend-source { font-size: 0.9rem; color: #64748b; font-style: italic; }
        .analyze-button { background: #eff6ff; color: #3b82f6; font-weight: 600; cursor: pointer; padding: 0.4rem 0.8rem; border-radius: 6px; border: 1px solid #dbeafe; transition: all 0.2s; }
        .trend-card:hover .analyze-button { background: #3b82f6; color: #fff; }
        .metrics-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(180px, 1fr)); gap: 1.5rem; }
        .metric-card { background: #fff; border-radius: 18px; padding: 1.5rem; text-align: center; border: 1px solid #e2e8f0; border-bottom: 4px solid; transition: all 0.3s; }
        .metric-card:hover { transform: translateY(-5px); box-shadow: 0 15px 40px rgba(0,0,0,0.1); }
        .metric-views { border-color: #3b82f6; } .metric-likes { border-color: #ec4899; } .metric-upvotes { border-color: #f97316; } .metric-comments { border-color: #8b5cf6; }
        .metric-icon { font-size: 1.5rem; margin-bottom: 0.5rem; }
        .metric-value { font-size: 2rem; font-weight: 800; line-height: 1; color: #1e293b; }
        .metric-label { color: #64748b; font-weight: 600; font-size: 0.8rem; text-transform: uppercase; letter-spacing: 0.05em; }
        .analysis-section { display: flex; flex-direction: column; gap: 1.5rem; margin-top: 2rem; }
        .analysis-card { background: #fff; border-radius: 12px; padding: 1.5rem; border-left: 4px solid #3b82f6; box-shadow: 0 4px 20px rgba(0,0,0,0.05); }
        .analysis-card.featured { background: linear-gradient(135deg, rgba(59, 130, 246, 0.04) 0%, rgba(139, 92, 246, 0.04) 100%); border-left-color: #8b5cf6; }
        .analysis-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(280px, 1fr)); gap: 1.5rem; }
        .insight-list, .takeaway-list { list-style: none; padding: 0; margin: 0; display: flex; flex-direction: column; gap: 0.5rem; }
        .insight-list li, .takeaway-list li { background: #f8fafc; padding: 0.75rem 0.75rem 0.75rem 2rem; border-radius: 6px; position: relative; }
        .insight-list li::before, .takeaway-list li::before { content: '✓'; position: absolute; left: 0.75rem; color: #3b82f6; font-weight: 700; }
        .strategy-details-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(250px, 1fr)); gap: 1.5rem; }
        .strategy-detail-value { font-size: 1.1rem; font-weight: 600; color: #334155; }
        .tag { padding: 0.4rem 0.8rem; border-radius: 6px; font-size: 0.85rem; font-weight: 500; }
        .format-tag { background: #e0e7ff; color: #4338ca; }
        .time-tag { background: #fefce8; color: #a16207; }
        .topic-tag { background: #dcfce7; color: #166534; }
        .calendar-list { list-style: none; padding: 0; margin: 0; display: flex; flex-direction: column; gap: 0.5rem; }
        .calendar-list li { background: #f8fafc; padding: 0.75rem; border-radius: 6px; }
        .competitors-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(320px, 1fr)); gap: 1.5rem; }
        .competitor-card { background: #fff; border: 1px solid #e2e8f0; border-radius: 12px; padding: 1.5rem; transition: all 0.3s; }
        .competitor-card:hover { transform: translateY(-5px); box-shadow: 0 10px 30px rgba(0,0,0,0.08); }
        .competitor-header { display: flex; justify-content: space-between; align-items: center; margin-bottom: 1.5rem; padding-bottom: 1rem; border-bottom: 1px solid #f1f5f9; }
        .competitor-name { font-size: 1.25rem; font-weight: 700; margin: 0; color: #1e3a8a; }
        .platform-tag { padding: 0.25rem 0.75rem; border-radius: 99px; font-size: 0.8rem; font-weight: 600; color: #fff; }
        .platform-tag.youtube { background: #ff0000; }
        .competitor-details { display: flex; flex-direction: column; gap: 1rem; }
        .competitor-stat { display: flex; flex-wrap: wrap; align-items: center; gap: 0.5rem; color: #334155; }
        .competitor-stat strong { color: #475569; }
        .history-list { display: flex; flex-direction: column; gap: 1rem; }
        .history-item { border: 1px solid #e2e8f0; border-radius: 12px; overflow: hidden; }
        .history-header { background: #f8fafc; padding: 1rem 1.5rem; width: 100%; border: none; display: flex; justify-content: space-between; align-items: center; cursor: pointer; text-align: left; transition: background-color 0.2s; font-family: inherit; }
        .history-header:hover { background: #f1f5f9; }
        .history-title-section { display: flex; flex-direction: column; align-items: flex-start; }
        .history-title { font-weight: 600; font-size: 1.1rem; color: #1e293b; }
        .history-date { font-size: 0.85rem; color: #64748b; }
        .history-content { padding: 1.5rem; border-top: 1px solid #e2e8f0; animation: fadeIn 0.5s ease; }
        @keyframes fadeIn { from { opacity: 0; } to { opacity: 1; } }
      `}</style>
      <div className="app-root">
        
        {/* Sidebar Navigation */}
        <nav className="sidebar">
            <div className="sidebar-header">
                <div className="sidebar-logo">
                    <div className="logo-icon"><Sparkles size={24} /></div>
                    <h1 className="logo-text" style={{fontSize: '1.5rem'}}>TrendPilot AI</h1>
                </div>
            </div>
            <div className="sidebar-nav">
                {tabs.map(tab => (
                    <button
                        key={tab.id}
                        className={`tab-button ${activeTab === tab.id ? 'active' : ''}`}
                        onClick={() => setActiveTab(tab.id)}
                    >
                        <tab.icon size={20} />
                        <span>{tab.label}</span>
                    </button>
                ))}
            </div>
        </nav>
        
        {/* Main Dashboard Content Area */}
        <div className="dashboard-content-area">
            
            <header className="header">
              <div className="header-content">
                <h1 className="logo-text" style={{fontSize: '1.25rem', margin: 0, padding: 0}}>AI-Powered Insights</h1>
                <div className="header-info">
                  <span>Hello, **{user?.name.split(' ')[0] || 'User'}**!</span>
                  <button 
                    className="analyze-button" 
                    onClick={handleLogout}
                    style={{ background: '#fef2f2', color: '#dc2626', border: '1px solid #fecaca', display: 'flex', alignItems: 'center' }}
                  >
                    <LogIn size={16} style={{transform: 'rotate(180deg)', marginRight: '0.5rem'}}/> Logout
                  </button>
                </div>
              </div>
            </header>
            
            <main className="main-container">
              <div className="page-header" style={{marginBottom: '1.5rem'}}>
                <h1 className="page-title">{tabs.find(t => t.id === activeTab)?.label}</h1>
                <p className="page-subtitle">Start your analysis by discovering the latest trends.</p>
              </div>
              
              <div className="content-card">
                <ActiveComponent />
              </div>
            </main>
        </div>
      </div>
    </>
  );
}

export default App;