import React, { useState, useEffect } from 'react';
import './App.css';
import VideoInput from './components/VideoInput';
import VideoInfo from './components/VideoInfo';
import AnalysisMetrics from './components/AnalysisMetrics';
import SentimentPieChart from './components/charts/SentimentPieChart';
import EntityBarChart from './components/charts/EntityBarChart';
import ThemesChart from './components/charts/ThemesChart';
import EmotionRadarChart from './components/charts/EmotionRadarChart';
import EngagementChart from './components/charts/EngagementChart';
import SentimentTimelineChart from './components/charts/SentimentTimelineChart';
import IdeasList from './components/IdeasList';
import AnalysisHistory from './components/AnalysisHistory';
import api from './services/api';

function App() {
  const [videoUrl, setVideoUrl] = useState('');
  const [videoData, setVideoData] = useState(null);
  const [comments, setComments] = useState([]);
  const [analysisResult, setAnalysisResult] = useState(null);
  const [ideas, setIdeas] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [success, setSuccess] = useState(null);
  const [maxComments, setMaxComments] = useState(500);
  const [saveToDb, setSaveToDb] = useState(true);
  const [showRawData, setShowRawData] = useState(false);

  const handleAnalyze = async () => {
    if (!videoUrl) {
      setError('Please enter a YouTube URL');
      return;
    }

    setError(null);
    setSuccess(null);
    setLoading(true);
    setVideoData(null);
    setComments([]);
    setAnalysisResult(null);
    setIdeas([]);

    try {
      // Extract video ID
      const idResponse = await api.extractVideoId(videoUrl);
      const videoId = idResponse.video_id;

      // Fetch video metadata
      const metadata = await api.getVideoMetadata(videoId);
      setVideoData(metadata);

      // Fetch comments
      setSuccess('Fetching comments...');
      const commentsData = await api.getComments(videoId, maxComments);
      setComments(commentsData.comments);

      if (commentsData.comments.length === 0) {
        setError('No comments found for this video');
        setLoading(false);
        return;
      }

      // Analyze comments
      setSuccess(`Analyzing ${commentsData.comments.length} comments with AI...`);
      const analysisData = await api.analyzeBulkComments(
        commentsData.comments,
        {
          id: videoId,
          title: metadata.title,
          channel: metadata.channel
        },
        saveToDb
      );
      
      setAnalysisResult(analysisData.analysis);

      // Extract ideas
      setSuccess('Extracting actionable insights...');
      const commentTexts = commentsData.comments
        .slice(0, 200)
        .map(c => c.text)
        .join('\n');
      
      const ideasData = await api.extractIdeas(commentTexts);
      setIdeas(ideasData.ideas || []);

      setSuccess('Analysis complete!');
      setLoading(false);

    } catch (err) {
      setError(err.message || 'An error occurred during analysis');
      setLoading(false);
    }
  };

  const calculateMetrics = () => {
    if (!analysisResult || !comments) return null;

    const engagementRate = comments.filter(c => 
      c.like_count > 0 || c.reply_count > 0
    ).length / comments.length * 100;

    const topEmotion = Object.entries(analysisResult.emotion_analysis || {})
      .filter(([, count]) => count > 0)
      .sort((a, b) => b[1] - a[1])[0]?.[0] || 'N/A';

    return {
      total_items: comments.length,
      average_sentiment: analysisResult.overall_sentiment?.average_score || 0,
      engagement_rate: engagementRate,
      top_emotion: topEmotion,
      theme_count: analysisResult.key_themes?.length || 0
    };
  };

  const metrics = calculateMetrics();

  return (
    <div className="app-container">
      {/* Header */}
      <div className="main-header">
        <h1>Semantic Sentinel</h1>
        <p>Full Spectrum Semantic Analyzer</p>
      </div>

      {/* Video Input Section */}
      <VideoInput
        videoUrl={videoUrl}
        setVideoUrl={setVideoUrl}
        maxComments={maxComments}
        setMaxComments={setMaxComments}
        saveToDb={saveToDb}
        setSaveToDb={setSaveToDb}
        showRawData={showRawData}
        setShowRawData={setShowRawData}
        onAnalyze={handleAnalyze}
        loading={loading}
      />

      {/* Status Messages */}
      {error && <div className="error-message">✗ {error}</div>}
      {success && !error && <div className="success-message">✓ {success}</div>}
      {loading && (
        <div className="loading-container">
          <div className="spinner"></div>
          <p>Processing... This may take a few moments.</p>
        </div>
      )}

      {/* Welcome/History Section */}
      {!videoUrl && !loading && (
        <>
          <div className="section-container">
            <h2 className="section-header">Welcome to Semantic Sentinel</h2>
            <div style={{ padding: '1rem' }}>
              <p style={{ fontSize: '1.1rem', marginBottom: '1rem', color: 'var(--text-secondary)' }}>
                Unlock deep insights from YouTube content! Semantic Sentinel leverages 
                advanced AI to analyze comments, providing comprehensive sentiment analysis, 
                identifying key themes and entities, and discovering actionable insights.
              </p>
              <p style={{ fontSize: '1.1rem', color: 'var(--accent-light)' }}>
                <strong>Enter a YouTube video URL above to begin!</strong>
              </p>
            </div>
          </div>
          
          <AnalysisHistory />
        </>
      )}

      {/* Video Information */}
      {videoData && <VideoInfo videoData={videoData} />}

      {/* Analysis Results */}
      {analysisResult && metrics && (
        <>
          <div className="section-container">
            <h2 className="section-header">Analysis Results</h2>
            
            <AnalysisMetrics metrics={metrics} />

            <hr style={{ margin: '2rem 0', border: 'none', borderTop: '1px solid var(--border-color)' }} />

            {/* Charts Grid - 2x2 */}
            <div style={{ 
              display: 'grid', 
              gridTemplateColumns: 'repeat(2, 1fr)', 
              gap: '16px',
              marginBottom: '16px'
            }}>
              <SentimentPieChart sentimentData={analysisResult.overall_sentiment} />
              <EntityBarChart entities={analysisResult.top_entities} />
              <EmotionRadarChart emotionData={analysisResult.emotion_analysis} />
              <ThemesChart themes={analysisResult.key_themes} comments={comments} />
            </div>

            {/* Engagement Chart - Full Width */}
            <EngagementChart engagementData={analysisResult.engagement_insights} />

            {/* Sentiment Timeline - Full Width */}
            <SentimentTimelineChart comments={comments} overallSentiment={analysisResult.overall_sentiment?.average_score} />

            {/* Ideas Section */}
            {ideas.length > 0 && (
              <>
                <hr style={{ margin: '2rem 0', border: 'none', borderTop: '1px solid var(--border-color)' }} />
                <IdeasList ideas={ideas} />
              </>
            )}

            {/* Raw Data */}
            {showRawData && (
              <div className="mt-4">
                <h3 className="section-header">Raw Analysis Data</h3>
                <div style={{ 
                  background: 'var(--card-bg)', 
                  padding: '1rem', 
                  borderRadius: '8px',
                  maxHeight: '400px',
                  overflow: 'auto',
                  border: '1px solid var(--border-color)'
                }}>
                  <pre style={{ fontSize: '0.85rem', color: 'var(--text-secondary)' }}>
                    {JSON.stringify(analysisResult, null, 2)}
                  </pre>
                </div>
              </div>
            )}
          </div>
        </>
      )}
    </div>
  );
}

export default App;