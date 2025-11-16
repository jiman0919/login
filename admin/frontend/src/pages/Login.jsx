// src/pages/Login.jsx (수정된 전체 코드)

import React, { useState } from 'react';
import { useNavigate, Navigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext.jsx';
import './styles/Login.css';

const Login = () => {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const { login, isAuthenticated } = useAuth();
  const navigate = useNavigate(); // 💡 1. 페이지 이동을 위해 훅을 여기서 사용

  if (isAuthenticated) {
    return <Navigate to="/" replace />; 
  }

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    if (!username || !password) {
      setError('아이디와 비밀번호를 입력해 주세요.');
      return;
    }
    try {
      // 💡 2. login 함수를 호출 (navigate 인자 제거)
      const success = await login(username, password); 
      
      // 💡 3. login이 성공(true)하면 여기서 직접 페이지 이동
      if (success) {
        navigate('/'); 
      }

    } catch (err) {
      setError(typeof err === 'string' ? err : '로그인 중 오류가 발생했습니다.'); 
    }
  };

  return (
    <div className="login-container">
      <h2 className="login-title"> 로그인</h2>
      <form onSubmit={handleSubmit} className="login-form">
        <input
          id="username"
          type="text"
          placeholder="아이디"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
          className="login-input" 
          required
          autoComplete="username"
        />
        
        <div className="login-password-wrapper">
          <input
            id="password"
            type="password"
            placeholder="비밀번호"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="login-input" 
            required
            autoComplete="current-password"
          />
        </div>
        
        {error && <p className="login-error-message">{error}</p>}
        
        <button 
          type="submit" 
          className="login-submit-button"
        >
          로그인
        </button>
      </form>
    </div>
  );
};

export default Login;