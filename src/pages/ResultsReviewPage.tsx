import React, { useState } from 'react';
import { AppShell } from '../components/AppShell';
import { AnimatedModal } from '../components/MotionPrimitives';
import { useConsole } from '../context/ConsoleContext';
import { useNavigate } from '../router';
import type { RoomLeaderboardEntry } from '../types';

const ROOM_TABS = [
  { id: 'RM-101', label: 'Room Alpha-01 (10)' },
  { id: 'RM-102', label: 'Room Beta-02 (10)' },
  { id: 'RM-103', label: 'Room Gamma-03 (10)' },
  { id: 'RM-104', label: 'Room Delta-04 (10)' },
  { id: 'RM-105', label: 'Room Epsilon-05 (10)' },
];

export function ResultsReviewPage() {
  const { leaderboard, adjustLeaderboardScore, grantRoomBonus, showToast } = useConsole();
  const navigate = useNavigate();

  const [activeRoom, setActiveRoom] = useState('RM-101');
  const [approved, setApproved] = useState(false);
  const [publishOpen, setPublishOpen] = useState(false);
  const [disputeResolved, setDisputeResolved] = useState(false);
  const [disputeOpen, setDisputeOpen] = useState(false);
  const [adjustOpen, setAdjustOpen] = useState(false);
  const [inspectRow, setInspectRow] = useState<RoomLeaderboardEntry | null>(null);

  const rows = leaderboard.filter((r) => r.roomId === activeRoom);
  const displayRows = (rows.length > 0 ? rows : leaderboard.filter((r) => r.roomId === 'RM-101'))
    .slice()
    .sort((a, b) => b.score - a.score || a.completionTime.localeCompare(b.completionTime));

  const [selectedStudentId, setSelectedStudentId] = useState(displayRows[0]?.studentId ?? 'SV-12084');
  const [scoreDelta, setScoreDelta] = useState(4);
  const [adjustReason, setAdjustReason] = useState('Q14 key verification adjustment');

  function handleAdjustSubmit(e: React.FormEvent) {
    e.preventDefault();
    adjustLeaderboardScore(selectedStudentId, scoreDelta, adjustReason);
    setAdjustOpen(false);
  }

  return (
    <AppShell breadcrumbCurrent="Results Review">
      {/* Privacy Guardrail Banner */}
      <div className="p-4 rounded-lg bg-warning/15 border border-warning/30 text-warning flex flex-wrap items-center justify-between gap-3">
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
            className="px-3.5 py-1.5 rounded-lg bg-light-surface-container-lowest dark:bg-dark-surface-container text-light-on-surface dark:text-dark-on-surface text-label-md border border-light-outline-variant dark:border-dark-outline-variant"
          >
            Return for Review
          </button>
          <button
            type="button"
            onClick={() => {
              setApproved(true);
              showToast('Results approved. Ready to publish.');
            }}
            className="px-3.5 py-1.5 rounded-lg bg-success text-on-success text-label-md"
          >
            {approved ? 'Approved ✓' : 'Approve Results'}
          </button>
          <button
            type="button"
            onClick={() => setPublishOpen(true)}
            className="px-3.5 py-1.5 rounded-lg bg-light-primary dark:bg-dark-primary text-light-on-primary dark:text-dark-on-primary text-label-md"
          >
            Publish Results
          </button>
        </div>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="font-headline text-headline-lg">Cash Flow Statement Battle — Results Review</h1>
          <p className="text-body-md text-light-on-surface-variant dark:text-dark-on-surface-variant">
            Accountancy Class 12 • 5 Rooms •{' '}
            {disputeResolved ? 'Q14 Dispute Resolved ✓' : '1 Reported Question Dispute (Q14)'}
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => setDisputeOpen(true)}
            className={`px-3.5 py-2 rounded-lg text-label-md border ${
              disputeResolved
                ? 'bg-success/15 border-success/30 text-success'
                : 'bg-warning/15 border-warning/30 text-warning'
            }`}
          >
            {disputeResolved ? 'Q14 Dispute Resolved' : 'Resolve Dispute (Q14)'}
          </button>
          <button
            type="button"
            onClick={() => navigate('/leaderboard-preview')}
            className="px-3.5 py-2 rounded-lg bg-light-surface-container-high dark:bg-dark-surface-container-high border border-light-outline-variant dark:border-dark-outline-variant text-label-md"
          >
            Leaderboard Preview
          </button>
          <button
            type="button"
            onClick={() => {
              setSelectedStudentId(displayRows[0]?.studentId ?? 'SV-12084');
              setAdjustOpen(true);
            }}
            className="px-3.5 py-2 rounded-lg bg-light-surface-container-high dark:bg-dark-surface-container-high border border-light-outline-variant dark:border-dark-outline-variant text-label-md"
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
      <div className="bg-light-surface-container-lowest dark:bg-dark-surface-container rounded-lg border border-light-outline-variant dark:border-dark-outline-variant overflow-x-auto">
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
            {displayRows.map((row, idx) => (
              <tr key={row.studentId}>
                <td className={`px-4 py-3 font-headline text-title-md ${idx === 0 ? 'text-gold' : ''}`}>
                  #{idx + 1}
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
                    onClick={() => setInspectRow(row)}
                    className="text-label-md text-light-primary dark:text-dark-primary hover:underline"
                  >
                    Inspect
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Dispute Resolution Modal */}
      <AnimatedModal open={disputeOpen} onClose={() => setDisputeOpen(false)} maxWidthClass="max-w-lg">
        <h2 className="font-headline text-headline-sm mb-1">Question Dispute Review — Q14</h2>
        <p className="text-body-sm text-light-on-surface-variant dark:text-dark-on-surface-variant mb-4">
          3 participants flagged an ambiguity in Q14 (AS-3 Proposed Dividend treatment).
        </p>
        <div className="p-3.5 rounded-lg bg-light-surface-container-low dark:bg-dark-surface-container-high border border-light-outline-variant dark:border-dark-outline-variant mb-4 text-body-sm">
          <p className="font-medium text-light-on-surface dark:text-dark-on-surface">
            Q14: Under revised AS-3 guidelines, Proposed Dividend of the previous year is shown as:
          </p>
          <p className="text-light-on-surface-variant dark:text-dark-on-surface-variant mt-1">
            Moderator Note: Both Option B (Financing Outflow) &amp; Option C (Contingent Liability note) were discussed
            in recent sample papers.
          </p>
        </div>
        <div className="flex flex-wrap justify-end gap-2 pt-3 border-t border-light-outline-variant dark:border-dark-outline-variant">
          <button
            type="button"
            onClick={() => {
              setDisputeResolved(true);
              setDisputeOpen(false);
              showToast('Q14 dispute dismissed. Original answer key retained.');
            }}
            className="px-4 py-2 rounded-lg bg-light-surface-container-high dark:bg-dark-surface-container-high text-label-md"
          >
            Keep Original Key
          </button>
          <button
            type="button"
            onClick={() => {
              grantRoomBonus(activeRoom, 4);
              setDisputeResolved(true);
              setDisputeOpen(false);
            }}
            className="px-4 py-2 rounded-lg bg-light-primary dark:bg-dark-primary text-light-on-primary dark:text-dark-on-primary text-label-md"
          >
            Grant +4 Bonus Marks
          </button>
        </div>
      </AnimatedModal>

      {/* Authorized Score Adjustment Modal */}
      <AnimatedModal open={adjustOpen} onClose={() => setAdjustOpen(false)} maxWidthClass="max-w-md">
        <h2 className="font-headline text-headline-sm mb-1">Authorized Score Adjustment</h2>
        <p className="text-body-sm text-light-on-surface-variant dark:text-dark-on-surface-variant mb-4">
          All manual score edits are recorded in the Admin Audit Log.
        </p>
        <form onSubmit={handleAdjustSubmit} className="flex flex-col gap-3">
          <div className="flex flex-col gap-1">
            <label className="text-label-md">Participant</label>
            <select
              value={selectedStudentId}
              onChange={(e) => setSelectedStudentId(e.target.value)}
              className="rounded-lg bg-light-surface-container-low dark:bg-dark-surface-container-high border border-light-outline-variant dark:border-dark-outline-variant px-3 py-2 text-body-sm"
            >
              {displayRows.map((r) => (
                <option key={r.studentId} value={r.studentId}>
                  {r.name} ({r.studentId}) — {r.score} pts
                </option>
              ))}
            </select>
          </div>
          <div className="flex flex-col gap-1">
            <label className="text-label-md">Score Delta (+/- points)</label>
            <input
              type="number"
              value={scoreDelta}
              onChange={(e) => setScoreDelta(Number(e.target.value))}
              className="rounded-lg bg-light-surface-container-low dark:bg-dark-surface-container-high border border-light-outline-variant dark:border-dark-outline-variant px-3 py-2 text-body-sm tabular-nums"
            />
          </div>
          <div className="flex flex-col gap-1">
            <label className="text-label-md">Audit Reason</label>
            <input
              type="text"
              required
              value={adjustReason}
              onChange={(e) => setAdjustReason(e.target.value)}
              className="rounded-lg bg-light-surface-container-low dark:bg-dark-surface-container-high border border-light-outline-variant dark:border-dark-outline-variant px-3 py-2 text-body-sm"
            />
          </div>
          <div className="flex justify-end gap-2 pt-3 border-t border-light-outline-variant dark:border-dark-outline-variant">
            <button
              type="button"
              onClick={() => setAdjustOpen(false)}
              className="px-4 py-2 rounded-lg bg-light-surface-container-high dark:bg-dark-surface-container-high text-label-md"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-4 py-2 rounded-lg bg-light-primary dark:bg-dark-primary text-light-on-primary dark:text-dark-on-primary text-label-md"
            >
              Apply Adjustment
            </button>
          </div>
        </form>
      </AnimatedModal>

      {/* Participant Audit Inspector Modal */}
      <AnimatedModal open={Boolean(inspectRow)} onClose={() => setInspectRow(null)} maxWidthClass="max-w-md">
        {inspectRow && (
          <>
            <h2 className="font-headline text-headline-sm mb-1">{inspectRow.name}</h2>
            <p className="font-mono text-label-sm text-light-on-surface-variant dark:text-dark-on-surface-variant mb-4">
              {inspectRow.studentId} • {inspectRow.roomId}
            </p>
            <div className="grid grid-cols-2 gap-3 tabular-nums mb-4">
              <div className="p-3 rounded-lg bg-light-surface-container-low dark:bg-dark-surface-container-high">
                <span className="text-label-sm text-light-on-surface-variant dark:text-dark-on-surface-variant block">
                  Final Score
                </span>
                <span className="font-headline text-headline-md text-light-primary dark:text-dark-primary">
                  {inspectRow.score} pts
                </span>
              </div>
              <div className="p-3 rounded-lg bg-light-surface-container-low dark:bg-dark-surface-container-high">
                <span className="text-label-sm text-light-on-surface-variant dark:text-dark-on-surface-variant block">
                  Completion Time
                </span>
                <span className="font-mono text-headline-md">{inspectRow.completionTime}</span>
              </div>
              <div className="p-3 rounded-lg bg-light-surface-container-low dark:bg-dark-surface-container-high">
                <span className="text-label-sm text-light-on-surface-variant dark:text-dark-on-surface-variant block">
                  Accuracy
                </span>
                <span className="font-headline text-headline-md text-success">{inspectRow.accuracy}%</span>
              </div>
              <div className="p-3 rounded-lg bg-light-surface-container-low dark:bg-dark-surface-container-high">
                <span className="text-label-sm text-light-on-surface-variant dark:text-dark-on-surface-variant block">
                  Breakdown
                </span>
                <span className="text-body-sm font-medium">
                  {inspectRow.correct}C / {inspectRow.incorrect}W / {inspectRow.unanswered}S
                </span>
              </div>
            </div>
            <div className="flex justify-end">
              <button
                type="button"
                onClick={() => setInspectRow(null)}
                className="px-4 py-2 rounded-lg bg-light-surface-container-high dark:bg-dark-surface-container-high text-label-md"
              >
                Close
              </button>
            </div>
          </>
        )}
      </AnimatedModal>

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
