import { useState, FormEvent } from 'react';
import styles from './CaseEnquiryPage.module.css';
import Navbar from '../../components/layout/Navbar/Navbar';
import Footer from '../../components/layout/Footer/Footer';
import Table from '../../components/common/Table/Table';
import Loading from '../../components/common/Loading/Loading';
import { useCase } from '../../hooks/useCase';
import { CaseSearchParams, TableColumn } from '../../types';

const resultColumns: TableColumn[] = [
  { key: 'caseNumber', label: 'Case #', width: '12%' },
  { key: 'fullName', label: 'Student Name', width: '28%' },
  { key: 'compliance', label: 'Compliance', width: '18%' },
  { key: 'hearing', label: 'Hearing Date', width: '18%' },
  { key: 'status', label: 'Status', width: '14%' },
];


function CaseEnquiryPage() {
  const [params, setParams] = useState<CaseSearchParams>({
    caseNumber: '',
    studentName: '',
    status: 'all',
  });
  const [hasSearched, setHasSearched] = useState(false);
  const { cases, isLoading, error, searchCases, clearResults } = useCase();

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setHasSearched(true);
    await searchCases(params);
  };

  const handleClear = () => {
    setParams({ caseNumber: '', studentName: '', status: 'all' });
    clearResults();
    setHasSearched(false);
  };

  // Render status as badge inside rows
  const enrichedRows = cases.map((c) => ({
    ...c,
    status: c.status,
  }));

  return (
    <div className={styles.pageWrapper}>
      <Navbar />

      <main className={styles.main}>
        <div className={styles.pageHeader}>
          <h1 className={styles.pageTitle}>Case Enquiry</h1>
          <p className={styles.pageSubtitle}>
            Search and view Special Education Hearing cases
          </p>
        </div>

        {/* Search Form */}
        <section className={styles.searchCard}>
          <h2 className={styles.searchTitle}>Search Cases</h2>
          <form onSubmit={handleSubmit} className={styles.searchForm}>
            <div className={styles.formRow}>
              <div className={styles.formField}>
                <label htmlFor="caseNumber" className={styles.fieldLabel}>
                  Case Number
                </label>
                <input
                  id="caseNumber"
                  type="text"
                  className={styles.fieldInput}
                  placeholder="e.g., 304803"
                  value={params.caseNumber}
                  onChange={(e) =>
                    setParams((p) => ({ ...p, caseNumber: e.target.value }))
                  }
                />
              </div>

              <div className={styles.formField}>
                <label htmlFor="studentName" className={styles.fieldLabel}>
                  Student Name
                </label>
                <input
                  id="studentName"
                  type="text"
                  className={styles.fieldInput}
                  placeholder="e.g., Smith, John"
                  value={params.studentName}
                  onChange={(e) =>
                    setParams((p) => ({ ...p, studentName: e.target.value }))
                  }
                />
              </div>

              <div className={styles.formField}>
                <label htmlFor="status" className={styles.fieldLabel}>
                  Status
                </label>
                <select
                  id="status"
                  className={styles.fieldInput}
                  value={params.status}
                  onChange={(e) =>
                    setParams((p) => ({ ...p, status: e.target.value }))
                  }
                >
                  <option value="all">All Statuses</option>
                  <option value="Active">Active</option>
                  <option value="Pending">Pending</option>
                  <option value="Overdue">Overdue</option>
                  <option value="Decision Due">Decision Due</option>
                </select>
              </div>
            </div>

            <div className={styles.formActions}>
              <button type="submit" className={styles.searchBtn} disabled={isLoading}>
                {isLoading ? (
                  <>
                    <span className={styles.btnSpinner}></span>
                    Searching...
                  </>
                ) : (
                  <>
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
                      <path d="M15.5 14h-.79l-.28-.27C15.41 12.59 16 11.11 16 9.5 16 5.91 13.09 3 9.5 3S3 5.91 3 9.5 5.91 16 9.5 16c1.61 0 3.09-.59 4.23-1.57l.27.28v.79l5 4.99L20.49 19l-4.99-5zm-6 0C7.01 14 5 11.99 5 9.5S7.01 5 9.5 5 14 7.01 14 9.5 11.99 14 9.5 14z" />
                    </svg>
                    Search Cases
                  </>
                )}
              </button>
              <button
                type="button"
                className={styles.clearBtn}
                onClick={handleClear}
                disabled={isLoading}
              >
                Clear
              </button>
            </div>
          </form>
        </section>

        {/* Results */}
        {error && (
          <div className={styles.errorAlert} role="alert">
            <strong>Error:</strong> {error}
          </div>
        )}

        {isLoading && <Loading message="Searching cases..." size="medium" />}

        {!isLoading && hasSearched && (
          <section className={styles.resultsCard}>
            <div className={styles.resultsHeader}>
              <h2 className={styles.resultsTitle}>
                Search Results
                <span className={styles.resultsCount}>{cases.length} record(s) found</span>
              </h2>
            </div>
            <Table
              columns={resultColumns}
              rows={enrichedRows}
              emptyMessage="No cases found matching your search criteria."
            />
          </section>
        )}

        {!hasSearched && !isLoading && (
          <div className={styles.promptBox}>
            <svg width="48" height="48" viewBox="0 0 24 24" fill="#b0bec5">
              <path d="M15.5 14h-.79l-.28-.27C15.41 12.59 16 11.11 16 9.5 16 5.91 13.09 3 9.5 3S3 5.91 3 9.5 5.91 16 9.5 16c1.61 0 3.09-.59 4.23-1.57l.27.28v.79l5 4.99L20.49 19l-4.99-5zm-6 0C7.01 14 5 11.99 5 9.5S7.01 5 9.5 5 14 7.01 14 9.5 11.99 14 9.5 14z" />
            </svg>
            <p className={styles.promptText}>
              Enter search criteria above and click "Search Cases" to find records.
            </p>
          </div>
        )}
      </main>

      <Footer />
    </div>
  );
}

export default CaseEnquiryPage;
