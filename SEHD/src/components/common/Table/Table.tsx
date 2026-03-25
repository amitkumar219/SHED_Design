import styles from './Table.module.css';
import { TableColumn, Case } from '../../../types';

interface TableProps {
  columns: TableColumn[];
  rows: Case[];
  emptyMessage?: string;
  isLoading?: boolean;
  compact?: boolean;
}

function Table({
  columns,
  rows,
  emptyMessage = 'No Records Found',
  isLoading = false,
  compact = false,
}: TableProps) {
  if (isLoading) {
    return (
      <div className={styles.loadingContainer}>
        <div className={styles.loadingRows}>
          {[1, 2, 3].map((i) => (
            <div key={i} className={styles.skeletonRow}>
              {columns.map((col) => (
                <div key={col.key} className={styles.skeletonCell}></div>
              ))}
            </div>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className={styles.tableWrapper}>
      <table className={`${styles.table} ${compact ? styles.compact : ''}`}>
        <thead>
          <tr>
            {columns.map((col) => (
              <th
                key={col.key}
                style={col.width ? { width: col.width } : undefined}
                className={styles.th}
              >
                {col.label}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.length === 0 ? (
            <tr>
              <td colSpan={columns.length} className={styles.emptyCell}>
                {emptyMessage}
              </td>
            </tr>
          ) : (
            rows.map((row, rowIdx) => (
              <tr key={`${row.caseNumber}-${rowIdx}`} className={styles.tr}>
                {columns.map((col) => (
                  <td key={col.key} className={styles.td}>
                    {row[col.key as keyof Case] ?? '-'}
                  </td>
                ))}
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  );
}

export default Table;
