import { useContext, useCallback } from 'react';
import { AuthContext } from '../store/AuthContext';
import { authService } from '../services/authService';
import { LoginCredentials } from '../types';

export function useAuth() {
  const context = useContext(AuthContext);

  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }

  const { state, dispatch, logout } = context;

  const login = useCallback(
    async (credentials: LoginCredentials) => {
      dispatch({ type: 'LOGIN_START' });
      try {
        const response = await authService.login(credentials);
        dispatch({
          type: 'LOGIN_SUCCESS',
          payload: { user: response.user, token: response.token },
        });
        return { success: true };
      } catch (error: unknown) {
        const message =
          error instanceof Error ? error.message : 'Login failed. Please try again.';
        dispatch({ type: 'LOGIN_FAILURE', payload: message });
        return { success: false, error: message };
      }
    },
    [dispatch]
  );

  const clearError = useCallback(() => {
    dispatch({ type: 'CLEAR_ERROR' });
  }, [dispatch]);

  return {
    user: state.user,
    token: state.token,
    isAuthenticated: state.isAuthenticated,
    isLoading: state.isLoading,
    error: state.error,
    login,
    logout,
    clearError,
  };
}
