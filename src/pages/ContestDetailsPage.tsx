import { useState } from 'react';
import { AppShell } from '../components/AppShell';
import { EditContestModal, RescheduleContestModal } from '../components/ContestEditModals';
import { FlutterBannerPreview } from '../components/FlutterBannerPreview';
import { AnimatedModal } from '../components/MotionPrimitives';
import { QrCodeSvg } from '../components/QrCodeSvg';
import { useConsole } from '../context/ConsoleContext';
import { CONTEST_BANNER_URL } from '../data/mockData';

export function ContestDetailsPage({ contestId }: { contestId?: string }) {
  const { contests, updateContest, updateContestStatus, showToast } = useConsole();
  const [qrOpen, setQrOpen] = useState(false);
  const [editOpen, setEditOpen] = useState(false);
  const [rescheduleOpen, setRescheduleOpen] = useState(false);

  const contest = contests.find((c) => c.id === contestId) ?? contests[0];

  return (
    <AppShell breadcrumbParent="Contests" breadcrumbCurrent={contest.title}>
      {/* Contest Banner & Header Actions */}
      <section className="rounded-lg overflow-hidden border border-light-outline-variant dark:border-dark-outline-variant bg-light-surface-container-lowest dark:bg-dark-surface-container">
        <div className="relative h-48">
          <img
            src={contest.bannerUrl || CONTEST_BANNER_URL}
            alt={`${contest.title} Banner`}
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent flex items-end p-6">
            <div className="flex flex-wrap items-end justify-between gap-4 w-full text-white">
              <div>
                <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-label-sm bg-success text-on-success font-semibold mb-2">
                  {contest.status} • {contest.roomsCount} {contest.roomsCount === 1 ? 'Room' : 'Rooms'} Active
                </span>
                <h1 className="font-headline text-headline-lg">{contest.title}</h1>
                <p className="text-body-sm text-white/80">
                  {contest.subject} ({contest.classLevel}) • Code:{' '}
                  <span className="font-mono">{contest.code}</span>
                </p>
              </div>
              <div className="flex flex-wrap gap-2">
                <button
                  type="button"
                  onClick={() => setEditOpen(true)}
                  className="px-3.5 py-2 rounded bg-white/15 hover:bg-white/25 text-white text-label-md border border-white/25"
                >
                  Edit
                </button>
                <button
                  type="button"
                  onClick={() => setRescheduleOpen(true)}
                  className="px-3.5 py-2 rounded bg-white/15 hover:bg-white/25 text-white text-label-md border border-white/25"
                >
                  Reschedule
                </button>
                <button
                  type="button"
                  onClick={() => updateContestStatus(contest.id, 'Completed')}
                  className="px-3.5 py-2 rounded bg-white/15 hover:bg-white/25 text-white text-label-md border border-white/25"
                >
                  Close Contest
                </button>
                <button
                  type="button"
                  onClick={() => updateContestStatus(contest.id, 'Results Published')}
                  className="px-3.5 py-2 rounded bg-light-primary dark:bg-dark-primary text-light-on-primary dark:text-dark-on-primary text-label-md"
                >
                  Publish
                </button>
                <button
                  type="button"
                  onClick={() => updateContestStatus(contest.id, 'Cancelled')}
                  className="px-3.5 py-2 rounded bg-light-error dark:bg-dark-error text-light-on-error dark:text-dark-on-error text-label-md"
                >
                  Cancel
                </button>
              </div>
            </div>
          </div>
        </div>

        <div className="p-6 flex flex-wrap items-center justify-between gap-4 border-t border-light-outline-variant dark:border-dark-outline-variant">
          <p className="text-body-md text-light-on-surface-variant dark:text-dark-on-surface-variant max-w-2xl">
            {contest.description}
          </p>
          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => setQrOpen(true)}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded bg-light-surface-container-high dark:bg-dark-surface-container-high border border-light-outline-variant dark:border-dark-outline-variant text-label-md"
            >
              <span className="material-symbols-outlined text-[18px]">qr_code_2</span>
              Generate QR Code
            </button>
            <button
              type="button"
              onClick={() => showToast(`QR Code SVG downloaded for ${contest.code}`)}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded bg-light-surface-container-high dark:bg-dark-surface-container-high border border-light-outline-variant dark:border-dark-outline-variant text-label-md"
            >
              <span className="material-symbols-outlined text-[18px]">download</span>
              Download QR
            </button>
            <button
              type="button"
              onClick={() => {
                navigator.clipboard?.writeText(contest.code);
                showToast(`Copied joining code ${contest.code}`);
              }}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded bg-light-primary dark:bg-dark-primary text-light-on-primary dark:text-dark-on-primary text-label-md"
            >
              <span className="material-symbols-outlined text-[18px]">content_copy</span>
              Copy Joining Code
            </button>
          </div>
        </div>
      </section>

      {/* Details Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-gutter-lg">
        <article className="bg-light-surface-container-lowest dark:bg-dark-surface-container rounded-md border border-light-outline-variant dark:border-dark-outline-variant p-5 flex flex-col gap-3">
          <h2 className="font-headline text-headline-sm">Participant Statistics</h2>
          <div className="grid grid-cols-2 gap-3 tabular-nums">
            <div className="p-3 rounded bg-light-surface-container-low dark:bg-dark-surface-container-high">
              <span className="text-label-sm text-light-on-surface-variant dark:text-dark-on-surface-variant block">
                Registered
              </span>
              <span className="font-headline text-headline-md">
                {contest.registered} / {contest.capacity}
              </span>
            </div>
            <div className="p-3 rounded bg-light-surface-container-low dark:bg-dark-surface-container-high">
              <span className="text-label-sm text-light-on-surface-variant dark:text-dark-on-surface-variant block">
                Online Now
              </span>
              <span className="font-headline text-headline-md text-success">{contest.onlineNow ?? 48}</span>
            </div>
          </div>
          <p className="text-body-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
            {contest.instructions}
          </p>
        </article>

        <article className="bg-light-surface-container-lowest dark:bg-dark-surface-container rounded-md border border-light-outline-variant dark:border-dark-outline-variant p-5 flex flex-col gap-3">
          <h2 className="font-headline text-headline-sm">Room &amp; Question Config</h2>
          <ul className="text-body-sm flex flex-col gap-1.5 text-light-on-surface-variant dark:text-dark-on-surface-variant tabular-nums">
            <li>
              <strong className="text-light-on-surface dark:text-dark-on-surface">Format:</strong> {contest.type}
            </li>
            <li>
              <strong className="text-light-on-surface dark:text-dark-on-surface">Questions:</strong>{' '}
              {contest.questionsCount} MCQs • {contest.secondsPerQuestion}s per question
            </li>
            <li>
              <strong className="text-light-on-surface dark:text-dark-on-surface">Scoring:</strong> +
              {contest.scoring.correct} Correct / {contest.scoring.incorrect} Wrong / {contest.scoring.unanswered} Skip
            </li>
          </ul>
        </article>

        <article className="bg-light-surface-container-lowest dark:bg-dark-surface-container rounded-md border border-light-outline-variant dark:border-dark-outline-variant p-5 flex flex-col gap-3">
          <h2 className="font-headline text-headline-sm">Schedule &amp; Rewards</h2>
          <ul className="text-body-sm flex flex-col gap-1.5 text-light-on-surface-variant dark:text-dark-on-surface-variant tabular-nums">
            <li>
              <strong className="text-light-on-surface dark:text-dark-on-surface">Contest Start:</strong>{' '}
              {contest.dateTime}
            </li>
            <li>
              <strong className="text-light-on-surface dark:text-dark-on-surface">1st Per Room:</strong>{' '}
              {contest.rewards.first}
            </li>
            <li>
              <strong className="text-light-on-surface dark:text-dark-on-surface">Badge:</strong> {contest.rewards.badge}
            </li>
          </ul>
        </article>
      </div>

      {/* Flutter App Homepage Carousel Preview */}
      <section className="bg-light-surface-container-lowest dark:bg-dark-surface-container rounded-lg border border-light-outline-variant dark:border-dark-outline-variant p-6 flex flex-col md:flex-row items-center justify-between gap-6">
        <div className="flex flex-col gap-2 max-w-lg">
          <span className="text-label-md text-light-primary dark:text-dark-primary">
            Flutter Student App Sync
          </span>
          <h2 className="font-headline text-headline-md">Homepage Banner Carousel Preview</h2>
          <p className="text-body-md text-light-on-surface-variant dark:text-dark-on-surface-variant">
            This is how <strong>{contest.title}</strong> renders inside the horizontally sliding carousel on the
            SkillVerse Flutter app homepage.
          </p>
        </div>
        <FlutterBannerPreview
          title={contest.title}
          subject={contest.subject}
          classLevel={contest.classLevel}
          dateTime={contest.dateTime}
          contestType={contest.type}
          registered={contest.registered}
          capacity={contest.capacity}
          status={contest.status}
          bannerUrl={contest.bannerUrl}
        />
      </section>

      {/* QR Modal */}
      <AnimatedModal open={qrOpen} onClose={() => setQrOpen(false)} maxWidthClass="max-w-sm">
        <h2 className="font-headline text-headline-sm mb-2">Contest QR &amp; Joining Code</h2>
        <p className="text-body-sm text-light-on-surface-variant dark:text-dark-on-surface-variant mb-4">
          Code:{' '}
          <span className="font-mono font-semibold text-light-primary dark:text-dark-primary">{contest.code}</span>
        </p>
        <div className="p-4 rounded-lg bg-white text-black w-fit mx-auto mb-4">
          <QrCodeSvg size={140} />
        </div>
        <div className="flex justify-end gap-2">
          <button
            type="button"
            onClick={() => setQrOpen(false)}
            className="px-4 py-2 rounded-lg bg-light-surface-container-high dark:bg-dark-surface-container-high text-label-md"
          >
            Close
          </button>
        </div>
      </AnimatedModal>

      <EditContestModal
        contest={editOpen ? contest : null}
        onClose={() => setEditOpen(false)}
        onSave={updateContest}
      />

      <RescheduleContestModal
        contest={rescheduleOpen ? contest : null}
        onClose={() => setRescheduleOpen(false)}
        onSave={updateContest}
      />
    </AppShell>
  );
}
