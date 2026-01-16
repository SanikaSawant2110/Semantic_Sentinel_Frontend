import React, { useState, useEffect } from 'react';
import api from '../services/api';

function AnalysisHistory() {
  const [history, setHistory] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchHistory = async () => {
      try {
        const data = await api.getHistory(5);
        setHistory(data.history || []);
      } catch (error) {
        console.error('Error fetching history:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchHistory();
  }, []);

  const formatDate = (dateString) => {
    if (!dateString) return 'N/A';
    const date = new Date(dateString);
    return date.toLocaleString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  if (loading) {
    return (
      <div className="section-container">
        <h2 className="section-header">Recent Analysis History</h2>
        <div className="info-message">Loading history...</div>
      </div>
    );
  }

  if (history.length === 0) {
    return (
      <div className="section-container">
        <h2 className="section-header">Recent Analysis History</h2>
        <div className="info-message">
          No past analyses found. Your analyses will appear here once saved.
        </div>
      </div>
    );
  }

  return (
    <div className="section-container">
      <h2 className="section-header">Recent Analysis History (Last 5)</h2>
      <div style={{ overflowX: 'auto' }}>
        <table style={{
          width: '100%',
          borderCollapse: 'collapse',
          background: 'var(--card-bg)',
          borderRadius: '8px',
          overflow: 'hidden',
          boxShadow: 'var(--shadow-sm)'
        }}>
          <thead>
            <tr style={{ background: 'linear-gradient(135deg, var(--accent-color), var(--purple-dark))', color: 'white' }}>
              <th style={{ padding: '12px', textAlign: 'left', fontWeight: 600 }}>Video Title</th>
              <th style={{ padding: '12px', textAlign: 'left', fontWeight: 600 }}>Channel</th>
              <th style={{ padding: '12px', textAlign: 'center', fontWeight: 600 }}>Items</th>
              <th style={{ padding: '12px', textAlign: 'center', fontWeight: 600 }}>Sentiment</th>
              <th style={{ padding: '12px', textAlign: 'left', fontWeight: 600 }}>Date</th>
            </tr>
          </thead>
          <tbody>
            {history.map((item, index) => (
              <tr 
                key={index}
                style={{
                  borderBottom: index < history.length - 1 ? '1px solid var(--border-color)' : 'none',
                  background: index % 2 === 0 ? 'var(--card-bg)' : 'var(--secondary-bg)'
                }}
              >
                <td style={{ padding: '12px', color: 'var(--text-primary)' }}>{item.video_title || 'N/A'}</td>
                <td style={{ padding: '12px', color: 'var(--text-secondary)' }}>{item.channel_name || 'N/A'}</td>
                <td style={{ padding: '12px', textAlign: 'center', color: 'var(--text-primary)' }}>
                  {item.total_comments_analyzed || 0}
                </td>
                <td style={{ padding: '12px', textAlign: 'center', fontWeight: 600, color: 'var(--accent-light)' }}>
                  {item.average_sentiment?.toFixed(2) || 'N/A'}
                </td>
                <td style={{ padding: '12px', color: 'var(--text-secondary)' }}>{formatDate(item.analysis_date)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default AnalysisHistory;