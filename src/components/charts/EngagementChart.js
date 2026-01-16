import React from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

function EngagementChart({ engagementData }) {
  if (!engagementData) return null;

  const colorMap = {
    'Constructive Feedback': '#10b981',
    'Criticism': '#ef4444',
    'Suggestions': '#8b5cf6',
    'Questions': '#a78bfa',
    'Praise': '#fbbf24'
  };

  const data = Object.entries(engagementData).map(([key, value]) => {
    const label = key.split('_').map(word => 
      word.charAt(0).toUpperCase() + word.slice(1)
    ).join(' ');
    
    return {
      name: label,
      count: value,
      color: colorMap[label] || '#6c757d'
    };
  });

  const total = data.reduce((sum, item) => sum + item.count, 0);
  if (total === 0) {
    return <div className="info-message">Not enough engagement data to display</div>;
  }

  return (
    <div className="chart-container">
      <h3 className="chart-title">Engagement Type Distribution</h3>
      <ResponsiveContainer width="100%" height={450}>
        <BarChart data={data} margin={{ top: 20, right: 30, left: 20, bottom: 60 }}>
          <CartesianGrid strokeDasharray="3 3" stroke="var(--border-color)" />
          <XAxis 
            dataKey="name" 
            angle={-30} 
            textAnchor="end" 
            height={80}
            stroke="var(--text-secondary)"
            style={{ fontWeight: 600, fontSize: '0.85rem' }}
          />
          <YAxis stroke="var(--text-secondary)" style={{ fontWeight: 600 }} />
          <Tooltip 
            contentStyle={{ 
              background: 'var(--card-bg)', 
              border: '1px solid var(--border-color)',
              borderRadius: '8px',
              padding: '10px',
              color: 'var(--text-primary)'
            }}
            cursor={{ fill: 'rgba(139, 92, 246, 0.1)' }}
          />
          <Bar dataKey="count" stroke="var(--accent-light)" strokeWidth={1}>
            {data.map((entry, index) => (
              <Bar key={`bar-${index}`} dataKey="count" fill={entry.color} />
            ))}
          </Bar>
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}

export default EngagementChart;