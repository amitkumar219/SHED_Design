import { useState, useMemo } from 'react';
import styles from './DashboardCalendar.module.css';
import { CalendarEvent, CalendarEventType } from '../../../types';

interface DashboardCalendarProps {
  events: CalendarEvent[];
}

const DAYS = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];

const LEGEND: { type: CalendarEventType; label: string; color: string; bg: string }[] = [
  { type: 'hearing',           label: 'Upcoming Hearing',     color: '#2e7d32', bg: '#c8e6c9' },
  { type: 'phc',               label: 'Upcoming PHC',         color: '#0277bd', bg: '#bbdefb' },
  { type: 'compliance-overdue',label: 'Compliance Overdue',   color: '#b71c1c', bg: '#ffcdd2' },
  { type: 'resolution-no-phc', label: 'Resolution No PHC',    color: '#e65100', bg: '#ffe0b2' },
  { type: 'decision-due',      label: 'Decision Due',         color: '#1565c0', bg: '#e3f2fd' },
  { type: 'task',              label: 'Tasks',                color: '#4527a0', bg: '#ede7f6' },
];

function getEventStyle(type: CalendarEventType): { bg: string; color: string } {
  const found = LEGEND.find((l) => l.type === type);
  return found ? { bg: found.bg, color: found.color } : { bg: '#f5f5f5', color: '#333' };
}

function DashboardCalendar({ events }: DashboardCalendarProps) {
  const today = new Date();
  const [viewDate, setViewDate] = useState(new Date(today.getFullYear(), today.getMonth(), 1));

  const year = viewDate.getFullYear();
  const month = viewDate.getMonth();

  const monthLabel = viewDate.toLocaleDateString('en-US', { month: 'long', year: 'numeric' });

  // Build calendar grid
  const firstDayOfMonth = new Date(year, month, 1).getDay(); // 0=Sun
  const daysInMonth = new Date(year, month + 1, 0).getDate();

  const cells: (number | null)[] = [];
  for (let i = 0; i < firstDayOfMonth; i++) cells.push(null);
  for (let d = 1; d <= daysInMonth; d++) cells.push(d);
  // Pad to full weeks
  while (cells.length % 7 !== 0) cells.push(null);

  // Map events to date strings
  const eventsByDate = useMemo(() => {
    const map: Record<string, CalendarEvent[]> = {};
    events.forEach((ev) => {
      if (!map[ev.date]) map[ev.date] = [];
      map[ev.date].push(ev);
    });
    return map;
  }, [events]);

  const goToPrev = () => setViewDate(new Date(year, month - 1, 1));
  const goToNext = () => setViewDate(new Date(year, month + 1, 1));
  const goToToday = () => setViewDate(new Date(today.getFullYear(), today.getMonth(), 1));

  const toDateKey = (day: number) => {
    const mm = String(month + 1).padStart(2, '0');
    const dd = String(day).padStart(2, '0');
    return `${year}-${mm}-${dd}`;
  };

  const isToday = (day: number) =>
    day === today.getDate() && month === today.getMonth() && year === today.getFullYear();

  return (
    <div className={styles.calendarWrapper}>
      {/* Legend */}
      <aside className={styles.legend}>
        {LEGEND.map((item) => (
          <div key={item.type} className={styles.legendItem}>
            <span
              className={styles.legendDot}
              style={{ backgroundColor: item.bg, border: `2px solid ${item.color}` }}
            />
            <span className={styles.legendLabel}>{item.label}</span>
          </div>
        ))}
      </aside>

      {/* Calendar */}
      <div className={styles.calendarMain}>
        {/* Header */}
        <div className={styles.calendarHeader}>
          <div className={styles.navButtons}>
            <button className={styles.navBtn} onClick={goToPrev} aria-label="Previous month">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
                <path d="M15.41 7.41L14 6l-6 6 6 6 1.41-1.41L10.83 12z" />
              </svg>
            </button>
            <button className={styles.navBtn} onClick={goToNext} aria-label="Next month">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
                <path d="M10 6L8.59 7.41 13.17 12l-4.58 4.59L10 18l6-6z" />
              </svg>
            </button>
            <button className={styles.todayBtn} onClick={goToToday}>today</button>
          </div>
          <h2 className={styles.monthTitle}>{monthLabel}</h2>
        </div>

        {/* Day headers */}
        <div className={styles.dayHeaders}>
          {DAYS.map((d) => (
            <div key={d} className={styles.dayHeader}>{d}</div>
          ))}
        </div>

        {/* Grid */}
        <div className={styles.grid}>
          {cells.map((day, idx) => {
            if (day === null) {
              return <div key={`empty-${idx}`} className={`${styles.cell} ${styles.emptyCell}`} />;
            }
            const dateKey = toDateKey(day);
            const dayEvents = eventsByDate[dateKey] || [];
            return (
              <div
                key={dateKey}
                className={`${styles.cell} ${isToday(day) ? styles.todayCell : ''}`}
              >
                <span className={`${styles.dateNum} ${isToday(day) ? styles.todayNum : ''}`}>
                  {day}
                </span>
                <div className={styles.eventList}>
                  {dayEvents.map((ev) => {
                    const { bg, color } = getEventStyle(ev.type);
                    return (
                      <div
                        key={ev.id}
                        className={styles.eventChip}
                        style={{ backgroundColor: bg, color }}
                        title={`${ev.fullName} : ${ev.caseNumber}`}
                      >
                        {ev.fullName} : {ev.caseNumber}
                      </div>
                    );
                  })}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}

export default DashboardCalendar;
