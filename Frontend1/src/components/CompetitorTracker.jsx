import React, { useState } from 'react';
import useSWR from 'swr';
import { Users, Loader, BarChart2, Video, Tag, Zap } from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';

// SWR fetcher for GET requests
const fetcher = (url) => fetch(url).then((res) => res.json());

// Custom Tooltip for the chart for better UI
const CustomTooltip = ({ active, payload, label }) => {
  if (active && payload && payload.length) {
    return (
      <div className="custom-tooltip">
        <p className="label">{`${label}`}</p>
        <p className="intro">{`Avg. Views: ${payload[0].value.toLocaleString()}`}</p>
      </div>
    );
  }
  return null;
};

// Formatter for large numbers on the Y-axis
const formatYAxis = (tick) => {
    if (tick >= 1000000) return `${tick / 1000000}M`;
    if (tick >= 1000) return `${tick / 1000}K`;
    return tick;
};

export default function CompetitorTracker() {
  const [topic, setTopic] = useState('AI content creation tools');
  const [searchTerm, setSearchTerm] = useState('');

  const { data, error, isLoading } = useSWR(
    // Only fetch when searchTerm is set
    searchTerm ? `http://localhost:3001/api/competitors?topic=${encodeURIComponent(searchTerm)}` : null,
    fetcher,
    { revalidateOnFocus: false }
  );

  const handleSearch = () => {
    if (topic.trim()) {
      setSearchTerm(topic);
    }
  };
  
  // Prepare data for the chart, ensuring avgViews is a number
  const chartData = data?.competitors
    .filter(c => c.dataFetched && c.analysis.avgViews)
    .map(c => ({
      name: c.handle,
      avgViews: Number(c.analysis.avgViews) || 0,
    }));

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
        />
        <button onClick={handleSearch} disabled={isLoading} className="search-button">
          {isLoading ? <Loader className="spinning" size={20} /> : <Users size={20} />}
          <span>{isLoading ? 'Analyzing...' : 'Find Competitors'}</span>
        </button>
      </div>

      {!searchTerm && <div className="callout-info">Enter a topic and click "Find Competitors" to start the AI analysis.</div>}
      
      {isLoading && (
        <div className="loading-state">
          <div className="loader-spinner"></div>
          <p>Using AI to identify and analyze competitors for "{searchTerm}"...</p>
        </div>
      )}
      {error && <div className="error-message">Could not analyze competitors. The AI service may be busy.</div>}

      {data && (
        <div className="competitors-container">
          <h3 className="section-title">Competitor Intelligence Report</h3>
          
          {/* --- Main Comparison Chart --- */}
          {chartData && chartData.length > 0 && (
            <div className="chart-container">
              <h4 className="chart-title">Estimated Average Views Comparison</h4>
              <ResponsiveContainer width="100%" height={300}>
                <BarChart data={chartData} margin={{ top: 5, right: 20, left: -10, bottom: 5 }}>
                  <defs>
                    <linearGradient id="colorUv" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#8b5cf6" stopOpacity={0.8}/>
                      <stop offset="95%" stopColor="#3b82f6" stopOpacity={0.8}/>
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="#e0e0e0" />
                  <XAxis dataKey="name" tick={{ fontSize: 12 }} />
                  <YAxis tickFormatter={formatYAxis} tick={{ fontSize: 12 }} />
                  <Tooltip content={<CustomTooltip />} cursor={{ fill: 'rgba(139, 92, 246, 0.1)' }} />
                  <Legend />
                  <Bar dataKey="avgViews" name="Average Views" fill="url(#colorUv)" />
                </BarChart>
              </ResponsiveContainer>
            </div>
          )}

          {/* --- Detailed Analysis Cards --- */}
          <div className="competitors-grid">
            {data.competitors.map((comp, idx) => (
              <div key={idx} className="competitor-card">
                <div className="competitor-header">
                  <h4 className="competitor-name">{comp.handle}</h4>
                  <span className={`platform-tag ${comp.platform.toLowerCase()}`}>{comp.platform}</span>
                </div>
                {!comp.dataFetched ? (
                   <div className="competitor-error">Could not fetch recent data for this competitor.</div>
                ) : (
                  <>
                    <div className="competitor-summary">{comp.analysis.contentStrategy}</div>
                    <div className="competitor-details">
                      <div className="competitor-stat">
                        <BarChart2 size={16} className="stat-icon" />
                        <strong>Frequency:</strong>
                        <span>{comp.analysis.postFrequency}</span>
                      </div>
                      <div className="competitor-stat">
                          <Zap size={16} className="stat-icon" />
                          <strong>Engagement:</strong>
                          <span className={`engagement-tag engagement-${comp.analysis.engagementRate}`}>{comp.analysis.engagementRate}</span>
                      </div>
                       <div className="competitor-stat full-width">
                        <Video size={16} className="stat-icon" />
                        <strong>Formats:</strong>
                        <div className="tag-group">
                          {comp.analysis.formats.map(f => <span key={f} className="tag format-tag">{f}</span>)}
                        </div>
                      </div>
                      <div className="competitor-stat full-width">
                        <Tag size={16} className="stat-icon" />
                        <strong>Topic Focus:</strong>
                         <div className="tag-group">
                          {comp.analysis.topicFocus.map(t => <span key={t} className="tag topic-tag">{t}</span>)}
                        </div>
                      </div>
                    </div>
                  </>
                )}
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}