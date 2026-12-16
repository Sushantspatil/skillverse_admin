import { useEffect, useState } from 'react';
import { AppShell } from '../components/AppShell';
import { Avatar } from '../components/Avatar';
import { AnimatedModal } from '../components/MotionPrimitives';
import { useConsole } from '../context/ConsoleContext';

export function LiveMonitoringPage() {
  const { rooms, participants, showToast } = useConsole();
  const liveRooms = rooms.filter((r) => r.format === 'Multi-Room');

  const [selectedRoomId, setSelectedRoomId] = useState(liveRooms[0]?.id ?? 'RM-101');
  const [contestState, setContestState] = useState<'LIVE' | 'PAUSED' | 'TERMINATED'>('LIVE');
  const [secondsLeft, setSecondsLeft] = useState(222); // 03:42
  const [dangerAction, setDangerAction] = useState<string | null>(null);

  useEffect(() => {
    if (contestState !== 'LIVE') return;
    const timer = window.setInterval(() => {
      setSecondsLeft((s) => (s > 0 ? s - 1 : 0));
    }, 1000);
    return () => window.clearInterval(timer);
  }, [contestState]);

  const mins = String(Math.floor(secondsLeft / 60)).padStart(2, '0');
  const secs = String(secondsLeft % 60).padStart(2, '0');

  const selectedRoom = liveRooms.find((r) => r.id === selectedRoomId) ?? liveRooms[0];
  const roomParticipants = participants.filter((p) => p.contestId === 'c-1');

  return (
    <AppShell breadcrumbCurrent="Live Monitoring">
      {/* Active Contest Header & Controls */}
      <section className="bg-light-surface-container-lowest dark:bg-dark-surface-container rounded-md border border-light-outline-variant dark:border-dark-outline-variant p-5 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2.5">
            <span
              className={`px-2.5 py-0.5 rounded-full text-label-sm font-semibold ${
                contestState === 'LIVE'
                  ? 'bg-success/15 text-success'
                  : contestState === 'PAUSED'
                    ? 'bg-warning/15 text-warning'
                    : 'bg-light-error-container dark:bg-dark-error-container text-light-on-error-container dark:text-dark-on-error-container'
              }`}
            >
              {contestState === 'LIVE' ? 'LIVE NOW' : contestState}
            </span>
            <span className="font-mono text-mono-md text-light-on-surface-variant dark:text-dark-on-surface-variant">
              SV-26-ACC84
            </span>
          </div>
          <h1 className="font-headline text-headline-lg mt-1">Partnership Deeds &amp; Goodwill Valuation Battle</h1>
          <p className="text-body-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
            Accountancy • Class 12 • Synchronized Auto-Advance
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => {
              setContestState('LIVE');
              showToast('Contest started across all 5 battle rooms.');
            }}
            className="px-3 py-2 rounded bg-success text-on-success text-label-md"
          >
            Start Contest
          </button>
          <button
            type="button"
            onClick={() => {
              setContestState('PAUSED');
              showToast('Contest timer paused.');
            }}
            className="px-3 py-2 rounded bg-warning text-on-warning text-label-md"
          >
            Pause Contest
          </button>
          <button
            type="button"
            onClick={() => {
              setContestState('LIVE');
              showToast('Contest resumed.');
            }}
            className="px-3 py-2 rounded bg-light-surface-container-high dark:bg-dark-surface-container-high border border-light-outline-variant dark:border-dark-outline-variant text-label-md"
          >
            Resume
          </button>
          <button
            type="button"
            onClick={() => setDangerAction('Terminate Contest')}
            className="px-3 py-2 rounded bg-light-error dark:bg-dark-error text-light-on-error dark:text-dark-on-error text-label-md"
          >
            Terminate Contest
          </button>
          <button
            type="button"
            onClick={() => setDangerAction('Cancel Contest')}
            className="px-3 py-2 rounded border border-light-error dark:border-dark-error text-light-error dark:text-dark-error text-label-md"
          >
            Cancel Contest
          </button>
        </div>
      </section>

      {/* Real-Time Telemetry Strip */}
      <section className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-gutter-md tabular-nums">
        <div className="bg-light-surface-container-lowest dark:bg-dark-surface-container rounded-md border border-light-outline-variant dark:border-dark-outline-variant p-4">
          <span className="text-label-sm text-light-on-surface-variant dark:text-dark-on-surface-variant block">
            Total Rooms
          </span>
          <span className="font-headline text-headline-lg">5</span>
        </div>
        <div className="bg-light-surface-container-lowest dark:bg-dark-surface-container rounded-md border border-light-outline-variant dark:border-dark-outline-variant p-4">
          <span className="text-label-sm text-light-on-surface-variant dark:text-dark-on-surface-variant block">
            Active Participants
          </span>
          <span className="font-headline text-headline-lg text-success">48</span>
        </div>
        <div className="bg-light-surface-container-lowest dark:bg-dark-surface-container rounded-md border border-light-outline-variant dark:border-dark-outline-variant p-4">
          <span className="text-label-sm text-light-on-surface-variant dark:text-dark-on-surface-variant block">
            Disconnected
          </span>
          <span className="font-headline text-headline-lg text-light-error dark:text-dark-error">2</span>
        </div>
        <div className="bg-light-surface-container-lowest dark:bg-dark-surface-container rounded-md border border-light-outline-variant dark:border-dark-outline-variant p-4">
          <span className="text-label-sm text-light-on-surface-variant dark:text-dark-on-surface-variant block">
            Current Question
          </span>
          <span className="font-headline text-headline-lg">Q12 / 20</span>
        </div>
        <div className="bg-light-surface-container-lowest dark:bg-dark-surface-container rounded-md border border-light-outline-variant dark:border-dark-outline-variant p-4">
          <span className="text-label-sm text-light-on-surface-variant dark:text-dark-on-surface-variant block">
            Contest Timer
          </span>
          <span className="font-headline text-headline-lg font-mono text-light-primary dark:text-dark-primary">
            {mins}:{secs}
          </span>
        </div>
        <div className="bg-light-surface-container-lowest dark:bg-dark-surface-container rounded-md border border-light-outline-variant dark:border-dark-outline-variant p-4">
          <span className="text-label-sm text-light-on-surface-variant dark:text-dark-on-surface-variant block">
            Contest Progress
          </span>
          <span className="font-headline text-headline-lg">60%</span>
          <div className="w-full h-1.5 rounded-full bg-light-surface-container-high dark:bg-dark-surface-container-high mt-1 overflow-hidden">
            <div className="h-full bg-light-primary dark:bg-dark-primary w-[60%]" />
          </div>
        </div>
      </section>

      {/* Room Cards + Selected Room Participant Inspector */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-lg">
        <div className="lg:col-span-4 flex flex-col gap-3">
          <h2 className="font-headline text-headline-sm">Battle Rooms (Select to Inspect)</h2>
          {liveRooms.slice(0, 3).map((room) => {
            const selected = room.id === selectedRoomId;
            return (
              <button
                key={room.id}
                type="button"
                onClick={() => setSelectedRoomId(room.id)}
                className={
                  selected
                    ? 'p-4 rounded-md border-2 border-light-primary dark:border-dark-primary bg-light-primary/10 dark:bg-dark-primary/10 text-left flex items-center justify-between'
                    : 'p-4 rounded-md border border-light-outline-variant dark:border-dark-outline-variant bg-light-surface-container-lowest dark:bg-dark-surface-container text-left flex items-center justify-between'
                }
              >
                <div>
                  <p className="text-title-md">{room.name}</p>
                  <p className="font-mono text-label-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
                    {room.id} • {room.online}/{room.capacity} Online
                  </p>
                </div>
                {selected ? (
                  <span className="text-label-sm px-2 py-0.5 rounded-full bg-success/15 text-success">Selected</span>
                ) : room.online < room.capacity ? (
                  <span className="text-label-sm px-2 py-0.5 rounded-full bg-warning/15 text-warning">
                    {room.capacity - room.online} Dropped
                  </span>
                ) : (
                  <span className="text-label-sm px-2 py-0.5 rounded-full bg-success/15 text-success">Healthy</span>
                )}
              </button>
            );
          })}
        </div>

        {/* Selected Room Inspector */}
        <section className="lg:col-span-8 bg-light-surface-container-lowest dark:bg-dark-surface-container rounded-md border border-light-outline-variant dark:border-dark-outline-variant overflow-hidden">
          <header className="p-4 border-b border-light-outline-variant dark:border-dark-outline-variant flex items-center justify-between">
            <div>
              <h2 className="font-headline text-headline-sm">{selectedRoom?.name} — Live Participants</h2>
              <p className="text-body-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
                Real-time answer submission &amp; connection telemetry for Q12
              </p>
            </div>
            <span className="font-mono text-label-md text-light-primary dark:text-dark-primary">
              {selectedRoom?.id}
            </span>
          </header>
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-light-surface-container-low dark:bg-dark-surface-container-high border-b border-light-outline-variant dark:border-dark-outline-variant text-label-md text-light-on-surface-variant dark:text-dark-on-surface-variant">
                  <th className="px-4 py-2.5">Participant</th>
                  <th className="px-4 py-2.5">Connection</th>
                  <th className="px-4 py-2.5">Q12 Answer</th>
                  <th className="px-4 py-2.5">Score</th>
                  <th className="px-4 py-2.5">Correct / Wrong</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-light-outline-variant dark:divide-dark-outline-variant tabular-nums text-body-sm">
                {roomParticipants.slice(0, 5).map((p) => (
                  <tr key={p.id}>
                    <td className="px-4 py-3 flex items-center gap-2.5">
                      <Avatar src={p.avatarUrl} name={p.name} className="w-7 h-7 rounded-full" />
                      <span className="font-medium">{p.name}</span>
                    </td>
                    <td className="px-4 py-3">
                      <span
                        className={
                          p.connectionStatus === 'Online' ? 'text-success' : 'text-light-error dark:text-dark-error'
                        }
                      >
                        {p.connectionStatus}
                      </span>
                    </td>
                    <td className="px-4 py-3">
                      {p.qAnswerStatus?.startsWith('Submitted') ? (
                        <span className="px-2 py-0.5 rounded bg-success/15 text-success text-label-sm">
                          {p.qAnswerStatus}
                        </span>
                      ) : p.qAnswerStatus?.startsWith('Answering') ? (
                        <span className="px-2 py-0.5 rounded bg-warning/15 text-warning text-label-sm">
                          {p.qAnswerStatus}
                        </span>
                      ) : (
                        <span className="text-light-on-surface-variant dark:text-dark-on-surface-variant">
                          {p.qAnswerStatus}
                        </span>
                      )}
                    </td>
                    <td className="px-4 py-3 font-semibold">{p.score ?? 0}</td>
                    <td className="px-4 py-3">
                      {p.correct ?? 0} / {p.wrong ?? 0}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      </div>

      {/* Dangerous Action Confirmation Modal */}
      <AnimatedModal open={Boolean(dangerAction)} onClose={() => setDangerAction(null)} role="alertdialog">
        <h2 className="font-headline text-headline-sm text-light-error dark:text-dark-error">{dangerAction}?</h2>
        <p className="text-body-sm text-light-on-surface-variant dark:text-dark-on-surface-variant mt-2">
          This is an irreversible live action. All 5 battle rooms will be halted immediately and current scores will
          be frozen for review.
        </p>
        <div className="flex justify-end gap-2 mt-5 pt-4 border-t border-light-outline-variant dark:border-dark-outline-variant">
          <button
            type="button"
            onClick={() => setDangerAction(null)}
            className="px-4 py-2 rounded-lg bg-light-surface-container-high dark:bg-dark-surface-container-high text-label-md"
          >
            Keep Running
          </button>
          <button
            type="button"
            onClick={() => {
              setContestState('TERMINATED');
              showToast(`${dangerAction} executed. Scores frozen for review.`);
              setDangerAction(null);
            }}
            className="px-4 py-2 rounded-lg bg-light-error dark:bg-dark-error text-light-on-error dark:text-dark-on-error text-label-md"
          >
            Confirm Action
          </button>
        </div>
      </AnimatedModal>
    </AppShell>
  );
}
