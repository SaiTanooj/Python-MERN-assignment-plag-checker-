import axios from 'axios';
export const API_URL = process.env.REACT_APP_API_URL || 'http:
export const api = axios.create({
baseURL: API_URL,
withCredentials: true,
});
export function setAuthToken(token) {
if (token) api.defaults.headers.common['Authorization'] = 'Bearer ' + token;
else delete api.defaults.headers.common['Authorization'];
}