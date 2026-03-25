// Authentication Types
export interface User {
  id: string;
  username: string;
  role: string;
  name: string;
  email?: string;
}

export interface AuthState {
  user: User | null;
  token: string | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  error: string | null;
}

export interface LoginCredentials {
  loginId: string;
  password: string;
}

export interface AuthResponse {
  token: string;
  user: User;
  expiresIn: number;
}

// Case Types
export interface Case {
  caseNumber: string;
  fullName: string;
  compliance?: string;
  hearing?: string;
  phcDate?: string;
  recClose?: string;
  taskToComplete?: string;
  status?: string;
}

export interface CaseSearchParams {
  caseNumber?: string;
  studentName?: string;
  ihoName?: string;
  dateFrom?: string;
  dateTo?: string;
  status?: string;
}

// Dashboard Types
export interface StatCardData {
  id: string;
  count: number;
  label: string;
  color: string;
  bgColor: string;
  icon: 'calendar' | 'list' | 'warning' | 'check' | 'task';
}

export interface DashboardTable {
  id: string;
  title: string;
  count: number;
  badgeColor: string;
  columns: TableColumn[];
  rows: Case[];
}

export interface TableColumn {
  key: string;
  label: string;
  width?: string;
}

export interface DashboardData {
  statCards: StatCardData[];
  tables: DashboardTable[];
  lastUpdated: string;
}

// App State Types
export interface AppState {
  sidebarOpen: boolean;
  selectedIHO: string;
  currentPage: string;
  notifications: Notification[];
}

export interface Notification {
  id: string;
  message: string;
  type: 'success' | 'error' | 'warning' | 'info';
  timestamp: string;
}

// Auth Actions
export type AuthAction =
  | { type: 'LOGIN_START' }
  | { type: 'LOGIN_SUCCESS'; payload: { user: User; token: string } }
  | { type: 'LOGIN_FAILURE'; payload: string }
  | { type: 'LOGOUT' }
  | { type: 'CLEAR_ERROR' };

// App Actions
export type AppAction =
  | { type: 'TOGGLE_SIDEBAR' }
  | { type: 'SET_IHO'; payload: string }
  | { type: 'SET_PAGE'; payload: string }
  | { type: 'ADD_NOTIFICATION'; payload: Notification }
  | { type: 'REMOVE_NOTIFICATION'; payload: string };

// Unassigned Case Types
export interface UnassignedCase {
  caseNumber: string;
  fullName: string;
  requestDate: string;
  complianceDate: string;
  resolutionComplianceDate: string;
  requestedBy: string;
  osis: string;
  classification: string;
}

// Calendar Event Types
export type CalendarEventType =
  | 'hearing'
  | 'phc'
  | 'compliance-overdue'
  | 'resolution-no-phc'
  | 'decision-due'
  | 'task';

export interface CalendarEvent {
  id: string;
  caseNumber: string;
  fullName: string;
  date: string; // "YYYY-MM-DD"
  type: CalendarEventType;
}

// API Response
export interface ApiResponse<T> {
  data: T;
  success: boolean;
  message?: string;
  error?: string;
}
