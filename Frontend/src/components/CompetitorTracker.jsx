import React, { useState } from 'react';
import useSWR from 'swr';

const fetcher = (url) => fetch(url).then((res) => res.json());

export default function CompetitorTracker() {
  const [handles, setHandles] = useState('garyvee,mrbeast,hubspot');
  const [searchTerm, setSearchTerm] = useState(handles);

  const { data, error, isLoading } = useSWR(
    `http://localhost:3001/api/competitors?handles=${encodeURIComponent(searchTerm)}`,
    fetcher
  );

  return (
    <div className="space-y-4">
      <div className="flex items-center gap-2">
        <input
          type="text"
          value={handles}
          onChange={(e) => setHandles(e.target.value)}
          placeholder="garyvee,mrbeast..."
          className="w-full p-2 border rounded-md"
        />
        <button
          onClick={() => setSearchTerm(handles)}
          disabled={isLoading}
          className="px-4 py-2 bg-blue-600 text-white rounded-md disabled:bg-gray-400"
        >
          {isLoading ? '...' : 'Track'}
        </button>
      </div>
      
      {error && <p className="text-red-500">Failed to fetch data.</p>}
      
      {data && (
        <table className="w-full text-left border-collapse">
          <thead>
            <tr>
              <th className="p-2 border-b">Handle</th>
              <th className="p-2 border-b">Posts/Week</th>
              <th className="p-2 border-b">Avg. Engagement</th>
            </tr>
          </thead>
          <tbody>
            {data.competitors.map((c, i) => (
              <tr key={i}>
                <td className="p-2 border-b font-medium">@{c.handle}</td>
                <td className="p-2 border-b">{c.postFrequencyPerWeek}</td>
                <td className="p-2 border-b">{c.avgEngagement}</td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}