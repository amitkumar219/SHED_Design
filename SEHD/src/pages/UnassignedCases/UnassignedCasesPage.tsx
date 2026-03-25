import { useState, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import styles from './UnassignedCasesPage.module.css';
import Navbar from '../../components/layout/Navbar/Navbar';
import Footer from '../../components/layout/Footer/Footer';
import { mockUnassignedCases } from '../../api/mockData';
import { UnassignedCase } from '../../types';
import { ROUTES } from '../../utils/constants';

type SortKey = keyof UnassignedCase;
type SortDir = 'asc' | 'desc';

const COLUMNS: { key: SortKey; label: string }[] = [
  { key: 'caseNumber',                label: 'Case Number' },
  { key: 'fullName',                  label: 'Full Name' },
  { key: 'requestDate',               label: 'Request Date' },
  { key: 'complianceDate',            label: 'Compliance Date' },
  { key: 'resolutionComplianceDate',  label: 'Resolution Compliance Date' },
  { key: 'requestedBy',               label: 'Requested By' },
  { key: 'osis',                      label: 'OSIS' },
  { key: 'classification',            label: 'Classification' },
];

const PAGE_SIZE_OPTIONS = [10, 25, 50, 100];

function SortIcon({ dir }: { dir: SortDir | null }) {
  if (!dir) {
    return (
      <svg className={styles.sortIcon} width="10" height="14" viewBox="0 0 10 14" fill="currentColor">
        <path d="M5 0L0 5h10zm0 14l5-5H0z" opacity="0.4" />
      </svg>
    );
  }
  return dir === 'asc' ? (
    <svg className={styles.sortIcon} width="10" height="10" viewBox="0 0 24 24" fill="currentColor">
      <path d="M12 8l-6 6 1.41 1.41L12 10.83l4.59 4.58L18 14z" />
    </svg>
  ) : (
    <svg className={styles.sortIcon} width="10" height="10" viewBox="0 0 24 24" fill="currentColor">
      <path d="M16.59 8.59L12 13.17 7.41 8.59 6 10l6 6 6-6z" />
    </svg>
  );
}

function UnassignedCasesPage() {
  const navigate = useNavigate();
  const activePage = window.location.pathname;

  const [search, setSearch] = useState('');
  const [pageSize, setPageSize] = useState(10);
  const [currentPage, setCurrentPage] = useState(1);
  const [sortKey, setSortKey] = useState<SortKey>('caseNumber');
  const [sortDir, setSortDir] = useState<SortDir>('asc');

  const handleSort = (key: SortKey) => {
    if (sortKey === key) {
      setSortDir((d) => (d === 'asc' ? 'desc' : 'asc'));
    } else {
      setSortKey(key);
      setSortDir('asc');
    }
    setCurrentPage(1);
  };

  const filtered = useMemo(() => {
    const q = search.toLowerCase().trim();
    if (!q) return mockUnassignedCases;
    return mockUnassignedCases.filter((row) =>
      COLUMNS.some((col) => {
        const val = row[col.key];
        return val && String(val).toLowerCase().includes(q);
      })
    );
  }, [search]);

  const sorted = useMemo(() => {
    return [...filtered].sort((a, b) => {
      const av = String(a[sortKey] ?? '');
      const bv = String(b[sortKey] ?? '');
      const cmp = av.localeCompare(bv, undefined, { numeric: true });
      return sortDir === 'asc' ? cmp : -cmp;
    });
  }, [filtered, sortKey, sortDir]);

  const totalEntries = sorted.length;
  const totalPages = Math.max(1, Math.ceil(totalEntries / pageSize));
  const safePage = Math.min(currentPage, totalPages);
  const startIdx = (safePage - 1) * pageSize;
  const pageRows = sorted.slice(startIdx, startIdx + pageSize);

  const handleSearchChange = (v: string) => {
    setSearch(v);
    setCurrentPage(1);
  };

  const handlePageSizeChange = (v: number) => {
    setPageSize(v);
    setCurrentPage(1);
  };

  // Build pagination page numbers
  const pageNumbers = useMemo(() => {
    const pages: (number | '...')[] = [];
    if (totalPages <= 7) {
      for (let i = 1; i <= totalPages; i++) pages.push(i);
    } else {
      pages.push(1);
      if (safePage > 3) pages.push('...');
      for (let i = Math.max(2, safePage - 1); i <= Math.min(totalPages - 1, safePage + 1); i++) {
        pages.push(i);
      }
      if (safePage < totalPages - 2) pages.push('...');
      pages.push(totalPages);
    }
    return pages;
  }, [totalPages, safePage]);

  return (
    <div className={styles.pageWrapper}>
      <Navbar />

      {/* Sub-navigation */}
      <div className={styles.subNav}>
        <div className={styles.subNavLeft}>
          <button
            className={styles.subNavBtn}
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
            className={`${styles.subNavBtn} ${activePage === ROUTES.UNASSIGNED_CASES ? styles.subNavActive : ''}`}
            onClick={() => navigate(ROUTES.UNASSIGNED_CASES)}
          >
            Unassigned Cases
          </button>
        </div>
        <div className={styles.subNavRight}>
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
        <div className={styles.tableCard}>
          {/* Card header */}
          <div className={styles.cardHeader}>
            <div className={styles.cardHeaderLeft}>
              <div className={styles.headerIcon}>
                <svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M20 6h-2.18c.07-.44.18-.88.18-1.35C18 2.53 15.56 0 12 0 8.44 0 6 2.53 6 4.65c0 .47.11.91.18 1.35H4c-1.1 0-2 .9-2 2v12c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V8c0-1.1-.9-2-2-2zm-8-4c2.09 0 4 1.58 4 2.65 0 .47-.38 1.35-1 1.35S14 5.12 14 4.65C14 3.58 13.1 2 12 2s-2 1.58-2 2.65c0 .47.38 1.35 1 1.35S12 5.12 12 4.65 12 4.65 12 4.65z" />
                </svg>
              </div>
              <span className={styles.cardTitle}>UnAssigned Cases</span>
              <span className={styles.cardBadge}>{mockUnassignedCases.length}</span>
            </div>
          </div>

          {/* Controls */}
          <div className={styles.controls}>
            <div className={styles.showEntries}>
              <label>Show</label>
              <select
                value={pageSize}
                onChange={(e) => handlePageSizeChange(Number(e.target.value))}
                className={styles.pageSizeSelect}
              >
                {PAGE_SIZE_OPTIONS.map((n) => (
                  <option key={n} value={n}>{n}</option>
                ))}
              </select>
              <label>entries</label>
            </div>
            <div className={styles.searchBox}>
              <label>Search:</label>
              <input
                type="text"
                value={search}
                onChange={(e) => handleSearchChange(e.target.value)}
                className={styles.searchInput}
                placeholder="Search all columns..."
              />
            </div>
          </div>

          {/* Table */}
          <div className={styles.tableWrapper}>
            <table className={styles.table}>
              <thead>
                <tr>
                  {COLUMNS.map((col) => (
                    <th
                      key={col.key}
                      className={styles.th}
                      onClick={() => handleSort(col.key)}
                    >
                      <div className={styles.thInner}>
                        <span>{col.label}</span>
                        <SortIcon dir={sortKey === col.key ? sortDir : null} />
                      </div>
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {pageRows.length === 0 ? (
                  <tr>
                    <td colSpan={COLUMNS.length} className={styles.emptyCell}>
                      No records found
                    </td>
                  </tr>
                ) : (
                  pageRows.map((row, idx) => (
                    <tr key={`${row.caseNumber}-${idx}`} className={styles.tr}>
                      <td className={styles.td}>
                        <button
                          className={styles.caseLink}
                          onClick={() => navigate(`${ROUTES.CASE_ENQUIRY}?case=${row.caseNumber}`)}
                        >
                          {row.caseNumber}
                        </button>
                      </td>
                      <td className={styles.td}>{row.fullName}</td>
                      <td className={styles.td}>{row.requestDate}</td>
                      <td className={styles.td}>{row.complianceDate}</td>
                      <td className={styles.td}>{row.resolutionComplianceDate}</td>
                      <td className={styles.td}>{row.requestedBy}</td>
                      <td className={styles.td}>{row.osis}</td>
                      <td className={styles.td}>{row.classification}</td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>

          {/* Footer */}
          <div className={styles.tableFooter}>
            <span className={styles.entryInfo}>
              {totalEntries === 0
                ? 'Showing 0 entries'
                : `Showing ${startIdx + 1} to ${Math.min(startIdx + pageSize, totalEntries)} of ${totalEntries} entries`}
              {search && ` (filtered from ${mockUnassignedCases.length} total entries)`}
            </span>

            <div className={styles.pagination}>
              <button
                className={styles.pageBtn}
                disabled={safePage === 1}
                onClick={() => setCurrentPage((p) => p - 1)}
              >
                Previous
              </button>

              {pageNumbers.map((p, i) =>
                p === '...' ? (
                  <span key={`dots-${i}`} className={styles.pageDots}>...</span>
                ) : (
                  <button
                    key={p}
                    className={`${styles.pageBtn} ${safePage === p ? styles.pageBtnActive : ''}`}
                    onClick={() => setCurrentPage(p)}
                  >
                    {p}
                  </button>
                )
              )}

              <button
                className={styles.pageBtn}
                disabled={safePage === totalPages}
                onClick={() => setCurrentPage((p) => p + 1)}
              >
                Next
              </button>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}

export default UnassignedCasesPage;
