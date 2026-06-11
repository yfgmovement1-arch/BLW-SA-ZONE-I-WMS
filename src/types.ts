export type ViewType = 'dashboard' | 'registry' | 'submissions' | 'soul-winning' | 'finance' | 'settings' | 'users' | 'pastors';

export interface Pastor {
  id: string;
  name: string;
  title: string;
  contact: string;
  churchId?: string;
  status: 'Active' | 'Inactive';
}

export interface Church {
  id: string;
  name: string;
  location: string;
  pastor: string;
  contact: string;
  status: 'Active' | 'Inactive';
  group: string;
  soulTarget: number;
  soulsWon: number;
}

export interface FinanceEntry {
  id: string;
  category: string;
  amount: number;
  date: string;
  status: 'Verified' | 'Under Review' | 'Needs Clarification';
}

export interface ReportSubmission {
  id: string;
  reportType: string;
  submissionDate: string;
  period: string;
  attendance: number;
  newSouls: number;
  firstTimers: number;
  testimonies: string;
  status: 'Approved' | 'Pending' | 'Overdue';
}

export interface SoulWinningRecord {
  id: string;
  churchName: string;
  soulsWon: number;
  outreachType: string;
  date: string;
  status: 'Verified' | 'Pending';
}

export interface ActivityLog {
  id: string;
  title: string;
  description: string;
  time: string;
  type: 'achievement' | 'alert' | 'update' | 'success';
}
