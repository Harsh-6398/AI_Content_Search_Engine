// --- ENHANCED CompetitorTracker.jsx with Visualizations ---

import React, { useState } from 'react';
import useSWR from 'swr';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, Radar } from 'recharts';

const fetcher = (url) => fetch(url).then((res) => res.json());

export default function CompetitorTracker() {
  const [topic, setTopic] = useState(''); 
  const [searchTerm, setSearchTerm] = useState(null);
  const [viewMode, setViewMode] = useState('table');

  const { data, error, isLoading } = useSWR(
    searchTerm ? `http://localhost:3001/api/competitors?topic=${encodeURIComponent(searchTerm)}` : null,
    fetcher
  );

  const handleSearch = () => {
    if (topic.trim()) {
      setSearchTerm(topic.trim());
    }
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter' && !isLoading && topic.trim()) {
      handleSearch();
    }
  };

  const prepareChartData = () => {
    if (!data || !data.competitors) return [];
    return data.competitors.map(c => ({
      name: c.handle.substring(0, 15),
      views: c.analysis?.avgViews || 0,
      engagement: c.analysis?.engagementRate === 'high' ? 80 : 
                  c.analysis?.engagementRate === 'medium' ? 50 : 20,
      videos: c.videoCount || 0
    }));
  };

  const prepareRadarData = () => {
    if (!data || !data.competitors || data.competitors.length === 0) return [];
    const metrics = ['Consistency', 'Engagement', 'Content Variety', 'Frequency', 'Topic Focus'];
    return metrics.map(metric => {
      const dataPoint = { metric };
      data.competitors.slice(0, 3).forEach((c) => {
        let score = 50;
        if (metric === 'Consistency') score = c.analysis?.postFrequency?.includes('daily') ? 90 : 70;
        else if (metric === 'Engagement') score = c.analysis?.engagementRate === 'high' ? 85 : 60;
        else if (metric === 'Content Variety') score = (c.analysis?.formats?.length || 1) * 30;
        else if (metric === 'Frequency') score = Math.min(60, 100);
        else if (metric === 'Topic Focus') score = (c.analysis?.topicFocus?.length || 1) * 25;
        dataPoint[c.handle] = Math.min(score, 100);
      });
      return dataPoint;
    });
  };

  return (
    <div className="space-y-4">
      <div className="flex items-center gap-2">
        <input
          type="text"
          value={topic}
          onChange={(e) => setTopic(e.target.value)}
          onKeyPress={handleKeyPress}
          placeholder="Enter a topic to find competitors (e.g., 'tech reviews', 'cooking')" 
          className="flex-1 p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          disabled={isLoading}
        />
        <button
          onClick={handleSearch}
          disabled={isLoading || !topic.trim()} 
          className="px-6 py-3 bg-blue-600 text-white font-medium rounded-lg hover:bg-blue-700 disabled:bg-gray-400 disabled:cursor-not-allowed transition-colors whitespace-nowrap"
        >
          {isLoading ? '🔍 Searching...' : '🚀 Find Competitors'}
        </button>
      </div>

      {data && data.competitors && data.competitors.length > 0 && (
        <div className="flex gap-2 border-b pb-2">
          <button
            onClick={() => setViewMode('table')}
            className={`px-4 py-2 rounded-lg font-medium transition-colors ${
              viewMode === 'table' ? 'bg-blue-600 text-white' : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
            }`}
          >
            📊 Table View
          </button>
          <button
            onClick={() => setViewMode('chart')}
            className={`px-4 py-2 rounded-lg font-medium transition-colors ${
              viewMode === 'chart' ? 'bg-blue-600 text-white' : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
            }`}
          >
            📈 Chart View
          </button>
        </div>
      )}
      
      {isLoading && (
        <div className="flex items-center justify-center p-8">
          <div className="text-center">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto"></div>
            <p className="mt-4 text-gray-600">Searching for competitors...</p>
          </div>
        </div>
      )}

      {error && (
        <div className="p-4 bg-red-50 border-l-4 border-red-500 rounded-r-lg">
          <p className="text-red-700 font-medium">⚠️ Failed to fetch competitor data.</p>
        </div>
      )}
      
      {!searchTerm && !isLoading && (
        <div className="text-center p-8 bg-gray-50 rounded-lg border-2 border-dashed border-gray-300">
          <div className="text-4xl mb-2">🔍</div>
          <p className="text-gray-600">Enter a topic to find and analyze competitors</p>
        </div>
      )}

      {data && data.competitors && data.competitors.length === 0 && (
        <div className="text-center p-8 bg-yellow-50 rounded-lg border border-yellow-200">
          <div className="text-4xl mb-2">🤷</div>
          <p className="text-gray-700 font-medium">No competitors found</p>
        </div>
      )}

      {viewMode === 'table' && data && data.competitors && data.competitors.length > 0 && (
        <div className="overflow-x-auto bg-white rounded-lg shadow">
          <table className="w-full text-sm">
            <thead className="bg-gray-50 border-b-2 border-gray-200">
              <tr>
                <th className="p-3 text-left font-semibold text-gray-700">Competitor</th>
                <th className="p-3 text-left font-semibold text-gray-700">Platform</th>
                <th className="p-3 text-left font-semibold text-gray-700">Topic Focus</th>
                <th className="p-3 text-left font-semibold text-gray-700">Formats</th>
                <th className="p-3 text-left font-semibold text-gray-700">Frequency</th>
                <th className="p-3 text-left font-semibold text-gray-700">Engagement</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {data.competitors.map((c, i) => (
                <tr key={i} className="hover:bg-gray-50 transition-colors">
                  <td className="p-3">
                    <div className="font-medium text-gray-900">@{c.handle}</div>
                    {c.videoCount && <div className="text-xs text-gray-500">{c.videoCount} videos</div>}
                  </td>
                  <td className="p-3">
                    <span className="inline-block px-2 py-1 bg-red-100 text-red-800 rounded text-xs font-medium capitalize">
                      {c.platform}
                    </span>
                  </td>
                  <td className="p-3 text-gray-700">{c.analysis?.topicFocus?.slice(0, 2).join(', ') || 'N/A'}</td>
                  <td className="p-3">
                    <div className="flex flex-wrap gap-1">
                      {c.analysis?.formats?.slice(0, 2).map((format, idx) => (
                        <span key={idx} className="inline-block px-2 py-1 bg-blue-100 text-blue-800 rounded text-xs">
                          {format}
                        </span>
                      )) || <span className="text-gray-400">N/A</span>}
                    </div>
                  </td>
                  <td className="p-3 text-gray-700">{c.analysis?.postFrequency || 'N/A'}</td>
                  <td className="p-3">
                    {c.analysis?.engagementRate && (
                      <span className={`inline-block px-2 py-1 rounded text-xs font-medium ${
                        c.analysis.engagementRate === 'high' ? 'bg-green-100 text-green-800' :
                        c.analysis.engagementRate === 'medium' ? 'bg-yellow-100 text-yellow-800' :
                        'bg-gray-100 text-gray-800'
                      }`}>
                        {c.analysis.engagementRate}
                      </span>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {viewMode === 'chart' && data && data.competitors && data.competitors.length > 0 && (
        <div className="space-y-6">
          <div className="bg-white p-6 rounded-lg shadow">
            <h4 className="font-bold text-gray-800 mb-4">📊 Performance Comparison</h4>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={prepareChartData()}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="name" />
                <YAxis />
                <Tooltip />
                <Legend />
                <Bar dataKey="engagement" fill="#3b82f6" name="Engagement Score" />
                <Bar dataKey="videos" fill="#10b981" name="Video Count" />
              </BarChart>
            </ResponsiveContainer>
          </div>

          {data.competitors.length >= 2 && (
            <div className="bg-white p-6 rounded-lg shadow">
              <h4 className="font-bold text-gray-800 mb-4">🎯 Strategy Comparison</h4>
              <ResponsiveContainer width="100%" height={400}>
                <RadarChart data={prepareRadarData()}>
                  <PolarGrid />
                  <PolarAngleAxis dataKey="metric" />
                  <PolarRadiusAxis angle={90} domain={[0, 100]} />
                  {data.competitors.slice(0, 3).map((c, idx) => (
                    <Radar
                      key={idx}
                      name={c.handle}
                      dataKey={c.handle}
                      stroke={['#3b82f6', '#10b981', '#f59e0b'][idx]}
                      fill={['#3b82f6', '#10b981', '#f59e0b'][idx]}
                      fillOpacity={0.3}
                    />
                  ))}
                  <Legend />
                </RadarChart>
              </ResponsiveContainer>
            </div>
          )}
        </div>
      )}
    </div>
  );
}

// --- END OF ENHANCED CompetitorTracker.jsx ---