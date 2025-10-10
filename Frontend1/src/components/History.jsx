import React, { useState } from 'react';
import useSWR from 'swr';
import { History as HistoryIcon, Loader, ChevronDown, ChevronUp } from 'lucide-react';

const fetcher = (url) => fetch(url).then((res) => res.json());

function History() {
  const { data: strategies, error, isLoading } = useSWR('http://localhost:3001/api/history', fetcher);
  const [expandedId, setExpandedId] = useState(null);

  const toggleExpand = (id) => {
    setExpandedId(expandedId === id ? null : id);
  };
  
  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric', month: 'long', day: 'numeric', hour: '2-digit', minute: '2-digit'
    });
  };

  if (isLoading) {
    return (
      <div className="loading-state">
        <div className="loader-spinner"></div>
        <p>Loading strategy history...</p>
      </div>
    );
  }

  if (error) {
    return <div className="error-message">Failed to load history. Please ensure the backend is running.</div>;
  }

  return (
    <div className="component-wrapper">
      <h3 className="section-title"><HistoryIcon size={24} style={{ marginRight: '0.5rem', verticalAlign: 'bottom' }} /> Generated Strategy History</h3>
      <div className="history-list">
        {strategies && strategies.length > 0 ? (
          strategies.map((strategy) => (
            <div key={strategy._id} className="history-item">
              <button className="history-header" onClick={() => toggleExpand(strategy._id)}>
                <div className="history-title-section">
                  <span className="history-title">{strategy.blogTitle}</span>
                  <span className="history-date">{formatDate(strategy.createdAt)}</span>
                </div>
                {expandedId === strategy._id ? <ChevronUp size={20} /> : <ChevronDown size={20} />}
              </button>
              {expandedId === strategy._id && (
                <div className="history-content">
                  <p><strong>Summary:</strong> {strategy.summary}</p>
                  <div className="tag-group">
                    {strategy.formats.map(f => <span key={f} className="tag format-tag">{f}</span>)}
                    {strategy.bestTimes.map(t => <span key={t} className="tag time-tag">{t}</span>)}
                  </div>
                  <h5>Sample Calendar:</h5>
                  <ul className="calendar-list">
                    {strategy.calendar.slice(0, 3).map((item, index) => (
                      <li key={index}><strong>{item.title}:</strong> {item.description}</li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          ))
        ) : (
          <div className="callout-info">No strategies have been generated yet. Create one in the 'Strategy Generator' tab!</div>
        )}
      </div>
    </div>
  );
}

export default History;