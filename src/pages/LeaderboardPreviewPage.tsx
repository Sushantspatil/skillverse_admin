import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { AppShell } from '../components/AppShell';
import { Avatar } from '../components/Avatar';
import { EASE_SMOOTH } from '../components/MotionPrimitives';
import { useConsole } from '../context/ConsoleContext';

export function LeaderboardPreviewPage() {
  const { leaderboard, showToast } = useConsole();
  const [selectedRoom, setSelectedRoom] = useState('RM-101');
  const [mobileTab, setMobileTab] = useState<'leaderboard' | 'share-card'>('leaderboard');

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

        {/* Right: Student Mobile App Preview (Leaderboard + Shareable Result Card) */}
        <aside className="lg:col-span-4 flex flex-col items-center gap-3">
          <div className="flex items-center justify-between w-full max-w-[320px]">
            <span className="text-label-md text-light-on-surface-variant dark:text-dark-on-surface-variant">
              Student App Preview
            </span>
            <div className="inline-flex rounded-lg bg-light-surface-container-high dark:bg-dark-surface-container-high p-0.5 border border-light-outline-variant dark:border-dark-outline-variant">
              <button
                type="button"
                onClick={() => setMobileTab('leaderboard')}
                className={
                  mobileTab === 'leaderboard'
                    ? 'px-2.5 py-1 rounded-md text-label-sm bg-light-primary dark:bg-dark-primary text-light-on-primary dark:text-dark-on-primary'
                    : 'px-2.5 py-1 rounded-md text-label-sm text-light-on-surface-variant dark:text-dark-on-surface-variant'
                }
              >
                Ranks
              </button>
              <button
                type="button"
                onClick={() => setMobileTab('share-card')}
                className={
                  mobileTab === 'share-card'
                    ? 'px-2.5 py-1 rounded-md text-label-sm bg-light-primary dark:bg-dark-primary text-light-on-primary dark:text-dark-on-primary'
                    : 'px-2.5 py-1 rounded-md text-label-sm text-light-on-surface-variant dark:text-dark-on-surface-variant'
                }
              >
                Share Card
              </button>
            </div>
          </div>

          <div className="w-full max-w-[320px] rounded-2xl border-4 border-[#2A2D4A] bg-[#0D0E1B] text-white p-4 shadow-2xl overflow-hidden">
            <AnimatePresence mode="wait">
              {mobileTab === 'leaderboard' ? (
                <motion.div
                  key="lb"
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: 10 }}
                  transition={{ duration: 0.18, ease: EASE_SMOOTH }}
                  className="flex flex-col gap-3"
                >
                  <div className="flex items-center justify-between text-label-sm text-[#9CA3AF]">
                    <span>Room Alpha-01</span>
                    <span className="font-mono text-[#38BDF8]">SV-A01</span>
                  </div>
                  <h3 className="font-headline text-headline-sm text-center text-white">Leaderboard</h3>

                  {/* Flutter-style #2 / #1 / #3 Mini Podium */}
                  <div className="grid grid-cols-3 gap-2 items-end pt-1 text-center tabular-nums">
                    <div className="rounded-xl p-2 bg-gradient-to-b from-[#1A3A4A] to-[#122230] border border-[#38BDF8]/30 flex flex-col items-center gap-1">
                      <Avatar src={second?.avatarUrl} name={second?.name ?? 'Ananya'} className="w-8 h-8 rounded-full border border-[#38BDF8]" />
                      <span className="text-[10px] text-white truncate w-full">{second?.name?.split(' ')[0]}</span>
                      <span className="text-[10px] text-[#9CA3AF]">{second?.score} pts</span>
                      <span className="font-headline text-title-md text-[#38BDF8]">#2</span>
                    </div>
                    <div className="rounded-xl p-2.5 bg-gradient-to-b from-[#4A3510] to-[#261B0A] border border-[#F59E0B]/50 flex flex-col items-center gap-1">
                      <Avatar src={first?.avatarUrl} name={first?.name ?? 'Aarav'} className="w-10 h-10 rounded-full border-2 border-[#F59E0B]" />
                      <span className="text-[11px] font-semibold text-white truncate w-full">{first?.name?.split(' ')[0]}</span>
                      <span className="text-[10px] text-[#F59E0B] font-semibold">{first?.score} pts</span>
                      <span className="font-headline text-headline-sm text-[#F59E0B]">#1</span>
                    </div>
                    <div className="rounded-xl p-2 bg-gradient-to-b from-[#3B1E54] to-[#1F1230] border border-[#A855F7]/35 flex flex-col items-center gap-1">
                      <Avatar src={third?.avatarUrl} name={third?.name ?? 'Kabir'} className="w-8 h-8 rounded-full border border-[#A855F7]" />
                      <span className="text-[10px] text-white truncate w-full">{third?.name?.split(' ')[0]}</span>
                      <span className="text-[10px] text-[#9CA3AF]">{third?.score} pts</span>
                      <span className="font-headline text-title-md text-[#A855F7]">#3</span>
                    </div>
                  </div>

                  {/* Ranks 4+ */}
                  <div className="flex flex-col gap-1.5 pt-1">
                    {rest.slice(0, 2).map((r) => (
                      <div
                        key={r.studentId}
                        className="px-3 py-2 rounded-xl bg-[#181A2E] border border-white/10 flex items-center justify-between text-[11px] tabular-nums"
                      >
                        <span className="text-[#9CA3AF]">
                          #{r.rank} <span className="text-white font-medium ml-1">{r.name}</span>
                        </span>
                        <span className="text-[#F59E0B] font-semibold">{r.score} pts</span>
                      </div>
                    ))}
                  </div>

                  <div className="pt-2 border-t border-white/10 text-center text-label-sm text-[#38BDF8]">
                    +500 XP &amp; 250 Coins awarded to #1
                  </div>
                </motion.div>
              ) : (
                <motion.div
                  key="share"
                  initial={{ opacity: 0, x: 10 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -10 }}
                  transition={{ duration: 0.18, ease: EASE_SMOOTH }}
                  className="flex flex-col gap-3"
                >
                  {/* Shareable Result Card matching Flutter #0D0E1B + #A855F7 + #F59E0B */}
                  <div className="rounded-2xl p-4 bg-gradient-to-br from-[#2B1B4D] via-[#181A2E] to-[#3B2A10] border border-[#A855F7]/40 flex flex-col items-center text-center gap-2.5">
                    <div className="flex items-center justify-between w-full text-[10px] text-[#9CA3AF]">
                      <span className="font-headline font-semibold text-[#38BDF8]">SKILLVERSE ARENA</span>
                      <span className="font-mono">SV-A01</span>
                    </div>
                    <Avatar
                      src={first?.avatarUrl}
                      name={first?.name ?? 'Aarav Kulkarni'}
                      className="w-16 h-16 rounded-full border-2 border-[#F59E0B] mt-1"
                    />
                    <div>
                      <span className="px-2.5 py-0.5 rounded-full bg-[#F59E0B] text-[#181200] text-[11px] font-semibold">
                        #1 Champion
                      </span>
                      <h4 className="font-headline text-headline-sm text-white mt-1.5">{first?.name}</h4>
                      <p className="text-[11px] text-[#9CA3AF]">Cash Flow Statement Battle</p>
                    </div>
                    <div className="grid grid-cols-3 gap-2 w-full pt-2 border-t border-white/10 tabular-nums">
                      <div>
                        <span className="text-[10px] text-[#9CA3AF] block">Score</span>
                        <span className="font-headline text-title-md text-[#F59E0B]">{first?.score} pts</span>
                      </div>
                      <div>
                        <span className="text-[10px] text-[#9CA3AF] block">Accuracy</span>
                        <span className="font-headline text-title-md text-[#10B981]">{first?.accuracy}%</span>
                      </div>
                      <div>
                        <span className="text-[10px] text-[#9CA3AF] block">Time</span>
                        <span className="font-mono text-body-sm text-white">{first?.completionTime}</span>
                      </div>
                    </div>
                    <div className="w-full py-1.5 px-2 rounded-xl bg-[#0D0E1B]/70 border border-[#F59E0B]/30 text-[11px] text-[#F59E0B] font-medium">
                      Badge: Gold Ledger Master
                    </div>
                  </div>

                  {/* Native Share Buttons */}
                  <div className="grid grid-cols-2 gap-2">
                    <button
                      type="button"
                      onClick={() => showToast('WhatsApp share preview triggered.')}
                      className="py-2 rounded-xl bg-[#10B981]/20 text-[#10B981] border border-[#10B981]/30 text-label-sm font-semibold"
                    >
                      WhatsApp
                    </button>
                    <button
                      type="button"
                      onClick={() => showToast('Instagram story card preview triggered.')}
                      className="py-2 rounded-xl bg-[#A855F7]/20 text-[#C084FC] border border-[#A855F7]/30 text-label-sm font-semibold"
                    >
                      Instagram
                    </button>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </aside>
      </div>
    </AppShell>
  );
}
