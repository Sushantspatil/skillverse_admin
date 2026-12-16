import React, { useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { useConsole } from '../context/ConsoleContext';
import { ADMIN_AVATAR_URL } from '../data/mockData';
import { Link, useLocation, useNavigate } from '../router';
import { useTheme } from '../theme/ThemeProvider';
import { Avatar } from './Avatar';
import { EASE_SMOOTH, PageTransition } from './MotionPrimitives';

interface NavItem {
  to: string;
  label: string;
  icon: string;
  badge?: number;
  matchPrefixes?: string[];
}

interface NavGroup {
  title: string;
  items: NavItem[];
}

const NAV_GROUPS: NavGroup[] = [
  {
    title: 'Home',
    items: [{ to: '/overview', label: 'Dashboard', icon: 'dashboard' }],
  },
  {
    title: 'Contests & Live',
    items: [
      { to: '/contests', label: 'All Contests', icon: 'emoji_events', matchPrefixes: ['/contests'] },
      { to: '/create-contest', label: 'Create Contest', icon: 'add_circle' },
      { to: '/live-monitoring', label: 'Live Control', icon: 'sensors', badge: 3 },
      { to: '/battle-rooms', label: 'Battle Rooms', icon: 'meeting_room' },
      { to: '/question-bank', label: 'Question Bank', icon: 'quiz' },
    ],
  },
  {
    title: 'Results & Students',
    items: [
      {
        to: '/results',
        label: 'Results & Ranks',
        icon: 'leaderboard',
        matchPrefixes: ['/results', '/leaderboard-preview'],
      },
      { to: '/participants', label: 'Participants', icon: 'group' },
      { to: '/rewards', label: 'Rewards', icon: 'workspace_premium' },
      { to: '/history', label: 'History', icon: 'history' },
    ],
  },
  {
    title: 'System',
    items: [
      { to: '/notifications', label: 'Notifications', icon: 'notifications' },
      { to: '/settings', label: 'Settings', icon: 'settings' },
    ],
  },
];

interface AppShellProps {
  breadcrumbParent?: string;
  breadcrumbCurrent: string;
  children: React.ReactNode;
  maxWidthClass?: string;
}

export function AppShell({
  breadcrumbParent = 'SkillVerse Admin',
  breadcrumbCurrent,
  children,
  maxWidthClass = 'max-w-[1440px]',
}: AppShellProps) {
  const { pathname } = useLocation();
  const navigate = useNavigate();
  const { theme, toggleTheme } = useTheme();
  const { contests, participants, notifications, globalSearch, setGlobalSearch, logout, toast } = useConsole();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [searchFocused, setSearchFocused] = useState(false);

  const liveCount = contests.filter((c) => c.status === 'Live').length;

  const quickResults = useMemo(() => {
    const q = globalSearch.trim().toLowerCase();
    if (!q) return { contests: [], participants: [] };
    return {
      contests: contests
        .filter((c) => c.title.toLowerCase().includes(q) || c.code.toLowerCase().includes(q))
        .slice(0, 3),
      participants: participants
        .filter((p) => p.name.toLowerCase().includes(q) || p.studentId.toLowerCase().includes(q))
        .slice(0, 3),
    };
  }, [globalSearch, contests, participants]);

  const isNavActive = (item: NavItem) => {
    if (pathname === item.to) return true;
    if (item.matchPrefixes) {
      return item.matchPrefixes.some((prefix) => pathname.startsWith(prefix));
    }
    return false;
  };

  const navContent = (
    <>
      <div className="h-16 px-5 flex items-center justify-between gap-gutter-sm border-b border-light-outline-variant dark:border-dark-outline-variant">
        <Link to="/overview" className="flex items-center gap-gutter-sm min-w-0">
          <div className="w-9 h-9 rounded-lg bg-light-primary dark:bg-dark-primary text-light-on-primary dark:text-dark-on-primary flex items-center justify-center shrink-0">
            <span className="material-symbols-outlined text-[20px]">sports_esports</span>
          </div>
          <div className="min-w-0">
            <span className="font-headline text-headline-sm text-light-on-surface dark:text-dark-on-surface block leading-none">
              SkillVerse
            </span>
            <span className="text-label-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
              Admin Console
            </span>
          </div>
        </Link>
        <button
          type="button"
          onClick={() => setMobileOpen(false)}
          aria-label="Close navigation"
          className="lg:hidden w-8 h-8 rounded flex items-center justify-center text-light-on-surface-variant dark:text-dark-on-surface-variant"
        >
          <span className="material-symbols-outlined text-[20px]">close</span>
        </button>
      </div>

      <nav aria-label="Primary Navigation" className="flex-1 px-3 py-4 flex flex-col gap-4 overflow-y-auto">
        {NAV_GROUPS.map((group) => (
          <div key={group.title} className="flex flex-col gap-1">
            <span className="px-3 pb-1 text-[11px] font-semibold uppercase tracking-wider text-light-on-surface-variant/75 dark:text-dark-on-surface-variant/75">
              {group.title}
            </span>
            {group.items.map((item) => {
              const active = isNavActive(item);
              const badgeValue = item.to === '/live-monitoring' ? liveCount : item.badge;
              return (
                <Link
                  key={item.to}
                  to={item.to}
                  aria-current={active ? 'page' : undefined}
                  onClick={() => setMobileOpen(false)}
                  className={
                    active
                      ? 'flex items-center justify-between gap-3 px-3 py-2 rounded-lg bg-light-primary/12 dark:bg-dark-primary/15 text-light-primary dark:text-dark-primary font-semibold'
                      : 'flex items-center justify-between gap-3 px-3 py-2 rounded-lg text-light-on-surface-variant dark:text-dark-on-surface-variant hover:bg-light-surface-container dark:hover:bg-dark-surface-container hover:text-light-on-surface dark:hover:text-dark-on-surface transition-colors duration-150'
                  }
                >
                  <span className="flex items-center gap-3 min-w-0">
                    <span
                      className="material-symbols-outlined text-[19px] shrink-0"
                      style={active ? { fontVariationSettings: "'FILL' 1" } : undefined}
                    >
                      {item.icon}
                    </span>
                    <span className="text-body-md font-medium truncate">{item.label}</span>
                  </span>
                  {typeof badgeValue === 'number' && badgeValue > 0 && (
                    <span className="px-2 py-0.5 rounded-full text-label-sm bg-success/15 text-success tabular-nums shrink-0">
                      {badgeValue}
                    </span>
                  )}
                </Link>
              );
            })}
          </div>
        ))}
      </nav>

      <div className="p-3 border-t border-light-outline-variant dark:border-dark-outline-variant flex flex-col gap-1.5">
        <div className="px-3 py-2.5 rounded-lg bg-light-surface-container dark:bg-dark-surface-container border border-light-outline-variant dark:border-dark-outline-variant">
          <p className="text-label-md text-light-on-surface dark:text-dark-on-surface">Commerce Term 2</p>
          <p className="text-body-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
            Class 11 &amp; 12 Active
          </p>
        </div>
        <button
          type="button"
          onClick={() => {
            logout();
            navigate('/login');
          }}
          className="flex items-center gap-2 px-3 py-2 rounded-lg text-label-md text-light-on-surface-variant dark:text-dark-on-surface-variant hover:bg-light-surface-container dark:hover:bg-dark-surface-container hover:text-light-error dark:hover:text-dark-error transition-colors"
        >
          <span className="material-symbols-outlined text-[18px]">logout</span>
          <span>Sign Out</span>
        </button>
      </div>
    </>
  );

  return (
    <div className="min-h-screen flex bg-light-background dark:bg-dark-background text-light-on-background dark:text-dark-on-background">
      {/* Desktop Sidebar */}
      <aside className="w-64 shrink-0 hidden lg:flex flex-col min-h-screen bg-light-surface-container-low dark:bg-dark-surface-container-low border-r border-light-outline-variant dark:border-dark-outline-variant sticky top-0 h-screen">
        {navContent}
      </aside>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <div className="fixed inset-0 z-50 lg:hidden flex">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              className="fixed inset-0 bg-black/60 backdrop-blur-[2px]"
              onClick={() => setMobileOpen(false)}
              aria-hidden="true"
            />
            <motion.aside
              initial={{ x: -272 }}
              animate={{ x: 0 }}
              exit={{ x: -272 }}
              transition={{ duration: 0.25, ease: EASE_SMOOTH }}
              className="relative w-64 max-w-[80vw] flex flex-col h-full bg-light-surface-container-low dark:bg-dark-surface-container-low border-r border-light-outline-variant dark:border-dark-outline-variant z-10 shadow-2xl"
            >
              {navContent}
            </motion.aside>
          </div>
        )}
      </AnimatePresence>

      {/* Main Column */}
      <div className="flex-1 min-w-0 flex flex-col">
        {/* Top Navigation Bar */}
        <header className="h-16 px-4 sm:px-6 border-b border-light-outline-variant dark:border-dark-outline-variant bg-light-surface-container-lowest dark:bg-dark-surface-container-low flex items-center justify-between gap-4 sticky top-0 z-20">
          <div className="flex items-center gap-3 min-w-0">
            <button
              type="button"
              onClick={() => setMobileOpen(true)}
              aria-label="Open navigation"
              className="lg:hidden w-9 h-9 rounded-lg border border-light-outline-variant dark:border-dark-outline-variant flex items-center justify-center text-light-on-surface dark:text-dark-on-surface"
            >
              <span className="material-symbols-outlined text-[20px]">menu</span>
            </button>
            <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-body-sm min-w-0">
              <span className="text-light-on-surface-variant dark:text-dark-on-surface-variant truncate">
                {breadcrumbParent}
              </span>
              <span className="material-symbols-outlined text-[16px] text-light-on-surface-variant dark:text-dark-on-surface-variant shrink-0">
                chevron_right
              </span>
              <span className="text-label-lg text-light-on-surface dark:text-dark-on-surface truncate">
                {breadcrumbCurrent}
              </span>
            </nav>
          </div>

          <div className="flex items-center gap-3">
            {/* Quick-Jump Global Search */}
            <div className="hidden md:block relative w-72">
              <span className="material-symbols-outlined text-[18px] text-light-on-surface-variant dark:text-dark-on-surface-variant absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none">
                search
              </span>
              <input
                type="search"
                value={globalSearch}
                onFocus={() => setSearchFocused(true)}
                onBlur={() => window.setTimeout(() => setSearchFocused(false), 180)}
                onChange={(e) => setGlobalSearch(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' && globalSearch.trim()) {
                    setSearchFocused(false);
                    navigate('/contests');
                  }
                }}
                placeholder="Jump to contest, code, or student..."
                className="w-full pl-9 pr-3 py-1.5 rounded-lg bg-light-surface-container-low dark:bg-dark-surface-container border border-light-outline-variant dark:border-dark-outline-variant text-body-sm text-light-on-surface dark:text-dark-on-surface focus:border-light-primary dark:focus:border-dark-primary focus:outline-none focus:ring-1 focus:ring-light-primary dark:focus:ring-dark-primary"
              />

              {searchFocused &&
                globalSearch.trim().length > 0 &&
                (quickResults.contests.length > 0 || quickResults.participants.length > 0) && (
                  <div className="absolute left-0 right-0 mt-1.5 rounded-xl bg-light-surface-container-lowest dark:bg-dark-surface-container border border-light-outline-variant dark:border-dark-outline-variant shadow-xl p-2 z-40 flex flex-col gap-1">
                    {quickResults.contests.map((c) => (
                      <button
                        key={c.id}
                        type="button"
                        onMouseDown={() => {
                          setGlobalSearch('');
                          navigate(`/contests/${c.id}`);
                        }}
                        className="w-full text-left px-3 py-2 rounded-lg hover:bg-light-surface-container-low dark:hover:bg-dark-surface-container-high flex items-center justify-between gap-2 text-body-sm"
                      >
                        <span className="truncate font-medium">{c.title}</span>
                        <span className="font-mono text-label-sm text-light-primary dark:text-dark-primary shrink-0">
                          {c.code}
                        </span>
                      </button>
                    ))}
                    {quickResults.participants.map((p) => (
                      <button
                        key={p.id}
                        type="button"
                        onMouseDown={() => {
                          setGlobalSearch('');
                          navigate('/participants');
                        }}
                        className="w-full text-left px-3 py-2 rounded-lg hover:bg-light-surface-container-low dark:hover:bg-dark-surface-container-high flex items-center justify-between gap-2 text-body-sm"
                      >
                        <span className="truncate">{p.name}</span>
                        <span className="font-mono text-label-sm text-light-on-surface-variant dark:text-dark-on-surface-variant shrink-0">
                          {p.studentId}
                        </span>
                      </button>
                    ))}
                  </div>
                )}
            </div>

            <button
              type="button"
              onClick={toggleTheme}
              aria-label="Toggle theme"
              className="w-9 h-9 rounded-lg border border-light-outline-variant dark:border-dark-outline-variant bg-light-surface-container dark:bg-dark-surface-container text-light-on-surface-variant dark:text-dark-on-surface-variant hover:text-light-on-surface dark:hover:text-dark-on-surface flex items-center justify-center transition-colors duration-150"
            >
              <span className="material-symbols-outlined text-[19px]">
                {theme === 'dark' ? 'light_mode' : 'dark_mode'}
              </span>
            </button>

            <button
              type="button"
              onClick={() => navigate('/notifications')}
              aria-label={`Notifications (${notifications.length + 1} unread)`}
              className="relative w-9 h-9 rounded-lg border border-light-outline-variant dark:border-dark-outline-variant bg-light-surface-container dark:bg-dark-surface-container text-light-on-surface-variant dark:text-dark-on-surface-variant hover:text-light-on-surface dark:hover:text-dark-on-surface flex items-center justify-center transition-colors duration-150"
            >
              <span className="material-symbols-outlined text-[19px]">notifications</span>
              <span
                aria-hidden="true"
                className="absolute -top-1.5 -right-1.5 min-w-4 h-4 px-1 rounded-full bg-light-primary dark:bg-dark-primary text-light-on-primary dark:text-dark-on-primary text-label-sm flex items-center justify-center tabular-nums"
              >
                {notifications.length + 1}
              </span>
            </button>

            <Link
              to="/settings"
              className="flex items-center gap-2.5 pl-2 border-l border-light-outline-variant dark:border-dark-outline-variant"
            >
              <Avatar src={ADMIN_AVATAR_URL} name="Priya Sharma" className="w-8 h-8 rounded-full" />
              <div className="hidden sm:block text-left">
                <span className="text-label-md text-light-on-surface dark:text-dark-on-surface block leading-tight">
                  Priya Sharma
                </span>
                <span className="text-label-sm text-light-on-surface-variant dark:text-dark-on-surface-variant block leading-tight">
                  Lead Operations
                </span>
              </div>
            </Link>
          </div>
        </header>

        {/* Main Content */}
        <main className={`flex-1 p-6 flex flex-col gap-gutter-lg ${maxWidthClass} w-full mx-auto`}>
          <PageTransition routeKey={pathname}>{children}</PageTransition>
        </main>
      </div>

      {/* Global Toast */}
      <AnimatePresence>
        {toast && (
          <motion.div
            role="status"
            initial={{ opacity: 0, y: 16, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.96 }}
            transition={{ duration: 0.2, ease: EASE_SMOOTH }}
            className="fixed bottom-5 right-5 z-50 px-4 py-3 rounded-lg bg-light-inverse-surface dark:bg-dark-inverse-surface text-light-inverse-on-surface dark:text-dark-inverse-on-surface shadow-xl border border-light-outline-variant dark:border-dark-outline-variant flex items-center gap-2.5 text-body-sm"
          >
            <span className="material-symbols-outlined text-[18px] text-success">check_circle</span>
            <span>{toast}</span>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
