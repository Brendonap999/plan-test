const API_BASE_URL =
  import.meta.env.VITE_API_BASE_URL ?? 'http://localhost:8000/api';

export const API_URLS = {
  ingest: `${API_BASE_URL}/ingest`,
  analysis: `${API_BASE_URL}/analysis`,
};
