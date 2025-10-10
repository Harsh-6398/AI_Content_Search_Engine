import React, { useState } from 'react';
import useSWR from 'swr';

const fetcher = (url) => fetch(url).then((res) => res.json());

// NEW: Now accepts a prop to notify the parent when a topic is selected
export default function TrendDiscovery({ onTopicSelect }) {
  const [topic, setTopic] = useState('ai content strategy');
  const [searchTerm, setSearchTerm] = useState(topic);

  const { data, error, isLoading } = useSWR(
    `http://localhost:3001/api/trends?topic=${encodeURIComponent(searchTerm)}`,
    fetcher
  );

  const handleSearch = () => {
    setSearchTerm(topic);
  };

  return (
    <div className="space-y-4">
      <div className="flex items-center gap-2">
        <input
          type="text"
          value={topic}
          onChange={(e) => setTopic(e.target.value)}
          placeholder="Enter a topic..."
          className="w-full p-2 border rounded-md"
        />
        <button
          onClick={handleSearch}
          disabled={isLoading}
          className="px-4 py-2 bg-blue-600 text-white rounded-md disabled:bg-gray-400"
        >
          {isLoading ? 'Searching...' : 'Search'}
        </button>
      </div>

      {isLoading && <p>Loading trends...</p>}
      {error && <p className="text-red-500">Failed to fetch trends. Is the backend running?</p>}

      {data && (
        <div className="space-y-3">
          {/* ROBUSTNESS: Check if data.items is a valid array */}
          {Array.isArray(data.items) && data.items.length > 0 ? (
            data.items.map((item, index) => (
              <div 
                key={index} 
                className="p-3 border rounded-lg bg-gray-50 hover:bg-blue-50 cursor-pointer"
                // NEW FEATURE: Click a trend to update the Strategy Generator
                onClick={() => onTopicSelect(item.keyword)}
              >
                <p className="font-bold text-sm">{item.keyword}</p>
                <div className="flex items-center gap-4 text-xs text-gray-600">
                  <span className="capitalize">Platform: {item.platform}</span>
                  <span>Score: {item.score}</span>
                </div>
              </div>
            ))
          ) : (
            <p className="text-gray-500">No trends found for this topic.</p>
          )}
        </div>
      )}
    </div>
  );
}