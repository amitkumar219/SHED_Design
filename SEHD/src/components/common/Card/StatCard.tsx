import styles from './StatCard.module.css';
import { StatCardData } from '../../../types';
import { formatNumber } from '../../../utils/helpers';

interface StatCardProps {
  card: StatCardData;
  onClick?: () => void;
}

function CalendarIcon() {
  return (
    <svg width="28" height="28" viewBox="0 0 24 24" fill="currentColor">
      <path d="M19 3h-1V1h-2v2H8V1H6v2H5c-1.11 0-1.99.9-1.99 2L3 19c0 1.1.89 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2zm0 16H5V8h14v11zM7 10h5v5H7z"/>
    </svg>
  );
}

function WarningIcon() {
  return (
    <svg width="28" height="28" viewBox="0 0 24 24" fill="currentColor">
      <path d="M1 21h22L12 2 1 21zm12-3h-2v-2h2v2zm0-4h-2v-4h2v4z"/>
    </svg>
  );
}

function ListIcon() {
  return (
    <svg width="28" height="28" viewBox="0 0 24 24" fill="currentColor">
      <path d="M3 13h2v-2H3v2zm0 4h2v-2H3v2zm0-8h2V7H3v2zm4 4h14v-2H7v2zm0 4h14v-2H7v2zM7 7v2h14V7H7z"/>
    </svg>
  );
}

function CheckIcon() {
  return (
    <svg width="28" height="28" viewBox="0 0 24 24" fill="currentColor">
      <path d="M9 16.17L4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41z"/>
    </svg>
  );
}

function TaskIcon() {
  return (
    <svg width="28" height="28" viewBox="0 0 24 24" fill="currentColor">
      <path d="M19 3H5c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2zm-7 3c1.93 0 3.5 1.57 3.5 3.5S13.93 13 12 13s-3.5-1.57-3.5-3.5S10.07 6 12 6zm7 13H5v-.23c0-.62.28-1.2.76-1.58C7.47 15.82 9.64 15 12 15s4.53.82 6.24 2.19c.48.38.76.97.76 1.58V19z"/>
    </svg>
  );
}

const iconComponents = {
  calendar: CalendarIcon,
  warning: WarningIcon,
  list: ListIcon,
  check: CheckIcon,
  task: TaskIcon,
};

function StatCard({ card, onClick }: StatCardProps) {
  const IconComponent = iconComponents[card.icon] || CalendarIcon;

  return (
    <div
      className={styles.card}
      style={{ backgroundColor: card.bgColor, cursor: onClick ? 'pointer' : 'default' }}
      onClick={onClick}
      role={onClick ? 'button' : undefined}
      tabIndex={onClick ? 0 : undefined}
      onKeyDown={onClick ? (e) => e.key === 'Enter' && onClick() : undefined}
    >
      <div className={styles.content}>
        <span className={styles.count} style={{ color: card.color }}>
          {formatNumber(card.count)}
        </span>
        <span className={styles.label}>{card.label}</span>
        <a className={styles.viewAll} style={{ color: card.color }}>
          View All →
        </a>
      </div>
      <div className={styles.iconWrapper} style={{ color: card.color, opacity: 0.45 }}>
        <IconComponent />
      </div>
    </div>
  );
}

export default StatCard;
