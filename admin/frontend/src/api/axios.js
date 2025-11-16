// src/api/axios.js (수정된 전체 코드)

import axios from 'axios';

const api = axios.create({
  // 💡 수정된 부분: 127.0.0.1 -> localhost
  baseURL: 'http://localhost:8000/api', 
  headers: {
    'Content-Type': 'application/json',
  },
  withCredentials: true, 
});

export default api;