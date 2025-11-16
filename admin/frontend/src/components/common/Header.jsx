// src/components/common/Header.jsx (최종 수정본)

import { NavLink } from 'react-router-dom';
import styles from '../styles/Header.module.css';

import logoImage from '../../assets/images/logo.png'; 
import { useAuth } from '../../context/AuthContext.jsx';


const Header = ({ curEnv, onEnvToggle }) => {

  const { logout } = useAuth();

  return (
    <header className={styles.header}>
      {/* 왼쪽 섹션 */}
      <div className={styles.leftSection}>
        <NavLink to="/" className={styles.logo}>
          <img src={logoImage} alt="사이트 로고" className={styles.logoImage} />
          <span className={styles.siteName}>한라 LLM 관리자 페이지</span>
        </NavLink>
      </div>

      {/* 오른쪽 섹션 */}
      <div className={styles.rightSection}>
        <div className={styles.userActions}>
          <div className={styles.envToggleContainer}>
            {/* PROD 라벨 */}
            <span className={`${styles.envLabel} ${curEnv === 'prod' ? styles.active : ''}`}>
              PROD
            </span>
            
            {/* 토글 스위치 */}
            <label className={styles.envToggleSwitch}>
              <input 
                type="checkbox" 
                className={styles.envToggleInput}
                checked={curEnv === 'stg'}
                onChange={onEnvToggle}
            	/>
            	<span className={styles.envToggleSlider}></span>
          	</label>
          	
          	{/* STG 라벨 */}
          	<span className={`${styles.envLabel} ${curEnv === 'stg' ? styles.active : ''}`}>
          	  STG
          	</span>
      	  </div>

          {/* 💡 [수정] '비밀번호 변경' 링크에 'logoutButton' 스타일 적용 */}
          <NavLink 
            to="/change-password" 
            className={styles.logoutButton} 
          >
            비밀번호 변경
          </NavLink>

          {/* 로그아웃 버튼 */}
          <button onClick={logout} className={styles.logoutButton}>
            로그아웃
          </button>

        </div>
      </div>
    </header>

  );
};

export default Header;