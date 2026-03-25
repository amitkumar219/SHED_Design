import { useNavigate } from 'react-router-dom';
import styles from './HomePage.module.css';
import Navbar from '../../components/layout/Navbar/Navbar';
import Footer from '../../components/layout/Footer/Footer';
import { useAuth } from '../../hooks/useAuth';
import { ROUTES, ORGANIZATION_NAME, DIVISION_NAME } from '../../utils/constants';

const quickStats = [
  { label: 'Total Active Cases', value: '12,847', icon: '📁', color: '#e3f2fd', textColor: '#1565c0' },
  { label: 'Upcoming Hearings', value: '51', icon: '⚖️', color: '#e8f5e9', textColor: '#2e7d32' },
  { label: 'Overdue Compliance', value: '8,160', icon: '⏰', color: '#fce4ec', textColor: '#c62828' },
  { label: 'Decisions Pending', value: '753', icon: '📋', color: '#fff3e0', textColor: '#e65100' },
];

function HomePage() {
  const { user } = useAuth();
  const navigate = useNavigate();

  return (
    <div className={styles.pageWrapper}>
      <Navbar />

      <main className={styles.main}>
        {/* Hero section */}
        <section className={styles.hero}>
          <div className={styles.heroContent}>
            <div className={styles.heroBadge}>SEHD System v2.0</div>
            <h1 className={styles.heroTitle}>
              Welcome back, <span className={styles.heroName}>{user?.name || 'Administrator'}</span>
            </h1>
            <p className={styles.heroSub}>
              {ORGANIZATION_NAME} — {DIVISION_NAME}
            </p>
            <p className={styles.heroDesc}>
              Manage special education hearings, track case compliance, and monitor
              upcoming conferences from your centralized dashboard.
            </p>
            <div className={styles.heroActions}>
              <button
                className={styles.primaryBtn}
                onClick={() => navigate(ROUTES.DASHBOARD)}
              >
                Go to Dashboard
              </button>
              <button
                className={styles.secondaryBtn}
                onClick={() => navigate(ROUTES.CASE_ENQUIRY)}
              >
                Search Cases
              </button>
            </div>
          </div>

          <div className={styles.heroGraphic}>
            <svg width="280" height="220" viewBox="0 0 280 220" fill="none" xmlns="http://www.w3.org/2000/svg">
              {/* Background */}
              <rect x="20" y="20" width="240" height="180" rx="12" fill="#e8ecf8" />
              {/* Bar chart */}
              <rect x="45" y="100" width="28" height="70" rx="4" fill="#0d1b4b" opacity="0.7" />
              <rect x="85" y="75" width="28" height="95" rx="4" fill="#0d1b4b" opacity="0.8" />
              <rect x="125" y="55" width="28" height="115" rx="4" fill="#0d1b4b" />
              <rect x="165" y="85" width="28" height="85" rx="4" fill="#dc3545" opacity="0.8" />
              <rect x="205" y="65" width="28" height="105" rx="4" fill="#4caf50" opacity="0.7" />
              {/* Trend line */}
              <polyline points="59,100 99,72 139,50 179,80 219,60" stroke="#f0c040" strokeWidth="2.5" fill="none" strokeLinejoin="round" />
              {/* Dots */}
              <circle cx="59" cy="100" r="4" fill="#f0c040" />
              <circle cx="99" cy="72" r="4" fill="#f0c040" />
              <circle cx="139" cy="50" r="4" fill="#f0c040" />
              <circle cx="179" cy="80" r="4" fill="#f0c040" />
              <circle cx="219" cy="60" r="4" fill="#f0c040" />
            </svg>
          </div>
        </section>

        {/* Quick Stats */}
        <section className={styles.statsSection}>
          <h2 className={styles.sectionTitle}>Quick Overview</h2>
          <div className={styles.statsGrid}>
            {quickStats.map((stat) => (
              <div
                key={stat.label}
                className={styles.statBox}
                style={{ backgroundColor: stat.color }}
              >
                <span className={styles.statIcon}>{stat.icon}</span>
                <span className={styles.statValue} style={{ color: stat.textColor }}>
                  {stat.value}
                </span>
                <span className={styles.statLabel}>{stat.label}</span>
              </div>
            ))}
          </div>
        </section>

        {/* Quick Links */}
        <section className={styles.quickLinks}>
          <h2 className={styles.sectionTitle}>Quick Access</h2>
          <div className={styles.linkCards}>
            <button
              className={styles.linkCard}
              onClick={() => navigate(ROUTES.DASHBOARD)}
            >
              <svg width="32" height="32" viewBox="0 0 24 24" fill="#0d1b4b">
                <path d="M3 13h8V3H3v10zm0 8h8v-6H3v6zm10 0h8V11h-8v10zm0-18v6h8V3h-8z" />
              </svg>
              <span className={styles.linkCardTitle}>Dashboard</span>
              <span className={styles.linkCardDesc}>View all statistics and summaries</span>
            </button>
            <button
              className={styles.linkCard}
              onClick={() => navigate(ROUTES.CASE_ENQUIRY)}
            >
              <svg width="32" height="32" viewBox="0 0 24 24" fill="#0d1b4b">
                <path d="M15.5 14h-.79l-.28-.27C15.41 12.59 16 11.11 16 9.5 16 5.91 13.09 3 9.5 3S3 5.91 3 9.5 5.91 16 9.5 16c1.61 0 3.09-.59 4.23-1.57l.27.28v.79l5 4.99L20.49 19l-4.99-5zm-6 0C7.01 14 5 11.99 5 9.5S7.01 5 9.5 5 14 7.01 14 9.5 11.99 14 9.5 14z" />
              </svg>
              <span className={styles.linkCardTitle}>Case Enquiry</span>
              <span className={styles.linkCardDesc}>Search and manage case records</span>
            </button>
            <button className={styles.linkCard}>
              <svg width="32" height="32" viewBox="0 0 24 24" fill="#0d1b4b">
                <path d="M19 3H5c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2zm-5 14H7v-2h7v2zm3-4H7v-2h10v2zm0-4H7V7h10v2z" />
              </svg>
              <span className={styles.linkCardTitle}>Reports</span>
              <span className={styles.linkCardDesc}>Generate compliance reports</span>
            </button>
            <button className={styles.linkCard}>
              <svg width="32" height="32" viewBox="0 0 24 24" fill="#0d1b4b">
                <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z" />
              </svg>
              <span className={styles.linkCardTitle}>Services</span>
              <span className={styles.linkCardDesc}>Access OATH services</span>
            </button>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}

export default HomePage;
