import { AppShell } from '../components/AppShell';
import { useConsole } from '../context/ConsoleContext';

export function RewardsPage() {
  const { rewardBatches, distributeBatch } = useConsole();

  const readyCount = rewardBatches.filter((b) => b.status === 'Ready to Distribute').length;
  const firstReady = rewardBatches.find((b) => b.status === 'Ready to Distribute');

  return (
    <AppShell breadcrumbCurrent="Rewards & Achievements">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="font-headline text-headline-lg">Rewards Management</h1>
          <p className="text-body-md text-light-on-surface-variant dark:text-dark-on-surface-variant">
            Configure XP, Coins, Gems, and Badges, and audit distribution batches with duplicate-payout locks.
          </p>
        </div>
        <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-success/15 text-success text-label-md">
          <span className="material-symbols-outlined text-[18px]">verified_user</span>
          Idempotency Lock Active
        </span>
      </div>

      {/* Currency Summary Cards */}
      <section className="grid grid-cols-2 lg:grid-cols-4 gap-gutter-md tabular-nums">
        <article className="bg-light-surface-container-lowest dark:bg-dark-surface-container rounded-md border border-light-outline-variant dark:border-dark-outline-variant p-4">
          <span className="text-label-sm text-light-on-surface-variant dark:text-dark-on-surface-variant block">
            Total XP Distributed
          </span>
          <span className="font-headline text-headline-lg text-light-primary dark:text-dark-primary">
            148,500 XP
          </span>
        </article>
        <article className="bg-light-surface-container-lowest dark:bg-dark-surface-container rounded-md border border-light-outline-variant dark:border-dark-outline-variant p-4">
          <span className="text-label-sm text-light-on-surface-variant dark:text-dark-on-surface-variant block">
            Coins Issued
          </span>
          <span className="font-headline text-headline-lg text-gold">64,200</span>
        </article>
        <article className="bg-light-surface-container-lowest dark:bg-dark-surface-container rounded-md border border-light-outline-variant dark:border-dark-outline-variant p-4">
          <span className="text-label-sm text-light-on-surface-variant dark:text-dark-on-surface-variant block">
            Gems Awarded
          </span>
          <span className="font-headline text-headline-lg text-info">3,180</span>
        </article>
        <article className="bg-light-surface-container-lowest dark:bg-dark-surface-container rounded-md border border-light-outline-variant dark:border-dark-outline-variant p-4">
          <span className="text-label-sm text-light-on-surface-variant dark:text-dark-on-surface-variant block">
            Badges Unlocked
          </span>
          <span className="font-headline text-headline-lg">412</span>
        </article>
      </section>

      {/* Transaction History & Duplicate Safeguard */}
      <section className="bg-light-surface-container-lowest dark:bg-dark-surface-container rounded-md border border-light-outline-variant dark:border-dark-outline-variant overflow-hidden">
        <header className="p-4 border-b border-light-outline-variant dark:border-dark-outline-variant flex flex-wrap items-center justify-between gap-3">
          <h2 className="font-headline text-headline-sm">Reward Distribution Batches &amp; Transaction History</h2>
          <button
            type="button"
            disabled={!firstReady}
            onClick={() => firstReady && distributeBatch(firstReady.id)}
            className="px-3.5 py-1.5 rounded bg-light-primary dark:bg-dark-primary text-light-on-primary dark:text-dark-on-primary text-label-md disabled:opacity-50"
          >
            Distribute Queued Batch ({readyCount})
          </button>
        </header>
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse tabular-nums text-body-sm">
            <thead>
              <tr className="bg-light-surface-container-low dark:bg-dark-surface-container-high border-b border-light-outline-variant dark:border-dark-outline-variant text-label-md">
                <th className="px-4 py-3">Batch ID</th>
                <th className="px-4 py-3">Contest</th>
                <th className="px-4 py-3">Recipients</th>
                <th className="px-4 py-3">Package</th>
                <th className="px-4 py-3">Status</th>
                <th className="px-4 py-3 text-right">Safeguard</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-light-outline-variant dark:divide-dark-outline-variant">
              {rewardBatches.map((batch) => (
                <tr key={batch.id}>
                  <td className="px-4 py-3 font-mono">{batch.id}</td>
                  <td className="px-4 py-3 font-medium">{batch.contestTitle}</td>
                  <td className="px-4 py-3">{batch.recipients} Students</td>
                  <td className="px-4 py-3">{batch.packageSummary}</td>
                  <td className="px-4 py-3">
                    {batch.status === 'Ready to Distribute' ? (
                      <span className="px-2 py-0.5 rounded-full bg-warning/15 text-warning text-label-sm">
                        Ready to Distribute
                      </span>
                    ) : (
                      <span className="px-2 py-0.5 rounded-full bg-success/15 text-success text-label-sm">
                        Distributed
                      </span>
                    )}
                  </td>
                  <td className="px-4 py-3 text-right">
                    {batch.status === 'Ready to Distribute' ? (
                      <button
                        type="button"
                        onClick={() => distributeBatch(batch.id)}
                        className="text-label-md text-light-primary dark:text-dark-primary hover:underline"
                      >
                        {batch.safeguardLabel}
                      </button>
                    ) : (
                      <span className="text-light-on-surface-variant dark:text-dark-on-surface-variant">
                        {batch.safeguardLabel}
                      </span>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </AppShell>
  );
}
