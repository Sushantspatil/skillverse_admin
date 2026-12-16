import React, { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { EASE_SMOOTH } from '../components/MotionPrimitives';
import { useConsole } from '../context/ConsoleContext';
import { useNavigate } from '../router';
import { useTheme } from '../theme/ThemeProvider';

export function LoginPage() {
  const { login, adminEmail } = useConsole();
  const { theme, toggleTheme } = useTheme();
  const navigate = useNavigate();

  const [email, setEmail] = useState(adminEmail);
  const [password, setPassword] = useState('CommerceArena#2026');
  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(true);
  const [authenticatedMsg, setAuthenticatedMsg] = useState(false);

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setAuthenticatedMsg(true);
    login(email);
    window.setTimeout(() => {
      navigate('/overview', { replace: true });
    }, 600);
  }

  return (
    <div className="min-h-screen grid grid-cols-1 lg:grid-cols-12 bg-light-background dark:bg-dark-background text-light-on-background dark:text-dark-on-background">
      {/* Left Auth Panel */}
      <main className="lg:col-span-6 flex flex-col justify-between p-6 sm:p-10 lg:p-14 bg-light-surface-container-lowest dark:bg-dark-surface-container-low">
        <header className="flex items-center justify-between">
          <div className="flex items-center gap-gutter-sm">
            <div className="w-10 h-10 rounded-md bg-light-primary dark:bg-dark-primary text-light-on-primary dark:text-dark-on-primary flex items-center justify-center">
              <span className="material-symbols-outlined text-[22px]">sports_esports</span>
            </div>
            <div>
              <span className="font-headline text-headline-sm text-light-on-surface dark:text-dark-on-surface block leading-none">
                SkillVerse
              </span>
              <span className="text-label-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
                Battle Room &amp; Contest Admin
              </span>
            </div>
          </div>

          <button
            type="button"
            onClick={toggleTheme}
            aria-label="Toggle theme"
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded border border-light-outline-variant dark:border-dark-outline-variant bg-light-surface-container dark:bg-dark-surface-container text-light-on-surface-variant dark:text-dark-on-surface-variant hover:text-light-on-surface dark:hover:text-dark-on-surface transition-colors duration-150"
          >
            <span className="material-symbols-outlined text-[18px]">
              {theme === 'dark' ? 'light_mode' : 'dark_mode'}
            </span>
            <span className="text-label-md">{theme === 'dark' ? 'Light' : 'Dark'}</span>
          </button>
        </header>

        <motion.section
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.35, ease: EASE_SMOOTH }}
          className="max-w-md w-full mx-auto my-12 flex flex-col gap-gutter-lg"
        >
          <div className="flex flex-col gap-gutter-xs">
            <h1 className="font-headline text-display-lg-mobile lg:text-display-lg text-light-on-surface dark:text-dark-on-surface text-balance">
              Welcome back
            </h1>
            <p className="text-body-md text-light-on-surface-variant dark:text-dark-on-surface-variant text-pretty">
              Sign in to manage Class 11 &amp; 12 Commerce contests, live battle rooms, and reward distributions.
            </p>
          </div>

          <form onSubmit={handleSubmit} className="flex flex-col gap-gutter-md">
            <div className="flex flex-col gap-1.5">
              <label htmlFor="admin-email" className="text-label-md text-light-on-surface dark:text-dark-on-surface">
                Admin Email
              </label>
              <div className="relative">
                <span className="material-symbols-outlined text-[18px] text-light-on-surface-variant dark:text-dark-on-surface-variant absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none">
                  mail
                </span>
                <input
                  id="admin-email"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                  className="w-full pl-10 pr-4 py-2.5 rounded bg-light-surface-container-low dark:bg-dark-surface-container border border-light-outline-variant dark:border-dark-outline-variant text-body-md text-light-on-surface dark:text-dark-on-surface focus:border-light-primary dark:focus:border-dark-primary focus:outline-none focus:ring-1 focus:ring-light-primary dark:focus:ring-dark-primary"
                  placeholder="admin@skillverse.edu.in"
                />
              </div>
            </div>

            <div className="flex flex-col gap-1.5">
              <label htmlFor="admin-password" className="text-label-md text-light-on-surface dark:text-dark-on-surface">
                Password
              </label>
              <div className="relative">
                <span className="material-symbols-outlined text-[18px] text-light-on-surface-variant dark:text-dark-on-surface-variant absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none">
                  lock
                </span>
                <input
                  id="admin-password"
                  type={showPassword ? 'text' : 'password'}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                  className="w-full pl-10 pr-11 py-2.5 rounded bg-light-surface-container-low dark:bg-dark-surface-container border border-light-outline-variant dark:border-dark-outline-variant text-body-md text-light-on-surface dark:text-dark-on-surface focus:border-light-primary dark:focus:border-dark-primary focus:outline-none focus:ring-1 focus:ring-light-primary dark:focus:ring-dark-primary"
                  placeholder="Enter your password"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((prev) => !prev)}
                  aria-label="Toggle password visibility"
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-light-on-surface-variant dark:text-dark-on-surface-variant hover:text-light-on-surface dark:hover:text-dark-on-surface"
                >
                  <span className="material-symbols-outlined text-[20px]">
                    {showPassword ? 'visibility_off' : 'visibility'}
                  </span>
                </button>
              </div>
            </div>

            <div className="flex items-center justify-between gap-gutter-sm pt-1">
              <label className="inline-flex items-center gap-2 cursor-pointer">
                <input
                  type="checkbox"
                  checked={rememberMe}
                  onChange={(e) => setRememberMe(e.target.checked)}
                  className="rounded border-light-outline-variant dark:border-dark-outline-variant bg-light-surface-container-low dark:bg-dark-surface-container text-light-primary dark:text-dark-primary focus:ring-light-primary dark:focus:ring-dark-primary"
                />
                <span className="text-body-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
                  Remember me
                </span>
              </label>
              <button
                type="button"
                onClick={() => setAuthenticatedMsg(true)}
                className="text-label-md text-light-primary dark:text-dark-primary hover:underline"
              >
                Forgot password?
              </button>
            </div>

            <button
              type="submit"
              className="mt-2 w-full inline-flex items-center justify-center gap-gutter-sm px-4 py-3 rounded bg-light-primary dark:bg-dark-primary text-light-on-primary dark:text-dark-on-primary hover:opacity-90 active:scale-[0.99] transition-all duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary dark:focus-visible:ring-dark-primary"
            >
              <span className="text-label-lg">Sign In to Admin Console</span>
              <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                arrow_forward
              </span>
            </button>

            <AnimatePresence>
              {authenticatedMsg && (
                <motion.div
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.2 }}
                  className="p-3 rounded-lg bg-success/15 border border-success/30 text-success flex items-center gap-2"
                >
                  <span className="material-symbols-outlined text-[18px]">check_circle</span>
                  <span className="text-body-sm">
                    Authenticated as Lead Operations Admin. Redirecting to Overview...
                  </span>
                </motion.div>
              )}
            </AnimatePresence>
          </form>
        </motion.section>

        <footer className="flex items-center justify-between text-body-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
          <span>SkillVerse Admin Portal • v2.4</span>
          <span>Authorized Staff Only</span>
        </footer>
      </main>

      {/* Right Visual Showcase Panel */}
      <aside className="hidden lg:flex lg:col-span-6 flex-col justify-between p-12 bg-light-surface-container dark:bg-dark-surface border-l border-light-outline-variant dark:border-dark-outline-variant">
        <div className="flex items-center justify-end">
          <span className="text-label-md px-3 py-1 rounded-full bg-light-surface-container-high dark:bg-dark-surface-container-high text-light-on-surface-variant dark:text-dark-on-surface-variant border border-light-outline-variant dark:border-dark-outline-variant">
            Class 11 &amp; 12 Commerce Arena
          </span>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 18, scale: 0.98 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.45, delay: 0.08, ease: EASE_SMOOTH }}
          className="max-w-lg mx-auto flex flex-col gap-gutter-lg w-full"
        >
          <div className="rounded-lg overflow-hidden border border-light-outline-variant dark:border-dark-outline-variant shadow-lg bg-dark-surface-container-low h-80 relative flex items-center justify-center p-6">
            {/* Clean abstract Commerce Arena telemetry graphic */}
            <div className="absolute inset-0 bg-gradient-to-br from-light-primary/20 via-transparent to-gold/15 pointer-events-none" />
            <div className="relative w-full flex flex-col gap-4">
              <div className="flex items-center justify-between">
                <span className="inline-flex items-center gap-2 px-2.5 py-1 rounded-full bg-success/15 text-success text-label-sm">
                  <span className="w-2 h-2 rounded-full bg-success animate-live-dot" />
                  5 ROOMS SYNCHRONIZED
                </span>
                <span className="font-mono text-label-sm text-dark-on-surface-variant">SV-26-ACC84</span>
              </div>
              <div className="grid grid-cols-3 gap-3">
                <div className="p-3.5 rounded-md bg-dark-surface-container border border-dark-outline-variant">
                  <span className="text-label-sm text-dark-on-surface-variant block">Room Alpha-01</span>
                  <span className="font-headline text-headline-md text-dark-primary tabular-nums">10 / 10</span>
                </div>
                <div className="p-3.5 rounded-md bg-dark-surface-container border border-dark-outline-variant">
                  <span className="text-label-sm text-dark-on-surface-variant block">Room Beta-02</span>
                  <span className="font-headline text-headline-md text-warning tabular-nums">9 / 10</span>
                </div>
                <div className="p-3.5 rounded-md bg-dark-surface-container border border-dark-outline-variant">
                  <span className="text-label-sm text-dark-on-surface-variant block">Top Score</span>
                  <span className="font-headline text-headline-md text-gold tabular-nums">74 pts</span>
                </div>
              </div>
              <div className="p-3.5 rounded-md bg-dark-surface-container border border-dark-outline-variant flex items-center justify-between">
                <div>
                  <p className="text-label-md text-dark-on-surface">Partnership Deeds &amp; Goodwill Battle</p>
                  <p className="text-body-sm text-dark-on-surface-variant">Q12 / 20 • 03:42 remaining</p>
                </div>
                <span className="material-symbols-outlined text-dark-primary text-[28px]">sensors</span>
              </div>
            </div>
          </div>

          <div className="flex flex-col gap-gutter-xs">
            <h2 className="font-headline text-headline-md text-light-on-surface dark:text-dark-on-surface">
              Real-time Battle Room Control
            </h2>
            <p className="text-body-md text-light-on-surface-variant dark:text-dark-on-surface-variant text-pretty">
              Orchestrate 1v1 duels and 50-player multi-room Accountancy, Economics, and Business Studies championships
              from one unified console.
            </p>
          </div>
        </motion.div>

        <div className="grid grid-cols-3 gap-gutter-md pt-6 border-t border-light-outline-variant dark:border-dark-outline-variant">
          <div>
            <p className="font-headline text-headline-sm text-light-on-surface dark:text-dark-on-surface tabular-nums">
              18
            </p>
            <p className="text-body-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
              Live Battle Rooms
            </p>
          </div>
          <div>
            <p className="font-headline text-headline-sm text-light-on-surface dark:text-dark-on-surface tabular-nums">
              8,420
            </p>
            <p className="text-body-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
              Commerce Students
            </p>
          </div>
          <div>
            <p className="font-headline text-headline-sm text-light-on-surface dark:text-dark-on-surface tabular-nums">
              99.94%
            </p>
            <p className="text-body-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
              Room Sync Uptime
            </p>
          </div>
        </div>
      </aside>
    </div>
  );
}
