export type ContestStatus =
  | 'Draft'
  | 'Scheduled'
  | 'Registration Open'
  | 'Full'
  | 'Live'
  | 'Completed'
  | 'Under Review'
  | 'Results Published'
  | 'Cancelled';

export type BattleType = '1v1 PvP' | 'Multiplayer (10P)' | '50P Multi-Room (5x10)' | '50P Single Room';

export interface Contest {
  id: string;
  code: string;
  title: string;
  subject: string;
  classLevel: string;
  topic: string;
  description: string;
  instructions: string;
  visibility: 'Public' | 'Invite Only';
  dateTime: string;
  type: BattleType;
  registered: number;
  capacity: number;
  status: ContestStatus;
  questionsCount: number;
  secondsPerQuestion: number;
  progressionMode: 'Synchronized Auto-Advance' | 'Self-Paced within Contest Timer';
  scoring: {
    correct: number;
    incorrect: number;
    unanswered: number;
    tieBreaker: 'Fastest Completion Time' | 'Fewer Incorrect Answers';
  };
  rewards: {
    first: string;
    second: string;
    third: string;
    badge: string;
  };
  roomsCount: number;
  onlineNow?: number;
  bannerUrl?: string;
}

export interface BattleRoom {
  id: string;
  code: string;
  name: string;
  contestId: string;
  contestTitle: string;
  format: 'Multi-Room' | 'Single-Room';
  capacity: number;
  registered: number;
  online: number;
  status: 'Live' | 'Scheduled' | 'Completed';
  note?: string;
}

export interface Participant {
  id: string;
  studentId: string;
  name: string;
  className: string;
  avatarUrl?: string;
  contestId: string;
  contestTitle: string;
  roomId: string;
  roomName: string;
  registrationStatus: 'Confirmed' | 'Waitlisted';
  connectionStatus: 'Online' | 'Disconnected';
  participationStatus: string;
  qAnswerStatus?: string;
  score?: number;
  correct?: number;
  wrong?: number;
}

export interface RoomLeaderboardEntry {
  rank: number;
  studentId: string;
  name: string;
  avatarUrl?: string;
  score: number;
  correct: number;
  incorrect: number;
  unanswered: number;
  accuracy: number;
  completionTime: string;
  roomId: string;
}

export interface RewardBatch {
  id: string;
  contestTitle: string;
  recipients: number;
  packageSummary: string;
  status: 'Ready to Distribute' | 'Distributed';
  safeguardLabel: string;
}

export interface NotificationItem {
  id: string;
  category: string;
  subject: string;
  message: string;
  sentAt: string;
  deliveryStatus: string;
}

export interface AuditLogEntry {
  id: string;
  timestamp: string;
  admin: string;
  role: string;
  action: string;
}

export interface HistoricalContest {
  id: string;
  name: string;
  completedDate: string;
  participants: number;
  rooms: number;
  resultsStatus: 'Published';
  topWinner: string;
  rewardsDistributed: string;
}

export type QuestionDifficulty = 'Easy' | 'Medium' | 'Hard';

export interface QuestionItem {
  id: string;
  prompt: string;
  options: [string, string, string, string];
  correctIndex: 0 | 1 | 2 | 3;
  difficulty: QuestionDifficulty;
  explanation: string;
}

export interface QuestionSet {
  id: string;
  title: string;
  subject: string;
  classLevel: string;
  topic: string;
  questions: QuestionItem[];
}
