// src/pages/ChangePassword.js (수정된 전체 코드)

import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';
import api from '../api/axios';
import './styles/ChangePassword.css';

const ChangePassword = () => {
    const { logout } = useAuth();
    const navigate = useNavigate();
    
    const [oldPassword, setOldPassword] = useState('');
    const [newPassword, setNewPassword] = useState('');
    const [confirmNewPassword, setConfirmNewPassword] = useState('');
    const [message, setMessage] = useState('');
    const [error, setError] = useState('');

    const handleSubmit = async (e) => {
        e.preventDefault();
        setMessage('');
        setError('');

        if (newPassword.length < 8) {
            setError('새 비밀번호는 8자 이상이어야 합니다.');
            return;
        }
        if (newPassword !== confirmNewPassword) {
            setError('새 비밀번호와 확인 비밀번호가 일치하지 않습니다.');
            return;
        }
        if (oldPassword === newPassword) {
            setError('기존 비밀번호와 새 비밀번호가 동일합니다.');
            return;
        }

        // 💡 1. API 요청 전에 사용자에게 확인
        if (window.confirm("정말 비밀번호를 변경하시겠습니까?")) {
            try {
                // "확인"을 누른 경우에만 API 요청
                const response = await api.post('/admin/change-password', {
                    old_password: oldPassword,
                    new_password: newPassword,
                });
                
                setMessage(response.data.message);
                
                setTimeout(() => {
                    logout(); // 변경 후 강제 로그아웃
                }, 1000); 

            } catch (err) {
                setError(err.response?.data?.detail || '비밀번호 변경 중 오류가 발생했습니다.');
            }
        }
        // "취소"를 누르면 아무 일도 일어나지 않습니다.
    };

    return (
        <div className="change-password-container">
            <h2 className="change-password-title">비밀번호 변경</h2>
            <form onSubmit={handleSubmit} className="change-password-form">
                
                <input
                    id="oldPassword"
                    type="password"
                    placeholder="현재 비밀번호"
                    value={oldPassword}
                    onChange={(e) => setOldPassword(e.target.value)}
                    className="change-password-input"
                    required
                    autoComplete="current-password" // 💡 자동 완성 속성
                />
                <input
                    id="newPassword"
                    type="password"
                    placeholder="새 비밀번호 (8자 이상)"
                    value={newPassword}
                    onChange={(e) => setNewPassword(e.target.value)}
                    className="change-password-input"
                    required
                    autoComplete="new-password" // 💡 새 비밀번호임을 명시
                />
                <input
                    id="confirmNewPassword"
                    type="password"
                    placeholder="새 비밀번호 확인"
                    value={confirmNewPassword}
                    onChange={(e) => setConfirmNewPassword(e.target.value)}
                    className="change-password-input"
                    required
                    autoComplete="new-password" // 💡 새 비밀번호임을 명시
                />
                
                {error && <p className="change-password-error-message">{error}</p>}
                {message && <p className="change-password-success-message">{message}</p>}
                
                <button type="submit" className="change-password-submit-button">
                    비밀번호 변경
                </button>
            </form>
            <button 
                onClick={() => navigate(-1)} 
                className="change-password-back-button"
            >
                취소
            </button>
        </div>
    );
};

export default ChangePassword;