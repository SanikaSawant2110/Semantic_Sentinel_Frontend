import React from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

function EntityBarChart({ entities, topN = 10 }) {
  if (!entities || entities.length === 0) {
    return <div className="info-message">No entity data to display</div>;
  }

  const data = entities
    .slice(0, topN)
    .reverse()
    .map(entity => ({
      name: entity.name,
      count: entity.count
    }));

  return (
    <div className="chart-container">
      <h3 className="chart-title">Top {Math.min(topN, entities.length)} Mentioned Entities</h3>
      <ResponsiveContainer width="100%" height={Math.max(400, data.length * 40)}>
        <BarChart data={data} layout="vertical" margin={{ top: 5, right: 30, left: 100, bottom: 5 }}>
          <CartesianGrid strokeDasharray="3 3" stroke="var(--border-color)" />
          <XAxis type="number" stroke="var(--text-secondary)" style={{ fontWeight: 600 }} />
          <YAxis 
            type="category" 
            dataKey="name" 
            stroke="var(--text-secondary)" 
            style={{ fontWeight: 600, fontSize: '0.9rem' }}
            width={90}
          />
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
          <Bar dataKey="count" fill="var(--accent-color)" stroke="var(--accent-light)" strokeWidth={1} />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}

export default EntityBarChart;