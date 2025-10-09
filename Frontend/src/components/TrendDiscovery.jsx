import React, { useState } from 'react';
import useSWR from 'swr';

// A simple fetcher function that SWR will use
const fetcher = (url) => fetch(url).then((res) => res.json());

export default function TrendDiscovery() {
  // State to hold the user's input topic
  const [topic, setTopic] = useState('ai content strategy');

  // State to trigger the fetch when the user clicks the button
  const [searchTerm, setSearchTerm] = useState(topic);

  // SWR will fetch the data, and handle loading and error states for us
  const { data, error, isLoading } = useSWR(
    `http://localhost:3001/api/trends?topic=${encodeURIComponent(searchTerm)}`,
    fetcher
  );

  const handleSearch = () => {
    setSearchTerm(topic);
  };

  return (
    <div className="space-y-4">
      {/* Input and Button for searching */}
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

      {/* Display loading message */}
      {isLoading && <p>Loading trends...</p>}

      {/* Display error message if something goes wrong */}
      {error && <p className="text-red-500">Failed to fetch trends. Is the backend running?</p>}

      {/* Display the results */}
      {data && (
        <div className="space-y-3">
          <h3 className="text-lg font-semibold">Trending Keywords for "{searchTerm}"</h3>
          {data.items.map((item, index) => (
            <div key={index} className="p-4 border rounded-lg shadow-sm">
              <p className="font-bold">{item.keyword}</p>
              <div className="flex items-center gap-4 text-sm text-gray-600">
                <span className="capitalize">Platform: {item.platform}</span>
                <span>Score: {item.score}</span>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}