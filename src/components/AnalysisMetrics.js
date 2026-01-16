import React from 'react';

function AnalysisMetrics({ metrics }) {
  const getSentimentLabel = (score) => {
    if (score >= 0.3) return { label: 'Positive', class: 'positive' };
    if (score <= -0.3) return { label: 'Negative', class: 'negative' };
    return { label: 'Neutral', class: 'neutral' };
  };

  const sentiment = getSentimentLabel(metrics.average_sentiment);

  return (
    <>
      <h4 style={{ marginBottom: '1.5rem', color: 'var(--accent-light)' }}>Key Metrics from Comments</h4>
      
      <div className="metrics-grid">
        <div className="metric-card">
          <div className="metric-label">Total Comments Analyzed</div>
          <div className="metric-value">{metrics.total_items.toLocaleString()}</div>
        </div>

        <div className="metric-card">
          <div className="metric-label">Average Sentiment</div>
          <div className="metric-value">{metrics.average_sentiment.toFixed(2)}</div>
          <div className={`metric-delta ${sentiment.class}`}>
            {sentiment.label}
          </div>
        </div>

        <div className="metric-card">
          <div className="metric-label">Engagement Rate</div>
          <div className="metric-value">{metrics.engagement_rate.toFixed(1)}%</div>
        </div>

        <div className="metric-card">
          <div className="metric-label">Dominant Emotion</div>
          <div className="metric-value" style={{ fontSize: '1.5rem' }}>
            {metrics.top_emotion.replace('_', ' ').charAt(0).toUpperCase() + 
             metrics.top_emotion.slice(1)}
          </div>
        </div>
      </div>
    </>
  );
}

export default AnalysisMetrics;