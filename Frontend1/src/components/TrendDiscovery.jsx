import React, { useState } from 'react';
import useSWR from 'swr';
import { Search, Loader, Youtube, MessageSquare } from 'lucide-react';

const fetcher = (url) => fetch(url).then((res) => res.json());

const groupTrendsByPlatform = (items) => {
  if (!items) return {};
  return items.reduce((acc, item) => {
    const { platform } = item;
    if (!acc[platform]) {
      acc[platform] = [];
    }
    acc[platform].push(item);
    return acc;
  }, {});
};

export default function TrendDiscovery({ onAnalyzeTrend }) {
  const [topic, setTopic] = useState('cricket craze');
  const [searchTerm, setSearchTerm] = useState(topic);

  const { data, error, isLoading } = useSWR(
    `http://localhost:3001/api/trends?topic=${encodeURIComponent(searchTerm)}`,
    fetcher,
    { revalidateOnFocus: false }
  );

  const handleSearch = () => setSearchTerm(topic);

  const groupedData = data ? groupTrendsByPlatform(data.items) : {};

  const PlatformIcon = ({ platform }) => {
    if (platform.toLowerCase().includes('youtube')) return <Youtube className="youtube-icon" size={20} />;
    if (platform.toLowerCase().includes('reddit')) return <MessageSquare className="reddit-icon" size={20} />;
    return null;
  };

  // const handleAnalyzeClick = (item) => {
  //   if (onTopicSelect) {
  //     onTopicSelect(item.keyword);
  //   }
  // };

  return (
    <div className="component-wrapper">
      <div className="search-bar">
        <input
          type="text"
          value={topic}
          onChange={(e) => setTopic(e.target.value)}
          onKeyPress={(e) => e.key === 'Enter' && handleSearch()}
          placeholder="Enter a topic like 'AI in marketing'..."
          className="search-input"
        />
        <button onClick={handleSearch} disabled={isLoading} className="search-button">
          {isLoading ? <Loader className="spinning" size={20} /> : <Search size={20} />}
          <span>{isLoading ? 'Discovering...' : 'Discover Trends'}</span>
        </button>
      </div>

      {isLoading && (
        <div className="loading-state">
          <div className="loader-spinner"></div>
          <p>Searching YouTube and Reddit for "{searchTerm}"...</p>
        </div>
      )}
      {error && <div className="error-message">Failed to fetch trends. Is the backend server running?</div>}

      {data && !isLoading && (
        <div className="trends-container">
          {Object.keys(groupedData).length > 0 ? (
            Object.entries(groupedData).map(([platform, items]) => (
              <div key={platform} className="platform-group">
                <h3 className="platform-title">
                  <PlatformIcon platform={platform} />
                  Trending on {platform}
                </h3>
                <div className="trends-grid">
                  {items.map((item, index) => (
                    // 2. Pass the entire `item` object when clicked
                    <div key={index} className="trend-card" onClick={() => onAnalyzeTrend(item)}>
                      <div className="trend-card-header">
                        <h4 className="trend-keyword">{item.keyword}</h4>
                        <div className="trend-score">{item.score}</div>
                      </div>
                      <div className="trend-meta">
                        <span className="trend-source">{item.source || 'General Topic'}</span>
                        <button className="analyze-button">Analyze</button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ))
          ) : (
            <p className="no-results">No trends found for "{searchTerm}". Try a broader topic.</p>
          )}
        </div>
      )}
    </div>
  );
}