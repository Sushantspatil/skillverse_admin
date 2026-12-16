import React, { useEffect, useState } from 'react';
import type { Contest, ContestStatus } from '../types';
import { AnimatedModal } from './MotionPrimitives';

export function EditContestModal({
  contest,
  onClose,
  onSave,
}: {
  contest: Contest | null;
  onClose: () => void;
  onSave: (id: string, updates: Partial<Contest>) => void;
}) {
  const [title, setTitle] = useState('');
  const [subject, setSubject] = useState('Accountancy');
  const [classLevel, setClassLevel] = useState('Class 12');
  const [capacity, setCapacity] = useState(50);
  const [visibility, setVisibility] = useState<'Public' | 'Invite Only'>('Public');
  const [description, setDescription] = useState('');

  useEffect(() => {
    if (!contest) return;
    setTitle(contest.title);
    setSubject(contest.subject);
    setClassLevel(contest.classLevel);
    setCapacity(contest.capacity);
    setVisibility(contest.visibility);
    setDescription(contest.description);
  }, [contest]);

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!contest || !title.trim()) return;
    onSave(contest.id, {
      title: title.trim(),
      subject,
      classLevel,
      capacity: Math.max(2, capacity),
      visibility,
      description: description.trim(),
    });
    onClose();
  }

  return (
    <AnimatedModal open={Boolean(contest)} onClose={onClose} maxWidthClass="max-w-lg">
      {contest && (
        <>
          <h2 className="font-headline text-headline-sm mb-1">Edit Contest ({contest.code})</h2>
          <p className="text-body-sm text-light-on-surface-variant dark:text-dark-on-surface-variant mb-4">
            Update contest metadata, participant capacity, and visibility.
          </p>
          <form onSubmit={handleSubmit} className="flex flex-col gap-3">
            <div className="flex flex-col gap-1">
              <label className="text-label-md">Contest Title</label>
              <input
                type="text"
                required
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                className="rounded-lg bg-light-surface-container-low dark:bg-dark-surface-container-high border border-light-outline-variant dark:border-dark-outline-variant px-3 py-2 text-body-sm"
              />
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div className="flex flex-col gap-1">
                <label className="text-label-md">Subject</label>
                <select
                  value={subject}
                  onChange={(e) => setSubject(e.target.value)}
                  className="rounded-lg bg-light-surface-container-low dark:bg-dark-surface-container-high border border-light-outline-variant dark:border-dark-outline-variant px-3 py-2 text-body-sm"
                >
                  <option>Accountancy</option>
                  <option>Economics</option>
                  <option>Business Studies</option>
                </select>
              </div>
              <div className="flex flex-col gap-1">
                <label className="text-label-md">Class</label>
                <select
                  value={classLevel}
                  onChange={(e) => setClassLevel(e.target.value)}
                  className="rounded-lg bg-light-surface-container-low dark:bg-dark-surface-container-high border border-light-outline-variant dark:border-dark-outline-variant px-3 py-2 text-body-sm"
                >
                  <option>Class 11</option>
                  <option>Class 12</option>
                </select>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div className="flex flex-col gap-1">
                <label className="text-label-md">Capacity</label>
                <input
                  type="number"
                  min={2}
                  value={capacity}
                  onChange={(e) => setCapacity(Number(e.target.value))}
                  className="rounded-lg bg-light-surface-container-low dark:bg-dark-surface-container-high border border-light-outline-variant dark:border-dark-outline-variant px-3 py-2 text-body-sm tabular-nums"
                />
              </div>
              <div className="flex flex-col gap-1">
                <label className="text-label-md">Visibility</label>
                <select
                  value={visibility}
                  onChange={(e) => setVisibility(e.target.value as 'Public' | 'Invite Only')}
                  className="rounded-lg bg-light-surface-container-low dark:bg-dark-surface-container-high border border-light-outline-variant dark:border-dark-outline-variant px-3 py-2 text-body-sm"
                >
                  <option value="Public">Public</option>
                  <option value="Invite Only">Invite Only</option>
                </select>
              </div>
            </div>
            <div className="flex flex-col gap-1">
              <label className="text-label-md">Description</label>
              <textarea
                rows={2}
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                className="rounded-lg bg-light-surface-container-low dark:bg-dark-surface-container-high border border-light-outline-variant dark:border-dark-outline-variant px-3 py-2 text-body-sm"
              />
            </div>
            <div className="flex justify-end gap-2 pt-3 border-t border-light-outline-variant dark:border-dark-outline-variant">
              <button
                type="button"
                onClick={onClose}
                className="px-4 py-2 rounded-lg bg-light-surface-container-high dark:bg-dark-surface-container-high text-label-md"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="px-4 py-2 rounded-lg bg-light-primary dark:bg-dark-primary text-light-on-primary dark:text-dark-on-primary text-label-md"
              >
                Save Changes
              </button>
            </div>
          </form>
        </>
      )}
    </AnimatedModal>
  );
}

export function RescheduleContestModal({
  contest,
  onClose,
  onSave,
}: {
  contest: Contest | null;
  onClose: () => void;
  onSave: (id: string, updates: Partial<Contest>) => void;
}) {
  const [dateTime, setDateTime] = useState('');
  const [status, setStatus] = useState<ContestStatus>('Scheduled');

  useEffect(() => {
    if (!contest) return;
    setDateTime(contest.dateTime);
    setStatus(contest.status);
  }, [contest]);

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!contest || !dateTime.trim()) return;
    onSave(contest.id, { dateTime: dateTime.trim(), status });
    onClose();
  }

  return (
    <AnimatedModal open={Boolean(contest)} onClose={onClose} maxWidthClass="max-w-md">
      {contest && (
        <>
          <h2 className="font-headline text-headline-sm mb-1">Reschedule &amp; Status ({contest.code})</h2>
          <p className="text-body-sm text-light-on-surface-variant dark:text-dark-on-surface-variant mb-4">
            Adjust contest schedule or registration state for {contest.title}.
          </p>
          <form onSubmit={handleSubmit} className="flex flex-col gap-3">
            <div className="flex flex-col gap-1">
              <label className="text-label-md">Scheduled Date &amp; Time</label>
              <input
                type="text"
                required
                value={dateTime}
                onChange={(e) => setDateTime(e.target.value)}
                placeholder="e.g. Dec 18, 16:00 IST"
                className="rounded-lg bg-light-surface-container-low dark:bg-dark-surface-container-high border border-light-outline-variant dark:border-dark-outline-variant px-3 py-2 text-body-sm"
              />
            </div>
            <div className="flex flex-col gap-1">
              <label className="text-label-md">Contest Status</label>
              <select
                value={status}
                onChange={(e) => setStatus(e.target.value as ContestStatus)}
                className="rounded-lg bg-light-surface-container-low dark:bg-dark-surface-container-high border border-light-outline-variant dark:border-dark-outline-variant px-3 py-2 text-body-sm"
              >
                <option value="Draft">Draft</option>
                <option value="Scheduled">Scheduled</option>
                <option value="Registration Open">Registration Open</option>
                <option value="Full">Full</option>
                <option value="Live">Live</option>
                <option value="Completed">Completed (Closed)</option>
                <option value="Cancelled">Cancelled</option>
              </select>
            </div>
            <div className="flex justify-end gap-2 pt-3 border-t border-light-outline-variant dark:border-dark-outline-variant">
              <button
                type="button"
                onClick={onClose}
                className="px-4 py-2 rounded-lg bg-light-surface-container-high dark:bg-dark-surface-container-high text-label-md"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="px-4 py-2 rounded-lg bg-light-primary dark:bg-dark-primary text-light-on-primary dark:text-dark-on-primary text-label-md"
              >
                Update Schedule
              </button>
            </div>
          </form>
        </>
      )}
    </AnimatedModal>
  );
}
