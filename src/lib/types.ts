import { Timestamp } from "firebase/firestore";

export type UserRole = "worker" | "admin";

export interface User {
  id: string;
  role: UserRole;
  name: string;
  facilityId: string;
  language: string;
  createdAt: Timestamp;
}

export interface CheckIn {
  id: string;
  workerId: string;
  facilityId: string;
  moodScore: 1 | 2 | 3 | 4 | 5;
  comment: string;
  createdAt: Timestamp;
}

export interface Consultation {
  id: string;
  workerId: string;
  facilityId: string;
  category: string;
  message: string;
  status: "open" | "in_progress" | "resolved";
  createdAt: Timestamp;
}

export interface SupportRecord {
  id: string;
  workerId: string;
  adminId: string;
  facilityId: string;
  type: "interview" | "daily_support";
  content: string;
  nextAction: string;
  date: string;
  createdAt: Timestamp;
}

export type RiskLevel = "red" | "yellow" | "green";

export interface WorkerRiskInfo {
  worker: User;
  recentCheckIns: CheckIn[];
  riskLevel: RiskLevel;
  lastMoodScore: number | null;
  openConsultations: number;
}
