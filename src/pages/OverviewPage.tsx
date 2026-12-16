import { useState } from 'react';
import { motion } from 'framer-motion';
import { AppShell } from '../components/AppShell';
import { EASE_SMOOTH, StaggerContainer, StaggerItem } from '../components/MotionPrimitives';
import { useConsole } from '../context/ConsoleContext';
import { MONTHLY_ANALYTICS, WEEKLY_ANALYTICS } from '../data/mockData';
import { Link, useNavigate } from '../router';

export function OverviewPage() {
  const navigate = useNavigate();
  const { contests, questionSets, showToast } = useConsole();
  const [period, setPeriod] = useState<'weekly' | 'monthly'>('weekly');

  const chartData = period === 'weekly' ? WEEKLY_ANALYTICS : MONTHLY_ANALYTICS;
  const liveContestsCount = contests.filter((c) => c.status === 'Live').length;

  return (
    <AppShell breadcrumbCurrent="Dashboard">
      {/* Page Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-gutter-md">
        <div>
          <h1 className="font-headline text-headline-lg text-light-on-surface dark:text-dark-on-surface">
            Welcome back, Priya
          </h1>
          <p className="text-body-md text-light-on-surface-variant dark:text-dark-on-surface-variant mt-0.5">
            Here is what needs your attention today across Class 11 &amp; 12 Commerce Battle Rooms.
          </p>
        </div>
        <button
          type="button"
          onClick={() => navigate('/create-contest')}
          className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-light-primary dark:bg-dark-primary text-light-on-primary dark:text-dark-on-primary hover:opacity-90 transition-opacity self-start sm:self-auto"
        >
          <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
            add_circle
          </span>
          <span className="text-label-lg">Create Contest</span>
        </button>
      </div>

      {/* Quick Actions Strip */}
      <section aria-label="Quick Actions" className="grid grid-cols-2 lg:grid-cols-4 gap-3">
        <button
          type="button"
          onClick={() => navigate('/create-contest')}
          className="p-4 rounded-xl bg-light-surface-container-lowest dark:bg-dark-surface-container border border-light-outline-variant dark:border-dark-outline-variant hover:border-light-primary dark:hover:border-dark-primary text-left flex items-center gap-3 transition-all hover:-translate-y-0.5 hover:shadow-md"
        >
          <div className="w-10 h-10 rounded-lg bg-light-primary/15 dark:bg-dark-primary/15 text-light-primary dark:text-dark-primary flex items-center justify-center shrink-0">
            <span className="material-symbols-outlined text-[22px]">add_circle</span>
          </div>
          <div>
            <p className="text-label-lg text-light-on-surface dark:text-dark-on-surface">New Contest</p>
            <p className="text-body-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
              6-step setup wizard
            </p>
          </div>
        </button>

        <button
          type="button"
          onClick={() => navigate('/live-monitoring')}
          className="p-4 rounded-xl bg-light-surface-container-lowest dark:bg-dark-surface-container border border-light-outline-variant dark:border-dark-outline-variant hover:border-success text-left flex items-center gap-3 transition-all hover:-translate-y-0.5 hover:shadow-md"
        >
          <div className="w-10 h-10 rounded-lg bg-success/15 text-success flex items-center justify-center shrink-0">
            <span className="material-symbols-outlined text-[22px]">sensors</span>
          </div>
          <div>
            <p className="text-label-lg text-light-on-surface dark:text-dark-on-surface">Live Control</p>
            <p className="text-body-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
              Lobby &amp; active rooms
            </p>
          </div>
        </button>

        <button
          type="button"
          onClick={() => navigate('/results')}
          className="p-4 rounded-xl bg-light-surface-container-lowest dark:bg-dark-surface-container border border-light-outline-variant dark:border-dark-outline-variant hover:border-warning text-left flex items-center gap-3 transition-all hover:-translate-y-0.5 hover:shadow-md"
        >
          <div className="w-10 h-10 rounded-lg bg-warning/15 text-warning flex items-center justify-center shrink-0">
            <span className="material-symbols-outlined text-[22px]">fact_check</span>
          </div>
          <div>
            <p className="text-label-lg text-light-on-surface dark:text-dark-on-surface">Review Results</p>
            <p className="text-body-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
              Approve &amp; publish ranks
            </p>
          </div>
        </button>

        <button
          type="button"
          onClick={() => navigate('/question-bank')}
          className="p-4 rounded-xl bg-light-surface-container-lowest dark:bg-dark-surface-container border border-light-outline-variant dark:border-dark-outline-variant hover:border-info text-left flex items-center gap-3 transition-all hover:-translate-y-0.5 hover:shadow-md"
        >
          <div className="w-10 h-10 rounded-lg bg-info/15 text-info flex items-center justify-center shrink-0">
            <span className="material-symbols-outlined text-[22px]">quiz</span>
          </div>
          <div>
            <p className="text-label-lg text-light-on-surface dark:text-dark-on-surface">Question Bank</p>
            <p className="text-body-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
              {questionSets.length} sets ready
            </p>
          </div>
        </button>
      </section>

      {/* 4 Clean Key Metrics */}
      <StaggerContainer className="grid grid-cols-2 lg:grid-cols-4 gap-gutter-md">
        <StaggerItem>
          <article className="h-full bg-light-surface-container-lowest dark:bg-dark-surface-container rounded-xl border border-light-outline-variant dark:border-dark-outline-variant p-5 flex flex-col gap-1 transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md">
            <span className="text-label-md text-light-on-surface-variant dark:text-dark-on-surface-variant">
              Live Battles Now
            </span>
            <span className="font-headline text-display-lg-mobile text-success tabular-nums">
              {liveContestsCount + 2}
            </span>
            <span className="text-body-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
              18 rooms • 412 students online
            </span>
          </article>
        </StaggerItem>

        <StaggerItem>
          <article className="h-full bg-light-surface-container-lowest dark:bg-dark-surface-container rounded-xl border border-light-outline-variant dark:border-dark-outline-variant p-5 flex flex-col gap-1 transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md">
            <span className="text-label-md text-light-on-surface-variant dark:text-dark-on-surface-variant">
              Upcoming Contests
            </span>
            <span className="font-headline text-display-lg-mobile text-light-on-surface dark:text-dark-on-surface tabular-nums">
              14
            </span>
            <span className="text-body-sm text-info">6 open for registration</span>
          </article>
        </StaggerItem>

        <StaggerItem>
          <article className="h-full bg-light-surface-container-lowest dark:bg-dark-surface-container rounded-xl border border-light-outline-variant dark:border-dark-outline-variant p-5 flex flex-col gap-1 transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md">
            <span className="text-label-md text-light-on-surface-variant dark:text-dark-on-surface-variant">
              Total Students
            </span>
            <span className="font-headline text-display-lg-mobile text-light-on-surface dark:text-dark-on-surface tabular-nums">
              8,420
            </span>
            <span className="text-body-sm text-success">+340 joined this week</span>
          </article>
        </StaggerItem>

        <StaggerItem>
          <article className="h-full bg-light-surface-container-lowest dark:bg-dark-surface-container rounded-xl border border-light-outline-variant dark:border-dark-outline-variant p-5 flex flex-col gap-1 transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md">
            <span className="text-label-md text-light-on-surface-variant dark:text-dark-on-surface-variant">
              Pending Approvals
            </span>
            <span className="font-headline text-display-lg-mobile text-warning tabular-nums">4</span>
            <span className="text-body-sm text-warning">Results &amp; rewards waiting</span>
          </article>
        </StaggerItem>
      </StaggerContainer>

      {/* Pending Actions + Upcoming Contests */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-lg items-stretch">
        <section className="lg:col-span-6 bg-light-surface-container-lowest dark:bg-dark-surface-container rounded-xl border border-light-outline-variant dark:border-dark-outline-variant p-5 flex flex-col gap-gutter-md">
          <div className="flex items-center justify-between">
            <h2 className="font-headline text-headline-sm text-light-on-surface dark:text-dark-on-surface">
              Needs Your Action
            </h2>
            <span className="text-label-sm px-2.5 py-0.5 rounded-full bg-warning/15 text-warning tabular-nums">
              3 Tasks
            </span>
          </div>
          <div className="flex flex-col gap-3">
            <div className="p-3.5 rounded-lg bg-light-surface-container-low dark:bg-dark-surface-container-high border border-light-outline-variant dark:border-dark-outline-variant flex items-center justify-between gap-3">
              <div>
                <p className="text-label-lg text-light-on-surface dark:text-dark-on-surface">
                  Approve Cash Flow Battle Results
                </p>
                <p className="text-body-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
                  5 rooms completed • 1 question dispute (Q14)
                </p>
              </div>
              <button
                type="button"
                onClick={() => navigate('/results')}
                className="shrink-0 px-3 py-1.5 rounded-lg bg-light-primary dark:bg-dark-primary text-light-on-primary dark:text-dark-on-primary text-label-md"
              >
                Review
              </button>
            </div>

            <div className="p-3.5 rounded-lg bg-light-surface-container-low dark:bg-dark-surface-container-high border border-light-outline-variant dark:border-dark-outline-variant flex items-center justify-between gap-3">
              <div>
                <p className="text-label-lg text-light-on-surface dark:text-dark-on-surface">
                  Publish Microeconomics Leaderboard
                </p>
                <p className="text-body-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
                  Approved by moderator • Ready for Flutter app
                </p>
              </div>
              <button
                type="button"
                onClick={() => navigate('/leaderboard-preview')}
                className="shrink-0 px-3 py-1.5 rounded-lg bg-light-surface-container-highest dark:bg-dark-surface-container text-light-on-surface dark:text-dark-on-surface border border-light-outline-variant dark:border-dark-outline-variant text-label-md"
              >
                Preview
              </button>
            </div>

            <div className="p-3.5 rounded-lg bg-light-surface-container-low dark:bg-dark-surface-container-high border border-light-outline-variant dark:border-dark-outline-variant flex items-center justify-between gap-3">
              <div>
                <p className="text-label-lg text-light-on-surface dark:text-dark-on-surface">
                  Distribute 12,500 XP &amp; Coins
                </p>
                <p className="text-body-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
                  Business Ethics Duel • 48 winners queued
                </p>
              </div>
              <button
                type="button"
                onClick={() => {
                  showToast('Opening Rewards batch...');
                  navigate('/rewards');
                }}
                className="shrink-0 px-3 py-1.5 rounded-lg bg-light-surface-container-highest dark:bg-dark-surface-container text-light-on-surface dark:text-dark-on-surface border border-light-outline-variant dark:border-dark-outline-variant text-label-md"
              >
                Approve
              </button>
            </div>
          </div>
        </section>

        {/* Upcoming Contests */}
        <section className="lg:col-span-6 bg-light-surface-container-lowest dark:bg-dark-surface-container rounded-xl border border-light-outline-variant dark:border-dark-outline-variant p-5 flex flex-col gap-3">
          <div className="flex items-center justify-between">
            <h2 className="font-headline text-headline-sm text-light-on-surface dark:text-dark-on-surface">
              Upcoming &amp; Live Contests
            </h2>
            <Link to="/contests" className="text-label-md text-light-primary dark:text-dark-primary hover:underline">
              View all contests
            </Link>
          </div>
          <div className="divide-y divide-light-outline-variant dark:divide-dark-outline-variant">
            {contests.slice(0, 4).map((c) => (
              <button
                key={c.id}
                type="button"
                onClick={() => navigate(`/contests/${c.id}`)}
                className="w-full py-3 flex items-center justify-between gap-3 text-left hover:bg-light-surface-container-low/60 dark:hover:bg-dark-surface-container-high/50 px-2 rounded-lg transition-colors"
              >
                <div>
                  <p className="text-label-lg text-light-on-surface dark:text-dark-on-surface">{c.title}</p>
                  <p className="text-body-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
                    {c.subject} • {c.dateTime} • {c.registered}/{c.capacity} joined
                  </p>
                </div>
                <span className="text-label-sm px-2.5 py-0.5 rounded-full bg-light-primary/12 dark:bg-dark-primary/15 text-light-primary dark:text-dark-primary shrink-0">
                  {c.status}
                </span>
              </button>
            ))}
          </div>
        </section>
      </div>

      {/* Participation Chart */}
      <section className="bg-light-surface-container-lowest dark:bg-dark-surface-container rounded-xl border border-light-outline-variant dark:border-dark-outline-variant p-5 flex flex-col justify-between gap-gutter-md">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2 className="font-headline text-headline-sm text-light-on-surface dark:text-dark-on-surface">
              Student Participation Trend
            </h2>
            <p className="text-body-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
              Active battle room participants across Accountancy, Economics, and Business Studies
            </p>
          </div>
          <div className="inline-flex rounded-lg bg-light-surface-container-high dark:bg-dark-surface-container-high p-1 border border-light-outline-variant dark:border-dark-outline-variant">
            <button
              type="button"
              onClick={() => setPeriod('weekly')}
              className={
                period === 'weekly'
                  ? 'px-3 py-1 rounded-md text-label-md bg-light-primary dark:bg-dark-primary text-light-on-primary dark:text-dark-on-primary'
                  : 'px-3 py-1 rounded-md text-label-md text-light-on-surface-variant dark:text-dark-on-surface-variant'
              }
            >
              Weekly
            </button>
            <button
              type="button"
              onClick={() => setPeriod('monthly')}
              className={
                period === 'monthly'
                  ? 'px-3 py-1 rounded-md text-label-md bg-light-primary dark:bg-dark-primary text-light-on-primary dark:text-dark-on-primary'
                  : 'px-3 py-1 rounded-md text-label-md text-light-on-surface-variant dark:text-dark-on-surface-variant'
              }
            >
              Monthly
            </button>
          </div>
        </div>

        <div className="w-full pt-2">
          <div className="grid grid-cols-7 gap-3 items-end h-48 px-2">
            {chartData.map((bar, idx) => (
              <div key={`${period}-${bar.label}`} className="flex flex-col items-center gap-2 h-full justify-end">
                <span className="text-label-sm text-light-on-surface-variant dark:text-dark-on-surface-variant tabular-nums">
                  {bar.value}
                </span>
                <motion.div
                  initial={{ height: 0, opacity: 0.4 }}
                  animate={{ height: `${bar.heightPct}%`, opacity: 1 }}
                  transition={{ duration: 0.45, delay: idx * 0.04, ease: EASE_SMOOTH }}
                  className={`w-full max-w-[40px] rounded-t-md ${
                    bar.peak
                      ? 'bg-gold'
                      : bar.highlight
                        ? 'bg-light-primary dark:bg-dark-primary'
                        : 'bg-light-primary/85 dark:bg-dark-primary/85'
                  }`}
                />
                <span className="text-label-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
                  {bar.label}
                </span>
              </div>
            ))}
          </div>
          <div className="flex flex-wrap items-center justify-between gap-2 pt-4 mt-3 border-t border-light-outline-variant dark:border-dark-outline-variant text-body-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
            <span>
              {period === 'weekly'
                ? 'Peak Day: Saturday (810 students • 18 rooms)'
                : 'Peak Week: Week 4 (2,950 students • 62 rooms)'}
            </span>
            <span className="tabular-nums">Avg Completion: 91.8%</span>
          </div>
        </div>
      </section>
    </AppShell>
  );
}
