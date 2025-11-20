import axios from 'axios';
const API_URL = import.meta.env.VITE_API_URL;

const API_BASE = API_URL || 'http://localhost:3000';
export const api = axios.create({
  baseURL: API_BASE,
});


export const attachToken = (access_token?: string) => {
  api.defaults.headers.common['Authorization'] = access_token ? `Bearer ${access_token}` : '';
};
