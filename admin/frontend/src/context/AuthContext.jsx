// src/context/AuthContext.jsx (수정된 전체 코드)

import React, { createContext, useContext, useState, useEffect } from 'react';
// 💡 1. useNavigate 훅 제거
// import { useNavigate } from 'react-router-dom';
import api from '../api/axios.js';

const AuthContext = createContext(null);

export const useAuth = () => useContext(AuthContext);

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null); 
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [loading, setLoading] = useState(true); 
  // 💡 2. useNavigate 훅 제거
  // const navigate = useNavigate(); 

  useEffect(() => {
    const checkAuthStatus = async () => {
      try {
        const response = await api.get('/users/me'); 
        setUser(response.data);
        setIsAuthenticated(true);
      } catch (error) {
        setUser(null);
        setIsAuthenticated(false);
      } finally {
        setLoading(false);
      }
    };
    checkAuthStatus();
  }, []); 

  // 💡 3. login 함수에서 navigate 인자 및 호출 코드 제거
  const login = async (username, password) => { 
    try {
      const formData = new URLSearchParams();
      formData.append('username', username);
      formData.append('password', password);

      const response = await api.post('/login', formData, {
        headers: {
            'Content-Type': 'application/x-www-form-urlencoded',
        }
      });
      
      setUser(response.data); 
      setIsAuthenticated(true);
      
      // 💡 navigate('/') 제거
      return true; // 👈 성공했다는 'true'만 반환
    } catch (error) {
      console.error('Login error:', error);
      throw error.response?.data?.detail || '로그인 중 오류가 발생했습니다.';
    }
  };

  // 💡 4. logout 함수에서 navigate 호출 코드 제거
  const logout = async () => {
    if (window.confirm("정말 로그아웃하시겠습니까?")) {
      try {
        await api.post('/logout'); 
      } catch (error) {
        console.error("로그아웃 실패:", error);
      } finally {
        setUser(null);
        setIsAuthenticated(false);
        // 💡 navigate('/login') 제거
        // (PrivateRoute가 알아서 로그인 페이지로 보내줍니다)
      }
    }
  };

  const value = {
    user,
    isAuthenticated,
    loading,
    login,
    logout,
  };

  if (loading) {
    return <div>인증 상태 확인 중...</div>; 
  }

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};