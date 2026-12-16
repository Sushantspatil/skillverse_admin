import { useState } from 'react';
import { AppShell } from '../components/AppShell';
import { Avatar } from '../components/Avatar';
import { useConsole } from '../context/ConsoleContext';
import { ADMIN_AVATAR_URL } from '../data/mockData';
import { useTheme } from '../theme/ThemeProvider';

export function AdminSettingsPage() {
  const { adminEmail, setAdminEmail, auditLogs, showToast } = useConsole();
  const { toggleTheme } = useTheme();

  const [emailInput, setEmailInput] = useState(adminEmail);
  const [passwordInput, setPasswordInput] = useState('');
  const [confirmTermination, setConfirmTermination] = useState(true);
  const [enforceNoReentry, setEnforceNoReentry] = useState(true);
  const [emailDisputeAlerts, setEmailDisputeAlerts] = useState(true);

  return (
    <AppShell breadcrumbCurrent="Admin Settings" maxWidthClass="max-w-5xl">
      <div>
        <h1 className="font-headline text-headline-lg">Admin Settings</h1>
        <p className="text-body-md text-light-on-surface-variant dark:text-dark-on-surface-variant">
          Manage your admin profile, security, role permissions, theme preferences, and system audit logs.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-gutter-lg">
        {/* Admin Profile & Password */}
        <section className="bg-light-surface-container-lowest dark:bg-dark-surface-container rounded-md border border-light-outline-variant dark:border-dark-outline-variant p-5 flex flex-col gap-4">
          <div className="flex items-center gap-3">
            <Avatar src={ADMIN_AVATAR_URL} name="Priya Sharma" className="w-12 h-12 rounded-full" />
            <div>
              <h2 className="font-headline text-headline-sm">Priya Sharma</h2>
              <p className="text-body-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
                Lead Operations • Super Admin
              </p>
            </div>
          </div>
          <div className="flex flex-col gap-1.5">
            <label className="text-label-md">Admin Email</label>
            <input
              type="email"
              value={emailInput}
              onChange={(e) => setEmailInput(e.target.value)}
              className="rounded bg-light-surface-container-low dark:bg-dark-surface-container-high border border-light-outline-variant dark:border-dark-outline-variant px-3 py-2 text-body-sm"
            />
          </div>
          <div className="flex flex-col gap-1.5">
            <label className="text-label-md">Update Password</label>
            <input
              type="password"
              value={passwordInput}
              onChange={(e) => setPasswordInput(e.target.value)}
              placeholder="Enter new password"
              className="rounded bg-light-surface-container-low dark:bg-dark-surface-container-high border border-light-outline-variant dark:border-dark-outline-variant px-3 py-2 text-body-sm"
            />
          </div>
          <button
            type="button"
            onClick={() => {
              setAdminEmail(emailInput);
              setPasswordInput('');
              showToast('Profile & security preferences saved.');
            }}
            className="self-start px-4 py-2 rounded bg-light-primary dark:bg-dark-primary text-light-on-primary dark:text-dark-on-primary text-label-md"
          >
            Save Profile &amp; Security
          </button>
        </section>

        {/* Theme, Notifications & System Preferences */}
        <section className="bg-light-surface-container-lowest dark:bg-dark-surface-container rounded-md border border-light-outline-variant dark:border-dark-outline-variant p-5 flex flex-col gap-4">
          <h2 className="font-headline text-headline-sm">Theme &amp; System Preferences</h2>
          <div className="flex items-center justify-between">
            <div>
              <p className="text-label-md">Appearance Mode</p>
              <p className="text-body-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
                Switch between dark and light console themes
              </p>
            </div>
            <button
              type="button"
              onClick={toggleTheme}
              className="px-3 py-1.5 rounded bg-light-surface-container-high dark:bg-dark-surface-container-high border border-light-outline-variant dark:border-dark-outline-variant text-label-md"
            >
              Switch Theme
            </button>
          </div>
          <label className="flex items-center justify-between cursor-pointer pt-2 border-t border-light-outline-variant dark:border-dark-outline-variant">
            <span className="text-body-sm">Require confirmation for live contest termination</span>
            <input
              type="checkbox"
              checked={confirmTermination}
              onChange={(e) => setConfirmTermination(e.target.checked)}
              className="rounded text-light-primary dark:text-dark-primary"
            />
          </label>
          <label className="flex items-center justify-between cursor-pointer">
            <span className="text-body-sm">Allow network-drop reconnects (synced timer, no extra time)</span>
            <input
              type="checkbox"
              checked={enforceNoReentry}
              onChange={(e) => setEnforceNoReentry(e.target.checked)}
              className="rounded text-light-primary dark:text-dark-primary"
            />
          </label>
          <label className="flex items-center justify-between cursor-pointer">
            <span className="text-body-sm">Email alerts for result dispute flags</span>
            <input
              type="checkbox"
              checked={emailDisputeAlerts}
              onChange={(e) => setEmailDisputeAlerts(e.target.checked)}
              className="rounded text-light-primary dark:text-dark-primary"
            />
          </label>
        </section>
      </div>

      {/* Roles & Audit Logs */}
      <section className="bg-light-surface-container-lowest dark:bg-dark-surface-container rounded-md border border-light-outline-variant dark:border-dark-outline-variant overflow-hidden">
        <header className="p-4 border-b border-light-outline-variant dark:border-dark-outline-variant flex items-center justify-between">
          <h2 className="font-headline text-headline-sm">Admin Roles &amp; Recent Audit Logs</h2>
          <span className="text-label-md text-light-primary dark:text-dark-primary">3 Active Staff Roles</span>
        </header>
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse text-body-sm tabular-nums">
            <thead>
              <tr className="bg-light-surface-container-low dark:bg-dark-surface-container-high border-b border-light-outline-variant dark:border-dark-outline-variant text-label-md">
                <th className="px-4 py-2.5">Timestamp</th>
                <th className="px-4 py-2.5">Admin</th>
                <th className="px-4 py-2.5">Role</th>
                <th className="px-4 py-2.5">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-light-outline-variant dark:divide-dark-outline-variant">
              {auditLogs.map((log) => (
                <tr key={log.id}>
                  <td className="px-4 py-2.5 font-mono">{log.timestamp}</td>
                  <td className="px-4 py-2.5 font-medium">{log.admin}</td>
                  <td className="px-4 py-2.5">{log.role}</td>
                  <td className="px-4 py-2.5">{log.action}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </AppShell>
  );
}
