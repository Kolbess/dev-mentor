import { createBrowserRouter } from 'react-router';
import DashboardPage from './pages/dashboard';
import ChatPage from './pages/chat';

export const router = createBrowserRouter([
  {
    path: '/',
    element: <DashboardPage />
  },
  {
    path: '/chat',
    element: <ChatPage />
  }
]);
