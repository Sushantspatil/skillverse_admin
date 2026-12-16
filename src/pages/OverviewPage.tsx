import { useState } from 'react';
import { motion } from 'framer-motion';
import { AppShell } from '../components/AppShell';
import { Avatar } from '../components/Avatar';
import { EASE_SMOOTH, StaggerContainer, StaggerItem } from '../components/MotionPrimitives';
import { useConsole } from '../context/ConsoleContext';
import { AVATAR_AARAV, AVATAR_ANANYA, MONTHLY_ANALYTICS, WEEKLY_ANALYTICS } from '../data/mockData';
import { Link, useNavigate } from '../router';

export function OverviewPage() {
  const navigate = useNavigate();
  const { contests, showToast } = useConsole();
  const [period, setPeriod] = useState<'weekly' | 'monthly'>('weekly');

  const chartData = period === 'weekly' ? WEEKLY_ANALYTICS : MONTHLY_ANALYTICS;
  const liveContestsCount = contests.filter((c) => c.status === 'Live').length;

  return (
    <AppShell breadcrumbCurrent="Overview">
      {/* Page Header & Quick Actions */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-gutter-md">
        <div>
          <h1 className="font-headline text-headline-lg text-light-on-surface dark:text-dark-on-surface">
            Admin Dashboard Overview
          </h1>
          <p className="text-body-md text-light-on-surface-variant dark:text-dark-on-surface-variant mt-0.5">
            Live snapshot of Class 11 &amp; 12 Commerce contests, active rooms, and pending approvals.
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-gutter-sm">
          <button
            type="button"
            onClick={() => navigate('/live-monitoring')}
            className="inline-flex items-center gap-gutter-sm px-4 py-2.5 rounded bg-light-surface-container-high dark:bg-dark-surface-container-high text-light-on-surface dark:text-dark-on-surface border border-light-outline-variant dark:border-dark-outline-variant hover:bg-light-surface-container-highest dark:hover:bg-dark-surface-container-highest transition-colors duration-150"
          >
            <span className="material-symbols-outlined text-[18px] text-success" aria-hidden="true">
              sensors
            </span>
            <span className="text-label-lg">View Live Battles</span>
          </button>
          <button
            type="button"
            onClick={() => navigate('/create-contest')}
            className="inline-flex items-center gap-gutter-sm px-4 py-2.5 rounded bg-light-primary dark:bg-dark-primary text-light-on-primary dark:text-dark-on-primary hover:opacity-90 transition-opacity duration-150"
          >
            <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
              add_circle
            </span>
            <span className="text-label-lg">Create Contest</span>
          </button>
        </div>
      </div>

      {/* 7 Platform KPIs */}
      <StaggerContainer className="grid grid-cols-2 sm:grid-cols-4 xl:grid-cols-7 gap-gutter-md">
        <StaggerItem>
          <article className="h-full bg-light-surface-container-lowest dark:bg-dark-surface-container rounded-lg border border-light-outline-variant dark:border-dark-outline-variant p-4 flex flex-col gap-1 transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md hover:border-light-primary/40 dark:hover:border-dark-primary/40">
            <span className="text-label-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
              Total Contests
            </span>
            <span className="font-headline text-headline-lg text-light-on-surface dark:text-dark-on-surface tabular-nums">
              {135 + contests.length}
            </span>
            <span className="text-label-sm text-success">+12 this month</span>
          </article>
        </StaggerItem>

        <StaggerItem>
          <article className="h-full bg-light-surface-container-lowest dark:bg-dark-surface-container rounded-lg border border-light-outline-variant dark:border-dark-outline-variant p-4 flex flex-col gap-1 transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md hover:border-light-primary/40 dark:hover:border-dark-primary/40">
            <span className="text-label-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
              Upcoming Contests
            </span>
            <span className="font-headline text-headline-lg text-light-on-surface dark:text-dark-on-surface tabular-nums">
              14
            </span>
            <span className="text-label-sm text-info">6 open for reg</span>
          </article>
        </StaggerItem>

        <StaggerItem>
          <article className="h-full bg-light-surface-container-lowest dark:bg-dark-surface-container rounded-lg border border-light-outline-variant dark:border-dark-outline-variant p-4 flex flex-col gap-1 transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md hover:border-light-primary/40 dark:hover:border-dark-primary/40">
            <span className="text-label-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
              Active Contests
            </span>
            <span className="font-headline text-headline-lg text-success tabular-nums">
              {liveContestsCount + 2}
            </span>
            <span className="text-label-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
              In progress now
            </span>
          </article>
        </StaggerItem>

        <StaggerItem>
          <article className="h-full bg-light-surface-container-lowest dark:bg-dark-surface-container rounded-lg border border-light-outline-variant dark:border-dark-outline-variant p-4 flex flex-col gap-1 transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md hover:border-light-primary/40 dark:hover:border-dark-primary/40">
            <span className="text-label-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
              Completed Contests
            </span>
            <span className="font-headline text-headline-lg text-light-on-surface dark:text-dark-on-surface tabular-nums">
              125
            </span>
            <span className="text-label-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
              98.4% published
            </span>
          </article>
        </StaggerItem>

        <StaggerItem>
          <article className="h-full bg-light-surface-container-lowest dark:bg-dark-surface-container rounded-lg border border-light-outline-variant dark:border-dark-outline-variant p-4 flex flex-col gap-1 transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md hover:border-light-primary/40 dark:hover:border-dark-primary/40">
            <span className="text-label-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
              Total Participants
            </span>
            <span className="font-headline text-headline-lg text-light-on-surface dark:text-dark-on-surface tabular-nums">
              8,420
            </span>
            <span className="text-label-sm text-success">+340 this week</span>
          </article>
        </StaggerItem>

        <StaggerItem>
          <article className="h-full bg-light-surface-container-lowest dark:bg-dark-surface-container rounded-lg border border-light-outline-variant dark:border-dark-outline-variant p-4 flex flex-col gap-1 transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md hover:border-light-primary/40 dark:hover:border-dark-primary/40">
            <span className="text-label-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
              Live Battle Rooms
            </span>
            <span className="font-headline text-headline-lg text-light-primary dark:text-dark-primary tabular-nums">
              18
            </span>
            <span className="text-label-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
              412 students online
            </span>
          </article>
        </StaggerItem>

        <StaggerItem>
          <article className="h-full bg-light-surface-container-lowest dark:bg-dark-surface-container rounded-lg border border-light-outline-variant dark:border-dark-outline-variant p-4 flex flex-col gap-1 transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md hover:border-light-primary/40 dark:hover:border-dark-primary/40">
            <span className="text-label-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
              Pending Approvals
            </span>
            <span className="font-headline text-headline-lg text-warning tabular-nums">4</span>
            <span className="text-label-sm text-warning">Action required</span>
          </article>
        </StaggerItem>
      </StaggerContainer>

      {/* Analytics Chart + Pending Admin Actions */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-lg items-stretch">
        <section className="lg:col-span-8 bg-light-surface-container-lowest dark:bg-dark-surface-container rounded-md border border-light-outline-variant dark:border-dark-outline-variant p-5 flex flex-col justify-between gap-gutter-md">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <h2 className="font-headline text-headline-sm text-light-on-surface dark:text-dark-on-surface">
                Contest Participation Analytics
              </h2>
              <p className="text-body-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
                Registered vs. active battle room participants across Commerce subjects
              </p>
            </div>
            <div className="inline-flex rounded bg-light-surface-container-high dark:bg-dark-surface-container-high p-1 border border-light-outline-variant dark:border-dark-outline-variant">
              <button
                type="button"
                onClick={() => setPeriod('weekly')}
                className={
                  period === 'weekly'
                    ? 'px-3 py-1 rounded text-label-md bg-light-primary dark:bg-dark-primary text-light-on-primary dark:text-dark-on-primary'
                    : 'px-3 py-1 rounded text-label-md text-light-on-surface-variant dark:text-dark-on-surface-variant'
                }
              >
                Weekly
              </button>
              <button
                type="button"
                onClick={() => setPeriod('monthly')}
                className={
                  period === 'monthly'
                    ? 'px-3 py-1 rounded text-label-md bg-light-primary dark:bg-dark-primary text-light-on-primary dark:text-dark-on-primary'
                    : 'px-3 py-1 rounded text-label-md text-light-on-surface-variant dark:text-dark-on-surface-variant'
                }
              >
                Monthly
              </button>
            </div>
          </div>

          {/* Bar Chart */}
          <div className="w-full pt-2">
            <div className="grid grid-cols-7 gap-3 items-end h-52 px-2">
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

        {/* Pending Admin Actions */}
        <section className="lg:col-span-4 bg-light-surface-container-lowest dark:bg-dark-surface-container rounded-md border border-light-outline-variant dark:border-dark-outline-variant p-5 flex flex-col gap-gutter-md">
          <div className="flex items-center justify-between">
            <h2 className="font-headline text-headline-sm text-light-on-surface dark:text-dark-on-surface">
              Pending Admin Actions
            </h2>
            <span className="text-label-sm px-2 py-0.5 rounded-full bg-warning/15 text-warning tabular-nums">
              4 Open
            </span>
          </div>
          <div className="flex flex-col gap-3">
            <div className="p-3 rounded bg-light-surface-container-low dark:bg-dark-surface-container-high border border-light-outline-variant dark:border-dark-outline-variant flex items-start justify-between gap-3">
              <div>
                <p className="text-label-lg text-light-on-surface dark:text-dark-on-surface">
                  Approve Cash Flow Battle Results
                </p>
                <p className="text-body-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
                  5 rooms completed • 1 score dispute flagged
                </p>
              </div>
              <button
                type="button"
                onClick={() => navigate('/results')}
                className="shrink-0 px-2.5 py-1 rounded bg-light-primary dark:bg-dark-primary text-light-on-primary dark:text-dark-on-primary text-label-sm"
              >
                Review
              </button>
            </div>

            <div className="p-3 rounded bg-light-surface-container-low dark:bg-dark-surface-container-high border border-light-outline-variant dark:border-dark-outline-variant flex items-start justify-between gap-3">
              <div>
                <p className="text-label-lg text-light-on-surface dark:text-dark-on-surface">
                  Publish Microeconomics Leaderboard
                </p>
                <p className="text-body-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
                  Approved by Moderator • Ready for students
                </p>
              </div>
              <button
                type="button"
                onClick={() => navigate('/leaderboard-preview')}
                className="shrink-0 px-2.5 py-1 rounded bg-light-surface-container-highest dark:bg-dark-surface-container text-light-on-surface dark:text-dark-on-surface border border-light-outline-variant dark:border-dark-outline-variant text-label-sm"
              >
                Preview
              </button>
            </div>

            <div className="p-3 rounded bg-light-surface-container-low dark:bg-dark-surface-container-high border border-light-outline-variant dark:border-dark-outline-variant flex items-start justify-between gap-3">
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
                  showToast('Navigating to Rewards batch approval...');
                  navigate('/rewards');
                }}
                className="shrink-0 px-2.5 py-1 rounded bg-light-surface-container-highest dark:bg-dark-surface-container text-light-on-surface dark:text-dark-on-surface border border-light-outline-variant dark:border-dark-outline-variant text-label-sm"
              >
                Approve
              </button>
            </div>
          </div>
        </section>
      </div>

      {/* Bottom 3-Column Operational Feed */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-gutter-lg">
        {/* Upcoming Contests */}
        <section className="bg-light-surface-container-lowest dark:bg-dark-surface-container rounded-md border border-light-outline-variant dark:border-dark-outline-variant p-5 flex flex-col gap-3">
          <div className="flex items-center justify-between">
            <h2 className="font-headline text-headline-sm text-light-on-surface dark:text-dark-on-surface">
              Upcoming Contests
            </h2>
            <Link to="/contests" className="text-label-md text-light-primary dark:text-dark-primary hover:underline">
              View all
            </Link>
          </div>
          <div className="divide-y divide-light-outline-variant dark:divide-dark-outline-variant">
            <div className="py-3 flex items-center justify-between gap-3">
              <div>
                <p className="text-label-lg text-light-on-surface dark:text-dark-on-surface">
                  Partnership Deeds Sprint
                </p>
                <p className="text-body-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
                  Accountancy • Today, 16:00 IST
                </p>
              </div>
              <span className="text-label-sm px-2 py-0.5 rounded-full bg-info/15 text-info shrink-0">Reg Open</span>
            </div>
            <div className="py-3 flex items-center justify-between gap-3">
              <div>
                <p className="text-label-lg text-light-on-surface dark:text-dark-on-surface">GST &amp; Ledger 1v1 Duel</p>
                <p className="text-body-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
                  Class 11 • Tomorrow, 11:00 IST
                </p>
              </div>
              <span className="text-label-sm px-2 py-0.5 rounded-full bg-light-surface-container-high dark:bg-dark-surface-container-high text-light-on-surface-variant dark:text-dark-on-surface-variant shrink-0">
                Scheduled
              </span>
            </div>
            <div className="py-3 flex items-center justify-between gap-3">
              <div>
                <p className="text-label-lg text-light-on-surface dark:text-dark-on-surface">
                  Macroeconomics Mega Arena
                </p>
                <p className="text-body-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
                  50-Player Multi-Room • Dec 18
                </p>
              </div>
              <span className="text-label-sm px-2 py-0.5 rounded-full bg-warning/15 text-warning shrink-0">Full</span>
            </div>
          </div>
        </section>

        {/* Recently Completed */}
        <section className="bg-light-surface-container-lowest dark:bg-dark-surface-container rounded-md border border-light-outline-variant dark:border-dark-outline-variant p-5 flex flex-col gap-3">
          <div className="flex items-center justify-between">
            <h2 className="font-headline text-headline-sm text-light-on-surface dark:text-dark-on-surface">
              Recently Completed
            </h2>
            <Link to="/results" className="text-label-md text-light-primary dark:text-dark-primary hover:underline">
              Results
            </Link>
          </div>
          <div className="divide-y divide-light-outline-variant dark:divide-dark-outline-variant">
            <div className="py-3 flex items-center justify-between gap-3">
              <div>
                <p className="text-label-lg text-light-on-surface dark:text-dark-on-surface">
                  Cash Flow Statement Battle
                </p>
                <p className="text-body-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
                  50 / 50 finished • 5 rooms
                </p>
              </div>
              <span className="text-label-sm px-2 py-0.5 rounded-full bg-warning/15 text-warning shrink-0">
                Under Review
              </span>
            </div>
            <div className="py-3 flex items-center justify-between gap-3">
              <div>
                <p className="text-label-lg text-light-on-surface dark:text-dark-on-surface">
                  Marketing Mix Case Challenge
                </p>
                <p className="text-body-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
                  10 / 10 finished • 1 room
                </p>
              </div>
              <span className="text-label-sm px-2 py-0.5 rounded-full bg-success/15 text-success shrink-0">
                Published
              </span>
            </div>
            <div className="py-3 flex items-center justify-between gap-3">
              <div>
                <p className="text-label-lg text-light-on-surface dark:text-dark-on-surface">Demand Elasticity 1v1</p>
                <p className="text-body-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
                  2 / 2 finished • Winner: Aarav K.
                </p>
              </div>
              <span className="text-label-sm px-2 py-0.5 rounded-full bg-success/15 text-success shrink-0">
                Published
              </span>
            </div>
          </div>
        </section>

        {/* Recent Registrations */}
        <section className="bg-light-surface-container-lowest dark:bg-dark-surface-container rounded-md border border-light-outline-variant dark:border-dark-outline-variant p-5 flex flex-col gap-3">
          <div className="flex items-center justify-between">
            <h2 className="font-headline text-headline-sm text-light-on-surface dark:text-dark-on-surface">
              Recent Registrations
            </h2>
            <Link to="/participants" className="text-label-md text-light-primary dark:text-dark-primary hover:underline">
              Directory
            </Link>
          </div>
          <div className="divide-y divide-light-outline-variant dark:divide-dark-outline-variant">
            <div className="py-3 flex items-center justify-between gap-3">
              <div className="flex items-center gap-2.5">
                <Avatar src={AVATAR_AARAV} name="Aarav Kulkarni" className="w-8 h-8 rounded-full" />
                <div>
                  <p className="text-label-lg text-light-on-surface dark:text-dark-on-surface">Aarav Kulkarni</p>
                  <p className="text-body-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
                    Class 12 • SV-12084
                  </p>
                </div>
              </div>
              <span className="font-mono text-label-sm text-light-primary dark:text-dark-primary">RM-ACC-04</span>
            </div>
            <div className="py-3 flex items-center justify-between gap-3">
              <div className="flex items-center gap-2.5">
                <Avatar src={AVATAR_ANANYA} name="Ananya Verma" className="w-8 h-8 rounded-full" />
                <div>
                  <p className="text-label-lg text-light-on-surface dark:text-dark-on-surface">Ananya Verma</p>
                  <p className="text-body-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
                    Class 12 • SV-12119
                  </p>
                </div>
              </div>
              <span className="font-mono text-label-sm text-light-primary dark:text-dark-primary">RM-ECO-02</span>
            </div>
            <div className="py-3 flex items-center justify-between gap-3">
              <div className="flex items-center gap-2.5">
                <Avatar name="Rohan Deshmukh" className="w-8 h-8 rounded-full" />
                <div>
                  <p className="text-label-lg text-light-on-surface dark:text-dark-on-surface">Rohan Deshmukh</p>
                  <p className="text-body-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
                    Class 11 • SV-11402
                  </p>
                </div>
              </div>
              <span className="font-mono text-label-sm text-light-primary dark:text-dark-primary">RM-BST-01</span>
            </div>
          </div>
        </section>
      </div>
    </AppShell>
  );
}
