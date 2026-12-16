import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { AppShell } from '../components/AppShell';
import { FlutterBannerPreview } from '../components/FlutterBannerPreview';
import { EASE_SMOOTH } from '../components/MotionPrimitives';
import { QrCodeSvg } from '../components/QrCodeSvg';
import { useConsole } from '../context/ConsoleContext';
import { CONTEST_BANNER_URL } from '../data/mockData';
import type { BattleType, Contest } from '../types';

const STEPS = [
  { num: 1, label: 'Basic Info' },
  { num: 2, label: 'Battle Config' },
  { num: 3, label: 'Questions' },
  { num: 4, label: 'Schedule' },
  { num: 5, label: 'Scoring' },
  { num: 6, label: 'Review' },
];

export function CreateContestPage() {
  const { addContest, questionSets, showToast } = useConsole();
  const [step, setStep] = useState(1);

  // Form State
  const [title, setTitle] = useState('Partnership Deeds & Goodwill Valuation Battle');
  const [subject, setSubject] = useState('Accountancy (Class 12)');
  const [topic, setTopic] = useState('Accounting for Partnership Firms');
  const [description, setDescription] = useState(
    'Timed Commerce Battle covering profit-sharing ratios, super profit goodwill, and journal adjustments.',
  );
  const [visibility, setVisibility] = useState<'Public' | 'Invite Only'>('Public');
  const [instructions, setInstructions] = useState(
    'No re-entry allowed once disconnected. Calculators permitted. 30 seconds per question.',
  );

  const [battleMode, setBattleMode] = useState<'1v1' | 'multiplayer'>('multiplayer');
  const [roomCapacity, setRoomCapacity] = useState('50 Participants (Multi-Room Supported)');
  const [format50, setFormat50] = useState<'single' | 'multi'>('multi');
  const [allocation, setAllocation] = useState('Auto-Balance by Registration Time');
  const [maxParticipants, setMaxParticipants] = useState(50);

  const [questionSet, setQuestionSet] = useState(
    questionSets[0]?.title ?? 'CBSE Class 12 Accountancy — Partnership Set B',
  );
  const [questionsCount, setQuestionsCount] = useState(20);
  const [secondsPerQ, setSecondsPerQ] = useState(30);
  const [progressionMode, setProgressionMode] = useState<'Synchronized Auto-Advance' | 'Self-Paced within Contest Timer'>(
    'Synchronized Auto-Advance',
  );

  const [regOpen, setRegOpen] = useState('2026-12-17T09:00');
  const [regClose, setRegClose] = useState('2026-12-18T15:45');
  const [contestDateTime, setContestDateTime] = useState('2026-12-18T16:00');
  const [startMode, setStartMode] = useState('Manual Admin Start (Recommended)');
  const [maxRegLimit, setMaxRegLimit] = useState(50);

  const [correctPts, setCorrectPts] = useState(4);
  const [incorrectPts, setIncorrectPts] = useState(-1);
  const [unansweredPts, setUnansweredPts] = useState(0);
  const [tieBreaker, setTieBreaker] = useState<'Fastest Completion Time' | 'Fewer Incorrect Answers'>(
    'Fastest Completion Time',
  );

  const [publishedCode, setPublishedCode] = useState<string | null>(null);

  const totalSeconds = questionsCount * secondsPerQ;
  const totalMins = Math.floor(totalSeconds / 60);
  const remSecs = totalSeconds % 60;
  const durationLabel = `${totalMins} mins ${String(remSecs).padStart(2, '0')} secs`;

  function handleSave(isDraft: boolean) {
    const code = `SV-26-${subject.slice(0, 3).toUpperCase()}${Math.floor(10 + Math.random() * 89)}`;
    const parsedSubject = subject.split(' (')[0];
    const contestType: BattleType =
      battleMode === '1v1'
        ? '1v1 PvP'
        : format50 === 'single'
          ? '50P Single Room'
          : '50P Multi-Room (5x10)';

    const newContest: Contest = {
      id: `c-${Date.now()}`,
      code,
      title,
      subject: parsedSubject,
      classLevel: subject.includes('11') ? 'Class 11' : 'Class 12',
      topic,
      description,
      instructions,
      visibility,
      dateTime: contestDateTime.replace('T', ' ') + ' IST',
      type: contestType,
      registered: 0,
      capacity: maxParticipants,
      status: isDraft ? 'Draft' : 'Registration Open',
      questionsCount,
      secondsPerQuestion: secondsPerQ,
      progressionMode,
      scoring: {
        correct: correctPts,
        incorrect: incorrectPts,
        unanswered: unansweredPts,
        tieBreaker,
      },
      rewards: {
        first: '500 XP • 250 Coins • 15 Gems',
        second: '350 XP • 150 Coins • 10 Gems',
        third: '200 XP • 100 Coins • 5 Gems',
        badge: 'Gold Ledger Badge',
      },
      roomsCount: format50 === 'multi' ? 5 : 1,
      bannerUrl: CONTEST_BANNER_URL,
    };

    addContest(newContest);
    if (isDraft) {
      showToast(`Contest saved as Draft (${code})`);
    } else {
      setPublishedCode(code);
      showToast(`Contest ${code} published successfully!`);
    }
  }

  return (
    <AppShell breadcrumbCurrent="Create Contest" maxWidthClass="max-w-5xl">
      <div>
        <h1 className="font-headline text-headline-lg text-light-on-surface dark:text-dark-on-surface">
          Create Contest — Multi-Step Wizard
        </h1>
        <p className="text-body-md text-light-on-surface-variant dark:text-dark-on-surface-variant mt-0.5">
          Configure battle rooms, question sets, registration windows, and rank rewards.
        </p>
      </div>

      {/* Visible 6-Step Progress Indicator */}
      <nav
        aria-label="Wizard Progress"
        className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-2 bg-light-surface-container-lowest dark:bg-dark-surface-container p-3 rounded-md border border-light-outline-variant dark:border-dark-outline-variant"
      >
        {STEPS.map((s) => {
          const active = step === s.num;
          return (
            <button
              key={s.num}
              type="button"
              onClick={() => setStep(s.num)}
              className={
                active
                  ? 'flex items-center gap-2 px-3 py-2 rounded text-left bg-light-primary/15 dark:bg-dark-primary/15 text-light-primary dark:text-dark-primary border border-light-primary/30 dark:border-dark-primary/30'
                  : 'flex items-center gap-2 px-3 py-2 rounded text-left text-light-on-surface-variant dark:text-dark-on-surface-variant hover:bg-light-surface-container dark:hover:bg-dark-surface-container-high'
              }
            >
              <span
                className={
                  active
                    ? 'w-6 h-6 rounded-full bg-light-primary dark:bg-dark-primary text-light-on-primary dark:text-dark-on-primary text-label-sm flex items-center justify-center shrink-0'
                    : 'w-6 h-6 rounded-full bg-light-surface-container-high dark:bg-dark-surface-container-highest text-label-sm flex items-center justify-center shrink-0'
                }
              >
                {s.num}
              </span>
              <span className="text-label-md">{s.label}</span>
            </button>
          );
        })}
      </nav>

      {/* STEP 1: Basic Information */}
      <AnimatePresence mode="wait">
        {step === 1 && (
          <motion.section
            key="step-1"
            initial={{ opacity: 0, x: 14 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -14 }}
            transition={{ duration: 0.2, ease: EASE_SMOOTH }}
            className="bg-light-surface-container-lowest dark:bg-dark-surface-container rounded-lg border border-light-outline-variant dark:border-dark-outline-variant p-6 flex flex-col gap-gutter-md"
          >
          <h2 className="font-headline text-headline-md text-light-on-surface dark:text-dark-on-surface">
            Step 1 — Basic Information
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-gutter-md">
            <div className="md:col-span-2 flex flex-col gap-1.5">
              <label className="text-label-md">Contest Title</label>
              <input
                type="text"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                className="rounded bg-light-surface-container-low dark:bg-dark-surface-container-high border border-light-outline-variant dark:border-dark-outline-variant px-3.5 py-2.5 text-body-md"
              />
            </div>
            <div className="flex flex-col gap-1.5">
              <label className="text-label-md">Subject</label>
              <select
                value={subject}
                onChange={(e) => setSubject(e.target.value)}
                className="rounded bg-light-surface-container-low dark:bg-dark-surface-container-high border border-light-outline-variant dark:border-dark-outline-variant px-3.5 py-2.5 text-body-md"
              >
                <option>Accountancy (Class 12)</option>
                <option>Economics (Class 12)</option>
                <option>Business Studies (Class 11)</option>
              </select>
            </div>
            <div className="flex flex-col gap-1.5">
              <label className="text-label-md">Topic</label>
              <input
                type="text"
                value={topic}
                onChange={(e) => setTopic(e.target.value)}
                className="rounded bg-light-surface-container-low dark:bg-dark-surface-container-high border border-light-outline-variant dark:border-dark-outline-variant px-3.5 py-2.5 text-body-md"
              />
            </div>
            <div className="md:col-span-2 flex flex-col gap-1.5">
              <label className="text-label-md">Description</label>
              <textarea
                rows={2}
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                className="rounded bg-light-surface-container-low dark:bg-dark-surface-container-high border border-light-outline-variant dark:border-dark-outline-variant px-3.5 py-2 text-body-md"
              />
            </div>
            <div className="flex flex-col gap-1.5">
              <label className="text-label-md">Banner Image Upload</label>
              <div className="p-4 rounded border border-dashed border-light-outline dark:border-dark-outline bg-light-surface-container-low dark:bg-dark-surface-container-high flex items-center gap-3">
                <img
                  src={CONTEST_BANNER_URL}
                  alt="Uploaded contest banner"
                  className="w-16 h-10 rounded object-cover"
                />
                <div>
                  <p className="text-label-md">contest_banner_accountancy.jpg</p>
                  <p className="text-body-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
                    16:9 recommended • Replace
                  </p>
                </div>
              </div>
            </div>
            <div className="flex flex-col gap-1.5">
              <label className="text-label-md">Contest Visibility</label>
              <select
                value={visibility}
                onChange={(e) => setVisibility(e.target.value as 'Public' | 'Invite Only')}
                className="rounded bg-light-surface-container-low dark:bg-dark-surface-container-high border border-light-outline-variant dark:border-dark-outline-variant px-3.5 py-2.5 text-body-md"
              >
                <option value="Public">Public — All Class 12 Commerce Students</option>
                <option value="Invite Only">Invite Only (Room / Joining Code)</option>
              </select>
            </div>
            <div className="md:col-span-2 flex flex-col gap-1.5">
              <label className="text-label-md">Contest Instructions</label>
              <textarea
                rows={2}
                value={instructions}
                onChange={(e) => setInstructions(e.target.value)}
                className="rounded bg-light-surface-container-low dark:bg-dark-surface-container-high border border-light-outline-variant dark:border-dark-outline-variant px-3.5 py-2 text-body-md"
              />
            </div>
          </div>
          <div className="flex justify-end pt-3 border-t border-light-outline-variant dark:border-dark-outline-variant">
            <button
              type="button"
              onClick={() => setStep(2)}
              className="px-5 py-2.5 rounded bg-light-primary dark:bg-dark-primary text-light-on-primary dark:text-dark-on-primary text-label-lg"
            >
              Next: Battle Configuration
            </button>
          </div>
        </motion.section>
      )}

      {/* STEP 2: Battle Configuration */}
      {step === 2 && (
        <motion.section
          key="step-2"
          initial={{ opacity: 0, x: 14 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -14 }}
          transition={{ duration: 0.2, ease: EASE_SMOOTH }}
          className="bg-light-surface-container-lowest dark:bg-dark-surface-container rounded-lg border border-light-outline-variant dark:border-dark-outline-variant p-6 flex flex-col gap-gutter-md"
        >
          <h2 className="font-headline text-headline-md">Step 2 — Battle Configuration</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-gutter-md">
            <div className="flex flex-col gap-1.5">
              <label className="text-label-md">Battle Type</label>
              <div className="grid grid-cols-2 gap-2">
                <button
                  type="button"
                  onClick={() => {
                    setBattleMode('1v1');
                    setMaxParticipants(2);
                  }}
                  className={
                    battleMode === '1v1'
                      ? 'p-3 rounded border-2 border-light-primary dark:border-dark-primary bg-light-primary/10 dark:bg-dark-primary/10 text-left font-semibold'
                      : 'p-3 rounded border border-light-outline-variant dark:border-dark-outline-variant text-left'
                  }
                >
                  1v1 PvP Duel
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setBattleMode('multiplayer');
                    setMaxParticipants(50);
                  }}
                  className={
                    battleMode === 'multiplayer'
                      ? 'p-3 rounded border-2 border-light-primary dark:border-dark-primary bg-light-primary/10 dark:bg-dark-primary/10 text-left font-semibold'
                      : 'p-3 rounded border border-light-outline-variant dark:border-dark-outline-variant text-left'
                  }
                >
                  Multiplayer Arena
                </button>
              </div>
            </div>
            <div className="flex flex-col gap-1.5">
              <label className="text-label-md">Room Capacity</label>
              <select
                value={roomCapacity}
                onChange={(e) => setRoomCapacity(e.target.value)}
                className="rounded bg-light-surface-container-low dark:bg-dark-surface-container-high border border-light-outline-variant dark:border-dark-outline-variant px-3.5 py-2.5 text-body-md"
              >
                <option>50 Participants (Multi-Room Supported)</option>
                <option>10 Participants</option>
                <option>5 Participants</option>
                <option>1v1 (2 Participants)</option>
              </select>
            </div>
            <div className="md:col-span-2 p-4 rounded bg-light-surface-container-low dark:bg-dark-surface-container-high border border-light-outline-variant dark:border-dark-outline-variant flex flex-col gap-3">
              <p className="text-label-lg">50-Player Format Selection</p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <label
                  className={`p-3 rounded flex items-start gap-2.5 cursor-pointer ${
                    format50 === 'single'
                      ? 'border-2 border-light-primary dark:border-dark-primary bg-light-primary/10 dark:bg-dark-primary/10'
                      : 'border border-light-outline-variant dark:border-dark-outline-variant'
                  }`}
                >
                  <input
                    type="radio"
                    name="fmt50"
                    checked={format50 === 'single'}
                    onChange={() => setFormat50('single')}
                    className="mt-1"
                  />
                  <div>
                    <span className="text-label-md block">Single Room (50 participants)</span>
                    <span className="text-body-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
                      All 50 compete in one shared room leaderboard.
                    </span>
                  </div>
                </label>
                <label
                  className={`p-3 rounded flex items-start gap-2.5 cursor-pointer ${
                    format50 === 'multi'
                      ? 'border-2 border-light-primary dark:border-dark-primary bg-light-primary/10 dark:bg-dark-primary/10'
                      : 'border border-light-outline-variant dark:border-dark-outline-variant'
                  }`}
                >
                  <input
                    type="radio"
                    name="fmt50"
                    checked={format50 === 'multi'}
                    onChange={() => setFormat50('multi')}
                    className="mt-1"
                  />
                  <div>
                    <span className="text-label-md block">Multiple Rooms (5 rooms × 10 players)</span>
                    <span className="text-body-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
                      Auto-allocated smaller rooms with separate room leaderboards.
                    </span>
                  </div>
                </label>
              </div>
            </div>
            <div className="flex flex-col gap-1.5">
              <label className="text-label-md">Room Allocation</label>
              <select
                value={allocation}
                onChange={(e) => setAllocation(e.target.value)}
                className="rounded bg-light-surface-container-low dark:bg-dark-surface-container-high border border-light-outline-variant dark:border-dark-outline-variant px-3.5 py-2.5 text-body-md"
              >
                <option>Auto-Balance by Registration Time</option>
                <option>Manual Room Assignment</option>
              </select>
            </div>
            <div className="flex flex-col gap-1.5">
              <label className="text-label-md">Maximum Participants</label>
              <input
                type="number"
                value={maxParticipants}
                onChange={(e) => setMaxParticipants(Number(e.target.value))}
                className="rounded bg-light-surface-container-low dark:bg-dark-surface-container-high border border-light-outline-variant dark:border-dark-outline-variant px-3.5 py-2.5 text-body-md tabular-nums"
              />
            </div>
          </div>
          <div className="flex justify-between pt-3 border-t border-light-outline-variant dark:border-dark-outline-variant">
            <button
              type="button"
              onClick={() => setStep(1)}
              className="px-4 py-2 rounded bg-light-surface-container-high dark:bg-dark-surface-container-high text-label-lg"
            >
              Back
            </button>
            <button
              type="button"
              onClick={() => setStep(3)}
              className="px-5 py-2.5 rounded bg-light-primary dark:bg-dark-primary text-light-on-primary dark:text-dark-on-primary text-label-lg"
            >
              Next: Question Configuration
            </button>
          </div>
        </motion.section>
      )}

      {/* STEP 3: Question Configuration */}
      {step === 3 && (
        <motion.section
          key="step-3"
          initial={{ opacity: 0, x: 14 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -14 }}
          transition={{ duration: 0.2, ease: EASE_SMOOTH }}
          className="bg-light-surface-container-lowest dark:bg-dark-surface-container rounded-lg border border-light-outline-variant dark:border-dark-outline-variant p-6 flex flex-col gap-gutter-md"
        >
          <h2 className="font-headline text-headline-md">Step 3 — Question Configuration</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-gutter-md">
            <div className="md:col-span-2 flex flex-col gap-1.5">
              <label className="text-label-md">Select Question Set</label>
                <select
                  value={questionSet}
                  onChange={(e) => setQuestionSet(e.target.value)}
                  className="rounded bg-light-surface-container-low dark:bg-dark-surface-container-high border border-light-outline-variant dark:border-dark-outline-variant px-3.5 py-2.5 text-body-md"
                >
                  {questionSets.map((qs) => (
                    <option key={qs.id} value={qs.title}>
                      {qs.title} ({qs.questions.length} Qs)
                    </option>
                  ))}
                </select>
            </div>
            <div className="flex flex-col gap-1.5">
              <label className="text-label-md">Number of Questions</label>
              <input
                type="number"
                value={questionsCount}
                onChange={(e) => setQuestionsCount(Math.max(1, Number(e.target.value)))}
                className="rounded bg-light-surface-container-low dark:bg-dark-surface-container-high border border-light-outline-variant dark:border-dark-outline-variant px-3.5 py-2.5 text-body-md tabular-nums"
              />
            </div>
            <div className="flex flex-col gap-1.5">
              <label className="text-label-md">Question Timer (seconds)</label>
              <input
                type="number"
                value={secondsPerQ}
                onChange={(e) => setSecondsPerQ(Math.max(5, Number(e.target.value)))}
                className="rounded bg-light-surface-container-low dark:bg-dark-surface-container-high border border-light-outline-variant dark:border-dark-outline-variant px-3.5 py-2.5 text-body-md tabular-nums"
              />
            </div>
            <div className="flex flex-col gap-1.5">
              <label className="text-label-md">Total Contest Duration</label>
              <input
                type="text"
                value={durationLabel}
                readOnly
                className="rounded bg-light-surface-container-low dark:bg-dark-surface-container-high border border-light-outline-variant dark:border-dark-outline-variant px-3.5 py-2.5 text-body-md tabular-nums"
              />
            </div>
            <div className="flex flex-col gap-1.5">
              <label className="text-label-md">Question Progression Mode</label>
              <select
                value={progressionMode}
                onChange={(e) =>
                  setProgressionMode(
                    e.target.value as 'Synchronized Auto-Advance' | 'Self-Paced within Contest Timer',
                  )
                }
                className="rounded bg-light-surface-container-low dark:bg-dark-surface-container-high border border-light-outline-variant dark:border-dark-outline-variant px-3.5 py-2.5 text-body-md"
              >
                <option>Synchronized Auto-Advance</option>
                <option>Self-Paced within Contest Timer</option>
              </select>
            </div>
          </div>
          <div className="flex justify-between pt-3 border-t border-light-outline-variant dark:border-dark-outline-variant">
            <button
              type="button"
              onClick={() => setStep(2)}
              className="px-4 py-2 rounded bg-light-surface-container-high dark:bg-dark-surface-container-high text-label-lg"
            >
              Back
            </button>
            <button
              type="button"
              onClick={() => setStep(4)}
              className="px-5 py-2.5 rounded bg-light-primary dark:bg-dark-primary text-light-on-primary dark:text-dark-on-primary text-label-lg"
            >
              Next: Schedule &amp; Registration
            </button>
          </div>
        </motion.section>
      )}

      {/* STEP 4: Schedule & Registration */}
      {step === 4 && (
        <motion.section
          key="step-4"
          initial={{ opacity: 0, x: 14 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -14 }}
          transition={{ duration: 0.2, ease: EASE_SMOOTH }}
          className="bg-light-surface-container-lowest dark:bg-dark-surface-container rounded-lg border border-light-outline-variant dark:border-dark-outline-variant p-6 flex flex-col gap-gutter-md"
        >
          <h2 className="font-headline text-headline-md">Step 4 — Schedule and Registration</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-gutter-md">
            <div className="flex flex-col gap-1.5">
              <label className="text-label-md">Registration Opening</label>
              <input
                type="datetime-local"
                value={regOpen}
                onChange={(e) => setRegOpen(e.target.value)}
                className="rounded bg-light-surface-container-low dark:bg-dark-surface-container-high border border-light-outline-variant dark:border-dark-outline-variant px-3.5 py-2.5 text-body-md"
              />
            </div>
            <div className="flex flex-col gap-1.5">
              <label className="text-label-md">Registration Closing</label>
              <input
                type="datetime-local"
                value={regClose}
                onChange={(e) => setRegClose(e.target.value)}
                className="rounded bg-light-surface-container-low dark:bg-dark-surface-container-high border border-light-outline-variant dark:border-dark-outline-variant px-3.5 py-2.5 text-body-md"
              />
            </div>
            <div className="flex flex-col gap-1.5">
              <label className="text-label-md">Contest Date &amp; Time</label>
              <input
                type="datetime-local"
                value={contestDateTime}
                onChange={(e) => setContestDateTime(e.target.value)}
                className="rounded bg-light-surface-container-low dark:bg-dark-surface-container-high border border-light-outline-variant dark:border-dark-outline-variant px-3.5 py-2.5 text-body-md"
              />
            </div>
            <div className="flex flex-col gap-1.5">
              <label className="text-label-md">Contest Start Mode</label>
              <select
                value={startMode}
                onChange={(e) => setStartMode(e.target.value)}
                className="rounded bg-light-surface-container-low dark:bg-dark-surface-container-high border border-light-outline-variant dark:border-dark-outline-variant px-3.5 py-2.5 text-body-md"
              >
                <option>Manual Admin Start (Recommended)</option>
                <option>Auto-Start at Scheduled Time</option>
              </select>
            </div>
            <div className="flex flex-col gap-1.5">
              <label className="text-label-md">Maximum Registration Limit</label>
              <input
                type="number"
                value={maxRegLimit}
                onChange={(e) => setMaxRegLimit(Number(e.target.value))}
                className="rounded bg-light-surface-container-low dark:bg-dark-surface-container-high border border-light-outline-variant dark:border-dark-outline-variant px-3.5 py-2.5 text-body-md tabular-nums"
              />
            </div>
          </div>
          <div className="flex justify-between pt-3 border-t border-light-outline-variant dark:border-dark-outline-variant">
            <button
              type="button"
              onClick={() => setStep(3)}
              className="px-4 py-2 rounded bg-light-surface-container-high dark:bg-dark-surface-container-high text-label-lg"
            >
              Back
            </button>
            <button
              type="button"
              onClick={() => setStep(5)}
              className="px-5 py-2.5 rounded bg-light-primary dark:bg-dark-primary text-light-on-primary dark:text-dark-on-primary text-label-lg"
            >
              Next: Scoring &amp; Rewards
            </button>
          </div>
        </motion.section>
      )}

      {/* STEP 5: Scoring & Rewards */}
      {step === 5 && (
        <motion.section
          key="step-5"
          initial={{ opacity: 0, x: 14 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -14 }}
          transition={{ duration: 0.2, ease: EASE_SMOOTH }}
          className="bg-light-surface-container-lowest dark:bg-dark-surface-container rounded-lg border border-light-outline-variant dark:border-dark-outline-variant p-6 flex flex-col gap-gutter-md"
        >
          <h2 className="font-headline text-headline-md">Step 5 — Scoring and Rewards</h2>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-gutter-md">
            <div className="flex flex-col gap-1.5">
              <label className="text-label-md">Correct Answer</label>
              <input
                type="number"
                value={correctPts}
                onChange={(e) => setCorrectPts(Number(e.target.value))}
                className="rounded bg-light-surface-container-low dark:bg-dark-surface-container-high border border-light-outline-variant dark:border-dark-outline-variant px-3.5 py-2.5 text-body-md tabular-nums"
              />
            </div>
            <div className="flex flex-col gap-1.5">
              <label className="text-label-md">Incorrect (Negative)</label>
              <input
                type="number"
                value={incorrectPts}
                onChange={(e) => setIncorrectPts(Number(e.target.value))}
                className="rounded bg-light-surface-container-low dark:bg-dark-surface-container-high border border-light-outline-variant dark:border-dark-outline-variant px-3.5 py-2.5 text-body-md tabular-nums"
              />
            </div>
            <div className="flex flex-col gap-1.5">
              <label className="text-label-md">Unanswered</label>
              <input
                type="number"
                value={unansweredPts}
                onChange={(e) => setUnansweredPts(Number(e.target.value))}
                className="rounded bg-light-surface-container-low dark:bg-dark-surface-container-high border border-light-outline-variant dark:border-dark-outline-variant px-3.5 py-2.5 text-body-md tabular-nums"
              />
            </div>
            <div className="flex flex-col gap-1.5">
              <label className="text-label-md">Tie-Breaking Rule</label>
              <select
                value={tieBreaker}
                onChange={(e) =>
                  setTieBreaker(e.target.value as 'Fastest Completion Time' | 'Fewer Incorrect Answers')
                }
                className="rounded bg-light-surface-container-low dark:bg-dark-surface-container-high border border-light-outline-variant dark:border-dark-outline-variant px-3.5 py-2.5 text-body-md"
              >
                <option>Fastest Completion Time</option>
                <option>Fewer Incorrect Answers</option>
              </select>
            </div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-gutter-md pt-2">
            <div className="p-4 rounded bg-light-surface-container-low dark:bg-dark-surface-container-high border border-gold/40">
              <p className="text-label-lg text-gold">1st Place (Per Room)</p>
              <p className="text-body-sm mt-1 tabular-nums">500 XP • 250 Coins • 15 Gems • Gold Ledger Badge</p>
            </div>
            <div className="p-4 rounded bg-light-surface-container-low dark:bg-dark-surface-container-high border border-light-outline-variant dark:border-dark-outline-variant">
              <p className="text-label-lg">2nd Place (Per Room)</p>
              <p className="text-body-sm mt-1 tabular-nums">350 XP • 150 Coins • 10 Gems • Silver Tactician</p>
            </div>
            <div className="p-4 rounded bg-light-surface-container-low dark:bg-dark-surface-container-high border border-light-outline-variant dark:border-dark-outline-variant">
              <p className="text-label-lg">3rd Place (Per Room)</p>
              <p className="text-body-sm mt-1 tabular-nums">200 XP • 100 Coins • 5 Gems • Bronze Scholar</p>
            </div>
          </div>
          <div className="flex justify-between pt-3 border-t border-light-outline-variant dark:border-dark-outline-variant">
            <button
              type="button"
              onClick={() => setStep(4)}
              className="px-4 py-2 rounded bg-light-surface-container-high dark:bg-dark-surface-container-high text-label-lg"
            >
              Back
            </button>
            <button
              type="button"
              onClick={() => setStep(6)}
              className="px-5 py-2.5 rounded bg-light-primary dark:bg-dark-primary text-light-on-primary dark:text-dark-on-primary text-label-lg"
            >
              Next: Review &amp; Publish
            </button>
          </div>
        </motion.section>
      )}

      {/* STEP 6: Review and Publish + Confirmation */}
      {step === 6 && (
        <motion.section
          key="step-6"
          initial={{ opacity: 0, x: 14 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -14 }}
          transition={{ duration: 0.2, ease: EASE_SMOOTH }}
          className="bg-light-surface-container-lowest dark:bg-dark-surface-container rounded-lg border border-light-outline-variant dark:border-dark-outline-variant p-6 flex flex-col gap-gutter-md"
        >
          <h2 className="font-headline text-headline-md">Step 6 — Review and Publish</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-gutter-md">
            <div className="p-4 rounded bg-light-surface-container-low dark:bg-dark-surface-container-high border border-light-outline-variant dark:border-dark-outline-variant">
              <p className="text-label-md text-light-primary dark:text-dark-primary mb-2">Basic &amp; Battle Config</p>
              <p className="text-body-sm">
                {title} • {subject}
              </p>
              <p className="text-body-sm text-light-on-surface-variant dark:text-dark-on-surface-variant mt-1">
                {battleMode === '1v1'
                  ? '1v1 PvP Duel'
                  : format50 === 'multi'
                    ? '50-Player Multi-Room (5 rooms × 10 students)'
                    : '50-Player Single Room'}{' '}
                • {allocation}
              </p>
            </div>
            <div className="p-4 rounded bg-light-surface-container-low dark:bg-dark-surface-container-high border border-light-outline-variant dark:border-dark-outline-variant">
              <p className="text-label-md text-light-primary dark:text-dark-primary mb-2">
                Questions, Schedule &amp; Scoring
              </p>
              <p className="text-body-sm tabular-nums">
                {questionsCount} Questions • {secondsPerQ}s/Q • +{correctPts} / {incorrectPts} / {unansweredPts} •{' '}
                {tieBreaker}
              </p>
              <p className="text-body-sm text-light-on-surface-variant dark:text-dark-on-surface-variant mt-1 tabular-nums">
                {contestDateTime.replace('T', ' at ')} IST • {startMode}
              </p>
            </div>
          </div>

          {/* Live Flutter App Carousel Banner Preview */}
          <div className="p-4 rounded-lg bg-light-surface-container-low dark:bg-dark-surface-container-high border border-light-outline-variant dark:border-dark-outline-variant flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="flex flex-col gap-1.5 max-w-md">
              <span className="text-label-md text-light-primary dark:text-dark-primary">
                Student App Homepage Preview
              </span>
              <h3 className="font-headline text-headline-sm">Flutter Carousel Banner Card</h3>
              <p className="text-body-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
                Once published, this contest card automatically appears in the horizontally sliding banner carousel on
                the Flutter student app homepage.
              </p>
            </div>
            <FlutterBannerPreview
              title={title}
              subject={subject.split(' (')[0]}
              classLevel={subject.includes('11') ? 'Class 11' : 'Class 12'}
              dateTime={`${contestDateTime.replace('T', ' ')} IST`}
              contestType={
                battleMode === '1v1'
                  ? '1v1 PvP'
                  : format50 === 'single'
                    ? '50P Single Room'
                    : '50P Multi-Room'
              }
              registered={0}
              capacity={maxParticipants}
              status="Registration Open"
            />
          </div>

          <div className="flex flex-wrap justify-between gap-3 pt-3 border-t border-light-outline-variant dark:border-dark-outline-variant">
            <button
              type="button"
              onClick={() => setStep(5)}
              className="px-4 py-2 rounded bg-light-surface-container-high dark:bg-dark-surface-container-high text-label-lg"
            >
              Back
            </button>
            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={() => handleSave(true)}
                className="px-4 py-2.5 rounded bg-light-surface-container-high dark:bg-dark-surface-container-high border border-light-outline-variant dark:border-dark-outline-variant text-label-lg"
              >
                Save as Draft
              </button>
              <button
                type="button"
                onClick={() => handleSave(false)}
                className="px-5 py-2.5 rounded bg-light-primary dark:bg-dark-primary text-light-on-primary dark:text-dark-on-primary text-label-lg"
              >
                Publish Contest
              </button>
            </div>
          </div>

          {publishedCode && (
            <motion.div
              initial={{ opacity: 0, scale: 0.97, y: 8 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              transition={{ duration: 0.25, ease: EASE_SMOOTH }}
              className="mt-2 p-5 rounded-lg bg-success/10 border border-success/30 flex flex-col sm:flex-row items-center justify-between gap-gutter-md"
            >
              <div className="flex flex-col gap-1">
                <span className="inline-flex items-center gap-1.5 text-success text-label-lg">
                  <span className="material-symbols-outlined text-[20px]">verified</span>
                  Contest Published Successfully
                </span>
                <p className="text-body-sm text-light-on-surface dark:text-dark-on-surface">
                  Share this Joining Code or QR Code with Class 12 Commerce students.
                </p>
                <div className="mt-2 inline-flex items-center gap-3">
                  <span className="font-mono text-headline-sm px-3 py-1.5 rounded bg-light-surface-container-lowest dark:bg-dark-surface-container border border-light-outline-variant dark:border-dark-outline-variant">
                    {publishedCode}
                  </span>
                  <button
                    type="button"
                    onClick={() => {
                      navigator.clipboard?.writeText(publishedCode);
                      showToast(`Copied joining code ${publishedCode}`);
                    }}
                    className="px-3 py-1.5 rounded bg-light-primary dark:bg-dark-primary text-light-on-primary dark:text-dark-on-primary text-label-md"
                  >
                    Copy Code
                  </button>
                </div>
              </div>
              <div className="p-3 rounded bg-white text-black shrink-0" aria-label="Contest QR Code">
                <QrCodeSvg size={88} />
              </div>
            </motion.div>
          )}
        </motion.section>
      )}
      </AnimatePresence>
    </AppShell>
  );
}
