// --- START OF FILE CompetitorTracker.jsx ---

import React, { useState } from 'react';
import useSWR from 'swr';

const fetcher = (url) => fetch(url).then((res) => res.json());

export default function CompetitorTracker() {
  // FIX: Rename state to 'topic' for clarity
  const [topic, setTopic] = useState(''); 
  const [searchTerm, setSearchTerm] = useState(null); 

const { data, error, isLoading } = useSWR(
  searchTerm ? `http://localhost:3001/api/competitors?topic=${encodeURIComponent(searchTerm)}` : null,
  fetcher
);

  return (
    <div className="space-y-4">
      <div className="flex items-center gap-2">
        <input
          type="text"
          // FIX: Use 'topic' state
          value={topic}
          // FIX: Use 'topic' state
          onChange={(e) => setTopic(e.target.value)}
          // FIX: New placeholder for 'topic'
          placeholder="Enter a topic to find competitors..." 
          className="w-full p-2 border rounded-md"
        />
        <button
          // FIX: Use 'topic' for the search term
          onClick={() => setSearchTerm(topic)}
          // FIX: Check 'topic' instead of 'handles'
          disabled={isLoading || !topic} 
          // FIX: New button text
          className="px-4 py-2 bg-blue-600 text-white rounded-md disabled:bg-gray-400"
        >
          {isLoading ? 'Searching...' : 'Search Competitors'}
        </button>
      </div>
      
      {isLoading && <p>Loading competitor data...</p>}
      {error && <p className="text-red-500">Failed to fetch data.</p>}
      
      {/* FIX: Update message */}
      {!searchTerm && !isLoading && <p className="text-gray-500">Enter a topic to find and analyze competitors.</p>}
      
      {data && Array.isArray(data.competitors) && (
        <table className="w-full text-sm text-left border-collapse">
          <thead>
            <tr>
              <th className="p-2 border-b">Handle</th>
              <th className="p-2 border-b">Platform</th>
              {/* FIX: Added new columns for analysis data */}
              <th className="p-2 border-b">Topic Focus</th>
              <th className="p-2 border-b">Formats</th>
              <th className="p-2 border-b">Posts/Week</th>
            </tr>
          </thead>
          <tbody>
            {data.competitors.map((c, i) => (
              <tr key={i}>
                <td className="p-2 border-b font-medium">@{c.handle}</td>
                <td className="p-2 border-b capitalize">{c.platform}</td>
                {/* FIX: Display Topic Focus (array) and Formats (array) */}
                <td className="p-2 border-b">{c.analysis?.topicFocus?.join(', ') || 'N/A'}</td> 
                <td className="p-2 border-b">{c.analysis?.formats?.join(', ') || 'N/A'}</td>
                <td className="p-2 border-b">{c.analysis?.postFrequency || 'N/A'}</td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}
// --- END OF FILE CompetitorTracker.jsx ---