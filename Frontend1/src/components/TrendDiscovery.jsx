import React, { useState } from 'react';
import useSWR from 'swr';

const fetcher = (url) => fetch(url).then((res) => res.json());

export default function TrendDiscovery({ onTopicSelect }) {
  const [topic, setTopic] = useState('ai content strategy');
  const [searchTerm, setSearchTerm] = useState(topic);

  const { data, error, isLoading } = useSWR(
    `http://localhost:3001/api/trends?topic=${encodeURIComponent(searchTerm)}`,
    fetcher
  );

  const handleSearch = () => setSearchTerm(topic);

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
      <div className="input-group">
        <input
          type="text"
          value={topic}
          onChange={(e) => setTopic(e.target.value)}
          placeholder="Enter a topic..."
          className="component-input"
        />
        <button onClick={handleSearch} disabled={isLoading} className="component-button">
          {isLoading ? 'Searching...' : 'Search'}
        </button>
      </div>

      {isLoading && <p>Loading trends...</p>}
      {error && <p>Failed to fetch trends. Is the backend running?</p>}

      {data && (
        <div className="grid gap-4 grid-cols-1 sm:grid-cols-2">
          {Array.isArray(data.items) && data.items.length > 0 ? (
            data.items.map((item, index) => (
              <div 
                key={index} 
                className="component-card"
                onClick={() => onTopicSelect(item.keyword)}
                style={{cursor: 'pointer'}}
              >
                <p className="font-bold text-gray-900">{item.keyword}</p>
                <div className="text-sm text-gray-600">
                  <span>Platform: {item.platform}</span> | <span>Score: {item.score}</span>
                </div>
              </div>
            ))
          ) : (
            <p>No trends found for this topic.</p>
          )}
        </div>
      )}
    </div>
  );
}