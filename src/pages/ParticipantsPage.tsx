import { useMemo, useState } from 'react';
import { AppShell } from '../components/AppShell';
import { Avatar } from '../components/Avatar';
import { useConsole } from '../context/ConsoleContext';

export function ParticipantsPage() {
  const { participants } = useConsole();

  const [search, setSearch] = useState('');
  const [contestFilter, setContestFilter] = useState('All Contests');
  const [roomFilter, setRoomFilter] = useState('All Rooms');
  const [regFilter, setRegFilter] = useState('All Reg Statuses');
  const [connFilter, setConnFilter] = useState('All Connection States');

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return participants
      .filter((p) =>
        !q ? true : p.name.toLowerCase().includes(q) || p.studentId.toLowerCase().includes(q),
      )
      .filter((p) => (contestFilter === 'All Contests' ? true : p.contestTitle === contestFilter))
      .filter((p) => (roomFilter === 'All Rooms' ? true : p.roomName === roomFilter))
      .filter((p) => (regFilter === 'All Reg Statuses' ? true : p.registrationStatus === regFilter))
      .filter((p) => {
        if (connFilter === 'All Connection States') return true;
        if (connFilter === 'Connected') return p.connectionStatus === 'Online';
        return p.connectionStatus === 'Disconnected';
      });
  }, [participants, search, contestFilter, roomFilter, regFilter, connFilter]);

  const lockedCount = participants.filter((p) => p.connectionStatus === 'Disconnected').length;

  return (
    <AppShell breadcrumbCurrent="Participants">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="font-headline text-headline-lg">Participant Management</h1>
          <p className="text-body-md text-light-on-surface-variant dark:text-dark-on-surface-variant">
            Track student registrations, room assignments, connection health, and no-re-entry locks.
          </p>
        </div>
        <div className="px-3.5 py-2 rounded-md bg-light-error-container/50 dark:bg-dark-error-container/50 border border-light-error/30 dark:border-dark-error/30 text-light-on-error-container dark:text-dark-on-error-container text-body-sm flex items-center gap-2">
          <span className="material-symbols-outlined text-[18px]">block</span>
          <span>
            <strong>{lockedCount} Participants</strong> locked out under No-Re-entry Policy
          </span>
        </div>
      </div>

      {/* Filters */}
      <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3 bg-light-surface-container-lowest dark:bg-dark-surface-container p-4 rounded-md border border-light-outline-variant dark:border-dark-outline-variant">
        <input
          type="search"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search name or Student ID..."
          className="rounded bg-light-surface-container-low dark:bg-dark-surface-container-high border border-light-outline-variant dark:border-dark-outline-variant px-3 py-2 text-body-sm"
        />
        <select
          aria-label="Filter by Contest"
          value={contestFilter}
          onChange={(e) => setContestFilter(e.target.value)}
          className="rounded bg-light-surface-container-low dark:bg-dark-surface-container-high border border-light-outline-variant dark:border-dark-outline-variant px-3 py-2 text-body-sm"
        >
          <option>All Contests</option>
          <option>Partnership Deeds Battle</option>
          <option>Microeconomics Equilibrium Sprint</option>
        </select>
        <select
          aria-label="Filter by Room"
          value={roomFilter}
          onChange={(e) => setRoomFilter(e.target.value)}
          className="rounded bg-light-surface-container-low dark:bg-dark-surface-container-high border border-light-outline-variant dark:border-dark-outline-variant px-3 py-2 text-body-sm"
        >
          <option>All Rooms</option>
          <option>Room Alpha-01</option>
          <option>Room Beta-02</option>
          <option>Room Gamma-03</option>
          <option>Room Delta-04</option>
        </select>
        <select
          aria-label="Filter by Registration Status"
          value={regFilter}
          onChange={(e) => setRegFilter(e.target.value)}
          className="rounded bg-light-surface-container-low dark:bg-dark-surface-container-high border border-light-outline-variant dark:border-dark-outline-variant px-3 py-2 text-body-sm"
        >
          <option>All Reg Statuses</option>
          <option>Confirmed</option>
          <option>Waitlisted</option>
        </select>
        <select
          aria-label="Filter by Connection Status"
          value={connFilter}
          onChange={(e) => setConnFilter(e.target.value)}
          className="rounded bg-light-surface-container-low dark:bg-dark-surface-container-high border border-light-outline-variant dark:border-dark-outline-variant px-3 py-2 text-body-sm"
        >
          <option>All Connection States</option>
          <option>Connected</option>
          <option>Left / Cannot Rejoin</option>
        </select>
      </section>

      {/* Participants Table */}
      <div className="bg-light-surface-container-lowest dark:bg-dark-surface-container rounded-md border border-light-outline-variant dark:border-dark-outline-variant overflow-x-auto">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="bg-light-surface-container-low dark:bg-dark-surface-container-high border-b border-light-outline-variant dark:border-dark-outline-variant text-label-md text-light-on-surface-variant dark:text-dark-on-surface-variant">
              <th className="px-4 py-3">Participant</th>
              <th className="px-4 py-3">Student ID</th>
              <th className="px-4 py-3">Contest</th>
              <th className="px-4 py-3">Assigned Room</th>
              <th className="px-4 py-3">Registration</th>
              <th className="px-4 py-3">Connection</th>
              <th className="px-4 py-3">Participation Status</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-light-outline-variant dark:divide-dark-outline-variant text-body-sm">
            {filtered.map((p) => {
              const disconnected = p.connectionStatus === 'Disconnected';
              return (
                <tr
                  key={p.id}
                  className={disconnected ? 'bg-light-error-container/15 dark:bg-dark-error-container/15' : undefined}
                >
                  <td className="px-4 py-3 flex items-center gap-2.5">
                    <Avatar src={p.avatarUrl} name={p.name} className="w-8 h-8 rounded-full" />
                    <span className="font-medium">{p.name}</span>
                  </td>
                  <td className="px-4 py-3 font-mono">{p.studentId}</td>
                  <td className="px-4 py-3">{p.contestTitle}</td>
                  <td className="px-4 py-3 font-mono">
                    {p.roomId} ({p.roomName.replace('Room ', '')})
                  </td>
                  <td className="px-4 py-3">
                    <span
                      className={`px-2 py-0.5 rounded-full text-label-sm ${
                        p.registrationStatus === 'Confirmed'
                          ? 'bg-success/15 text-success'
                          : 'bg-warning/15 text-warning'
                      }`}
                    >
                      {p.registrationStatus}
                    </span>
                  </td>
                  <td className="px-4 py-3">
                    {disconnected ? (
                      <span className="px-2 py-0.5 rounded-full bg-light-error-container dark:bg-dark-error-container text-light-on-error-container dark:text-dark-on-error-container text-label-sm">
                        Disconnected
                      </span>
                    ) : (
                      <span className="text-success">Online</span>
                    )}
                  </td>
                  <td
                    className={`px-4 py-3 ${
                      disconnected ? 'text-light-error dark:text-dark-error font-medium' : ''
                    }`}
                  >
                    {p.participationStatus}
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </AppShell>
  );
}
