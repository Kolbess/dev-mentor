import { createBrowserRouter } from 'react-router';
import DashboardPage from './pages/dashboard';

export const router = createBrowserRouter([
  {
    path: '/',
    element: <DashboardPage />
  }
]);
