// --- ENHANCED ContentAnalyzer.jsx ---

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
    if (!url.trim()) {
      setError('Please enter a URL to analyze');
      return;
    }

    setIsLoading(true);
    setError('');
    setAnalysis(null);
    setPlatformContent([]);
    setMetrics(null);
    setPlatform(null);

    try {
      console.log('Analyzing URL:', url);
      
      const response = await fetch('http://localhost:3001/api/analyze', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ url: url.trim() }),
      });

      if (!response.ok) {
        const errData = await response.json();
        throw new Error(errData.error || 'Analysis failed');
      }

      const data = await response.json();
      console.log('Analysis received:', data);

      setAnalysis(data.analysis);
      setPlatformContent(data.platformContent || []);
      setMetrics(data.metrics || null);
      setPlatform(data.platform || 'general');

    } catch (err) {
      console.error('Analysis error:', err);
      setError(err.message || 'Failed to analyze content');
    } finally {
      setIsLoading(false);
    }
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter' && !isLoading && url.trim()) {
      handleAnalyze();
    }
  };

  const formatNumber = (num) => {
    if (num >= 1000000) return (num / 1000000).toFixed(1) + 'M';
    if (num >= 1000) return (num / 1000).toFixed(1) + 'K';
    return num;
  };

  return (
    <div className="space-y-4">
      {/* Input Section */}
      <div className="space-y-2">
        <label className="text-sm font-medium text-gray-700 block">
          Enter Content URL to Analyze
        </label>
        <div className="flex gap-2">
          <input
            type="text"
            value={url}
            onChange={(e) => setUrl(e.target.value)}
            onKeyPress={handleKeyPress}
            placeholder="https://youtube.com/watch?v=... or https://reddit.com/r/..."
            className="flex-1 p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            disabled={isLoading}
          />
          <button
            onClick={handleAnalyze}
            disabled={isLoading || !url.trim()}
            className="px-6 py-3 bg-blue-600 text-white font-medium rounded-lg hover:bg-blue-700 disabled:bg-gray-400 disabled:cursor-not-allowed transition-colors"
          >
            {isLoading ? '🔍' : '🚀'}
          </button>
        </div>
        <p className="text-xs text-gray-500">
          Supports: YouTube videos, Reddit posts, and general web pages
        </p>
      </div>

      {/* Error Message */}
      {error && (
        <div className="p-4 bg-red-50 border-l-4 border-red-500 rounded-r-lg">
          <p className="text-red-700 font-medium">⚠️ {error}</p>
        </div>
      )}

      {/* Loading State */}
      {isLoading && (
        <div className="flex items-center justify-center p-8">
          <div className="text-center">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto"></div>
            <p className="mt-4 text-gray-600">Analyzing content...</p>
          </div>
        </div>
      )}

      {/* Metrics Section */}
      {metrics && Object.keys(metrics).length > 0 && (
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 pt-4">
          {platform === 'youtube' && (
            <>
              {metrics.views !== undefined && (
                <div className="bg-gradient-to-br from-red-50 to-red-100 p-4 rounded-lg">
                  <div className="text-red-600 text-2xl font-bold">{formatNumber(metrics.views)}</div>
                  <div className="text-red-700 text-sm font-medium">👁️ Views</div>
                </div>
              )}
              {metrics.likes !== undefined && (
                <div className="bg-gradient-to-br from-blue-50 to-blue-100 p-4 rounded-lg">
                  <div className="text-blue-600 text-2xl font-bold">{formatNumber(metrics.likes)}</div>
                  <div className="text-blue-700 text-sm font-medium">👍 Likes</div>
                </div>
              )}
              {metrics.comments !== undefined && (
                <div className="bg-gradient-to-br from-green-50 to-green-100 p-4 rounded-lg">
                  <div className="text-green-600 text-2xl font-bold">{formatNumber(metrics.comments)}</div>
                  <div className="text-green-700 text-sm font-medium">💬 Comments</div>
                </div>
              )}
              {metrics.likes && metrics.views && (
                <div className="bg-gradient-to-br from-purple-50 to-purple-100 p-4 rounded-lg">
                  <div className="text-purple-600 text-2xl font-bold">
                    {((metrics.likes / metrics.views) * 100).toFixed(1)}%
                  </div>
                  <div className="text-purple-700 text-sm font-medium">📊 Engagement</div>
                </div>
              )}
            </>
          )}
          {platform === 'reddit' && (
            <>
              {metrics.upvotes !== undefined && (
                <div className="bg-gradient-to-br from-orange-50 to-orange-100 p-4 rounded-lg">
                  <div className="text-orange-600 text-2xl font-bold">{formatNumber(metrics.upvotes)}</div>
                  <div className="text-orange-700 text-sm font-medium">⬆️ Upvotes</div>
                </div>
              )}
              {metrics.comments !== undefined && (
                <div className="bg-gradient-to-br from-green-50 to-green-100 p-4 rounded-lg">
                  <div className="text-green-600 text-2xl font-bold">{formatNumber(metrics.comments)}</div>
                  <div className="text-green-700 text-sm font-medium">💬 Comments</div>
                </div>
              )}
              {metrics.upvoteRatio !== undefined && (
                <div className="bg-gradient-to-br from-blue-50 to-blue-100 p-4 rounded-lg">
                  <div className="text-blue-600 text-2xl font-bold">{(metrics.upvoteRatio * 100).toFixed(0)}%</div>
                  <div className="text-blue-700 text-sm font-medium">📈 Upvote Ratio</div>
                </div>
              )}
            </>
          )}
        </div>
      )}

      {/* Related Content */}
      {platformContent.length > 0 && (
        <div className="border-t pt-4">
          <h4 className="font-semibold text-gray-800 mb-3 flex items-center">
            <span className="mr-2">📊</span>
            Related Content ({platformContent.length})
          </h4>
          <div className="space-y-2 max-h-48 overflow-y-auto">
            {platformContent.map((item, idx) => (
              <div key={idx} className="text-sm text-gray-700 p-3 bg-gray-50 hover:bg-gray-100 rounded-lg transition-colors">
                <div className="flex items-start justify-between">
                  <span className="flex-1">• {item.keyword}</span>
                  <span className="text-xs bg-blue-100 text-blue-800 px-2 py-1 rounded ml-2 capitalize">
                    {item.platform}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Analysis Results */}
      {analysis && (
        <div className="border-t-2 pt-4 space-y-4">
          <h3 className="text-xl font-bold text-gray-800 flex items-center">
            <span className="mr-2">✨</span>
            Content Analysis Results
          </h3>

          {/* Summary */}
          <div className="bg-gradient-to-r from-blue-50 to-indigo-50 p-4 rounded-lg border-l-4 border-blue-500">
            <h4 className="font-semibold text-blue-900 mb-2">📝 Summary</h4>
            <p className="text-gray-700 leading-relaxed">{analysis.summary}</p>
          </div>

          {/* Main Analysis Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {/* Tones */}
            {analysis.tones && Array.isArray(analysis.tones) && analysis.tones.length > 0 && (
              <div className="bg-purple-50 p-4 rounded-lg">
                <h5 className="font-semibold text-purple-900 mb-2 flex items-center">
                  <span className="mr-2">🎭</span>Tones
                </h5>
                <div className="flex flex-wrap gap-2">
                  {analysis.tones.map((tone, idx) => (
                    <span key={idx} className="bg-purple-200 text-purple-900 px-3 py-1 rounded-full text-sm">
                      {tone}
                    </span>
                  ))}
                </div>
              </div>
            )}

            {/* Content Type/Formats */}
            {(analysis.contentType || (analysis.formats && analysis.formats.length > 0)) && (
              <div className="bg-green-50 p-4 rounded-lg">
                <h5 className="font-semibold text-green-900 mb-2 flex items-center">
                  <span className="mr-2">📱</span>Content Format
                </h5>
                <div className="flex flex-wrap gap-2">
                  {analysis.contentType ? (
                    <span className="bg-green-200 text-green-900 px-3 py-1 rounded-full text-sm">
                      {analysis.contentType}
                    </span>
                  ) : (
                    analysis.formats.map((format, idx) => (
                      <span key={idx} className="bg-green-200 text-green-900 px-3 py-1 rounded-full text-sm">
                        {format}
                      </span>
                    ))
                  )}
                </div>
              </div>
            )}

            {/* Best Posting Times */}
            {((analysis.bestPostingTimes && analysis.bestPostingTimes.length > 0) || 
              (analysis.bestTimes && analysis.bestTimes.length > 0)) && (
              <div className="bg-yellow-50 p-4 rounded-lg">
                <h5 className="font-semibold text-yellow-900 mb-2 flex items-center">
                  <span className="mr-2">⏰</span>Best Posting Times
                </h5>
                <div className="text-gray-700 text-sm">
                  {(analysis.bestPostingTimes || analysis.bestTimes).join(', ')}
                </div>
              </div>
            )}

            {/* Duration */}
            {analysis.avgDuration && (
              <div className="bg-pink-50 p-4 rounded-lg">
                <h5 className="font-semibold text-pink-900 mb-2 flex items-center">
                  <span className="mr-2">⏱️</span>Average Duration
                </h5>
                <div className="text-gray-700 text-sm">{analysis.avgDuration}</div>
              </div>
            )}
          </div>

          {/* Engagement Triggers */}
          {analysis.engagementTriggers && Array.isArray(analysis.engagementTriggers) && 
           analysis.engagementTriggers.length > 0 && (
            <div className="bg-orange-50 p-4 rounded-lg">
              <h5 className="font-semibold text-orange-900 mb-3 flex items-center">
                <span className="mr-2">🎯</span>Engagement Triggers
              </h5>
              <ul className="space-y-2">
                {analysis.engagementTriggers.map((trigger, idx) => (
                  <li key={idx} className="flex items-start text-gray-700 text-sm">
                    <span className="text-orange-500 mr-2">▸</span>
                    <span>{trigger}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {/* Hook Styles */}
          {analysis.hookStyles && Array.isArray(analysis.hookStyles) && 
           analysis.hookStyles.length > 0 && (
            <div className="bg-indigo-50 p-4 rounded-lg">
              <h5 className="font-semibold text-indigo-900 mb-3 flex items-center">
                <span className="mr-2">🪝</span>Hook Styles Used
              </h5>
              <div className="flex flex-wrap gap-2">
                {analysis.hookStyles.map((style, idx) => (
                  <span key={idx} className="bg-indigo-200 text-indigo-900 px-3 py-1 rounded-full text-sm">
                    {style}
                  </span>
                ))}
              </div>
            </div>
          )}

          {/* Audience Insights (for deep analysis) */}
          {analysis.audienceInsights && Array.isArray(analysis.audienceInsights) && 
           analysis.audienceInsights.length > 0 && (
            <div className="bg-teal-50 p-4 rounded-lg">
              <h5 className="font-semibold text-teal-900 mb-3 flex items-center">
                <span className="mr-2">👥</span>Audience Insights
              </h5>
              <ul className="space-y-2">
                {analysis.audienceInsights.map((insight, idx) => (
                  <li key={idx} className="flex items-start text-gray-700 text-sm">
                    <span className="text-teal-500 mr-2">•</span>
                    <span>{insight}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {/* Viral Potential */}
          {analysis.viralPotential && (
            <div className="bg-gradient-to-r from-pink-50 to-rose-50 p-4 rounded-lg border-l-4 border-pink-500">
              <h5 className="font-semibold text-pink-900 mb-2 flex items-center">
                <span className="mr-2">🚀</span>Viral Potential
              </h5>
              <p className="text-gray-700 text-sm">{analysis.viralPotential}</p>
            </div>
          )}

          {/* Key Takeaways */}
          {analysis.keyTakeaways && Array.isArray(analysis.keyTakeaways) && 
           analysis.keyTakeaways.length > 0 && (
            <div className="bg-gradient-to-r from-blue-50 to-cyan-50 p-4 rounded-lg border-l-4 border-blue-500">
              <h5 className="font-semibold text-blue-900 mb-3 flex items-center">
                <span className="mr-2">💡</span>Key Takeaways
              </h5>
              <ul className="space-y-2">
                {analysis.keyTakeaways.map((takeaway, idx) => (
                  <li key={idx} className="flex items-start text-gray-700 text-sm">
                    <span className="text-blue-500 font-bold mr-2">{idx + 1}.</span>
                    <span>{takeaway}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
      )}
    </div>
  );
}

// --- END OF ENHANCED ContentAnalyzer.jsx ---