import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import styles from './DashboardPage.module.css';
import Navbar from '../../components/layout/Navbar/Navbar';
import Footer from '../../components/layout/Footer/Footer';
import StatCard from '../../components/common/Card/StatCard';
import Table from '../../components/common/Table/Table';
import Loading from '../../components/common/Loading/Loading';
import DashboardCalendar from '../../components/common/Calendar/DashboardCalendar';
import { useDashboard } from '../../hooks/useDashboard';
import { IHO_OPTIONS, ROUTES } from '../../utils/constants';
import { formatNumber } from '../../utils/helpers';
import { mockCalendarEvents } from '../../api/mockData';

type ViewMode = 'grid' | 'calendar';

// Icon for each table header based on table id
const tableIcons: Record<string, { icon: JSX.Element; color: string }> = {
  'upcoming-hearings': {
    color: '#166534',
    icon: (
      <svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor">
        <path d="M19 3h-1V1h-2v2H8V1H6v2H5c-1.11 0-1.99.9-1.99 2L3 19c0 1.1.89 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2zm0 16H5V8h14v11zM7 10h5v5H7z"/>
      </svg>
    ),
  },
  'upcoming-conferences': {
    color: '#0e7490',
    icon: (
      <svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor">
        <path d="M17 12h-5v5h5v-5zM16 1v2H8V1H6v2H5c-1.11 0-1.99.9-1.99 2L3 19c0 1.1.89 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2h-1V1h-2zm3 18H5V8h14v11z"/>
      </svg>
    ),
  },
  'compliance-overdue': {
    color: '#991b1b',
    icon: (
      <svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor">
        <path d="M1 21h22L12 2 1 21zm12-3h-2v-2h2v2zm0-4h-2v-4h2v4z"/>
      </svg>
    ),
  },
  'resolution-no-phc': {
    color: '#92400e',
    icon: (
      <svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor">
        <path d="M14 2H6c-1.1 0-1.99.9-1.99 2L4 20c0 1.1.89 2 1.99 2H18c1.1 0 2-.9 2-2V8l-6-6zM6 20V4h7v5h5v11H6z"/>
      </svg>
    ),
  },
  'decision-due': {
    color: '#1e3a5f',
    icon: (
      <svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor">
        <path d="M11.99 2C6.47 2 2 6.48 2 12s4.47 10 9.99 10C17.52 22 22 17.52 22 12S17.52 2 11.99 2zM12 20c-4.42 0-8-3.58-8-8s3.58-8 8-8 8 3.58 8 8-3.58 8-8 8zm.5-13H11v6l5.25 3.15.75-1.23-4.5-2.67V7z"/>
      </svg>
    ),
  },
  'tasks': {
    color: '#1e40af',
    icon: (
      <svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor">
        <path d="M19 3H5c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2zm-7 3c1.93 0 3.5 1.57 3.5 3.5S13.93 13 12 13s-3.5-1.57-3.5-3.5S10.07 6 12 6zm7 13H5v-.23c0-.62.28-1.2.76-1.58C7.47 15.82 9.64 15 12 15s4.53.82 6.24 2.19c.48.38.76.97.76 1.58V19z"/>
      </svg>
    ),
  },
};

function DashboardPage() {
  const { data, isLoading, error, refetch } = useDashboard();
  const [selectedIHO, setSelectedIHO] = useState('');
  const [viewMode, setViewMode] = useState<ViewMode>('grid');
  const navigate = useNavigate();

  const activePage = window.location.pathname;

  if (isLoading) {
    return (
      <div className={styles.pageWrapper}>
        <Navbar />
        <Loading fullScreen message="Loading dashboard..." />
        <Footer />
      </div>
    );
  }

  if (error) {
    return (
      <div className={styles.pageWrapper}>
        <Navbar />
        <div className={styles.errorState}>
          <p>Failed to load dashboard: {error}</p>
          <button onClick={refetch} className={styles.retryBtn}>Retry</button>
        </div>
        <Footer />
      </div>
    );
  }

  return (
    <div className={styles.pageWrapper}>
      <Navbar />

      {/* Sub-navigation bar */}
      <div className={styles.subNav}>
        <div className={styles.subNavLeft}>
          <button
            className={`${styles.subNavBtn} ${activePage === ROUTES.DASHBOARD ? styles.subNavActive : ''}`}
            onClick={() => navigate(ROUTES.DASHBOARD)}
          >
            Dashboard
          </button>
          <button
            className={styles.subNavBtn}
            onClick={() => navigate(ROUTES.CASE_ENQUIRY)}
          >
            Case Enquiry
          </button>
          <button
            className={styles.subNavBtn}
            onClick={() => navigate(ROUTES.UNASSIGNED_CASES)}
          >
            Unassigned Cases
          </button>
        </div>

        <div className={styles.subNavRight}>
          {/* View toggle */}
          <div className={styles.viewToggle}>
            <button
              className={`${styles.viewToggleBtn} ${viewMode === 'grid' ? styles.viewToggleActive : ''}`}
              onClick={() => setViewMode('grid')}
              title="Grid View"
            >
              <svg width="13" height="13" viewBox="0 0 24 24" fill="currentColor">
                <path d="M3 3h7v7H3zm11 0h7v7h-7zM3 14h7v7H3zm11 0h7v7h-7z"/>
              </svg>
              Grid
            </button>
            <button
              className={`${styles.viewToggleBtn} ${viewMode === 'calendar' ? styles.viewToggleActive : ''}`}
              onClick={() => setViewMode('calendar')}
              title="Calendar View"
            >
              <svg width="13" height="13" viewBox="0 0 24 24" fill="currentColor">
                <path d="M19 3h-1V1h-2v2H8V1H6v2H5c-1.11 0-1.99.9-1.99 2L3 19c0 1.1.89 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2zm0 16H5V8h14v11zM7 10h5v5H7z"/>
              </svg>
              Calendar
            </button>
          </div>

          <select
            className={styles.ihoSelect}
            value={selectedIHO}
            onChange={(e) => setSelectedIHO(e.target.value)}
          >
            {IHO_OPTIONS.map((opt) => (
              <option key={opt.value} value={opt.value}>
                {opt.label}
              </option>
            ))}
          </select>

          <button className={styles.viewAllBtn}>
            <svg width="13" height="13" viewBox="0 0 24 24" fill="currentColor">
              <path d="M3 13h2v-2H3v2zm0 4h2v-2H3v2zm0-8h2V7H3v2zm4 4h14v-2H7v2zm0 4h14v-2H7v2zM7 7v2h14V7H7z"/>
            </svg>
            View All Records
          </button>
          <button className={styles.createBtn}>
            <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
              <path d="M19 13h-6v6h-2v-6H5v-2h6V5h2v6h6v2z" />
            </svg>
            Create New Case
          </button>
        </div>
      </div>

      {/* Main content */}
      <main className={styles.main}>
        {/* Stat Cards — always visible */}
        <section className={styles.statCardsRow} aria-label="Summary statistics">
          {data?.statCards.map((card) => (
            <StatCard key={card.id} card={card} />
          ))}
        </section>

        {/* Conditional view */}
        {viewMode === 'grid' ? (
          /* Data Tables Grid */
          <section className={styles.tablesGrid} aria-label="Dashboard data tables">
            {data?.tables.map((table) => {
              const meta = tableIcons[table.id] || tableIcons['tasks'];
              return (
                <div key={table.id} className={styles.tableCard}>
                  <div className={styles.tableCardHeader}>
                    <div className={styles.tableHeaderLeft}>
                      <div
                        className={styles.tableHeaderIcon}
                        style={{ backgroundColor: `${meta.color}18`, color: meta.color }}
                      >
                        {meta.icon}
                      </div>
                      <span className={styles.tableTitle}>{table.title}</span>
                    </div>
                    <span
                      className={styles.tableBadge}
                      style={{ backgroundColor: table.badgeColor }}
                    >
                      {formatNumber(table.count)}
                    </span>
                  </div>
                  <Table
                    columns={table.columns}
                    rows={table.rows}
                    compact={true}
                    emptyMessage="No Records Found"
                  />
                </div>
              );
            })}
          </section>
        ) : (
          /* Calendar View */
          <section aria-label="Dashboard calendar">
            <DashboardCalendar events={mockCalendarEvents} />
          </section>
        )}
      </main>

      <Footer />
    </div>
  );
}

export default DashboardPage;
