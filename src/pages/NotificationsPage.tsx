import React, { useState } from 'react';
import { AppShell } from '../components/AppShell';
import { useConsole } from '../context/ConsoleContext';

export function NotificationsPage() {
  const { notifications, sendNotification } = useConsole();
  const [category, setCategory] = useState('Upcoming Contest Alert');
  const [audience, setAudience] = useState('Microeconomics Equilibrium Sprint (Registered)');
  const [message, setMessage] = useState(
    'Your Battle Room opens in 15 minutes! Join Room SV-ECO31 before registration closes.',
  );

  function handleSend(e: React.FormEvent) {
    e.preventDefault();
    if (!message.trim()) return;
    sendNotification({
      category: category.replace(' Alert', '').replace(' Announcement', ''),
      subject: audience.split(' (')[0],
      message,
    });
  }

  return (
    <AppShell breadcrumbCurrent="Notifications">
      <div>
        <h1 className="font-headline text-headline-lg">Notifications &amp; Announcements</h1>
        <p className="text-body-md text-light-on-surface-variant dark:text-dark-on-surface-variant">
          Prepare and dispatch contest alerts to Class 11 &amp; 12 Commerce students and track delivery status.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-lg items-start">
        {/* Compose Announcement */}
        <form
          onSubmit={handleSend}
          className="lg:col-span-5 bg-light-surface-container-lowest dark:bg-dark-surface-container rounded-md border border-light-outline-variant dark:border-dark-outline-variant p-5 flex flex-col gap-4"
        >
          <h2 className="font-headline text-headline-sm">Prepare Notification</h2>
          <div className="flex flex-col gap-1.5">
            <label className="text-label-md">Notification Type</label>
            <select
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              className="rounded bg-light-surface-container-low dark:bg-dark-surface-container-high border border-light-outline-variant dark:border-dark-outline-variant px-3 py-2 text-body-sm"
            >
              <option>Upcoming Contest Alert</option>
              <option>Registration Reminder</option>
              <option>Contest Starting Announcement</option>
              <option>Result Publication</option>
              <option>Reward Distribution</option>
            </select>
          </div>
          <div className="flex flex-col gap-1.5">
            <label className="text-label-md">Target Contest / Audience</label>
            <select
              value={audience}
              onChange={(e) => setAudience(e.target.value)}
              className="rounded bg-light-surface-container-low dark:bg-dark-surface-container-high border border-light-outline-variant dark:border-dark-outline-variant px-3 py-2 text-body-sm"
            >
              <option>Microeconomics Equilibrium Sprint (Registered)</option>
              <option>All Class 12 Commerce Students</option>
              <option>Partnership Deeds Battle (All Rooms)</option>
            </select>
          </div>
          <div className="flex flex-col gap-1.5">
            <label className="text-label-md">Message</label>
            <textarea
              rows={3}
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              className="rounded bg-light-surface-container-low dark:bg-dark-surface-container-high border border-light-outline-variant dark:border-dark-outline-variant px-3 py-2 text-body-sm"
            />
          </div>
          <button
            type="submit"
            className="w-full py-2.5 rounded bg-light-primary dark:bg-dark-primary text-light-on-primary dark:text-dark-on-primary text-label-lg"
          >
            Send Notification
          </button>
        </form>

        {/* Delivery History */}
        <section className="lg:col-span-7 bg-light-surface-container-lowest dark:bg-dark-surface-container rounded-md border border-light-outline-variant dark:border-dark-outline-variant overflow-hidden">
          <header className="p-4 border-b border-light-outline-variant dark:border-dark-outline-variant">
            <h2 className="font-headline text-headline-sm">Notification History &amp; Delivery Status</h2>
          </header>
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse tabular-nums text-body-sm">
              <thead>
                <tr className="bg-light-surface-container-low dark:bg-dark-surface-container-high border-b border-light-outline-variant dark:border-dark-outline-variant text-label-md">
                  <th className="px-4 py-3">Category</th>
                  <th className="px-4 py-3">Subject</th>
                  <th className="px-4 py-3">Sent</th>
                  <th className="px-4 py-3">Delivery</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-light-outline-variant dark:divide-dark-outline-variant">
                {notifications.map((n) => (
                  <tr key={n.id}>
                    <td className="px-4 py-3">{n.category}</td>
                    <td className="px-4 py-3 font-medium">{n.subject}</td>
                    <td className="px-4 py-3">{n.sentAt}</td>
                    <td className="px-4 py-3">
                      <span className="px-2 py-0.5 rounded-full bg-success/15 text-success text-label-sm">
                        {n.deliveryStatus}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      </div>
    </AppShell>
  );
}
