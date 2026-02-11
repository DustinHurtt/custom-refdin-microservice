import axios from 'axios';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:3001';
const api = axios.create({
  baseURL: `${API_URL}/api`,
  timeout: 30000,
  headers: {
    'Content-Type': 'application/json'
  }
});

// Get all listings
export const getListings = async () => {
  try {
    const response = await api.get('/listings');
    return response.data;
  } catch (error) {
    console.error('Error fetching listings:', error);
    throw error;
  }
};

// Add new listing
export const addListing = async (url, addedBy) => {
  try {
    const response = await api.post('/listings', { url, addedBy });
    return response.data;
  } catch (error) {
    console.error('Error adding listing:', error);
    throw error;
  }
};

// Delete listing
export const deleteListing = async (id) => {
  try {
    const response = await api.delete(`/listings/${id}`);
    return response.data;
  } catch (error) {
    console.error('Error deleting listing:', error);
    throw error;
  }
};

// Vote on listing (optional feature)
export const voteListing = async (id) => {
  try {
    const response = await api.post(`/listings/${id}/vote`);
    return response.data;
  } catch (error) {
    console.error('Error voting on listing:', error);
    throw error;
  }
};

// Fetch metadata for a URL
export const fetchMetadata = async (url) => {
  try {
    const response = await api.post('/listings/fetch-metadata', { url });
    return response.data;
  } catch (error) {
    console.error('Error fetching metadata:', error);
    throw error;
  }
};

export default api;

