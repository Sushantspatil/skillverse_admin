import React, { createContext, useContext, useState } from 'react';
import {
  INITIAL_AUDIT_LOGS,
  INITIAL_BATTLE_ROOMS,
  INITIAL_CONTESTS,
  INITIAL_HISTORICAL_CONTESTS,
  INITIAL_LEADERBOARD,
  INITIAL_NOTIFICATIONS,
  INITIAL_PARTICIPANTS,
  INITIAL_REWARD_BATCHES,
} from '../data/mockData';
import type {
  AuditLogEntry,
  BattleRoom,
  Contest,
  ContestStatus,
  HistoricalContest,
  NotificationItem,
  Participant,
  RewardBatch,
  RoomLeaderboardEntry,
} from '../types';

interface ConsoleContextValue {
  isAuthenticated: boolean;
  login: (email: string) => void;
  logout: () => void;
  adminEmail: string;
  setAdminEmail: (email: string) => void;
  contests: Contest[];
  addContest: (contest: Contest) => void;
  updateContestStatus: (id: string, status: ContestStatus) => void;
  rooms: BattleRoom[];
  participants: Participant[];
  leaderboard: RoomLeaderboardEntry[];
  rewardBatches: RewardBatch[];
  distributeBatch: (batchId: string) => void;
  notifications: NotificationItem[];
  sendNotification: (item: Omit<NotificationItem, 'id' | 'sentAt' | 'deliveryStatus'>) => void;
  auditLogs: AuditLogEntry[];
  historicalContests: HistoricalContest[];
  globalSearch: string;
  setGlobalSearch: (q: string) => void;
  toast: string | null;
  showToast: (message: string) => void;
}

const ConsoleContext = createContext<ConsoleContextValue | null>(null);

export function ConsoleProvider({ children }: { children: React.ReactNode }) {
  const [isAuthenticated, setIsAuthenticated] = useState<boolean>(() => {
    return localStorage.getItem('skillverse_auth') === 'true';
  });
  const [adminEmail, setAdminEmail] = useState('priya.sharma@skillverse.edu.in');
  const [contests, setContests] = useState<Contest[]>(INITIAL_CONTESTS);
  const [rooms] = useState<BattleRoom[]>(INITIAL_BATTLE_ROOMS);
  const [participants] = useState<Participant[]>(INITIAL_PARTICIPANTS);
  const [leaderboard] = useState<RoomLeaderboardEntry[]>(INITIAL_LEADERBOARD);
  const [rewardBatches, setRewardBatches] = useState<RewardBatch[]>(INITIAL_REWARD_BATCHES);
  const [notifications, setNotifications] = useState<NotificationItem[]>(INITIAL_NOTIFICATIONS);
  const [auditLogs, setAuditLogs] = useState<AuditLogEntry[]>(INITIAL_AUDIT_LOGS);
  const [historicalContests] = useState<HistoricalContest[]>(INITIAL_HISTORICAL_CONTESTS);
  const [globalSearch, setGlobalSearch] = useState('');
  const [toast, setToast] = useState<string | null>(null);

  const showToast = (message: string) => {
    setToast(message);
    window.setTimeout(() => {
      setToast((current) => (current === message ? null : current));
    }, 3200);
  };

  const login = (email: string) => {
    setAdminEmail(email);
    setIsAuthenticated(true);
    localStorage.setItem('skillverse_auth', 'true');
  };

  const logout = () => {
    setIsAuthenticated(false);
    localStorage.removeItem('skillverse_auth');
  };

  const addContest = (contest: Contest) => {
    setContests((prev) => [contest, ...prev]);
    setAuditLogs((prev) => [
      {
        id: `al-${Date.now()}`,
        timestamp: 'Just now',
        admin: 'Priya Sharma',
        role: 'Super Admin',
        action: `${contest.status === 'Draft' ? 'Saved Draft' : 'Published Contest'} ${contest.code}`,
      },
      ...prev,
    ]);
  };

  const updateContestStatus = (id: string, status: ContestStatus) => {
    setContests((prev) => prev.map((c) => (c.id === id ? { ...c, status } : c)));
    const target = contests.find((c) => c.id === id);
    if (target) {
      setAuditLogs((prev) => [
        {
          id: `al-${Date.now()}`,
          timestamp: 'Just now',
          admin: 'Priya Sharma',
          role: 'Super Admin',
          action: `Updated ${target.code} status to ${status}`,
        },
        ...prev,
      ]);
      showToast(`${target.code} updated to ${status}`);
    }
  };

  const distributeBatch = (batchId: string) => {
    setRewardBatches((prev) =>
      prev.map((b) =>
        b.id === batchId ? { ...b, status: 'Distributed', safeguardLabel: 'Locked (Paid Once)' } : b,
      ),
    );
    showToast(`Reward batch ${batchId} distributed & locked against duplicate payout.`);
  };

  const sendNotification = (item: Omit<NotificationItem, 'id' | 'sentAt' | 'deliveryStatus'>) => {
    const newItem: NotificationItem = {
      ...item,
      id: `n-${Date.now()}`,
      sentAt: 'Just now',
      deliveryStatus: 'Delivered (48/48)',
    };
    setNotifications((prev) => [newItem, ...prev]);
    showToast('Notification dispatched to target Commerce students.');
  };

  return (
    <ConsoleContext.Provider
      value={{
        isAuthenticated,
        login,
        logout,
        adminEmail,
        setAdminEmail,
        contests,
        addContest,
        updateContestStatus,
        rooms,
        participants,
        leaderboard,
        rewardBatches,
        distributeBatch,
        notifications,
        sendNotification,
        auditLogs,
        historicalContests,
        globalSearch,
        setGlobalSearch,
        toast,
        showToast,
      }}
    >
      {children}
    </ConsoleContext.Provider>
  );
}

export function useConsole() {
  const ctx = useContext(ConsoleContext);
  if (!ctx) throw new Error('useConsole must be used inside ConsoleProvider');
  return ctx;
}
