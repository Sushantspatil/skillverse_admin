import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { AppShell } from '../components/AppShell';
import { EASE_SMOOTH, StaggerContainer, StaggerItem } from '../components/MotionPrimitives';
import { QrCodeSvg } from '../components/QrCodeSvg';
import { useConsole } from '../context/ConsoleContext';
import { useNavigate } from '../router';

export function BattleRoomsPage() {
  const { rooms } = useConsole();
  const navigate = useNavigate();
  const [mode, setMode] = useState<'multi' | 'single'>('multi');

  const multiRooms = rooms.filter((r) => r.format === 'Multi-Room');
  const singleRoom = rooms.find((r) => r.format === 'Single-Room');

  return (
    <AppShell breadcrumbCurrent="Battle Rooms">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="font-headline text-headline-lg">Battle Room Management</h1>
          <p className="text-body-md text-light-on-surface-variant dark:text-dark-on-surface-variant">
            Inspect room allocations, QR codes, and real-time online occupancy across single and multi-room contests.
          </p>
        </div>
        <div className="inline-flex rounded bg-light-surface-container-high dark:bg-dark-surface-container-high p-1 border border-light-outline-variant dark:border-dark-outline-variant">
          <button
            type="button"
            onClick={() => setMode('multi')}
            className={
              mode === 'multi'
                ? 'px-3.5 py-1.5 rounded text-label-md bg-light-primary dark:bg-dark-primary text-light-on-primary dark:text-dark-on-primary'
                : 'px-3.5 py-1.5 rounded text-label-md text-light-on-surface-variant dark:text-dark-on-surface-variant'
            }
          >
            50P Multi-Room (5 × 10)
          </button>
          <button
            type="button"
            onClick={() => setMode('single')}
            className={
              mode === 'single'
                ? 'px-3.5 py-1.5 rounded text-label-md bg-light-primary dark:bg-dark-primary text-light-on-primary dark:text-dark-on-primary'
                : 'px-3.5 py-1.5 rounded text-label-md text-light-on-surface-variant dark:text-dark-on-surface-variant'
            }
          >
            50P Single Room
          </button>
        </div>
      </div>

      {/* Multi-Room & Single-Room Structure Views */}
      <AnimatePresence mode="wait">
        {mode === 'multi' && (
          <motion.div
            key="multi"
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.2, ease: EASE_SMOOTH }}
          >
            <StaggerContainer className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-gutter-md">
              {multiRooms.map((room) => (
                <StaggerItem key={room.id}>
                  <article className="h-full bg-light-surface-container-lowest dark:bg-dark-surface-container rounded-lg border border-light-outline-variant dark:border-dark-outline-variant p-5 flex flex-col gap-4 transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md hover:border-light-primary/40 dark:hover:border-dark-primary/40">
                    <div className="flex items-start justify-between">
                      <div>
                        <h2 className="text-title-md">{room.name}</h2>
                        <p className="font-mono text-mono-md text-light-on-surface-variant dark:text-dark-on-surface-variant">
                          ID: {room.id} • Code: {room.code}
                        </p>
                      </div>
                      <span className="px-2.5 py-0.5 rounded-full text-label-sm bg-success/15 text-success">
                        {room.status}
                      </span>
                    </div>
                    <div className="flex items-center justify-between gap-4">
                      <div className="grid grid-cols-3 gap-3 flex-1 tabular-nums">
                        <div>
                          <span className="text-label-sm text-light-on-surface-variant dark:text-dark-on-surface-variant block">
                            Capacity
                          </span>
                          <span className="text-title-md">{room.capacity}</span>
                        </div>
                        <div>
                          <span className="text-label-sm text-light-on-surface-variant dark:text-dark-on-surface-variant block">
                            Registered
                          </span>
                          <span className="text-title-md">{room.registered}</span>
                        </div>
                        <div>
                          <span className="text-label-sm text-light-on-surface-variant dark:text-dark-on-surface-variant block">
                            Online
                          </span>
                          <span className={`text-title-md ${room.online < room.registered ? 'text-warning' : 'text-success'}`}>
                            {room.online}
                          </span>
                        </div>
                      </div>
                      <div className="p-1.5 rounded-md bg-white text-black shrink-0">
                        <QrCodeSvg size={44} />
                      </div>
                    </div>
                    <footer className="pt-3 border-t border-light-outline-variant dark:border-dark-outline-variant flex items-center justify-between mt-auto">
                      <span className="text-body-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
                        {room.note ?? room.contestTitle}
                      </span>
                      <button
                        type="button"
                        onClick={() => navigate('/live-monitoring')}
                        className="px-3 py-1.5 rounded-md bg-light-primary/12 dark:bg-dark-primary/15 text-light-primary dark:text-dark-primary text-label-md hover:opacity-85 transition-opacity"
                      >
                        Inspect Room
                      </button>
                    </footer>
                  </article>
                </StaggerItem>
              ))}
            </StaggerContainer>
          </motion.div>
        )}

        {mode === 'single' && singleRoom && (
          <motion.section
            key="single"
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.2, ease: EASE_SMOOTH }}
            className="bg-light-surface-container-lowest dark:bg-dark-surface-container rounded-lg border border-light-outline-variant dark:border-dark-outline-variant p-6 flex flex-col sm:flex-row items-center justify-between gap-6"
          >
            <div className="flex flex-col gap-2">
              <span className="px-2.5 py-0.5 rounded-full text-label-sm bg-info/15 text-info w-fit">
                Single-Room 50-Player Format
              </span>
              <h2 className="font-headline text-headline-md">{singleRoom.name}</h2>
              <p className="font-mono text-mono-md text-light-on-surface-variant dark:text-dark-on-surface-variant">
                Room ID: {singleRoom.id} • Code: {singleRoom.code}
              </p>
              <p className="text-body-sm text-light-on-surface-variant dark:text-dark-on-surface-variant tabular-nums">
                Capacity: {singleRoom.capacity} • Registered: {singleRoom.registered} • Online: {singleRoom.online} •
                Contest: {singleRoom.contestTitle}
              </p>
            </div>
            <div className="flex items-center gap-4">
              <div className="p-2 rounded-md bg-white text-black">
                <QrCodeSvg size={64} />
              </div>
              <button
                type="button"
                onClick={() => navigate('/live-monitoring')}
                className="px-4 py-2.5 rounded-md bg-light-primary dark:bg-dark-primary text-light-on-primary dark:text-dark-on-primary text-label-lg"
              >
                Inspect Full Room
              </button>
            </div>
          </motion.section>
        )}
      </AnimatePresence>
    </AppShell>
  );
}
