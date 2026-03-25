import { useState, useEffect, FormEvent } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import styles from './LoginPage.module.css';
import { useAuth } from '../../hooks/useAuth';
import { ROUTES, ORGANIZATION_NAME, DIVISION_NAME } from '../../utils/constants';

function OATHSealBig() {
  return (
    <svg width="120" height="120" viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <radialGradient id="bigSealGrad" cx="40%" cy="35%">
          <stop offset="0%" stopColor="#1e3a8a" />
          <stop offset="100%" stopColor="#0a1540" />
        </radialGradient>
      </defs>
      <circle cx="50" cy="50" r="48" fill="url(#bigSealGrad)" stroke="#f0c040" strokeWidth="2.5" />
      <circle cx="50" cy="50" r="42" fill="none" stroke="#f0c040" strokeWidth="1" strokeDasharray="5 4" />
      <circle cx="50" cy="50" r="33" fill="rgba(0,10,40,0.5)" stroke="#f0c040" strokeWidth="1.2" />
      <text x="50" y="44" textAnchor="middle" fill="#f0c040" fontSize="16" fontWeight="bold" fontFamily="Georgia, serif" letterSpacing="3">OATH</text>
      <text x="50" y="55" textAnchor="middle" fill="#ffffff" fontSize="6" fontFamily="sans-serif" letterSpacing="1.5">NEW YORK CITY</text>
      <text x="50" y="63" textAnchor="middle" fill="rgba(240,192,64,0.7)" fontSize="5" fontFamily="sans-serif" letterSpacing="1">ADMIN TRIALS</text>
    </svg>
  );
}

function DoorIllustration() {
  return (
    <svg width="240" height="190" viewBox="0 0 240 190" xmlns="http://www.w3.org/2000/svg">
      {/* Ground */}
      <ellipse cx="120" cy="178" rx="90" ry="8" fill="rgba(240,192,64,0.08)" />
      {/* Building / arch frame */}
      <rect x="55" y="30" width="90" height="140" rx="4" fill="rgba(255,255,255,0.04)" stroke="rgba(240,192,64,0.5)" strokeWidth="2" />
      {/* Door arch */}
      <path d="M 72 170 L 72 95 Q 72 75 100 75 Q 128 75 128 95 L 128 170 Z" fill="rgba(240,192,64,0.06)" stroke="rgba(240,192,64,0.4)" strokeWidth="1.5" />
      {/* Door panels */}
      <rect x="76" y="110" width="22" height="28" rx="2" fill="none" stroke="rgba(240,192,64,0.25)" strokeWidth="1" />
      <rect x="102" y="110" width="22" height="28" rx="2" fill="none" stroke="rgba(240,192,64,0.25)" strokeWidth="1" />
      {/* Door handle */}
      <circle cx="99" cy="126" r="2.5" fill="rgba(240,192,64,0.6)" />
      {/* Steps */}
      <rect x="62" y="168" width="76" height="6" rx="2" fill="rgba(255,255,255,0.1)" />
      <rect x="58" y="173" width="84" height="5" rx="2" fill="rgba(255,255,255,0.07)" />
      {/* Person - body */}
      <circle cx="162" cy="95" r="11" fill="rgba(255,255,255,0.85)" />
      {/* Shirt */}
      <path d="M151 116 Q155 108 162 108 Q169 108 173 116 L175 145 L149 145 Z" fill="rgba(220,53,69,0.8)" />
      {/* Neck */}
      <rect x="159" y="105" width="6" height="8" fill="rgba(255,220,180,0.9)" />
      {/* Pants */}
      <path d="M149 145 L152 170 L162 167 L172 170 L175 145 Z" fill="rgba(30,30,60,0.8)" />
      {/* Left leg */}
      <rect x="151" y="167" width="9" height="8" rx="2" fill="rgba(30,30,60,0.8)" />
      {/* Right leg */}
      <rect x="162" y="170" width="9" height="5" rx="2" fill="rgba(30,30,60,0.8)" />
      {/* Left arm */}
      <path d="M151 118 Q143 128 140 138" stroke="rgba(220,53,69,0.8)" strokeWidth="7" strokeLinecap="round" fill="none" />
      {/* Right arm - holding briefcase */}
      <path d="M173 118 Q178 130 176 140" stroke="rgba(220,53,69,0.8)" strokeWidth="7" strokeLinecap="round" fill="none" />
      {/* Briefcase */}
      <rect x="172" y="136" width="18" height="14" rx="3" fill="rgba(240,192,64,0.7)" stroke="rgba(240,192,64,0.9)" strokeWidth="1" />
      <path d="M176 136 L176 132 Q176 130 178 130 L184 130 Q186 130 186 132 L186 136" fill="none" stroke="rgba(240,192,64,0.9)" strokeWidth="1.5" />
      <line x1="172" y1="143" x2="190" y2="143" stroke="rgba(0,0,0,0.2)" strokeWidth="1" />
      {/* Bushes */}
      <ellipse cx="38" cy="168" rx="22" ry="14" fill="rgba(34,197,94,0.25)" />
      <ellipse cx="42" cy="162" rx="14" ry="10" fill="rgba(34,197,94,0.2)" />
      <ellipse cx="200" cy="168" rx="22" ry="14" fill="rgba(34,197,94,0.25)" />
      <ellipse cx="196" cy="162" rx="14" ry="10" fill="rgba(34,197,94,0.2)" />
      {/* Stars */}
      {[30,60,90,150,190,210].map((x, i) => (
        <circle key={i} cx={x} cy={[15,8,20,12,18,10][i]} r="1.5" fill="rgba(255,255,255,0.4)" />
      ))}
    </svg>
  );
}

function LoginPage() {
  const [loginId, setLoginId] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const { login, isLoading, error, isAuthenticated, clearError } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  const from = (location.state as { from?: { pathname: string } })?.from?.pathname || ROUTES.DASHBOARD;

  useEffect(() => {
    if (isAuthenticated) navigate(from, { replace: true });
  }, [isAuthenticated, navigate, from]);

  useEffect(() => { return () => clearError(); }, [clearError]);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    clearError();
    const result = await login({ loginId, password });
    if (result.success) navigate(from, { replace: true });
  };

  return (
    <div className={styles.page}>
      {/* Left Panel */}
      <div className={styles.leftPanel}>
        <div className={styles.leftContent}>
          <div className={styles.sealWrapper}>
            <div className={styles.sealGlow} />
            <OATHSealBig />
          </div>

          <h1 className={styles.orgTitle}>{ORGANIZATION_NAME}</h1>
          <div className={styles.dividerLine} />
          <p className={styles.divisionTitle}>{DIVISION_NAME}</p>
          <p className={styles.location}>
            <svg width="13" height="13" viewBox="0 0 24 24" fill="currentColor">
              <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z"/>
            </svg>
            New York, USA
          </p>

          <div className={styles.illustration}>
            <DoorIllustration />
          </div>

          <div className={styles.features}>
            <div className={styles.featureItem}>
              <div className={styles.featureIcon}>
                <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M12 1L3 5v6c0 5.55 3.84 10.74 9 12 5.16-1.26 9-6.45 9-12V5l-9-4z"/>
                </svg>
              </div>
              <span className={styles.featureText}>Secure JWT Authentication via Azure AD</span>
            </div>
            <div className={styles.featureItem}>
              <div className={styles.featureIcon}>
                <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M19 3H5c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2zm-7 3c1.93 0 3.5 1.57 3.5 3.5S13.93 13 12 13s-3.5-1.57-3.5-3.5S10.07 6 12 6zm7 13H5v-.23c0-.62.28-1.2.76-1.58C7.47 15.82 9.64 15 12 15s4.53.82 6.24 2.19c.48.38.76.97.76 1.58V19z"/>
                </svg>
              </div>
              <span className={styles.featureText}>Role-Based Access Control</span>
            </div>
            <div className={styles.featureItem}>
              <div className={styles.featureIcon}>
                <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M19 3h-1V1h-2v2H8V1H6v2H5c-1.11 0-1.99.9-1.99 2L3 19c0 1.1.89 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2zm0 16H5V8h14v11z"/>
                </svg>
              </div>
              <span className={styles.featureText}>Case & Hearing Management System</span>
            </div>
          </div>
        </div>
      </div>

      {/* Right Panel */}
      <div className={styles.rightPanel}>
        <div className={styles.formCard}>
          <div className={styles.lockIcon}>
            <svg width="24" height="24" viewBox="0 0 24 24" fill="white">
              <path d="M18 8h-1V6c0-2.76-2.24-5-5-5S7 3.24 7 6v2H6c-1.1 0-2 .9-2 2v10c0 1.1.9 2 2 2h12c1.1 0 2-.9 2-2V10c0-1.1-.9-2-2-2zm-6 9c-1.1 0-2-.9-2-2s.9-2 2-2 2 .9 2 2-.9 2-2 2zm3.1-9H8.9V6c0-1.71 1.39-3.1 3.1-3.1 1.71 0 3.1 1.39 3.1 3.1v2z"/>
            </svg>
          </div>

          <p className={styles.welcomeSmall}>Welcome to</p>
          <h2 className={styles.loginHeading}>OATH Login</h2>
          <p className={styles.description}>
            Please provide your secure login credentials to access this application
          </p>

          {error && (
            <div className={styles.errorAlert} role="alert">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" style={{ flexShrink: 0 }}>
                <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm1 15h-2v-2h2v2zm0-4h-2V7h2v6z"/>
              </svg>
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit} className={styles.form} noValidate>
            <div className={styles.fieldGroup}>
              <label htmlFor="loginId" className={styles.fieldLabel}>Login ID</label>
              <div className={styles.inputWrapper}>
                <span className={styles.inputIcon}>
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M12 12c2.7 0 5.8 1.29 6 2.01V15H6v-.99C6.2 13.29 9.3 12 12 12m0-2c-1.1 0-2-.9-2-2s.9-2 2-2 2 .9 2 2-.9 2-2 2m0-6C9.24 4 4 5.34 4 8v2h16V8c0-2.66-5.24-4-8-4z"/>
                  </svg>
                </span>
                <input
                  id="loginId"
                  type="text"
                  value={loginId}
                  onChange={(e) => setLoginId(e.target.value)}
                  className={styles.fieldInput}
                  placeholder="Enter your login ID"
                  autoComplete="username"
                  required
                  disabled={isLoading}
                />
              </div>
            </div>

            <div className={styles.fieldGroup}>
              <label htmlFor="password" className={styles.fieldLabel}>Password</label>
              <div className={`${styles.inputWrapper} ${styles.passwordWrapper}`}>
                <span className={styles.inputIcon}>
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M18 8h-1V6c0-2.76-2.24-5-5-5S7 3.24 7 6v2H6c-1.1 0-2 .9-2 2v10c0 1.1.9 2 2 2h12c1.1 0 2-.9 2-2V10c0-1.1-.9-2-2-2zm-6 9c-1.1 0-2-.9-2-2s.9-2 2-2 2 .9 2 2-.9 2-2 2zm3.1-9H8.9V6c0-1.71 1.39-3.1 3.1-3.1 1.71 0 3.1 1.39 3.1 3.1v2z"/>
                  </svg>
                </span>
                <input
                  id="password"
                  type={showPassword ? 'text' : 'password'}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className={styles.fieldInput}
                  placeholder="Enter your password"
                  autoComplete="current-password"
                  required
                  disabled={isLoading}
                />
                <button
                  type="button"
                  className={styles.eyeToggle}
                  onClick={() => setShowPassword((v) => !v)}
                  aria-label={showPassword ? 'Hide password' : 'Show password'}
                >
                  {showPassword ? (
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
                      <path d="M12 7c2.76 0 5 2.24 5 5 0 .65-.13 1.26-.36 1.83l2.92 2.92c1.51-1.26 2.7-2.89 3.43-4.75-1.73-4.39-6-7.5-11-7.5-1.4 0-2.74.25-3.98.7l2.16 2.16C10.74 7.13 11.35 7 12 7zM2 4.27l2.28 2.28.46.46C3.08 8.3 1.78 10.02 1 12c1.73 4.39 6 7.5 11 7.5 1.55 0 3.03-.3 4.38-.84l.42.42L19.73 22 21 20.73 3.27 3 2 4.27zM7.53 9.8l1.55 1.55c-.05.21-.08.43-.08.65 0 1.66 1.34 3 3 3 .22 0 .44-.03.65-.08l1.55 1.55c-.67.33-1.41.53-2.2.53-2.76 0-5-2.24-5-5 0-.79.2-1.53.53-2.2zm4.31-.78l3.15 3.15.02-.16c0-1.66-1.34-3-3-3l-.17.01z"/>
                    </svg>
                  ) : (
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
                      <path d="M12 4.5C7 4.5 2.73 7.61 1 12c1.73 4.39 6 7.5 11 7.5s9.27-3.11 11-7.5c-1.73-4.39-6-7.5-11-7.5zM12 17c-2.76 0-5-2.24-5-5s2.24-5 5-5 5 2.24 5 5-2.24 5-5 5zm0-8c-1.66 0-3 1.34-3 3s1.34 3 3 3 3-1.34 3-3-1.34-3-3-3z"/>
                    </svg>
                  )}
                </button>
              </div>
            </div>

            <button
              type="submit"
              className={styles.submitBtn}
              disabled={isLoading || !loginId || !password}
            >
              {isLoading ? <span className={styles.btnSpinner} /> : (
                <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M11 7L9.6 8.4l2.6 2.6H2v2h10.2l-2.6 2.6L11 17l5-5-5-5zm9 12h-8v2h8c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2h-8v2h8v14z"/>
                </svg>
              )}
              {isLoading ? 'Signing in...' : 'Log in'}
            </button>
          </form>

          <p className={styles.footerNote}>
            &copy; 2026 <strong>OATH</strong> — Office of Administrative Trials and Hearings, New York
          </p>
        </div>
      </div>
    </div>
  );
}

export default LoginPage;
