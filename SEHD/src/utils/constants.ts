export const APP_NAME = 'OATH SEHD';
export const APP_VERSION = '2.0';
export const ORGANIZATION_NAME = 'OFFICE OF ADMINISTRATIVE TRIALS AND HEARINGS';
export const DIVISION_NAME = 'Special Education Hearings Division';
export const LOCATION = 'New York, USA';
export const COPYRIGHT_YEAR = '2026';
export const FOOTER_TEXT = `SEHD Uat - Version: ${APP_VERSION} | Copyright © ${COPYRIGHT_YEAR} OATH | NewYork`;

export const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:8080/api';

export const ROUTES = {
  LOGIN: '/login',
  HOME: '/',
  DASHBOARD: '/dashboard',
  CASE_ENQUIRY: '/case-enquiry',
  UNASSIGNED_CASES: '/unassigned-cases',
  NOT_FOUND: '*',
} as const;

export const LOCAL_STORAGE_KEYS = {
  TOKEN: 'oath_token',
  USER: 'oath_user',
} as const;

export const COLORS = {
  NAVY: '#0d1b4b',
  NAVY_DARK: '#091236',
  RED: '#dc3545',
  WHITE: '#ffffff',
  LIGHT_GRAY: '#f4f5f7',
  GOLD: '#f0c040',
  GREEN_BG: '#e8f5e9',
  YELLOW_BG: '#fffde7',
  PINK_BG: '#fce4ec',
  ORANGE_BG: '#fff3e0',
  BLUE_BG: '#e3f2fd',
  GREEN_BADGE: '#4caf50',
  CYAN_BADGE: '#00bcd4',
  RED_BADGE: '#f44336',
  GOLD_BADGE: '#ffc107',
  GRAY_BADGE: '#9e9e9e',
  BLUE_BADGE: '#2196f3',
} as const;

export const TOKEN_EXPIRY_HOURS = 8;

export const IHO_OPTIONS = [
  { value: '', label: 'Select IHO' },
  { value: 'iho1', label: 'IHO - Smith, John' },
  { value: 'iho2', label: 'IHO - Johnson, Mary' },
  { value: 'iho3', label: 'IHO - Williams, Robert' },
  { value: 'iho4', label: 'IHO - Brown, Patricia' },
  { value: 'iho5', label: 'IHO - Davis, Michael' },
] as const;
