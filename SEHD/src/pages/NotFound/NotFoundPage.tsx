import { useNavigate } from 'react-router-dom';
import styles from './NotFoundPage.module.css';
import { ROUTES } from '../../utils/constants';

function NotFoundPage() {
  const navigate = useNavigate();

  return (
    <div className={styles.page}>
      <div className={styles.card}>
        <div className={styles.errorCode}>404</div>
        <div className={styles.divider}></div>
        <h1 className={styles.title}>Page Not Found</h1>
        <p className={styles.message}>
          The page you are looking for does not exist or has been moved.
          Please check the URL or navigate back to the dashboard.
        </p>
        <div className={styles.actions}>
          <button
            className={styles.primaryBtn}
            onClick={() => navigate(ROUTES.DASHBOARD)}
          >
            Go to Dashboard
          </button>
          <button
            className={styles.secondaryBtn}
            onClick={() => navigate(-1)}
          >
            Go Back
          </button>
        </div>
        <div className={styles.footer}>
          OATH — Office of Administrative Trials and Hearings
        </div>
      </div>
    </div>
  );
}

export default NotFoundPage;
