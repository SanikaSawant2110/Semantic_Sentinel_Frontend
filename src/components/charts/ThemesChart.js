import React, { useState } from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

function ThemesChart({ themes, comments, topN = 10 }) {
  const [selectedTheme, setSelectedTheme] = useState(null);

  if (!themes || themes.length === 0) {
    return <div className="info-message">No theme data to display</div>;
  }

  const colorMap = {
    positive: '#10b981',
    neutral: '#fbbf24',
    negative: '#ef4444'
  };

  const data = themes
    .slice(0, topN)
    .reverse()
    .map(theme => ({
      theme: theme.theme,
      frequency: theme.frequency,
      sentiment: theme.sentiment,
      color: colorMap[theme.sentiment?.toLowerCase()] || '#6c757d',
      samples: theme.sample_comments || []
    }));

  const handleBarClick = (data) => {
    setSelectedTheme(data);
  };

  const getSampleText = (sample) => {
    // Check if sample is a reference like "Comment 3"
    if (typeof sample === 'string' && sample.match(/^Comment \d+$/)) {
      const idx = parseInt(sample.split(' ')[1]) - 1;
      if (comments && idx >= 0 && idx < comments.length) {
        return comments[idx].text;
      }
    }
    return sample;
  };

  return (
    <div className="chart-container">
      <h3 className="chart-title">Top {Math.min(topN, themes.length)} Key Themes</h3>
      <ResponsiveContainer width="100%" height={Math.max(450, data.length * 45)}>
        <BarChart 
          data={data} 
          layout="vertical" 
          margin={{ top: 5, right: 30, left: 150, bottom: 5 }}
          onClick={(e) => e?.activePayload && handleBarClick(e.activePayload[0].payload)}
        >
          <CartesianGrid strokeDasharray="3 3" stroke="var(--border-color)" />
          <XAxis type="number" stroke="var(--text-secondary)" style={{ fontWeight: 600 }} />
          <YAxis 
            type="category" 
            dataKey="theme" 
            stroke="var(--text-secondary)" 
            style={{ fontWeight: 600, fontSize: '0.85rem', fill: 'var(--text-primary)' }}
            width={140}
          />
          <Tooltip 
            contentStyle={{ 
              background: 'var(--card-bg)', 
              border: '1px solid var(--border-color)',
              borderRadius: '8px',
              padding: '10px',
              color: 'var(--text-primary)'
            }}
            content={({ active, payload }) => {
              if (active && payload && payload.length) {
                const data = payload[0].payload;
                return (
                  <div style={{ 
                    background: 'var(--card-bg)', 
                    border: '1px solid var(--border-color)',
                    borderRadius: '8px',
                    padding: '10px'
                  }}>
                    <p style={{ fontWeight: 600, marginBottom: '5px', color: 'var(--text-primary)' }}>{data.theme}</p>
                    <p style={{ color: 'var(--text-secondary)' }}>Frequency: {data.frequency}</p>
                    <p style={{ color: 'var(--text-secondary)' }}>Sentiment: <span style={{ color: data.color, fontWeight: 600 }}>{data.sentiment}</span></p>
                  </div>
                );
              }
              return null;
            }}
            cursor={{ fill: 'rgba(139, 92, 246, 0.1)' }}
          />
          <Bar 
            dataKey="frequency" 
            stroke="var(--accent-light)" 
            strokeWidth={1}
          >
            {data.map((entry, index) => (
              <Bar key={`bar-${index}`} dataKey="frequency" fill={entry.color} />
            ))}
          </Bar>
        </BarChart>
      </ResponsiveContainer>

      {/* Theme Samples */}
      {selectedTheme && selectedTheme.samples.length > 0 && (
        <div className="theme-samples">
          <h4 style={{ color: 'var(--accent-light)' }}>Sample Comments for "{selectedTheme.theme}"</h4>
          <button 
            className="btn-secondary" 
            style={{ marginBottom: '1rem' }}
            onClick={() => setSelectedTheme(null)}
          >
            Close Samples
          </button>
          {selectedTheme.samples.slice(0, 5).map((sample, idx) => (
            <div key={idx} className="sample-comment">
              <strong style={{ color: 'var(--text-primary)' }}>Comment {idx + 1}:</strong> {getSampleText(sample)}
            </div>
          ))}
        </div>
      )}

      {themes.length > 0 && (
        <div style={{ marginTop: '1rem', fontSize: '0.9rem', color: 'var(--text-secondary)' }}>
          Click on a bar to view sample comments for that theme
        </div>
      )}
    </div>
  );
}

export default ThemesChart;