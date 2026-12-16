import { useEffect } from 'react';
import { ConsoleProvider, useConsole } from './context/ConsoleContext';
import { AdminSettingsPage } from './pages/AdminSettingsPage';
import { BattleRoomsPage } from './pages/BattleRoomsPage';
import { ContestDetailsPage } from './pages/ContestDetailsPage';
import { ContestsPage } from './pages/ContestsPage';
import { CreateContestPage } from './pages/CreateContestPage';
import { HistoryAnalyticsPage } from './pages/HistoryAnalyticsPage';
import { LeaderboardPreviewPage } from './pages/LeaderboardPreviewPage';
import { LiveMonitoringPage } from './pages/LiveMonitoringPage';
import { LoginPage } from './pages/LoginPage';
import { NotificationsPage } from './pages/NotificationsPage';
import { OverviewPage } from './pages/OverviewPage';
import { ParticipantsPage } from './pages/ParticipantsPage';
import { QuestionBankPage } from './pages/QuestionBankPage';
import { ResultsReviewPage } from './pages/ResultsReviewPage';
import { RewardsPage } from './pages/RewardsPage';
import { RouterProvider, useLocation, useNavigate } from './router';

function AppRoutes() {
  const { pathname } = useLocation();
  const navigate = useNavigate();
  const { isAuthenticated } = useConsole();

  useEffect(() => {
    if (!isAuthenticated && pathname !== '/login') {
      navigate('/login', { replace: true });
    } else if (isAuthenticated && (pathname === '/' || pathname === '/login')) {
      navigate('/overview', { replace: true });
    }
  }, [isAuthenticated, pathname, navigate]);

  if (pathname === '/login') {
    return <LoginPage />;
  }

  if (pathname.startsWith('/contests/')) {
    const contestId = pathname.replace('/contests/', '');
    return <ContestDetailsPage contestId={contestId} />;
  }

  switch (pathname) {
    case '/':
    case '/overview':
      return <OverviewPage />;
    case '/contests':
      return <ContestsPage />;
    case '/create-contest':
      return <CreateContestPage />;
    case '/question-bank':
      return <QuestionBankPage />;
    case '/battle-rooms':
      return <BattleRoomsPage />;
    case '/live-monitoring':
      return <LiveMonitoringPage />;
    case '/results':
      return <ResultsReviewPage />;
    case '/leaderboard-preview':
      return <LeaderboardPreviewPage />;
    case '/participants':
      return <ParticipantsPage />;
    case '/rewards':
      return <RewardsPage />;
    case '/notifications':
      return <NotificationsPage />;
    case '/history':
      return <HistoryAnalyticsPage />;
    case '/settings':
      return <AdminSettingsPage />;
    default:
      return <OverviewPage />;
  }
}

export default function App() {
  return (
    <RouterProvider>
      <ConsoleProvider>
        <AppRoutes />
      </ConsoleProvider>
    </RouterProvider>
  );
}
