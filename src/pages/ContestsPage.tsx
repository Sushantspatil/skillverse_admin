import { useMemo, useState } from 'react';
import { AppShell } from '../components/AppShell';
import { EditContestModal, RescheduleContestModal } from '../components/ContestEditModals';
import { AnimatedModal } from '../components/MotionPrimitives';
import { useConsole } from '../context/ConsoleContext';
import { useNavigate } from '../router';
import type { Contest, ContestStatus } from '../types';

type ContestTab = 'all' | 'live' | 'upcoming' | 'review' | 'past';

const SIMPLE_TABS: Array<{ label: string; value: ContestTab; baseCount: number }> = [
  { label: 'All Contests', value: 'all', baseCount: 142 },
  { label: 'Live Now', value: 'live', baseCount: 3 },
  { label: 'Upcoming & Open', value: 'upcoming', baseCount: 14 },
  { label: 'Needs Review', value: 'review', baseCount: 16 },
  { label: 'Published & Past', value: 'past', baseCount: 109 },
];

function StatusBadge({ status }: { status: ContestStatus }) {
  if (status === 'Live') {
    return (
      <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-label-sm bg-success/15 text-success">
        <span className="w-1.5 h-1.5 rounded-full bg-success animate-live-dot" />
        Live
      </span>
    );
  }
  if (status === 'Registration Open') {
    return (
      <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-label-sm bg-info/15 text-info">
        Registration Open
      </span>
    );
  }
  if (status === 'Under Review' || status === 'Full') {
    return (
      <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-label-sm bg-warning/15 text-warning">
        {status}
      </span>
    );
  }
  if (status === 'Results Published' || status === 'Completed') {
    return (
      <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-label-sm bg-success/15 text-success">
        {status}
      </span>
    );
  }
  if (status === 'Cancelled') {
    return (
      <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-label-sm bg-light-error-container dark:bg-dark-error-container text-light-on-error-container dark:text-dark-on-error-container">
        Cancelled
      </span>
    );
  }
  return (
    <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-label-sm bg-light-surface-container-high dark:bg-dark-surface-container-high text-light-on-surface-variant dark:text-dark-on-surface-variant">
      {status}
    </span>
  );
}

export function ContestsPage() {
  const navigate = useNavigate();
  const { contests, updateContest, updateContestStatus, globalSearch } = useConsole();

  const [statusFilter, setStatusFilter] = useState<ContestTab>('all');
  const [search, setSearch] = useState(globalSearch);
  const [subjectFilter, setSubjectFilter] = useState('All Subjects');
  const [typeFilter, setTypeFilter] = useState('All Battle Types');
  const [sortBy, setSortBy] = useState('Contest Date (Soonest)');
  const [modalContest, setModalContest] = useState<Contest | null>(null);
  const [editContest, setEditContest] = useState<Contest | null>(null);
  const [rescheduleContest, setRescheduleContest] = useState<Contest | null>(null);

  const filteredContests = useMemo(() => {
    const q = search.trim().toLowerCase();
    return contests
      .filter((c) => {
        if (statusFilter === 'all') return true;
        if (statusFilter === 'live') return c.status === 'Live';
        if (statusFilter === 'upcoming')
          return c.status === 'Scheduled' || c.status === 'Registration Open' || c.status === 'Full';
        if (statusFilter === 'review') return c.status === 'Completed' || c.status === 'Under Review';
        return c.status === 'Results Published' || c.status === 'Draft' || c.status === 'Cancelled';
      })
      .filter((c) => {
        if (!q) return true;
        return (
          c.title.toLowerCase().includes(q) ||
          c.code.toLowerCase().includes(q) ||
          c.subject.toLowerCase().includes(q)
        );
      })
      .filter((c) => {
        if (subjectFilter === 'All Subjects') return true;
        if (subjectFilter.includes('Accountancy')) return c.subject === 'Accountancy';
        if (subjectFilter.includes('Economics')) return c.subject === 'Economics';
        if (subjectFilter.includes('Business Studies')) return c.subject === 'Business Studies';
        return true;
      })
      .filter((c) => {
        if (typeFilter === 'All Battle Types') return true;
        if (typeFilter === '1v1 PvP') return c.type === '1v1 PvP';
        if (typeFilter === 'Multiplayer (5/10)') return c.type === 'Multiplayer (10P)';
        if (typeFilter === '50-Player Multi-Room') return c.type.includes('50P');
        return true;
      })
      .sort((a, b) => {
        if (sortBy === 'Registered (High to Low)') return b.registered - a.registered;
        return 0;
      });
  }, [contests, statusFilter, search, subjectFilter, typeFilter, sortBy]);

  return (
    <AppShell breadcrumbCurrent="Contests">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-gutter-md">
        <div>
          <h1 className="font-headline text-headline-lg text-light-on-surface dark:text-dark-on-surface">
            Contest Management
          </h1>
          <p className="text-body-md text-light-on-surface-variant dark:text-dark-on-surface-variant mt-0.5">
            Create, schedule, publish, and govern all Commerce Battle Room contests.
          </p>
        </div>
        <button
          type="button"
          onClick={() => navigate('/create-contest')}
          className="inline-flex items-center gap-gutter-sm px-4 py-2.5 rounded bg-light-primary dark:bg-dark-primary text-light-on-primary dark:text-dark-on-primary hover:opacity-90 transition-opacity duration-150 self-start sm:self-auto"
        >
          <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
            add_circle
          </span>
          <span className="text-label-lg">Create Contest</span>
        </button>
      </div>

      {/* 5 Clean Status Filter Tabs */}
      <div className="flex items-center gap-1.5 overflow-x-auto pb-1 border-b border-light-outline-variant dark:border-dark-outline-variant">
        {SIMPLE_TABS.map((tab) => {
          const active = statusFilter === tab.value;
          return (
            <button
              key={tab.value}
              type="button"
              onClick={() => setStatusFilter(tab.value)}
              className={
                active
                  ? 'px-3 py-2 rounded-t text-label-md bg-light-primary/12 dark:bg-dark-primary/15 text-light-primary dark:text-dark-primary border-b-2 border-light-primary dark:border-dark-primary whitespace-nowrap'
                  : 'px-3 py-2 rounded-t text-label-md text-light-on-surface-variant dark:text-dark-on-surface-variant hover:text-light-on-surface dark:hover:text-dark-on-surface whitespace-nowrap'
              }
            >
              {tab.label} ({tab.baseCount})
            </button>
          );
        })}
      </div>

      {/* Search, Sorting & Advanced Filtering */}
      <section className="flex flex-wrap items-center justify-between gap-3 bg-light-surface-container-lowest dark:bg-dark-surface-container p-4 rounded-md border border-light-outline-variant dark:border-dark-outline-variant">
        <div className="flex flex-wrap items-center gap-3 flex-1 min-w-[260px]">
          <div className="relative flex-1 min-w-[220px] max-w-sm">
            <span className="material-symbols-outlined text-[18px] text-light-on-surface-variant dark:text-dark-on-surface-variant absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none">
              search
            </span>
            <input
              type="search"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Filter by contest title or code..."
              className="w-full pl-9 pr-3 py-2 rounded bg-light-surface-container-low dark:bg-dark-surface-container-high border border-light-outline-variant dark:border-dark-outline-variant text-body-sm text-light-on-surface dark:text-dark-on-surface"
            />
          </div>

          <select
            aria-label="Filter by Subject"
            value={subjectFilter}
            onChange={(e) => setSubjectFilter(e.target.value)}
            className="px-3 py-2 rounded bg-light-surface-container-low dark:bg-dark-surface-container-high border border-light-outline-variant dark:border-dark-outline-variant text-body-sm text-light-on-surface dark:text-dark-on-surface"
          >
            <option>All Subjects</option>
            <option>Accountancy (Class 12)</option>
            <option>Economics (Class 11 &amp; 12)</option>
            <option>Business Studies</option>
          </select>

          <select
            aria-label="Filter by Contest Type"
            value={typeFilter}
            onChange={(e) => setTypeFilter(e.target.value)}
            className="px-3 py-2 rounded bg-light-surface-container-low dark:bg-dark-surface-container-high border border-light-outline-variant dark:border-dark-outline-variant text-body-sm text-light-on-surface dark:text-dark-on-surface"
          >
            <option>All Battle Types</option>
            <option>1v1 PvP</option>
            <option>Multiplayer (5/10)</option>
            <option>50-Player Multi-Room</option>
          </select>
        </div>

        <div className="flex items-center gap-2">
          <span className="text-label-md text-light-on-surface-variant dark:text-dark-on-surface-variant">Sort:</span>
          <select
            aria-label="Sort contests"
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
            className="px-3 py-2 rounded bg-light-surface-container-low dark:bg-dark-surface-container-high border border-light-outline-variant dark:border-dark-outline-variant text-body-sm text-light-on-surface dark:text-dark-on-surface"
          >
            <option>Contest Date (Soonest)</option>
            <option>Registered (High to Low)</option>
            <option>Recently Created</option>
          </select>
        </div>
      </section>

      {/* Contests Table */}
      <div className="w-full overflow-x-auto">
        <div className="bg-light-surface-container-lowest dark:bg-dark-surface-container rounded-md border border-light-outline-variant dark:border-dark-outline-variant overflow-hidden">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-light-surface-container-low dark:bg-dark-surface-container-high border-b border-light-outline-variant dark:border-dark-outline-variant">
                <th scope="col" className="px-4 py-3 text-label-md text-light-on-surface-variant dark:text-dark-on-surface-variant">
                  Contest Name
                </th>
                <th scope="col" className="px-4 py-3 text-label-md text-light-on-surface-variant dark:text-dark-on-surface-variant">
                  Subject
                </th>
                <th scope="col" className="px-4 py-3 text-label-md text-light-on-surface-variant dark:text-dark-on-surface-variant">
                  Date &amp; Time
                </th>
                <th scope="col" className="px-4 py-3 text-label-md text-light-on-surface-variant dark:text-dark-on-surface-variant">
                  Type
                </th>
                <th scope="col" className="px-4 py-3 text-label-md text-light-on-surface-variant dark:text-dark-on-surface-variant">
                  Registered / Cap
                </th>
                <th scope="col" className="px-4 py-3 text-label-md text-light-on-surface-variant dark:text-dark-on-surface-variant">
                  Status
                </th>
                <th scope="col" className="px-4 py-3 text-label-md text-light-on-surface-variant dark:text-dark-on-surface-variant text-right">
                  Actions
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-light-outline-variant dark:divide-dark-outline-variant">
              {filteredContests.length === 0 ? (
                <tr>
                  <td colSpan={7} className="px-4 py-10 text-center text-body-md text-light-on-surface-variant dark:text-dark-on-surface-variant">
                    No contests match the selected filters.
                  </td>
                </tr>
              ) : (
                filteredContests.map((contest) => (
                  <tr
                    key={contest.id}
                    className="hover:bg-light-surface-container-low dark:hover:bg-dark-surface-container-high transition-colors duration-150"
                  >
                    <td className="px-4 py-3.5">
                      <button
                        type="button"
                        onClick={() => navigate(`/contests/${contest.id}`)}
                        className="text-left group"
                      >
                        <p className="text-label-lg text-light-on-surface dark:text-dark-on-surface group-hover:text-light-primary dark:group-hover:text-dark-primary">
                          {contest.title}
                        </p>
                        <p className="font-mono text-label-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
                          {contest.code}
                        </p>
                      </button>
                    </td>
                    <td className="px-4 py-3.5 text-body-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
                      {contest.subject} • {contest.classLevel.replace('Class ', 'Cl ')}
                    </td>
                    <td className="px-4 py-3.5 text-body-sm text-light-on-surface dark:text-dark-on-surface tabular-nums">
                      {contest.dateTime}
                    </td>
                    <td className="px-4 py-3.5 text-body-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
                      {contest.type}
                    </td>
                    <td className="px-4 py-3.5 text-body-sm text-light-on-surface dark:text-dark-on-surface tabular-nums">
                      {contest.registered} / {contest.capacity}
                    </td>
                    <td className="px-4 py-3.5">
                      <StatusBadge status={contest.status} />
                    </td>
                    <td className="px-4 py-3.5 text-right whitespace-nowrap">
                      <button
                        type="button"
                        onClick={() => navigate(`/contests/${contest.id}`)}
                        className="px-2.5 py-1 rounded text-label-md text-light-primary dark:text-dark-primary hover:bg-light-surface-container dark:hover:bg-dark-surface-container"
                      >
                        View Details
                      </button>
                      {contest.status === 'Under Review' && (
                        <button
                          type="button"
                          onClick={() => updateContestStatus(contest.id, 'Results Published')}
                          className="px-2.5 py-1 rounded text-label-md text-success hover:bg-success/10"
                        >
                          Publish
                        </button>
                      )}
                      {contest.status === 'Registration Open' && (
                        <>
                          <button
                            type="button"
                            onClick={() => setEditContest(contest)}
                            className="px-2.5 py-1 rounded text-label-md text-light-primary dark:text-dark-primary hover:bg-light-surface-container dark:hover:bg-dark-surface-container"
                          >
                            Edit
                          </button>
                          <button
                            type="button"
                            onClick={() => setRescheduleContest(contest)}
                            className="px-2.5 py-1 rounded text-label-md text-light-on-surface-variant dark:text-dark-on-surface-variant hover:bg-light-surface-container dark:hover:bg-dark-surface-container"
                          >
                            Reschedule
                          </button>
                        </>
                      )}
                      {contest.status === 'Draft' && (
                        <>
                          <button
                            type="button"
                            onClick={() => setEditContest(contest)}
                            className="px-2.5 py-1 rounded text-label-md text-light-primary dark:text-dark-primary hover:bg-light-surface-container dark:hover:bg-dark-surface-container"
                          >
                            Edit
                          </button>
                          <button
                            type="button"
                            onClick={() => updateContestStatus(contest.id, 'Registration Open')}
                            className="px-2.5 py-1 rounded text-label-md text-light-primary dark:text-dark-primary hover:bg-light-surface-container dark:hover:bg-dark-surface-container"
                          >
                            Publish
                          </button>
                        </>
                      )}
                      {contest.status !== 'Cancelled' && contest.status !== 'Results Published' && (
                        <button
                          type="button"
                          onClick={() => setModalContest(contest)}
                          className="px-2.5 py-1 rounded text-label-md text-light-error dark:text-dark-error hover:bg-light-error-container/30"
                        >
                          {contest.status === 'Draft' ? 'Delete Draft' : 'Cancel'}
                        </button>
                      )}
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Confirmation Modal */}
      <AnimatedModal open={Boolean(modalContest)} onClose={() => setModalContest(null)} role="alertdialog">
        {modalContest && (
          <>
            <header className="flex items-start gap-gutter-md mb-4">
              <div className="w-10 h-10 rounded-full bg-light-error-container dark:bg-dark-error-container text-light-on-error-container dark:text-dark-on-error-container flex items-center justify-center shrink-0">
                <span className="material-symbols-outlined text-[22px]">warning</span>
              </div>
              <div>
                <h2 className="font-headline text-headline-sm text-light-on-surface dark:text-dark-on-surface">
                  Confirm Contest Action
                </h2>
                <p className="text-body-sm text-light-on-surface-variant dark:text-dark-on-surface-variant mt-1">
                  This will notify registered students and archive room allocations for{' '}
                  <strong>{modalContest.title}</strong>. Are you sure you want to proceed?
                </p>
              </div>
            </header>
            <footer className="flex items-center justify-end gap-gutter-sm pt-4 border-t border-light-outline-variant dark:border-dark-outline-variant">
              <button
                type="button"
                onClick={() => setModalContest(null)}
                className="px-4 py-2 rounded-lg bg-light-surface-container-high dark:bg-dark-surface-container-high text-light-on-surface dark:text-dark-on-surface text-label-lg"
              >
                Keep Contest
              </button>
              <button
                type="button"
                onClick={() => {
                  updateContestStatus(modalContest.id, 'Cancelled');
                  setModalContest(null);
                }}
                className="px-4 py-2 rounded-lg bg-light-error dark:bg-dark-error text-light-on-error dark:text-dark-on-error text-label-lg"
              >
                Confirm Action
              </button>
            </footer>
          </>
        )}
      </AnimatedModal>

      <EditContestModal
        contest={editContest}
        onClose={() => setEditContest(null)}
        onSave={updateContest}
      />

      <RescheduleContestModal
        contest={rescheduleContest}
        onClose={() => setRescheduleContest(null)}
        onSave={updateContest}
      />
    </AppShell>
  );
}
