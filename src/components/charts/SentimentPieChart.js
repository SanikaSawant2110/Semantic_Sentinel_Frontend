import React from 'react';
import { PieChart, Pie, Cell, ResponsiveContainer, Legend, Tooltip } from 'recharts';

function SentimentPieChart({ sentimentData }) {
  if (!sentimentData) return null;

  const data = [
    { name: 'Positive', value: sentimentData.positive, color: '#10b981' },
    { name: 'Neutral', value: sentimentData.neutral, color: '#fbbf24' },
    { name: 'Negative', value: sentimentData.negative, color: '#ef4444' }
  ];

  const total = data.reduce((sum, item) => sum + item.value, 0);
  if (total === 0) return <div className="info-message">Not enough sentiment data to display</div>;

  return (
    <div className="chart-container">
      <h3 className="chart-title">Sentiment Distribution</h3>
      <ResponsiveContainer width="100%" height={400}>
        <PieChart>
          <Pie
            data={data}
            cx="50%"
            cy="50%"
            innerRadius={80}
            outerRadius={140}
            paddingAngle={2}
            dataKey="value"
            label={({ name, percent }) => `${name}: ${(percent * 100).toFixed(0)}%`}
          >
            {data.map((entry, index) => (
              <Cell key={`cell-${index}`} fill={entry.color} stroke="var(--primary-bg)" strokeWidth={2} />
            ))}
          </Pie>
          <Tooltip 
            formatter={(value) => value.toLocaleString()}
            contentStyle={{ 
              background: 'var(--card-bg)', 
              border: '1px solid var(--border-color)',
              borderRadius: '8px',
              padding: '10px',
              color: 'var(--text-primary)'
            }}
          />
          <Legend 
            verticalAlign="bottom" 
            height={36}
            iconType="circle"
            wrapperStyle={{ color: 'var(--text-primary)' }}
          />
        </PieChart>
      </ResponsiveContainer>
    </div>
  );
}

export default SentimentPieChart;