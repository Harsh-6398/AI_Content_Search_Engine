import React, { useState } from 'react';

export default function ContentAnalyzer() {
  const [url, setUrl] = useState('');
  const [content, setContent] = useState('');
  const [analysis, setAnalysis] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');

  const handleAnalyze = async () => {
    setIsLoading(true);
    setError('');
    setAnalysis(null);
    
    try {
      const response = await fetch('http://localhost:3001/api/analyze', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ url, content }),
      });
      
      if (!response.ok) {
        throw new Error('Analysis failed. The server might be down.');
      }
      
      const data = await response.json();
      setAnalysis(data);
    } catch (err) {
      setError(err.message);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="space-y-4">
      <div className="space-y-2">
        <input
          type="text"
          value={url}
          onChange={(e) => setUrl(e.target.value)}
          placeholder="Enter URL to analyze (optional)"
          className="w-full p-2 border rounded-md"
        />
        <textarea
          value={content}
          onChange={(e) => setContent(e.target.value)}
          placeholder="Or paste content here..."
          className="w-full p-2 border rounded-md h-24"
        />
      </div>
      <button
        onClick={handleAnalyze}
        disabled={isLoading || (!url && !content)}
        className="w-full px-4 py-2 bg-blue-600 text-white rounded-md disabled:bg-gray-400"
      >
        {isLoading ? 'Analyzing...' : 'Analyze Content'}
      </button>

      {error && <p className="text-red-500">{error}</p>}
      
      {analysis && (
        <div className="space-y-3 pt-4 border-t">
          <h4 className="font-semibold">Analysis Results:</h4>
          <p><strong>Summary:</strong> {analysis.summary}</p>
          <p><strong>Format Suggestion:</strong> {analysis.format}</p>
          <p><strong>Tones:</strong> {analysis.tones.join(', ')}</p>
          <p><strong>Hook Styles:</strong> {analysis.hookStyles.join(', ')}</p>
        </div>
      )}
    </div>
  );
}