// src/router/Router.jsx (수정된 전체 코드)

import { createBrowserRouter, RouterProvider, Navigate } from 'react-router-dom';
import MainLayout from '../layouts/MainLayout.jsx';

// 1. 기존 페이지들
import UserQueryDataAnalysis from '../pages/UserQueryDataAnalysis.jsx';
import UserStatistics from '../pages/UserStatistics.jsx';
import TrafficInquiry from '../pages/TrafficInquiry.jsx';
import UsageCostInquiry from '../pages/UsageCostInquiry.jsx';

// 2. 인증 관련 페이지들
import Login from '../pages/Login.jsx';
import ChangePassword from '../pages/ChangePassword.jsx';
import PrivateRoute from '../components/common/PrivateRoute.jsx'; 

const router = createBrowserRouter(
  [
    // 3. 로그인 페이지
    {
      path: 'login', // -> /admin/login
      element: <Login />,
    },

    // 4. 기존 관리자 페이지 (메인 레이아웃)
    {
      path: '/', // -> /admin/
      element: (
        <PrivateRoute> 
          <MainLayout />
        </PrivateRoute>
      ),
      children: [
        // --- [수정된 부분] ---
        
        // 5. [수정] '/admin' (index) 경로는 '/admin/analysis'로 자동 이동시킵니다.
        { index: true, element: <Navigate to="analysis" replace /> }, 
        
        // 6. [수정] UserQueryDataAnalysis의 경로를 'analysis'로 설정합니다.
        { path: 'analysis', element: <UserQueryDataAnalysis /> }, 
        
        // --- [이하 동일] ---
        
        { path: 'statistics', element: <UserStatistics /> }, 
        { path: 'traffic', element: <TrafficInquiry /> }, 
        { path: 'cost', element: <UsageCostInquiry /> }, 
      ],
    },

    // 7. 비밀번호 변경 페이지
    {
      path: 'change-password', // -> /admin/change-password
      element: (
        <PrivateRoute>
          <ChangePassword />
        </PrivateRoute>
      ),
    },
    
    // 8. 정의되지 않은 모든 경로는 "절대 경로" /login으로 보냅니다.
    {
      path: '*',
      element: <Navigate to="/login" replace /> 
    }
  ],
  {
    basename: '/admin', // 기준 경로는 /admin
  }
);

const Router = () => {
  return <RouterProvider router={router} />;
};

export default Router;