import { useState } from 'react';
import { AppShell } from '../components/AppShell';
import { AnimatedModal } from '../components/MotionPrimitives';
import { useConsole } from '../context/ConsoleContext';
import { useNavigate } from '../router';

const ROOM_TABS = [
  { id: 'RM-101', label: 'Room Alpha-01 (10)' },
  { id: 'RM-102', label: 'Room Beta-02 (10)' },
  { id: 'RM-103', label: 'Room Gamma-03 (10)' },
  { id: 'RM-104', label: 'Room Delta-04 (10)' },
  { id: 'RM-105', label: 'Room Epsilon-05 (10)' },
];

export function ResultsReviewPage() {
  const { leaderboard, showToast } = useConsole();
  const navigate = useNavigate();
  const [activeRoom, setActiveRoom] = useState('RM-101');
  const [approved, setApproved] = useState(false);
  const [publishOpen, setPublishOpen] = useState(false);

  const rows = leaderboard.filter((r) => r.roomId === activeRoom);
  const displayRows = rows.length > 0 ? rows : leaderboard.filter((r) => r.roomId === 'RM-101');

  return (
    <AppShell breadcrumbCurrent="Results Review">
      {/* Privacy Guardrail Banner */}
      <div className="p-4 rounded-md bg-warning/15 border border-warning/30 text-warning flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2.5">
          <span className="material-symbols-outlined text-[20px]">lock</span>
          <span className="text-label-lg">
            Private Draft Results — Hidden from students until approved and explicitly published.
          </span>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => showToast('Returned results to moderator queue for re-check.')}
            className="px-3.5 py-1.5 rounded bg-light-surface-container-lowest dark:bg-dark-surface-container text-light-on-surface dark:text-dark-on-surface text-label-md border border-light-outline-variant dark:border-dark-outline-variant"
          >
            Return for Review
          </button>
          <button
            type="button"
            onClick={() => {
              setApproved(true);
              showToast('Results approved. Ready to publish.');
            }}
            className="px-3.5 py-1.5 rounded bg-success text-on-success text-label-md"
          >
            {approved ? 'Approved ✓' : 'Approve Results'}
          </button>
          <button
            type="button"
            onClick={() => setPublishOpen(true)}
            className="px-3.5 py-1.5 rounded bg-light-primary dark:bg-dark-primary text-light-on-primary dark:text-dark-on-primary text-label-md"
          >
            Publish Results
          </button>
        </div>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="font-headline text-headline-lg">Cash Flow Statement Battle — Results Review</h1>
          <p className="text-body-md text-light-on-surface-variant dark:text-dark-on-surface-variant">
            Accountancy Class 12 • 5 Rooms • 1 Reported Question Dispute (Q14)
          </p>
        </div>
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => navigate('/leaderboard-preview')}
            className="px-3.5 py-2 rounded bg-light-surface-container-high dark:bg-dark-surface-container-high border border-light-outline-variant dark:border-dark-outline-variant text-label-md"
          >
            Leaderboard Preview
          </button>
          <button
            type="button"
            onClick={() => showToast('Authorized score adjustment panel opened for Q14.')}
            className="px-3.5 py-2 rounded bg-light-surface-container-high dark:bg-dark-surface-container-high border border-light-outline-variant dark:border-dark-outline-variant text-label-md"
          >
            Adjust Score (Authorized)
          </button>
        </div>
      </div>

      {/* Separate Room Tabs */}
      <div className="flex items-center gap-2 border-b border-light-outline-variant dark:border-dark-outline-variant overflow-x-auto">
        {ROOM_TABS.map((tab) => {
          const active = activeRoom === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => setActiveRoom(tab.id)}
              className={
                active
                  ? 'px-4 py-2 text-label-md bg-light-primary/12 dark:bg-dark-primary/15 text-light-primary dark:text-dark-primary border-b-2 border-light-primary dark:border-dark-primary whitespace-nowrap'
                  : 'px-4 py-2 text-label-md text-light-on-surface-variant dark:text-dark-on-surface-variant whitespace-nowrap'
              }
            >
              {tab.label}
            </button>
          );
        })}
      </div>

      {/* Room-Wise Results Table */}
      <div className="bg-light-surface-container-lowest dark:bg-dark-surface-container rounded-md border border-light-outline-variant dark:border-dark-outline-variant overflow-x-auto">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="bg-light-surface-container-low dark:bg-dark-surface-container-high border-b border-light-outline-variant dark:border-dark-outline-variant text-label-md text-light-on-surface-variant dark:text-dark-on-surface-variant">
              <th className="px-4 py-3">Rank</th>
              <th className="px-4 py-3">Participant</th>
              <th className="px-4 py-3">Final Score</th>
              <th className="px-4 py-3">Correct</th>
              <th className="px-4 py-3">Incorrect</th>
              <th className="px-4 py-3">Unanswered</th>
              <th className="px-4 py-3">Completion Time</th>
              <th className="px-4 py-3 text-right">Audit</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-light-outline-variant dark:divide-dark-outline-variant tabular-nums text-body-sm">
            {displayRows.map((row) => (
              <tr key={row.studentId}>
                <td className={`px-4 py-3 font-headline text-title-md ${row.rank === 1 ? 'text-gold' : ''}`}>
                  #{row.rank}
                </td>
                <td className="px-4 py-3 font-medium">
                  {row.name} ({row.studentId})
                </td>
                <td className="px-4 py-3 font-semibold">{row.score}</td>
                <td className="px-4 py-3 text-success">{row.correct}</td>
                <td className="px-4 py-3 text-light-error dark:text-dark-error">{row.incorrect}</td>
                <td className="px-4 py-3">{row.unanswered}</td>
                <td className="px-4 py-3 font-mono">{row.completionTime}</td>
                <td className="px-4 py-3 text-right">
                  <button
                    type="button"
                    onClick={() => showToast(`Inspecting answer log for ${row.name}`)}
                    className="text-label-md text-light-primary dark:text-dark-primary"
                  >
                    Inspect
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Publish Confirmation Modal */}
      <AnimatedModal open={publishOpen} onClose={() => setPublishOpen(false)}>
        <h2 className="font-headline text-headline-sm">Publish Official Room Results?</h2>
        <p className="text-body-sm text-light-on-surface-variant dark:text-dark-on-surface-variant mt-2">
          Publishing makes room-wise leaderboards visible in the student app and unlocks reward distribution.
        </p>
        <div className="flex justify-end gap-2 mt-5 pt-4 border-t border-light-outline-variant dark:border-dark-outline-variant">
          <button
            type="button"
            onClick={() => setPublishOpen(false)}
            className="px-4 py-2 rounded-lg bg-light-surface-container-high dark:bg-dark-surface-container-high text-label-md"
          >
            Cancel
          </button>
          <button
            type="button"
            onClick={() => {
              setPublishOpen(false);
              showToast('Official room results published to SkillVerse student app!');
            }}
            className="px-4 py-2 rounded-lg bg-light-primary dark:bg-dark-primary text-light-on-primary dark:text-dark-on-primary text-label-md"
          >
            Publish Now
          </button>
        </div>
      </AnimatedModal>
    </AppShell>
  );
}
