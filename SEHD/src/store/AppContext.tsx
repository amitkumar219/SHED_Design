import React, { createContext, useReducer, useCallback } from 'react';
import { AppState, AppAction, Notification } from '../types';

const initialState: AppState = {
  sidebarOpen: false,
  selectedIHO: '',
  currentPage: 'dashboard',
  notifications: [],
};

function appReducer(state: AppState, action: AppAction): AppState {
  switch (action.type) {
    case 'TOGGLE_SIDEBAR':
      return { ...state, sidebarOpen: !state.sidebarOpen };
    case 'SET_IHO':
      return { ...state, selectedIHO: action.payload };
    case 'SET_PAGE':
      return { ...state, currentPage: action.payload };
    case 'ADD_NOTIFICATION':
      return {
        ...state,
        notifications: [...state.notifications, action.payload],
      };
    case 'REMOVE_NOTIFICATION':
      return {
        ...state,
        notifications: state.notifications.filter((n) => n.id !== action.payload),
      };
    default:
      return state;
  }
}

interface AppContextType {
  state: AppState;
  dispatch: React.Dispatch<AppAction>;
  addNotification: (message: string, type: Notification['type']) => void;
  removeNotification: (id: string) => void;
}

export const AppContext = createContext<AppContextType | undefined>(undefined);

interface AppProviderProps {
  children: React.ReactNode;
}

export function AppProvider({ children }: AppProviderProps) {
  const [state, dispatch] = useReducer(appReducer, initialState);

  const addNotification = useCallback(
    (message: string, type: Notification['type']) => {
      const notification: Notification = {
        id: `notif-${Date.now()}`,
        message,
        type,
        timestamp: new Date().toISOString(),
      };
      dispatch({ type: 'ADD_NOTIFICATION', payload: notification });

      // Auto-remove after 4 seconds
      setTimeout(() => {
        dispatch({ type: 'REMOVE_NOTIFICATION', payload: notification.id });
      }, 4000);
    },
    []
  );

  const removeNotification = useCallback((id: string) => {
    dispatch({ type: 'REMOVE_NOTIFICATION', payload: id });
  }, []);

  return (
    <AppContext.Provider value={{ state, dispatch, addNotification, removeNotification }}>
      {children}
    </AppContext.Provider>
  );
}
