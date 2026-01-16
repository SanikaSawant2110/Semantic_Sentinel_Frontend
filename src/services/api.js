import axios from 'axios';

const API_BASE_URL = '/api';

const api = {
  // Video endpoints
  extractVideoId: async (url) => {
    const response = await axios.post(`${API_BASE_URL}/video/extract-id`, { url });
    return response.data;
  },

  getVideoMetadata: async (videoId) => {
    const response = await axios.get(`${API_BASE_URL}/video/metadata/${videoId}`);
    return response.data;
  },

  getComments: async (videoId, maxComments = 500) => {
    const response = await axios.get(
      `${API_BASE_URL}/video/comments/${videoId}?max_comments=${maxComments}`
    );
    return response.data;
  },

  // Analysis endpoints
  analyzeBulkComments: async (comments, videoData, saveToDb = true) => {
    const response = await axios.post(`${API_BASE_URL}/analysis/bulk-comments`, {
      comments,
      video_data: videoData,
      save_to_db: saveToDb
    });
    return response.data;
  },

  extractIdeas: async (text) => {
    const response = await axios.post(`${API_BASE_URL}/analysis/ideas`, { text });
    return response.data;
  },

  analyzeText: async (text) => {
    const response = await axios.post(`${API_BASE_URL}/analysis/text`, { text });
    return response.data;
  },

  // History endpoints
  getHistory: async (limit = 10) => {
    const response = await axios.get(`${API_BASE_URL}/history/?limit=${limit}`);
    return response.data;
  }
};

export default api;