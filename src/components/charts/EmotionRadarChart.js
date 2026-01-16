import React from 'react';
import { RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, Radar, ResponsiveContainer, Tooltip } from 'recharts';

function EmotionRadarChart({ emotionData }) {
  if (!emotionData) return null;

  const data = Object.entries(emotionData).map(([emotion, value]) => ({
    emotion: emotion.charAt(0).toUpperCase() + emotion.slice(1),
    value: value
  }));

  const maxValue = Math.max(...data.map(d => d.value));
  if (maxValue === 0) {
    return <div className="info-message">Not enough emotion data to display</div>;
  }

  return (
    <div className="chart-container">
      <h3 className="chart-title">Emotion Distribution</h3>
      <ResponsiveContainer width="100%" height={500}>
        <RadarChart data={data}>
          <PolarGrid stroke="var(--border-color)" />
          <PolarAngleAxis 
            dataKey="emotion" 
            stroke="var(--text-secondary)"
            style={{ fontWeight: 600, fontSize: '0.9rem', fill: 'var(--text-primary)' }}
          />
          <PolarRadiusAxis 
            angle={90} 
            domain={[0, maxValue * 1.1]}
            stroke="var(--text-secondary)"
            style={{ fontWeight: 600, fill: 'var(--text-secondary)' }}
          />
          <Radar
            name="Emotions"
            dataKey="value"
            stroke="var(--accent-color)"
            fill="var(--accent-color)"
            fillOpacity={0.4}
            strokeWidth={2}
          />
          <Tooltip
            contentStyle={{ 
              background: 'var(--card-bg)', 
              border: '1px solid var(--border-color)',
              borderRadius: '8px',
              padding: '10px',
              color: 'var(--text-primary)'
            }}
          />
        </RadarChart>
      </ResponsiveContainer>
    </div>
  );
}

export default EmotionRadarChart;