import { useState, useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import styles from './Navbar.module.css';
import { useAuth } from '../../../hooks/useAuth';
import { ORGANIZATION_NAME, DIVISION_NAME, ROUTES } from '../../../utils/constants';

function OATHSealLogo({ size = 42 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg" className={styles.logoRing}>
      <circle cx="50" cy="50" r="47" fill="url(#sealGrad)" stroke="#f0c040" strokeWidth="2.5" />
      <circle cx="50" cy="50" r="40" fill="none" stroke="#f0c040" strokeWidth="1.2" strokeDasharray="4 3" />
      <circle cx="50" cy="50" r="31" fill="rgba(0,0,40,0.4)" stroke="#f0c040" strokeWidth="1" />
      <text x="50" y="46" textAnchor="middle" fill="#f0c040" fontSize="15" fontWeight="bold" fontFamily="Georgia, serif" letterSpacing="3">OATH</text>
      <text x="50" y="57" textAnchor="middle" fill="#ffffff" fontSize="6" fontFamily="sans-serif" letterSpacing="1.2">NEW YORK</text>
      <defs>
        <radialGradient id="sealGrad" cx="40%" cy="35%">
          <stop offset="0%" stopColor="#1e3a8a" />
          <stop offset="100%" stopColor="#0d1b4b" />
        </radialGradient>
      </defs>
    </svg>
  );
}

const navLinks = [
  { label: 'Home', path: ROUTES.HOME },
  { label: 'IHS Links', path: '#', hasDropdown: true },
  { label: 'Manage', path: '#', hasDropdown: true },
  { label: 'Report', path: '#', hasDropdown: true },
  { label: 'Services', path: '#', hasDropdown: true },
];

function Navbar() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const [currentTime, setCurrentTime] = useState(new Date());

  useEffect(() => {
    const timer = setInterval(() => setCurrentTime(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  const handleSignOut = () => {
    logout();
    navigate(ROUTES.LOGIN);
  };

  const displayName = user?.name || 'OATH System';
  const displayRole = user?.role || 'Super Admin';
  const initials = displayName.split(' ').map((w: string) => w[0]).join('').slice(0, 2).toUpperCase();

  const dateStr = currentTime.toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric', year: 'numeric' });
  const timeStr = currentTime.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit', second: '2-digit' });

  return (
    <nav className={styles.navbar} role="navigation" aria-label="Main navigation">
      <div className={styles.inner}>

        {/* Brand */}
        <div className={styles.brand} onClick={() => navigate(ROUTES.HOME)}>
          <OATHSealLogo size={46} />
          <div className={styles.brandText}>
            <span className={styles.orgName}>{ORGANIZATION_NAME}</span>
            <span className={styles.divisionName}>{DIVISION_NAME}</span>
          </div>
        </div>

        <div className={styles.divider} />

        {/* Nav Links */}
        <div className={styles.navLinks}>
          {navLinks.map((link) => (
            <button
              key={link.label}
              className={`${styles.navLink} ${location.pathname === link.path ? styles.active : ''}`}
              onClick={() => link.path !== '#' && navigate(link.path)}
            >
              {link.label}
              {link.hasDropdown && (
                <svg className={styles.chevron} width="11" height="11" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M7 10l5 5 5-5z" />
                </svg>
              )}
            </button>
          ))}
        </div>

        {/* User Section */}
        <div className={styles.userSection}>
          <div className={styles.userDateTime}>
            <span className={styles.userDate}>{dateStr}</span>
            <span className={styles.userTime}>{timeStr}</span>
          </div>

          <div className={styles.userCard}>
            <div className={styles.avatar}>
              <span className={styles.avatarInitial}>{initials}</span>
            </div>
            <div className={styles.userMeta}>
              <span className={styles.userName}>{displayName}</span>
              <span className={styles.userRole}>{displayRole}</span>
            </div>
          </div>

          <button className={styles.signOut} onClick={handleSignOut} aria-label="Sign out">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
              <path d="M17 7l-1.41 1.41L18.17 11H8v2h10.17l-2.58 2.58L17 17l5-5-5-5zM4 5h8V3H4c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h8v-2H4V5z"/>
            </svg>
            Sign out
          </button>
        </div>

      </div>
    </nav>
  );
}

export default Navbar;
