import { useState } from 'react';
import { AppShell } from '../components/AppShell';
import { Avatar } from '../components/Avatar';
import { useConsole } from '../context/ConsoleContext';

export function LeaderboardPreviewPage() {
  const { leaderboard, showToast } = useConsole();
  const [selectedRoom, setSelectedRoom] = useState('RM-101');

  const roomEntries = leaderboard.filter((e) => e.roomId === selectedRoom);
  const entries = roomEntries.length >= 3 ? roomEntries : leaderboard.filter((e) => e.roomId === 'RM-101');

  const first = entries[0];
  const second = entries[1];
  const third = entries[2];
  const rest = entries.slice(3);

  return (
    <AppShell breadcrumbParent="Results & Leaderboards" breadcrumbCurrent="Leaderboard Preview">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="font-headline text-headline-lg">Room Leaderboard Preview</h1>
          <p className="text-body-md text-light-on-surface-variant dark:text-dark-on-surface-variant">
            Room-isolated ranking preview (Room Alpha-01 • SV-A01). Each room maintains its own leaderboard.
          </p>
        </div>
        <div className="flex items-center gap-2">
          <select
            aria-label="Select Room Leaderboard"
            value={selectedRoom}
            onChange={(e) => setSelectedRoom(e.target.value)}
            className="rounded bg-light-surface-container-lowest dark:bg-dark-surface-container border border-light-outline-variant dark:border-dark-outline-variant px-3 py-2 text-label-md"
          >
            <option value="RM-101">Room Alpha-01 (RM-101)</option>
            <option value="RM-102">Room Beta-02 (RM-102)</option>
            <option value="RM-103">Room Gamma-03 (RM-103)</option>
          </select>
          <button
            type="button"
            onClick={() => showToast(`Leaderboard published for ${selectedRoom}`)}
            className="px-4 py-2 rounded bg-light-primary dark:bg-dark-primary text-light-on-primary dark:text-dark-on-primary text-label-lg"
          >
            Publish Room Leaderboard
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-lg items-start">
        {/* Left: Admin Podium & Full Room Table */}
        <div className="lg:col-span-8 flex flex-col gap-gutter-lg">
          {/* Top 3 Podium */}
          <section className="grid grid-cols-3 gap-4 items-end bg-light-surface-container-lowest dark:bg-dark-surface-container rounded-md border border-light-outline-variant dark:border-dark-outline-variant p-6 text-center tabular-nums">
            {/* 2nd Place */}
            <div className="p-4 rounded-md bg-light-surface-container-low dark:bg-dark-surface-container-high border border-light-outline-variant dark:border-dark-outline-variant flex flex-col items-center gap-2">
              <span className="px-2.5 py-0.5 rounded-full text-label-sm bg-light-surface-container-highest dark:bg-dark-surface-container">
                #2 Silver
              </span>
              <Avatar
                src={second?.avatarUrl}
                name={second?.name ?? 'Ananya Verma'}
                className="w-14 h-14 rounded-full border-2 border-light-outline dark:border-dark-outline"
              />
              <p className="text-title-md">{second?.name}</p>
              <p className="font-headline text-headline-md text-light-primary dark:text-dark-primary">
                {second?.score} pts
              </p>
              <p className="text-label-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
                {second?.accuracy}% Acc • {second?.completionTime}
              </p>
            </div>

            {/* 1st Place */}
            <div className="p-5 rounded-md bg-gold/10 border-2 border-gold flex flex-col items-center gap-2">
              <span className="px-3 py-0.5 rounded-full text-label-sm bg-gold text-on-gold font-semibold">
                #1 Champion
              </span>
              <Avatar
                src={first?.avatarUrl}
                name={first?.name ?? 'Aarav Kulkarni'}
                className="w-16 h-16 rounded-full border-2 border-gold"
              />
              <p className="text-title-md font-bold">{first?.name}</p>
              <p className="font-headline text-headline-lg text-gold">{first?.score} pts</p>
              <p className="text-label-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
                {first?.accuracy}% Acc • {first?.completionTime}
              </p>
            </div>

            {/* 3rd Place */}
            <div className="p-4 rounded-md bg-light-surface-container-low dark:bg-dark-surface-container-high border border-light-outline-variant dark:border-dark-outline-variant flex flex-col items-center gap-2">
              <span className="px-2.5 py-0.5 rounded-full text-label-sm bg-light-tertiary-container dark:bg-dark-tertiary-container text-light-on-tertiary-container dark:text-dark-on-tertiary-container">
                #3 Bronze
              </span>
              <Avatar
                src={third?.avatarUrl}
                name={third?.name ?? 'Kabir Malhotra'}
                className="w-14 h-14 rounded-full border-2 border-light-tertiary dark:border-dark-tertiary"
              />
              <p className="text-title-md">{third?.name}</p>
              <p className="font-headline text-headline-md text-light-primary dark:text-dark-primary">
                {third?.score} pts
              </p>
              <p className="text-label-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
                {third?.accuracy}% Acc • {third?.completionTime}
              </p>
            </div>
          </section>

          {/* Room Ranks 4-10 */}
          <div className="bg-light-surface-container-lowest dark:bg-dark-surface-container rounded-md border border-light-outline-variant dark:border-dark-outline-variant overflow-hidden">
            <table className="w-full text-left border-collapse tabular-nums text-body-sm">
              <thead>
                <tr className="bg-light-surface-container-low dark:bg-dark-surface-container-high border-b border-light-outline-variant dark:border-dark-outline-variant text-label-md">
                  <th className="px-4 py-2.5">Rank</th>
                  <th className="px-4 py-2.5">Student</th>
                  <th className="px-4 py-2.5">Score</th>
                  <th className="px-4 py-2.5">Accuracy</th>
                  <th className="px-4 py-2.5">Time</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-light-outline-variant dark:divide-dark-outline-variant">
                {rest.map((r) => (
                  <tr key={r.studentId}>
                    <td className="px-4 py-3 font-semibold">#{r.rank}</td>
                    <td className="px-4 py-3">{r.name}</td>
                    <td className="px-4 py-3 font-semibold">{r.score}</td>
                    <td className="px-4 py-3">{r.accuracy}%</td>
                    <td className="px-4 py-3 font-mono">{r.completionTime}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Right: Student Mobile App Preview */}
        <aside className="lg:col-span-4 flex flex-col items-center gap-3">
          <span className="text-label-md text-light-on-surface-variant dark:text-dark-on-surface-variant">
            Student Mobile App Preview
          </span>
          <div className="w-full max-w-[320px] rounded-xl border-4 border-light-outline-variant dark:border-dark-outline-variant bg-dark-surface text-dark-on-surface p-4 shadow-xl flex flex-col gap-3">
            <div className="flex items-center justify-between text-label-sm text-dark-on-surface-variant">
              <span>Room Alpha-01</span>
              <span className="font-mono">SV-A01</span>
            </div>
            <h3 className="font-headline text-headline-sm text-center">Cash Flow Battle</h3>
            <div className="p-3 rounded-md bg-gold/15 border border-gold/40 flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <span className="font-headline text-headline-sm text-gold">#1</span>
                <Avatar src={first?.avatarUrl} name={first?.name ?? 'Aarav K.'} className="w-8 h-8 rounded-full" />
                <span className="text-label-md">{first?.name}</span>
              </div>
              <span className="font-headline text-title-md text-gold tabular-nums">{first?.score} pts</span>
            </div>
            <div className="p-2.5 rounded-md bg-dark-surface-container flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <span className="text-label-md">#2</span>
                <Avatar src={second?.avatarUrl} name={second?.name ?? 'Ananya V.'} className="w-7 h-7 rounded-full" />
                <span className="text-body-sm">{second?.name}</span>
              </div>
              <span className="text-label-md tabular-nums">{second?.score} pts</span>
            </div>
            <div className="p-2.5 rounded-md bg-dark-surface-container flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <span className="text-label-md">#3</span>
                <Avatar src={third?.avatarUrl} name={third?.name ?? 'Kabir M.'} className="w-7 h-7 rounded-full" />
                <span className="text-body-sm">{third?.name}</span>
              </div>
              <span className="text-label-md tabular-nums">{third?.score} pts</span>
            </div>
            <div className="pt-2 border-t border-dark-outline-variant text-center text-label-sm text-dark-primary">
              +500 XP &amp; 250 Coins awarded to #1
            </div>
          </div>
        </aside>
      </div>
    </AppShell>
  );
}
