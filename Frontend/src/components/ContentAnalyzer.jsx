// --- FIXED ContentAnalyzer.jsx ---

import React, { useState } from 'react';

export default function ContentAnalyzer() {
  const [url, setUrl] = useState('');
  const [analysis, setAnalysis] = useState(null);
  const [platformContent, setPlatformContent] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');

  const handleAnalyze = async () => {
    // Validate input
    if (!url.trim()) {
      setError('Please enter a URL to analyze');
      return;
    }

    setIsLoading(true);
    setError('');
    setAnalysis(null);
    setPlatformContent([]);

    try {
      console.log('Analyzing URL:', url);
      
      const response = await fetch('http://localhost:3001/api/analyze', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ url: url.trim() }),
      });

      if (!response.ok) {
        const errData = await response.json();
        throw new Error(errData.error || 'Analysis failed. Please try again.');
      }

      const data = await response.json();
      console.log('Analysis received:', data);

      // Set the analysis data
      if (data.analysis) {
        setAnalysis(data.analysis);
      }

      // Set platform content if available
      if (data.platformContent && Array.isArray(data.platformContent)) {
        setPlatformContent(data.platformContent);
      }

    } catch (err) {
      console.error('Analysis error:', err);
      setError(err.message || 'Failed to analyze content');
    } finally {
      setIsLoading(false);
    }
  };

  // Handle Enter key press
  const handleKeyPress = (e) => {
    if (e.key === 'Enter' && !isLoading && url.trim()) {
      handleAnalyze();
    }
  };

  return (
    <div className="space-y-4">
      <div className="space-y-2">
        <label className="text-sm font-medium text-gray-700">
          Enter URL to Analyze
        </label>
        <input
          type="text"
          value={url}
          onChange={(e) => setUrl(e.target.value)}
          onKeyPress={handleKeyPress}
          placeholder="https://youtube.com/... or https://reddit.com/..."
          className="w-full p-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          disabled={isLoading}
        />
        <p className="text-xs text-gray-500">
          Supports YouTube videos and Reddit posts
        </p>
      </div>

      <button
        onClick={handleAnalyze}
        disabled={isLoading || !url.trim()}
        className="w-full px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 disabled:bg-gray-400 disabled:cursor-not-allowed transition-colors"
      >
        {isLoading ? '🔍 Analyzing...' : '🚀 Analyze Content'}
      </button>

      {error && (
        <div className="p-3 bg-red-50 border border-red-200 rounded-md">
          <p className="text-red-600 text-sm">⚠️ {error}</p>
        </div>
      )}

      {platformContent.length > 0 && (
        <div className="pt-4 border-t">
          <h4 className="font-semibold text-gray-800 mb-2">
            📊 Related Content Found ({platformContent.length})
          </h4>
          <div className="space-y-1 max-h-40 overflow-y-auto">
            {platformContent.map((item, idx) => (
              <div key={idx} className="text-sm text-gray-600 p-2 bg-gray-50 rounded">
                • {item.keyword}
              </div>
            ))}
          </div>
        </div>
      )}

      {analysis && (
        <div className="pt-4 border-t space-y-3">
          <h4 className="font-semibold text-lg text-gray-800">
            ✨ Content Analysis
          </h4>
          
          <div className="space-y-2 text-sm">
            {/* Summary */}
            <div className="p-3 bg-blue-50 rounded-md">
              <p className="font-medium text-blue-900 mb-1">📝 Summary</p>
              <p className="text-gray-700">{analysis.summary || 'N/A'}</p>
            </div>

            {/* Tones */}
            {analysis.tones && Array.isArray(analysis.tones) && analysis.tones.length > 0 && (
              <div className="p-3 bg-purple-50 rounded-md">
                <p className="font-medium text-purple-900 mb-1">🎭 Tones</p>
                <p className="text-gray-700">{analysis.tones.join(', ')}</p>
              </div>
            )}

            {/* Formats - FIXED: Use 'formats' (plural) */}
            {analysis.formats && Array.isArray(analysis.formats) && analysis.formats.length > 0 && (
              <div className="p-3 bg-green-50 rounded-md">
                <p className="font-medium text-green-900 mb-1">📱 Content Formats</p>
                <p className="text-gray-700">{analysis.formats.join(', ')}</p>
              </div>
            )}

            {/* Best Times - FIXED: Properly handle array */}
            {analysis.bestTimes && Array.isArray(analysis.bestTimes) && analysis.bestTimes.length > 0 && (
              <div className="p-3 bg-yellow-50 rounded-md">
                <p className="font-medium text-yellow-900 mb-1">⏰ Best Posting Times</p>
                <p className="text-gray-700">{analysis.bestTimes.join(', ')}</p>
              </div>
            )}

            {/* Average Duration */}
            {analysis.avgDuration && (
              <div className="p-3 bg-pink-50 rounded-md">
                <p className="font-medium text-pink-900 mb-1">⏱️ Average Duration</p>
                <p className="text-gray-700">{analysis.avgDuration}</p>
              </div>
            )}

            {/* Engagement Triggers */}
            {analysis.engagementTriggers && Array.isArray(analysis.engagementTriggers) && analysis.engagementTriggers.length > 0 && (
              <div className="p-3 bg-orange-50 rounded-md">
                <p className="font-medium text-orange-900 mb-1">🎯 Engagement Triggers</p>
                <p className="text-gray-700">{analysis.engagementTriggers.join(', ')}</p>
              </div>
            )}

            {/* Hook Styles */}
            {analysis.hookStyles && Array.isArray(analysis.hookStyles) && analysis.hookStyles.length > 0 && (
              <div className="p-3 bg-indigo-50 rounded-md">
                <p className="font-medium text-indigo-900 mb-1">🪝 Hook Styles</p>
                <p className="text-gray-700">{analysis.hookStyles.join(', ')}</p>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}

// --- END OF FIXED ContentAnalyzer.jsx ---