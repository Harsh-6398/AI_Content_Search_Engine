import React, { useState } from 'react';

export default function StrategyGenerator() {
  const [audience, setAudience] = useState('Gen Z');
  const [focus, setFocus] = useState('skincare content');
  const [goal, setGoal] = useState('engagement');
  const [platforms, setPlatforms] = useState('instagram,youtube');

  const [strategy, setStrategy] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');

  const handleGenerate = async () => {
    setIsLoading(true);
    setError('');
    setStrategy(null);
    try {
      const res = await fetch('http://localhost:3001/api/generate-strategy', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ audience, focus, goal, platforms: platforms.split(',') }),
      });
      if (!res.ok) throw new Error('Failed to generate strategy.');
      const data = await res.json();
      setStrategy(data);
    } catch (err) {
      setError(err.message);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="space-y-4">
      <div className="grid grid-cols-2 gap-4">
        <input type="text" value={audience} onChange={(e) => setAudience(e.target.value)} placeholder="Audience" className="p-2 border rounded-md" />
        <input type="text" value={focus} onChange={(e) => setFocus(e.target.value)} placeholder="Focus/Topic" className="p-2 border rounded-md" />
        <input type="text" value={platforms} onChange={(e) => setPlatforms(e.target.value)} placeholder="Platforms (comma-separated)" className="p-2 border rounded-md" />
        <select value={goal} onChange={(e) => setGoal(e.target.value)} className="p-2 border rounded-md bg-white">
          <option value="engagement">Engagement</option>
          <option value="awareness">Awareness</option>
          <option value="traffic">Traffic</option>
        </select>
      </div>
      <button onClick={handleGenerate} disabled={isLoading} className="w-full px-4 py-2 bg-blue-600 text-white rounded-md disabled:bg-gray-400">
        {isLoading ? 'Generating...' : 'Generate Strategy'}
      </button>

      {error && <p className="text-red-500">{error}</p>}
      
      {strategy && (
        <div className="space-y-3 pt-4 border-t">
          <h4 className="font-semibold">Generated Strategy:</h4>
          <p><strong>Title:</strong> {strategy.blogTitle}</p>
          <p><strong>Summary:</strong> {strategy.summary}</p>
          <h5 className="font-semibold pt-2">First 5 Calendar Ideas:</h5>
          <ul className="list-disc list-inside text-sm">
            {strategy.calendar.slice(0, 5).map((idea, i) => <li key={i}>{idea}</li>)}
          </ul>
        </div>
      )}
    </div>
  );
}