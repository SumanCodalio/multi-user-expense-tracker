import { BrowserRouter, Navigate, Outlet, Route, Routes, useLocation } from 'react-router-dom';
import { useRhinoConfig } from '@rhino-project/core/config';
import {
  ErrorBoundary as RollbarErrorBounday,
  Provider as RollbarProvider
} from '@rollbar/react';
import { ReactQueryDevtools } from '@tanstack/react-query-devtools';
import FavIcon from './assets/images/favicon.png';
import { Helmet } from 'react-helmet';
import { RhinoProvider, useRhinoContext } from '@rhino-project/core';
import { RhinoDevTool } from '@rhino-project/ui-heroui';
import { useRoles } from '@rhino-project/core/hooks';
import AppOwnerProvider from './contexts/AppOwnerProvider';
import Layout from './components/Layout';
import Landing from './pages/Landing';
import Dashboard from './pages/Dashboard';
import Expenses from './pages/Expenses';
import ExpensesAll from './pages/ExpensesAll';
import ExpensesAdd from './pages/ExpensesAdd';
import ExpensesCategories from './pages/ExpensesCategories';
import Reports from './pages/Reports';
import ReportsFinancial from './pages/ReportsFinancial';
import ReportsTrends from './pages/ReportsTrends';
import Settings from './pages/Settings';
import SettingsUsers from './pages/SettingsUsers';
import SettingsGeneral from './pages/SettingsGeneral';
import SettingsBilling from './pages/SettingsBilling';
import Profile from './pages/Profile';
import { ResetPassword, SignIn, SignUp } from './pages/AuthPages';
import { components } from './models/models';

declare module '@rhino-project/core' {
  type SchemaToResource = {
    [K in keyof components['schemas']]: components['schemas'][K];
  };

  interface Resources extends SchemaToResource {}
}

const StartupErrorFallback = ({ error }: { error?: Error }) => (
  <main className="mx-auto mt-12 max-w-2xl rounded border border-red-200 bg-red-50 p-6 text-red-900">
    <h1 className="text-xl font-semibold">Failed to start the application</h1>
    <p className="mt-2">A startup or rendering error prevented the expense tracker from loading.</p>
    {error?.message ? <pre className="mt-4 whitespace-pre-wrap text-sm">{error.message}</pre> : null}
  </main>
);

const HomeRoute = () => {
  const { user } = useRhinoContext();
  return user ? <Navigate to="/dashboard" replace /> : <Landing />;
};

const ProtectedRoute = () => {
  const { user } = useRhinoContext();
  const location = useLocation();
  if (!user) return <Navigate to="/auth/signin" replace state={{ redirect: location.pathname }} />;
  return <Outlet />;
};

const RoleProtectedRoute = ({ roles, children }: { roles: string[]; children: React.ReactNode }) => {
  const currentRoles = useRoles();
  if (roles.length && currentRoles.length && !currentRoles.some((role) => roles.includes(role))) {
    return <Navigate to="/dashboard" replace />;
  }
  return <>{children}</>;
};

const AppRoutes = () => (
  <BrowserRouter>
    <Routes>
      <Route element={<AppOwnerProvider><Layout /></AppOwnerProvider>}>
        <Route path="/" element={<HomeRoute />} />
        <Route path="/auth/signin" element={<SignIn />} />
        <Route path="/auth/signup" element={<SignUp />} />
        <Route path="/auth/reset-password" element={<ResetPassword />} />
        <Route path="/auth/forgot-password" element={<ResetPassword />} />
        <Route element={<ProtectedRoute />}>
          <Route path="/dashboard" element={<RoleProtectedRoute roles={['admin', 'member']}><Dashboard /></RoleProtectedRoute>} />
          <Route path="/expenses" element={<RoleProtectedRoute roles={['admin', 'member']}><Expenses /></RoleProtectedRoute>} />
          <Route path="/expenses/all" element={<RoleProtectedRoute roles={['admin', 'member']}><ExpensesAll /></RoleProtectedRoute>} />
          <Route path="/expenses/add" element={<RoleProtectedRoute roles={['admin', 'member']}><ExpensesAdd /></RoleProtectedRoute>} />
          <Route path="/expenses/categories" element={<RoleProtectedRoute roles={['admin', 'member']}><ExpensesCategories /></RoleProtectedRoute>} />
          <Route path="/expenses/:expenseId" element={<ExpensesAll />} />
          <Route path="/expenses/:expenseId/edit" element={<ExpensesAll />} />
          <Route path="/reports" element={<RoleProtectedRoute roles={['admin', 'member']}><Reports /></RoleProtectedRoute>} />
          <Route path="/reports/financial" element={<RoleProtectedRoute roles={['admin', 'member']}><ReportsFinancial /></RoleProtectedRoute>} />
          <Route path="/reports/trends" element={<RoleProtectedRoute roles={['admin', 'member']}><ReportsTrends /></RoleProtectedRoute>} />
          <Route path="/settings" element={<RoleProtectedRoute roles={['admin', 'member']}><Settings /></RoleProtectedRoute>} />
          <Route path="/settings/users" element={<RoleProtectedRoute roles={['admin']}><SettingsUsers /></RoleProtectedRoute>} />
          <Route path="/settings/general" element={<RoleProtectedRoute roles={['admin', 'member']}><SettingsGeneral /></RoleProtectedRoute>} />
          <Route path="/settings/billing" element={<RoleProtectedRoute roles={['admin']}><SettingsBilling /></RoleProtectedRoute>} />
          <Route path="/profile" element={<RoleProtectedRoute roles={['admin', 'member']}><Profile /></RoleProtectedRoute>} />
        </Route>
        <Route path="*" element={<Navigate to="/" replace />} />
      </Route>
    </Routes>
  </BrowserRouter>
);

const Root = () => {
  const {
    appName,
    env: { ROLLBAR_ACCESS_TOKEN, ROLLBAR_ENV, ROLLBAR_ENABLED }
  } = useRhinoConfig();
  const rollbarConfig = {
    accessToken: ROLLBAR_ACCESS_TOKEN,
    environment: ROLLBAR_ENV,
    enabled: ROLLBAR_ENABLED,
    captureUncaught: true,
    captureUnhandledRejections: true
  };

  return (
    <RhinoProvider>
      <RollbarProvider config={rollbarConfig}>
        <RollbarErrorBounday fallbackUI={StartupErrorFallback}>
          <RhinoDevTool />
          <ReactQueryDevtools
            initialIsOpen={false}
            buttonPosition="bottom-right"
            position="bottom"
          />
          <Helmet>
            <title>{appName}</title>
            <link rel="icon" type="image/png" sizes="16x16" href={FavIcon} />
          </Helmet>

          <AppRoutes />
        </RollbarErrorBounday>
      </RollbarProvider>
    </RhinoProvider>
  );
};

export default Root;
