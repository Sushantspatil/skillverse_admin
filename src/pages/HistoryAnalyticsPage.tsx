import { AppShell } from '../components/AppShell';
import { useConsole } from '../context/ConsoleContext';

export function HistoryAnalyticsPage() {
  const { historicalContests } = useConsole();

  return (
    <AppShell breadcrumbCurrent="Contest History">
      <div>
        <h1 className="font-headline text-headline-lg">Contest History &amp; Analytics</h1>
        <p className="text-body-md text-light-on-surface-variant dark:text-dark-on-surface-variant">
          Longitudinal Commerce engagement, average scores, subject distribution, and archived winner records.
        </p>
      </div>

      {/* Analytics Summary Row */}
      <section className="grid grid-cols-1 md:grid-cols-3 gap-gutter-md tabular-nums">
        <article className="bg-light-surface-container-lowest dark:bg-dark-surface-container rounded-md border border-light-outline-variant dark:border-dark-outline-variant p-5">
          <h2 className="text-label-md text-light-on-surface-variant dark:text-dark-on-surface-variant">
            Participant Growth (MoM)
          </h2>
          <p className="font-headline text-headline-lg text-success mt-1">+24.6%</p>
          <p className="text-body-sm text-light-on-surface-variant dark:text-dark-on-surface-variant mt-1">
            8,420 active Commerce students
          </p>
        </article>
        <article className="bg-light-surface-container-lowest dark:bg-dark-surface-container rounded-md border border-light-outline-variant dark:border-dark-outline-variant p-5">
          <h2 className="text-label-md text-light-on-surface-variant dark:text-dark-on-surface-variant">
            Average Contest Score
          </h2>
          <p className="font-headline text-headline-lg mt-1">76.4%</p>
          <p className="text-body-sm text-light-on-surface-variant dark:text-dark-on-surface-variant mt-1">
            Highest in Accountancy (81.2%)
          </p>
        </article>
        <article className="bg-light-surface-container-lowest dark:bg-dark-surface-container rounded-md border border-light-outline-variant dark:border-dark-outline-variant p-5">
          <h2 className="text-label-md text-light-on-surface-variant dark:text-dark-on-surface-variant">
            Subject Engagement Split
          </h2>
          <p className="text-body-sm mt-2">Accountancy 44% • Economics 32% • Business Studies 24%</p>
          <div className="w-full h-2.5 rounded-full bg-light-surface-container-high dark:bg-dark-surface-container-high mt-2 flex overflow-hidden">
            <div className="bg-light-primary dark:bg-dark-primary w-[44%]" />
            <div className="bg-gold w-[32%]" />
            <div className="bg-info w-[24%]" />
          </div>
        </article>
      </section>

      {/* Historical Contests Table */}
      <div className="bg-light-surface-container-lowest dark:bg-dark-surface-container rounded-md border border-light-outline-variant dark:border-dark-outline-variant overflow-x-auto">
        <table className="w-full text-left border-collapse tabular-nums text-body-sm">
          <thead>
            <tr className="bg-light-surface-container-low dark:bg-dark-surface-container-high border-b border-light-outline-variant dark:border-dark-outline-variant text-label-md">
              <th className="px-4 py-3">Contest Name</th>
              <th className="px-4 py-3">Completed</th>
              <th className="px-4 py-3">Participants</th>
              <th className="px-4 py-3">Rooms</th>
              <th className="px-4 py-3">Results</th>
              <th className="px-4 py-3">Top Winner</th>
              <th className="px-4 py-3">Rewards Distributed</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-light-outline-variant dark:divide-dark-outline-variant">
            {historicalContests.map((hc) => (
              <tr key={hc.id}>
                <td className="px-4 py-3 font-medium">{hc.name}</td>
                <td className="px-4 py-3">{hc.completedDate}</td>
                <td className="px-4 py-3">{hc.participants}</td>
                <td className="px-4 py-3">{hc.rooms}</td>
                <td className="px-4 py-3">
                  <span className="px-2 py-0.5 rounded-full bg-success/15 text-success text-label-sm">
                    {hc.resultsStatus}
                  </span>
                </td>
                <td className="px-4 py-3">{hc.topWinner}</td>
                <td className="px-4 py-3">{hc.rewardsDistributed}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </AppShell>
  );
}
