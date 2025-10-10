import React, { useState } from 'react';
import { BarChart, Bar, XAxis, YAxis, Tooltip, Legend, ResponsiveContainer } from 'recharts';

export default function CompetitorTracker() {
  const [topic, setTopic] = useState('tech reviews');
  const [competitors, setCompetitors] = useState(null);
  const [isLoading, setIsLoading] = useState(false);

  const handleSearch = () => {
    setIsLoading(true);
    // Mock competitor data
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
    <div className="component-container">
      <div className="input-group">
        <input
          type="text"
          value={topic}
          onChange={(e) => setTopic(e.target.value)}
          placeholder="Enter a topic to find competitors..."
          className="component-input"
          disabled={isLoading}
        />
        <button
          onClick={handleSearch}
          disabled={isLoading || !topic.trim()}
          className="component-button"
        >
          {isLoading ? '...' : 'Find'}
        </button>
      </div>

      {isLoading && <div className="loader"><div className="spinner"></div>Finding Competitors...</div>}

      {competitors && (
        <div className="chart-container">
          <h4>📊 Performance Comparison</h4>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={competitors} margin={{ top: 20, right: 20, left: -10, bottom: 5 }}>
              <XAxis dataKey="name" />
              <YAxis />
              <Tooltip />
              <Legend />
              <Bar dataKey="engagement" fill="#8884d8" name="Engagement Score" />
              <Bar dataKey="videos" fill="#82ca9d" name="Video Count" />
            </BarChart>
          </ResponsiveContainer>
        </div>
      )}
    </div>
  );
}