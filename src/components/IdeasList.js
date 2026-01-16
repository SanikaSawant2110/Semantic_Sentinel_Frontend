import React, { useState } from 'react';

function IdeasList({ ideas }) {
  const [showAll, setShowAll] = useState(false);

  if (!ideas || ideas.length === 0) {
    return (
      <div className="chart-container">
        <h3 className="chart-title">Extracted Ideas & Suggestions</h3>
        <div className="info-message">
          No specific actionable ideas or suggestions were prominently identified in the analyzed comments.
        </div>
      </div>
    );
  }

  const displayCount = showAll ? ideas.length : 10;
  const displayedIdeas = ideas.slice(0, displayCount);

  return (
    <div className="chart-container">
      <h3 className="chart-title">Extracted Ideas & Suggestions from Comments</h3>
      <p style={{ 
        marginBottom: '1.5rem', 
        color: 'var(--text-secondary)',
        fontSize: '0.95rem' 
      }}>
        AI-generated actionable insights and improvement suggestions extracted from comment analysis:
      </p>
      
      <ul className="ideas-list">
        {displayedIdeas.map((idea, index) => (
          <li key={index}>
            <span style={{ 
              fontWeight: 600, 
              color: 'var(--accent-color)',
              marginRight: '0.5rem' 
            }}>
              {index + 1}.
            </span>
            {idea}
          </li>
        ))}
      </ul>

      {ideas.length > 10 && (
        <div style={{ marginTop: '1rem', textAlign: 'center' }}>
          <button 
            className="btn-secondary"
            onClick={() => setShowAll(!showAll)}
            style={{ padding: '0.5rem 1.5rem' }}
          >
            {showAll ? 'Show Less' : `Show All ${ideas.length} Ideas`}
          </button>
        </div>
      )}

      <div style={{ 
        marginTop: '1.5rem', 
        padding: '1rem',
        background: 'var(--secondary-bg)',
        borderRadius: '8px',
        borderLeft: '4px solid var(--accent-color)'
      }}>
        <p style={{ fontSize: '0.9rem', margin: 0, color: 'var(--text-secondary)' }}>
          <strong style={{ color: 'var(--text-primary)' }}>Note:</strong> These suggestions are AI-generated based on comment patterns 
          and themes. Consider validating with your audience before implementation.
        </p>
      </div>
    </div>
  );
}

export default IdeasList;