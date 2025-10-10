// --- FIXED App.jsx ---

import React, { useState } from 'react';
import TrendDiscovery from './components/TrendDiscovery';
import ContentAnalyzer from './components/ContentAnalyzer';
import StrategyGenerator from './components/StrategyGenerator';
import CompetitorTracker from './components/CompetitorTracker';

function App() {
  const [activeTab, setActiveTab] = useState('trends');
  
  // State to pass selected topic/focus from TrendDiscovery to StrategyGenerator
  const [selectedFocus, setSelectedFocus] = useState('');

  const tabs = [
    { id: 'trends', label: '📈 Trend Discovery', icon: '🔍' },
    { id: 'analyze', label: '🔬 Content Analyzer', icon: '📊' },
    { id: 'strategy', label: '🎯 Strategy Generator', icon: '✨' },
    { id: 'competitors', label: '👥 Competitor Tracker', icon: '🕵️' }
  ];

  const handleTopicSelect = (topic) => {
    setSelectedFocus(topic);
    setActiveTab('strategy'); // Auto-switch to strategy tab
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
      <div className="max-w-6xl mx-auto p-6">
        {/* Header */}
        <div className="mb-8 text-center">
          <h1 className="text-4xl font-bold text-gray-800 mb-2">
            🚀 AI Content Strategy Engine
          </h1>
          <p className="text-gray-600">
            Discover trends, analyze content, and generate winning strategies
          </p>
        </div>

        {/* Tab Navigation */}
        <div className="bg-white rounded-lg shadow-md mb-6">
          <div className="flex border-b overflow-x-auto">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`flex-1 px-4 py-3 text-sm font-medium transition-colors whitespace-nowrap ${
                  activeTab === tab.id
                    ? 'border-b-2 border-blue-600 text-blue-600 bg-blue-50'
                    : 'text-gray-600 hover:text-gray-800 hover:bg-gray-50'
                }`}
              >
                <span className="mr-2">{tab.icon}</span>
                {tab.label}
              </button>
            ))}
          </div>

          {/* Tab Content */}
          <div className="p-6">
            {activeTab === 'trends' && (
              <div>
                <h2 className="text-xl font-bold mb-4 text-gray-800">
                  🔍 Discover Trending Topics
                </h2>
                <p className="text-sm text-gray-600 mb-4">
                  Find what's trending on YouTube and Reddit. Click any trend to use it in Strategy Generator.
                </p>
                <TrendDiscovery onTopicSelect={handleTopicSelect} />
              </div>
            )}

            {activeTab === 'analyze' && (
              <div>
                <h2 className="text-xl font-bold mb-4 text-gray-800">
                  🔬 Analyze Content Performance
                </h2>
                <p className="text-sm text-gray-600 mb-4">
                  Analyze any YouTube video or Reddit post to understand what makes it successful.
                </p>
                <ContentAnalyzer />
              </div>
            )}

            {activeTab === 'strategy' && (
              <div>
                <h2 className="text-xl font-bold mb-4 text-gray-800">
                  🎯 Generate Content Strategy
                </h2>
                <p className="text-sm text-gray-600 mb-4">
                  Create a complete 30-day content strategy with AI-powered recommendations.
                  {selectedFocus && (
                    <span className="ml-2 inline-block px-2 py-1 bg-green-100 text-green-800 rounded text-xs">
                      ✨ Using trend: "{selectedFocus}"
                    </span>
                  )}
                </p>
                <StrategyGenerator selectedFocus={selectedFocus} />
              </div>
            )}

            {activeTab === 'competitors' && (
              <div>
                <h2 className="text-xl font-bold mb-4 text-gray-800">
                  👥 Track Your Competitors
                </h2>
                <p className="text-sm text-gray-600 mb-4">
                  Find and analyze competitors in your niche to identify content gaps and opportunities.
                </p>
                <CompetitorTracker />
              </div>
            )}
          </div>
        </div>

        {/* Footer */}
        <div className="text-center text-sm text-gray-500 mt-8">
          <p>Powered by AI • Real-time Data from Multiple Platforms</p>
        </div>
      </div>
    </div>
  );
}

export default App;