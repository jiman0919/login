// src/components/PrivateRoute.js (수정된 전체 코드)

import React from 'react';
import { Navigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';

const PrivateRoute = ({ children }) => {
  // 💡 loading 상태와 isAuthenticated 상태를 가져옴
  const { isAuthenticated, loading } = useAuth();
  
  // 💡 1. 인증 상태 확인 중(loading)이면 아무것도 렌더링하지 않음 (또는 로딩 스피너)
  if (loading) {
    return <div>라우트 확인 중...</div>; //
  }
  
  // 💡 2. 인증 확인이 끝났고, 인증이 되었다면 요청한 페이지(children) 렌더링
  if (isAuthenticated) {
    return children;
  }
  
  // 💡 3. 인증 확인이 끝났고, 인증이 안 되었다면 /login으로 리디렉션
  return <Navigate to="/login" replace />;
};

export default PrivateRoute;