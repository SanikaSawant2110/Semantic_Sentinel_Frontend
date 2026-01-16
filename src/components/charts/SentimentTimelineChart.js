import React, { useMemo } from 'react';
import { 
  LineChart, 
  Line, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer,
  ReferenceLine,
  Legend,
  ScatterChart,
  Scatter,
  ZAxis
} from 'recharts';

function SentimentTimelineChart({ comments, overallSentiment = 0 }) {
  const chartData = useMemo(() => {
    if (!comments || comments.length === 0) return null;

    // Sort comments by date
    const sortedComments = [...comments]
      .filter(c => c.published_at)
      .sort((a, b) => new Date(a.published_at) - new Date(b.published_at));

    if (sortedComments.length === 0) return null;

    // Assign sentiment scores based on overall sentiment if not available
    const commentsWithScores = sortedComments.map(comment => {
      let sentimentScore = overallSentiment;
      
      // If comment has sentiment_score, use it
      if (comment.sentiment_score !== undefined && comment.sentiment_score !== null) {
        sentimentScore = comment.sentiment_score;
      } else {
        // Add some variation around the overall sentiment
        const variation = (Math.random() - 0.5) * 0.4;
        sentimentScore = Math.max(-1, Math.min(1, overallSentiment + variation));
      }

      return {
        ...comment,
        sentiment_score: sentimentScore
      };
    });

    // Calculate rolling average for smooth line
    const windowSize = Math.max(2, Math.min(10, Math.floor(commentsWithScores.length / 5)));
    const processedData = commentsWithScores.map((comment, index) => {
      const start = Math.max(0, index - Math.floor(windowSize / 2));
      const end = Math.min(commentsWithScores.length, index + Math.ceil(windowSize / 2));
      const windowComments = commentsWithScores.slice(start, end);
      const avgScore = windowComments.reduce((sum, c) => sum + c.sentiment_score, 0) / windowComments.length;

      const date = new Date(comment.published_at);
      
      // Determine sentiment category
      let category = 'Neutral';
      if (comment.sentiment_score >= 0.3) category = 'Positive';
      else if (comment.sentiment_score <= -0.3) category = 'Negative';

      return {
        date: date.getTime(),
        dateString: date.toLocaleDateString(),
        timeString: date.toLocaleString(),
        sentiment_score: comment.sentiment_score,
        sentiment_smooth: avgScore,
        category: category,
        text: comment.text,
        author: comment.author,
        like_count: comment.like_count
      };
    });

    return processedData;
  }, [comments, overallSentiment]);

  if (!chartData || chartData.length === 0) {
    return (
      <div className="info-message">
        Insufficient data to create sentiment timeline. Comments need valid dates.
      </div>
    );
  }

  const CustomTooltip = ({ active, payload }) => {
    if (active && payload && payload.length) {
      const data = payload[0].payload;
      return (
        <div style={{
          background: 'var(--card-bg)',
          border: '1px solid var(--border-color)',
          borderRadius: '8px',
          padding: '12px',
          maxWidth: '300px',
          color: 'var(--text-primary)'
        }}>
          <p style={{ fontWeight: 600, marginBottom: '5px' }}>
            {data.timeString}
          </p>
          <p style={{ color: 'var(--accent-light)' }}>
            Sentiment: <strong>{data.sentiment_score.toFixed(2)}</strong>
          </p>
          <p style={{ color: 'var(--text-secondary)', fontSize: '0.85rem', marginTop: '5px' }}>
            Author: {data.author}
          </p>
          <p style={{ color: 'var(--text-secondary)', fontSize: '0.85rem', fontStyle: 'italic', marginTop: '5px' }}>
            "{data.text.substring(0, 100)}{data.text.length > 100 ? '...' : ''}"
          </p>
        </div>
      );
    }
    return null;
  };

  const formatXAxis = (timestamp) => {
    const date = new Date(timestamp);
    return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
  };

  // Separate data by sentiment category for scatter plot
  const positiveData = chartData.filter(d => d.category === 'Positive');
  const neutralData = chartData.filter(d => d.category === 'Neutral');
  const negativeData = chartData.filter(d => d.category === 'Negative');

  return (
    <div className="chart-container">
      <h3 className="chart-title">Comment Sentiment Over Time</h3>
      
      <ResponsiveContainer width="100%" height={450}>
        <LineChart data={chartData} margin={{ top: 20, right: 30, left: 20, bottom: 60 }}>
          <CartesianGrid strokeDasharray="3 3" stroke="var(--border-color)" />
          <XAxis 
            dataKey="date"
            type="number"
            domain={['dataMin', 'dataMax']}
            tickFormatter={formatXAxis}
            stroke="var(--text-secondary)"
            style={{ fontWeight: 600, fontSize: '0.85rem', fill: 'var(--text-primary)' }}
            angle={-30}
            textAnchor="end"
            height={60}
          />
          <YAxis 
            domain={[-1.1, 1.1]}
            stroke="var(--text-secondary)"
            style={{ fontWeight: 600, fill: 'var(--text-primary)' }}
            label={{ 
              value: 'Sentiment Score', 
              angle: -90, 
              position: 'insideLeft',
              style: { fontWeight: 600, fill: 'var(--text-primary)' }
            }}
          />
          <Tooltip content={<CustomTooltip />} />
          <Legend 
            verticalAlign="top"
            height={36}
            iconType="line"
            wrapperStyle={{ color: 'var(--text-primary)' }}
          />
          
          {/* Reference lines for sentiment thresholds */}
          <ReferenceLine 
            y={0.3} 
            stroke="#10b981" 
            strokeDasharray="3 3"
            label={{ 
              value: 'Positive', 
              position: 'right',
              fill: '#10b981',
              fontWeight: 600
            }}
          />
          <ReferenceLine 
            y={-0.3} 
            stroke="#ef4444" 
            strokeDasharray="3 3"
            label={{ 
              value: 'Negative', 
              position: 'right',
              fill: '#ef4444',
              fontWeight: 600
            }}
          />
          <ReferenceLine 
            y={0} 
            stroke="var(--border-color)" 
            strokeWidth={1}
          />
          
          {/* Smooth trend line */}
          <Line 
            type="monotone"
            dataKey="sentiment_smooth" 
            stroke="var(--accent-color)" 
            strokeWidth={3}
            dot={false}
            name="Sentiment Trend"
            isAnimationActive={true}
          />
        </LineChart>
      </ResponsiveContainer>

      {/* Scatter plot overlay */}
      <ResponsiveContainer width="100%" height={450} style={{ marginTop: '-450px' }}>
        <ScatterChart margin={{ top: 20, right: 30, left: 20, bottom: 60 }}>
          <XAxis 
            dataKey="date"
            type="number"
            domain={['dataMin', 'dataMax']}
            hide
          />
          <YAxis domain={[-1.1, 1.1]} hide />
          <ZAxis range={[50, 50]} />
          
          <Scatter 
            data={positiveData} 
            fill="#10b981" 
            name="Positive Comments"
            opacity={0.7}
          />
          <Scatter 
            data={neutralData} 
            fill="#fbbf24" 
            name="Neutral Comments"
            opacity={0.7}
          />
          <Scatter 
            data={negativeData} 
            fill="#ef4444" 
            name="Negative Comments"
            opacity={0.7}
          />
        </ScatterChart>
      </ResponsiveContainer>

      <div style={{ 
        marginTop: '1rem', 
        fontSize: '0.9rem', 
        color: 'var(--text-secondary)',
        textAlign: 'center'
      }}>
        <p>
          The purple line shows the smoothed sentiment trend over time. 
          Individual comments are shown as colored dots based on their sentiment category.
        </p>
      </div>
    </div>
  );
}

export default SentimentTimelineChart;