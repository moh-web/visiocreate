// utils/api.js - Axios instance with auto JWT header

import axios from 'axios';

const API = axios.create({ baseURL: 'http://localhost:5000/api' });

// Attach token to every request automatically
API.interceptors.request.use(function (config) {
  const saved = localStorage.getItem('vc_user');
  const user  = saved ? JSON.parse(saved) : null;
  if (user && user.token) {
    config.headers.Authorization = 'Bearer ' + user.token;
  }
  return config;
});

export default API;
  