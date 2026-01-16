import React from 'react';

function VideoInfo({ videoData }) {
  const formatNumber = (num) => {
    if (num >= 1_000_000_000) return `${(num / 1_000_000_000).toFixed(1)}B`;
    if (num >= 1_000_000) return `${(num / 1_000_000).toFixed(1)}M`;
    if (num >= 1_000) return `${(num / 1_000).toFixed(1)}K`;
    return num?.toString() || '0';
  };

  const formatDate = (dateString) => {
    if (!dateString) return 'N/A';
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', { 
      year: 'numeric', 
      month: 'long', 
      day: 'numeric' 
    });
  };

  return (
    <div className="section-container">
      <h2 className="section-header">Video Information</h2>
      
      <div className="video-info-grid">
        {/* Thumbnail */}
        <div>
          {videoData.thumbnail && (
            <img 
              src={videoData.thumbnail} 
              alt={videoData.title}
              className="video-thumbnail"
            />
          )}
        </div>

        {/* Video Details */}
        <div className="video-details">
          <h3>{videoData.title}</h3>
          <p><strong>Channel:</strong> {videoData.channel}</p>
          <p><strong>Published:</strong> {formatDate(videoData.published_at)}</p>

          <div className="video-stats">
            <div className="stat-item">
              <div className="stat-label">Views</div>
              <div className="stat-value">{formatNumber(videoData.view_count)}</div>
            </div>
            <div className="stat-item">
              <div className="stat-label">Likes</div>
              <div className="stat-value">{formatNumber(videoData.like_count)}</div>
            </div>
            <div className="stat-item">
              <div className="stat-label">Comments</div>
              <div className="stat-value">{formatNumber(videoData.comment_count)}</div>
            </div>
          </div>
        </div>
      </div>

      {/* Description */}
      <div style={{ marginTop: '1rem' }}>
        <h4 style={{ color: 'var(--accent-light)', marginBottom: '0.75rem' }}>Video Description</h4>
        <div style={{
          background: 'var(--card-bg)',
          padding: '1rem',
          borderRadius: '8px',
          marginTop: '0.5rem',
          maxHeight: '200px',
          overflow: 'auto',
          whiteSpace: 'pre-wrap',
          border: '1px solid var(--border-color)',
          color: 'var(--text-secondary)'
        }}>
          {videoData.description || 'No description available'}
        </div>
      </div>
    </div>
  );
}

export default VideoInfo;