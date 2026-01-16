import React from 'react';

function VideoInput({ 
  videoUrl, 
  setVideoUrl, 
  maxComments, 
  setMaxComments,
  saveToDb,
  setSaveToDb,
  showRawData,
  setShowRawData,
  onAnalyze, 
  loading 
}) {
  return (
    <div className="section-container">
      <h2 className="section-header">Configuration & Video Input</h2>
      
      <div className="mb-3">
        <label htmlFor="video-url" style={{ display: 'block', marginBottom: '0.5rem', fontWeight: 600, color: 'var(--text-primary)' }}>
          YouTube Video URL
        </label>
        <input
          id="video-url"
          type="text"
          className="input-field"
          placeholder="e.g., https://www.youtube.com/watch?v=your_video_id"
          value={videoUrl}
          onChange={(e) => setVideoUrl(e.target.value)}
          disabled={loading}
        />
      </div>

      <div className="mb-3">
        <h5 style={{ marginBottom: '1rem', color: 'var(--accent-light)' }}>Analysis Options</h5>
        
        <div className="mb-2">
          <label htmlFor="max-comments" style={{ display: 'block', marginBottom: '0.5rem', fontWeight: 600, color: 'var(--text-primary)' }}>
            Maximum Comments to Fetch & Analyze
          </label>
          <input
            id="max-comments"
            type="number"
            className="input-field"
            min="10"
            max="2000"
            step="10"
            value={maxComments}
            onChange={(e) => setMaxComments(parseInt(e.target.value) || 500)}
            disabled={loading}
          />
          <small style={{ color: 'var(--text-secondary)', display: 'block', marginTop: '0.25rem' }}>
            More comments take longer and use more API quota
          </small>
        </div>
      </div>

      <details className="mb-3">
        <summary style={{ 
          cursor: 'pointer', 
          fontWeight: 600, 
          padding: '0.75rem',
          background: 'var(--secondary-bg)',
          borderRadius: '8px'
        }}>
          Advanced Settings
        </summary>
        <div style={{ padding: '1rem', marginTop: '0.5rem' }}>
          <div className="checkbox-container">
            <input
              type="checkbox"
              id="save-to-db"
              checked={saveToDb}
              onChange={(e) => setSaveToDb(e.target.checked)}
              disabled={loading}
            />
            <label htmlFor="save-to-db">Save Analysis to Database</label>
          </div>
          
          <div className="checkbox-container">
            <input
              type="checkbox"
              id="show-raw"
              checked={showRawData}
              onChange={(e) => setShowRawData(e.target.checked)}
              disabled={loading}
            />
            <label htmlFor="show-raw">Show Raw JSON & DataFrames</label>
          </div>
        </div>
      </details>

      <button 
        className="btn" 
        onClick={onAnalyze}
        disabled={loading || !videoUrl}
      >
        {loading ? 'Analyzing...' : 'Analyze Video'}
      </button>
    </div>
  );
}

export default VideoInput;