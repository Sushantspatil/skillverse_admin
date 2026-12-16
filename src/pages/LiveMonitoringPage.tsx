import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { AppShell } from '../components/AppShell';
import { Avatar } from '../components/Avatar';
import { AnimatedModal, EASE_SMOOTH } from '../components/MotionPrimitives';
import { QrCodeSvg } from '../components/QrCodeSvg';
import { useConsole } from '../context/ConsoleContext';

export function LiveMonitoringPage() {
  const { rooms, participants, questionSets, showToast } = useConsole();
  const liveRooms = rooms.filter((r) => r.format === 'Multi-Room');

  const [viewMode, setViewMode] = useState<'live' | 'lobby'>('live');
  const [selectedRoomId, setSelectedRoomId] = useState(liveRooms[0]?.id ?? 'RM-101');
  const [contestState, setContestState] = useState<'WAITING' | 'LIVE' | 'PAUSED' | 'TERMINATED'>('LIVE');
  const [secondsLeft, setSecondsLeft] = useState(222); // 03:42
  const [qSecondsLeft, setQSecondsLeft] = useState(18);
  const [dangerAction, setDangerAction] = useState<string | null>(null);

  useEffect(() => {
    if (contestState !== 'LIVE' || viewMode !== 'live') return;
    const timer = window.setInterval(() => {
      setSecondsLeft((s) => (s > 0 ? s - 1 : 0));
      setQSecondsLeft((q) => (q > 1 ? q - 1 : 30));
    }, 1000);
    return () => window.clearInterval(timer);
  }, [contestState, viewMode]);

  const mins = String(Math.floor(secondsLeft / 60)).padStart(2, '0');
  const secs = String(secondsLeft % 60).padStart(2, '0');

  const selectedRoom = liveRooms.find((r) => r.id === selectedRoomId) ?? liveRooms[0];
  const roomParticipants = participants.filter((p) => p.contestId === 'c-1');
  const activeQuestion = questionSets[0]?.questions[1] ?? questionSets[0]?.questions[0];

  function handleStartFromLobby() {
    setContestState('LIVE');
    setViewMode('live');
    showToast('Contest started! Synchronized questions pushed to all 5 Battle Rooms.');
  }

  return (
    <AppShell breadcrumbCurrent="Live Monitoring">
      {/* Active Contest Header & Controls */}
      <section className="bg-light-surface-container-lowest dark:bg-dark-surface-container rounded-lg border border-light-outline-variant dark:border-dark-outline-variant p-5 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        <div>
          <div className="flex flex-wrap items-center gap-2.5">
            <span
              className={`px-2.5 py-0.5 rounded-full text-label-sm font-semibold ${
                viewMode === 'lobby' || contestState === 'WAITING'
                  ? 'bg-info/15 text-info'
                  : contestState === 'LIVE'
                    ? 'bg-success/15 text-success'
                    : contestState === 'PAUSED'
                      ? 'bg-warning/15 text-warning'
                      : 'bg-light-error-container dark:bg-dark-error-container text-light-on-error-container dark:text-dark-on-error-container'
              }`}
            >
              {viewMode === 'lobby' ? 'WAITING LOBBY' : contestState === 'LIVE' ? 'LIVE NOW' : contestState}
            </span>
            <span className="font-mono text-mono-md text-light-on-surface-variant dark:text-dark-on-surface-variant">
              SV-26-ACC84
            </span>
          </div>
          <h1 className="font-headline text-headline-lg mt-1">Partnership Deeds &amp; Goodwill Valuation Battle</h1>
          <p className="text-body-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
            Accountancy • Class 12 • Server-Controlled Synchronized Progression • Reconnect Allowed (No Extra Time)
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {/* Lobby / Live Mode Switcher */}
          <div className="inline-flex rounded-lg bg-light-surface-container-high dark:bg-dark-surface-container-high p-1 border border-light-outline-variant dark:border-dark-outline-variant mr-1">
            <button
              type="button"
              onClick={() => setViewMode('lobby')}
              className={
                viewMode === 'lobby'
                  ? 'px-3 py-1.5 rounded-md text-label-md bg-light-primary dark:bg-dark-primary text-light-on-primary dark:text-dark-on-primary'
                  : 'px-3 py-1.5 rounded-md text-label-md text-light-on-surface-variant dark:text-dark-on-surface-variant'
              }
            >
              Waiting Lobby
            </button>
            <button
              type="button"
              onClick={() => setViewMode('live')}
              className={
                viewMode === 'live'
                  ? 'px-3 py-1.5 rounded-md text-label-md bg-light-primary dark:bg-dark-primary text-light-on-primary dark:text-dark-on-primary'
                  : 'px-3 py-1.5 rounded-md text-label-md text-light-on-surface-variant dark:text-dark-on-surface-variant'
              }
            >
              Live Battle
            </button>
          </div>

          <button
            type="button"
            onClick={handleStartFromLobby}
            className="px-3 py-2 rounded-lg bg-success text-on-success text-label-md"
          >
            Start Contest
          </button>
          <button
            type="button"
            onClick={() => {
              setContestState('PAUSED');
              showToast('Contest timer paused.');
            }}
            className="px-3 py-2 rounded-lg bg-warning text-on-warning text-label-md"
          >
            Pause
          </button>
          <button
            type="button"
            onClick={() => {
              setContestState('LIVE');
              showToast('Contest resumed.');
            }}
            className="px-3 py-2 rounded-lg bg-light-surface-container-high dark:bg-dark-surface-container-high border border-light-outline-variant dark:border-dark-outline-variant text-label-md"
          >
            Resume
          </button>
          <button
            type="button"
            onClick={() => setDangerAction('Terminate Contest')}
            className="px-3 py-2 rounded-lg bg-light-error dark:bg-dark-error text-light-on-error dark:text-dark-on-error text-label-md"
          >
            Terminate
          </button>
        </div>
      </section>

      <AnimatePresence mode="wait">
        {viewMode === 'lobby' ? (
          /* WAITING LOBBY VIEW */
          <motion.div
            key="lobby"
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.2, ease: EASE_SMOOTH }}
            className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-lg"
          >
            <section className="lg:col-span-4 bg-light-surface-container-lowest dark:bg-dark-surface-container rounded-lg border border-light-outline-variant dark:border-dark-outline-variant p-5 flex flex-col gap-4">
              <div className="flex items-center justify-between">
                <h2 className="font-headline text-headline-sm">Lobby Entry &amp; QR</h2>
                <span className="px-2.5 py-0.5 rounded-full text-label-sm bg-info/15 text-info">Open</span>
              </div>
              <div className="p-4 rounded-lg bg-light-surface-container-low dark:bg-dark-surface-container-high flex flex-col items-center gap-3 text-center">
                <div className="p-3 rounded-lg bg-white text-black">
                  <QrCodeSvg size={112} />
                </div>
                <div>
                  <p className="text-label-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
                    Room Joining Code
                  </p>
                  <p className="font-mono text-headline-sm text-light-primary dark:text-dark-primary">
                    SV-26-ACC84
                  </p>
                </div>
              </div>
              <div className="grid grid-cols-2 gap-3 tabular-nums">
                <div className="p-3 rounded-lg bg-light-surface-container-low dark:bg-dark-surface-container-high">
                  <span className="text-label-sm text-light-on-surface-variant dark:text-dark-on-surface-variant block">
                    Joined Lobby
                  </span>
                  <span className="font-headline text-headline-md text-success">48 / 50</span>
                </div>
                <div className="p-3 rounded-lg bg-light-surface-container-low dark:bg-dark-surface-container-high">
                  <span className="text-label-sm text-light-on-surface-variant dark:text-dark-on-surface-variant block">
                    Rooms Ready
                  </span>
                  <span className="font-headline text-headline-md">5 / 5</span>
                </div>
              </div>
              <button
                type="button"
                onClick={handleStartFromLobby}
                className="w-full py-2.5 rounded-lg bg-light-primary dark:bg-dark-primary text-light-on-primary dark:text-dark-on-primary text-label-lg"
              >
                Start Contest for All Rooms
              </button>
            </section>

            <section className="lg:col-span-8 bg-light-surface-container-lowest dark:bg-dark-surface-container rounded-lg border border-light-outline-variant dark:border-dark-outline-variant overflow-hidden">
              <header className="p-4 border-b border-light-outline-variant dark:border-dark-outline-variant flex items-center justify-between">
                <div>
                  <h2 className="font-headline text-headline-sm">Waiting Lobby — Joined Participants</h2>
                  <p className="text-body-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
                    Students validated via Login, Eligibility &amp; Room Capacity check
                  </p>
                </div>
                <span className="text-label-md text-success tabular-nums">48 Ready</span>
              </header>
              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse text-body-sm tabular-nums">
                  <thead>
                    <tr className="bg-light-surface-container-low dark:bg-dark-surface-container-high border-b border-light-outline-variant dark:border-dark-outline-variant text-label-md text-light-on-surface-variant dark:text-dark-on-surface-variant">
                      <th className="px-4 py-2.5">Student</th>
                      <th className="px-4 py-2.5">Student ID</th>
                      <th className="px-4 py-2.5">Assigned Room</th>
                      <th className="px-4 py-2.5">Lobby Status</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-light-outline-variant dark:divide-dark-outline-variant">
                    {roomParticipants.map((p) => (
                      <tr key={p.id}>
                        <td className="px-4 py-3 flex items-center gap-2.5">
                          <Avatar src={p.avatarUrl} name={p.name} className="w-7 h-7 rounded-full" />
                          <span className="font-medium">{p.name}</span>
                        </td>
                        <td className="px-4 py-3 font-mono">{p.studentId}</td>
                        <td className="px-4 py-3 font-mono">{p.roomId}</td>
                        <td className="px-4 py-3">
                          <span className="px-2 py-0.5 rounded-full bg-success/15 text-success text-label-sm">
                            Ready in Lobby
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </section>
          </motion.div>
        ) : (
          /* LIVE BATTLE VIEW */
          <motion.div
            key="live"
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.2, ease: EASE_SMOOTH }}
            className="flex flex-col gap-gutter-lg"
          >
            {/* Real-Time Telemetry Strip */}
            <section className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-gutter-md tabular-nums">
              <div className="bg-light-surface-container-lowest dark:bg-dark-surface-container rounded-lg border border-light-outline-variant dark:border-dark-outline-variant p-4">
                <span className="text-label-sm text-light-on-surface-variant dark:text-dark-on-surface-variant block">
                  Total Rooms
                </span>
                <span className="font-headline text-headline-lg">5</span>
              </div>
              <div className="bg-light-surface-container-lowest dark:bg-dark-surface-container rounded-lg border border-light-outline-variant dark:border-dark-outline-variant p-4">
                <span className="text-label-sm text-light-on-surface-variant dark:text-dark-on-surface-variant block">
                  Active Participants
                </span>
                <span className="font-headline text-headline-lg text-success">48</span>
              </div>
              <div className="bg-light-surface-container-lowest dark:bg-dark-surface-container rounded-lg border border-light-outline-variant dark:border-dark-outline-variant p-4">
                <span className="text-label-sm text-light-on-surface-variant dark:text-dark-on-surface-variant block">
                  Reconnecting
                </span>
                <span className="font-headline text-headline-lg text-warning">2</span>
              </div>
              <div className="bg-light-surface-container-lowest dark:bg-dark-surface-container rounded-lg border border-light-outline-variant dark:border-dark-outline-variant p-4">
                <span className="text-label-sm text-light-on-surface-variant dark:text-dark-on-surface-variant block">
                  Current Question
                </span>
                <span className="font-headline text-headline-lg">Q12 / 20</span>
              </div>
              <div className="bg-light-surface-container-lowest dark:bg-dark-surface-container rounded-lg border border-light-outline-variant dark:border-dark-outline-variant p-4">
                <span className="text-label-sm text-light-on-surface-variant dark:text-dark-on-surface-variant block">
                  Contest Timer
                </span>
                <span className="font-headline text-headline-lg font-mono text-light-primary dark:text-dark-primary">
                  {mins}:{secs}
                </span>
              </div>
              <div className="bg-light-surface-container-lowest dark:bg-dark-surface-container rounded-lg border border-light-outline-variant dark:border-dark-outline-variant p-4">
                <span className="text-label-sm text-light-on-surface-variant dark:text-dark-on-surface-variant block">
                  Contest Progress
                </span>
                <span className="font-headline text-headline-lg">60%</span>
                <div className="w-full h-1.5 rounded-full bg-light-surface-container-high dark:bg-dark-surface-container-high mt-1 overflow-hidden">
                  <div className="h-full bg-light-primary dark:bg-dark-primary w-[60%]" />
                </div>
              </div>
            </section>

            {/* Active Synchronized Question Banner */}
            {activeQuestion && (
              <section className="bg-light-surface-container-lowest dark:bg-dark-surface-container rounded-lg border border-light-primary/30 dark:border-dark-primary/30 p-4 flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div className="flex flex-col gap-1">
                  <div className="flex items-center gap-2">
                    <span className="px-2 py-0.5 rounded bg-light-primary/15 dark:bg-dark-primary/15 text-light-primary dark:text-dark-primary font-mono text-label-sm">
                      LIVE Q12
                    </span>
                    <span className="text-label-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
                      Synchronized across all 5 rooms • 39 / 48 answered
                    </span>
                  </div>
                  <p className="text-body-md font-medium text-light-on-surface dark:text-dark-on-surface">
                    {activeQuestion.prompt}
                  </p>
                </div>
                <div className="flex items-center gap-3 shrink-0 tabular-nums">
                  <div className="px-3 py-1.5 rounded-lg bg-light-surface-container-low dark:bg-dark-surface-container-high border border-light-outline-variant dark:border-dark-outline-variant text-center">
                    <span className="text-[10px] text-light-on-surface-variant dark:text-dark-on-surface-variant block">
                      Q Timer
                    </span>
                    <span className="font-mono text-title-md text-light-primary dark:text-dark-primary">
                      00:{String(qSecondsLeft).padStart(2, '0')}
                    </span>
                  </div>
                </div>
              </section>
            )}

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
                          ? 'p-4 rounded-lg border-2 border-light-primary dark:border-dark-primary bg-light-primary/10 dark:bg-dark-primary/10 text-left flex items-center justify-between'
                          : 'p-4 rounded-lg border border-light-outline-variant dark:border-dark-outline-variant bg-light-surface-container-lowest dark:bg-dark-surface-container text-left flex items-center justify-between'
                      }
                    >
                      <div>
                        <p className="text-title-md">{room.name}</p>
                        <p className="font-mono text-label-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
                          {room.id} • {room.online}/{room.capacity} Online
                        </p>
                      </div>
                      {selected ? (
                        <span className="text-label-sm px-2 py-0.5 rounded-full bg-success/15 text-success">
                          Selected
                        </span>
                      ) : room.online < room.capacity ? (
                        <span className="text-label-sm px-2 py-0.5 rounded-full bg-warning/15 text-warning">
                          {room.capacity - room.online} Reconnecting
                        </span>
                      ) : (
                        <span className="text-label-sm px-2 py-0.5 rounded-full bg-success/15 text-success">
                          Healthy
                        </span>
                      )}
                    </button>
                  );
                })}
              </div>

              {/* Selected Room Inspector */}
              <section className="lg:col-span-8 bg-light-surface-container-lowest dark:bg-dark-surface-container rounded-lg border border-light-outline-variant dark:border-dark-outline-variant overflow-hidden">
                <header className="p-4 border-b border-light-outline-variant dark:border-dark-outline-variant flex items-center justify-between">
                  <div>
                    <h2 className="font-headline text-headline-sm">{selectedRoom?.name} — Live Participants</h2>
                    <p className="text-body-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
                      Real-time answer submission &amp; synced reconnect telemetry for Q12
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
                            <span className={p.connectionStatus === 'Online' ? 'text-success' : 'text-warning'}>
                              {p.connectionStatus === 'Online' ? 'Online' : 'Reconnecting'}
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
                              <span className="text-info text-label-sm">Synced • Awaiting Reconnect</span>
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
          </motion.div>
        )}
      </AnimatePresence>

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
