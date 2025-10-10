import React, { useState } from 'react';
import { Sparkles, TrendingUp, Microscope, Target, Users, History as HistoryIcon } from 'lucide-react';

// Import all final components
import TrendDiscovery from './components/TrendDiscovery';
import ContentAnalyzer from './components/ContentAnalyzer';
import StrategyGenerator from './components/StrategyGenerator';
import CompetitorTracker from './components/CompetitorTracker';
import History from './components/History';

function App() {
  const [activeTab, setActiveTab] = useState('trends');
  // State to hold the selected trend item { keyword, url, score, etc. }
  const [selectedTrend, setSelectedTrend] = useState(null);
  // State to hold the full analysis result from ContentAnalyzer
  const [analysisResult, setAnalysisResult] = useState(null);

  // When a user clicks "Analyze" on a trend in TrendDiscovery
  const handleAnalyzeTrend = (trendItem) => {
    setSelectedTrend(trendItem);
    setAnalysisResult(null); // Clear previous analysis
    setActiveTab('analyze'); // Switch to the analyzer tab
  };
  
  // When ContentAnalyzer finishes, it passes up the full analysis object
  const handleAnalysisComplete = (fullAnalysis) => {
      setAnalysisResult(fullAnalysis);
      // We keep selectedTrend so StrategyGenerator knows the original topic
  };

  const tabs = [
    { id: 'trends', label: 'Trend Discovery', icon: TrendingUp },
    { id: 'analyze', label: 'Content Analyzer', icon: Microscope },
    { id: 'strategy', label: 'Strategy Generator', icon: Target },
    { id: 'competitors', label: 'Competitor Intel', icon: Users },
    { id: 'history', label: 'Strategy History', icon: HistoryIcon },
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
      default: 
        return null;
    }
  };

  return (
    <>
      <style>{`
        /* PASTE THE COMPLETE CSS FROM THE NEXT SECTION HERE */
        /* =====================================================
   COMPLETE & UNIFIED STYLESHEET V2
   (Replace the contents of your <style> tag with this)
   ===================================================== */

/* --- Base & Layout Styles (Your Original Design) --- */
html, body, #root { margin: 0 !important; padding: 0 !important; width: 100% !important; height: auto !important; min-height: 100vh !important; }
body { display: block !important; place-items: unset !important; text-align: left !important; font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', 'Roboto', sans-serif !important; background: #0f172a !important; color: #1e293b !important; line-height: 1.6 !important; -webkit-font-smoothing: antialiased !important; -moz-osx-font-smoothing: grayscale !important; overflow-x: hidden !important; }
* { box-sizing: border-box; }
.app-root { width: 100%; min-height: 100vh; background: linear-gradient(135deg, #1e3a8a 0%, #7c3aed 50%, #db2777 100%); position: relative; }
.app-root::before { content: ''; position: absolute; top: 0; left: 0; right: 0; bottom: 0; background: radial-gradient(circle at 20% 30%, rgba(59, 130, 246, 0.2) 0%, transparent 50%), radial-gradient(circle at 80% 70%, rgba(236, 72, 153, 0.2) 0%, transparent 50%); pointer-events: none; }

/* --- Header & Dashboard Structure (Your Original Design) --- */
.header { width: 100%; background: rgba(255, 255, 255, 0.95); backdrop-filter: blur(20px); box-shadow: 0 4px 30px rgba(0, 0, 0, 0.15); position: sticky; top: 0; z-index: 100; animation: slideDown 0.6s cubic-bezier(0.16, 1, 0.3, 1); }
@keyframes slideDown { from { opacity: 0; transform: translateY(-100%); } to { opacity: 1; transform: translateY(0); } }
.header-content { max-width: 1400px; margin: 0 auto; padding: 1.25rem 2rem; display: flex; align-items: center; gap: 1rem; }
.logo-icon { width: 50px; height: 50px; background: linear-gradient(135deg, #3b82f6 0%, #8b5cf6 50%, #ec4899 100%); border-radius: 14px; display: flex; align-items: center; justify-content: center; color: white; box-shadow: 0 10px 25px rgba(59, 130, 246, 0.4); animation: pulse 2s ease-in-out infinite; }
@keyframes pulse { 0%, 100% { transform: scale(1); } 50% { transform: scale(1.05); } }
.logo-text { font-size: 1.75rem; font-weight: 800; background: linear-gradient(135deg, #3b82f6 0%, #8b5cf6 50%, #ec4899 100%); -webkit-background-clip: text; -webkit-text-fill-color: transparent; background-clip: text; }
.main-container { width: 100%; max-width: 1400px; margin: 0 auto; padding: 2.5rem 2rem; position: relative; z-index: 1; }
.page-header { text-align: center; margin-bottom: 3rem; animation: fadeInUp 0.8s ease-out 0.2s both; }
@keyframes fadeInUp { from { opacity: 0; transform: translateY(30px); } to { opacity: 1; transform: translateY(0); } }
.page-title { font-size: clamp(2rem, 5vw, 3rem); font-weight: 900; color: white; margin-bottom: 0.75rem; text-shadow: 0 4px 20px rgba(0, 0, 0, 0.3); letter-spacing: -0.02em; }
.page-subtitle { font-size: clamp(1rem, 2.5vw, 1.25rem); color: rgba(255, 255, 255, 0.95); font-weight: 400; }
.tabs-container { display: grid; grid-template-columns: repeat(auto-fit, minmax(220px, 1fr)); gap: 1rem; margin-bottom: 2.5rem; animation: fadeInUp 0.8s ease-out 0.4s both; }
.tab-button { padding: 1.25rem 1.75rem; background: rgba(255, 255, 255, 0.1); backdrop-filter: blur(10px); border: 2px solid rgba(255, 255, 255, 0.2); border-radius: 16px; color: white; font-weight: 600; font-size: 1rem; cursor: pointer; transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1); display: flex; align-items: center; justify-content: center; gap: 0.75rem; position: relative; overflow: hidden; }
.tab-button:hover { background: rgba(255, 255, 255, 0.2); border-color: rgba(255, 255, 255, 0.4); transform: translateY(-3px); box-shadow: 0 12px 35px rgba(0, 0, 0, 0.2); }
.tab-button.active { background: white; color: #3b82f6; border-color: white; box-shadow: 0 15px 45px rgba(0, 0, 0, 0.3); transform: translateY(-2px); }
.content-card { width: 100%; background: rgba(255, 255, 255, 0.98); backdrop-filter: blur(20px); border-radius: 24px; padding: 3rem; box-shadow: 0 25px 70px rgba(0, 0, 0, 0.3); animation: fadeInUp 0.8s ease-out 0.6s both; min-height: 400px; }

/* --- [NEW] Unified & Themed Component Styles --- */
.component-wrapper { display: flex; flex-direction: column; gap: 2.5rem; }
.search-bar { display: flex; gap: 1rem; align-items: stretch; flex-wrap: wrap; }
.search-input, .form-input { flex: 1; min-width: 250px; padding: 1.25rem 1.75rem; border: 2px solid #e2e8f0; border-radius: 14px; font-size: 1rem; background: white; color: #1e293b; transition: all 0.3s ease; font-family: inherit; }
.search-input:focus, .form-input:focus, .form-textarea:focus { outline: none; border-color: #3b82f6; box-shadow: 0 0 0 4px rgba(59, 130, 246, 0.15); }
.search-button { padding: 1.25rem 2.5rem; background: linear-gradient(135deg, #3b82f6 0%, #8b5cf6 100%); color: white; border: none; border-radius: 14px; font-weight: 700; font-size: 1rem; cursor: pointer; display: flex; align-items: center; gap: 0.75rem; transition: all 0.3s; box-shadow: 0 10px 25px rgba(59, 130, 246, 0.4); white-space: nowrap; }
.search-button:hover:not(:disabled) { transform: translateY(-3px); box-shadow: 0 15px 35px rgba(59, 130, 246, 0.5); }
.search-button:disabled { opacity: 0.6; cursor: not-allowed; transform: none; }
.loading-state { text-align: center; padding: 4rem 2rem; }
.loader-spinner { width: 60px; height: 60px; border: 5px solid #e2e8f0; border-top-color: #3b82f6; border-radius: 50%; margin: 0 auto 1.5rem; animation: spin 0.8s linear infinite; }
.loading-state p { color: #64748b; font-weight: 600; font-size: 1.125rem; }
.error-message { background: linear-gradient(135deg, #ef4444, #dc2626); color: white; padding: 1.25rem 1.75rem; border-radius: 14px; font-weight: 600; box-shadow: 0 10px 25px rgba(239, 68, 68, 0.3); }
.no-results { grid-column: 1 / -1; text-align: center; padding: 3rem; color: #64748b; font-size: 1.125rem; }
.spinning { animation: spin 1s linear infinite; }
@keyframes spin { from { transform: rotate(0deg); } to { transform: rotate(360deg); } }
.section-title { font-size: 1.75rem; font-weight: 700; color: #1e293b; margin-bottom: 0.5rem; border-bottom: 3px solid #3b82f6; padding-bottom: 0.5rem; display: flex; align-items: center; }
.section-subtitle { font-size: 1rem; color: #64748b; margin-top: -0.5rem; margin-bottom: 1.5rem; }
.callout-info { background-color: #f0f5ff; border-left: 4px solid #3b82f6; padding: 1rem 1.5rem; border-radius: 8px; font-weight: 500; color: #1e3a8a; }
.form-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(280px, 1fr)); gap: 1.5rem; }
.form-field { display: flex; flex-direction: column; gap: 0.75rem; }
.form-label { font-weight: 700; color: #334155; font-size: 0.875rem; text-transform: uppercase; letter-spacing: 0.05em; }
.form-field.full-span { grid-column: 1 / -1; }
.form-textarea { width: 100%; padding: 1rem 1.5rem; border: 2px solid #e2e8f0; border-radius: 14px; font-size: 1rem; font-family: inherit; transition: all 0.3s ease; }
.generate-button { width: 100%; padding: 1.5rem 2rem; background: linear-gradient(135deg, #16a34a 0%, #22c55e 100%); color: white; border: none; border-radius: 14px; font-weight: 700; font-size: 1.125rem; cursor: pointer; display: flex; align-items: center; justify-content: center; gap: 0.75rem; transition: all 0.3s ease; margin-top: 1rem; box-shadow: 0 10px 25px rgba(22, 163, 74, 0.4); }

/* Trend Discovery */
.trends-container { display: flex; flex-direction: column; gap: 2.5rem; }
.platform-group { background: linear-gradient(135deg, #f8fafc, #f1f5f9); padding: 2rem; border-radius: 16px; border: 1px solid #e2e8f0; }
.platform-title { display: flex; align-items: center; gap: 0.75rem; font-size: 1.5rem; color: #334155; margin-bottom: 1.5rem; }
.youtube-icon { color: #ff0000; } .reddit-icon { color: #ff4500; }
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

/* Content Analyzer */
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
.tag-group { display: flex; flex-wrap: wrap; gap: 0.5rem; }
.insight-list, .takeaway-list { list-style: none; padding: 0; margin: 0; display: flex; flex-direction: column; gap: 0.5rem; }
.insight-list li, .takeaway-list li { background: #f8fafc; padding: 0.75rem 0.75rem 0.75rem 2rem; border-radius: 6px; position: relative; }
.insight-list li::before, .takeaway-list li::before { content: '✓'; position: absolute; left: 0.75rem; color: #3b82f6; font-weight: 700; }
.related-content-section { margin-top: 2rem; }
.related-content-grid { display: grid; grid-template-columns: 1fr; gap: 0.75rem; }
.related-card { display: flex; justify-content: space-between; align-items: center; background: #f8fafc; padding: 1rem; border-radius: 8px; transition: background 0.3s; text-decoration: none; color: #334155; border: 1px solid #e2e8f0; }
.related-card:hover { background: #e0e7ff; }
.related-keyword { font-weight: 500; margin: 0; }
.related-meta { display: flex; align-items: center; gap: 0.5rem; color: #64748b; }

/* Strategy Generator */
.strategy-details-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(250px, 1fr)); gap: 1.5rem; }
.strategy-detail-value { font-size: 1.1rem; font-weight: 600; color: #334155; }
.tag { padding: 0.4rem 0.8rem; border-radius: 6px; font-size: 0.85rem; font-weight: 500; }
.format-tag { background: #e0e7ff; color: #4338ca; }
.time-tag { background: #fefce8; color: #a16207; }
.topic-tag { background: #dcfce7; color: #166534; }
.calendar-list { list-style: none; padding: 0; margin: 0; display: flex; flex-direction: column; gap: 0.5rem; }
.calendar-list li { background: #f8fafc; padding: 0.75rem; border-radius: 6px; }

/* Competitor Tracker */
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
.competitor-stat.full-width { flex-direction: column; align-items: flex-start; gap: 0.75rem; }
.competitor-error { font-style: italic; color: #94a3b8; background-color: #f8fafc; padding: 1rem; border-radius: 8px; }

/* History List */
.history-list { display: flex; flex-direction: column; gap: 1rem; }
.history-item { border: 1px solid #e2e8f0; border-radius: 12px; overflow: hidden; }
.history-header { background: #f8fafc; padding: 1rem 1.5rem; width: 100%; border: none; display: flex; justify-content: space-between; align-items: center; cursor: pointer; text-align: left; transition: background-color 0.2s; }
.history-header:hover { background: #f1f5f9; }
.history-title-section { display: flex; flex-direction: column; align-items: flex-start; }
.history-title { font-weight: 600; font-size: 1.1rem; color: #1e293b; }
.history-date { font-size: 0.85rem; color: #64748b; }
.history-content { padding: 1.5rem; border-top: 1px solid #e2e8f0; animation: fadeIn 0.5s ease; }
@keyframes fadeIn { from { opacity: 0; } to { opacity: 1; } }
.history-content h5 { margin-top: 1rem; margin-bottom: 0.5rem; }
      `}</style>
      <div className="app-root">
        <header className="header">
          <div className="header-content">
            <div className="logo-icon"><Sparkles size={24} /></div>
            <h1 className="logo-text">TrendPilot AI</h1>
          </div>
        </header>
        <main className="main-container">
          <div className="page-header">
            <h1 className="page-title">Content Strategy Dashboard</h1>
            <p className="page-subtitle">AI-powered insights for your content success</p>
          </div>
          <nav className="tabs-container">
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