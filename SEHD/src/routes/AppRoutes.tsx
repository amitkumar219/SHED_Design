import { Suspense, lazy } from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import { ROUTES } from '../utils/constants';
import ProtectedRoute from './ProtectedRoute';
import Loading from '../components/common/Loading/Loading';
import ErrorBoundary from '../components/common/ErrorBoundary/ErrorBoundary';

// Lazy-loaded pages
const LoginPage = lazy(() => import('../pages/Login/LoginPage'));
const DashboardPage = lazy(() => import('../pages/Dashboard/DashboardPage'));
const HomePage = lazy(() => import('../pages/Home/HomePage'));
const CaseEnquiryPage = lazy(() => import('../pages/CaseEnquiry/CaseEnquiryPage'));
const UnassignedCasesPage = lazy(() => import('../pages/UnassignedCases/UnassignedCasesPage'));
const NotFoundPage = lazy(() => import('../pages/NotFound/NotFoundPage'));

const PageLoader = () => <Loading fullScreen message="Loading page..." />;

function AppRoutes() {
  return (
    <ErrorBoundary>
      <Suspense fallback={<PageLoader />}>
        <Routes>
          {/* Public routes */}
          <Route path={ROUTES.LOGIN} element={<LoginPage />} />

          {/* Protected routes */}
          <Route
            path={ROUTES.HOME}
            element={
              <ProtectedRoute>
                <ErrorBoundary>
                  <Suspense fallback={<PageLoader />}>
                    <HomePage />
                  </Suspense>
                </ErrorBoundary>
              </ProtectedRoute>
            }
          />
          <Route
            path={ROUTES.DASHBOARD}
            element={
              <ProtectedRoute>
                <ErrorBoundary>
                  <Suspense fallback={<PageLoader />}>
                    <DashboardPage />
                  </Suspense>
                </ErrorBoundary>
              </ProtectedRoute>
            }
          />
          <Route
            path={ROUTES.CASE_ENQUIRY}
            element={
              <ProtectedRoute>
                <ErrorBoundary>
                  <Suspense fallback={<PageLoader />}>
                    <CaseEnquiryPage />
                  </Suspense>
                </ErrorBoundary>
              </ProtectedRoute>
            }
          />

          <Route
            path={ROUTES.UNASSIGNED_CASES}
            element={
              <ProtectedRoute>
                <ErrorBoundary>
                  <Suspense fallback={<PageLoader />}>
                    <UnassignedCasesPage />
                  </Suspense>
                </ErrorBoundary>
              </ProtectedRoute>
            }
          />

          {/* Redirect root to dashboard */}
          <Route
            path="/"
            element={<Navigate to={ROUTES.DASHBOARD} replace />}
          />

          {/* 404 Not Found */}
          <Route path={ROUTES.NOT_FOUND} element={<NotFoundPage />} />
        </Routes>
      </Suspense>
    </ErrorBoundary>
  );
}

export default AppRoutes;
