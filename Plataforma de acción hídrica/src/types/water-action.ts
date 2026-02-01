// Types for the water action platform

export type ReportType = 
  | 'leak' 
  | 'no-water' 
  | 'dirty-water' 
  | 'sewer' 
  | 'waste' 
  | 'theft';

export type Severity = 'low' | 'medium' | 'high' | 'critical';

export type AlertLevel = 'green' | 'yellow' | 'red';

export interface Report {
  id: string;
  type: ReportType;
  title: string;
  description: string;
  location: {
    lat: number;
    lng: number;
    address: string;
    colonia: string;
  };
  severity: Severity;
  imageUrl?: string;
  reportedBy: string;
  reportedAt: Date;
  status: 'pending' | 'verified' | 'in-progress' | 'resolved';
  upvotes: number;
  estimatedLiters?: number;
}

export interface ColoniaAlert {
  colonia: string;
  level: AlertLevel;
  reason: string;
  activeReports: number;
  recommendations: string[];
  lastUpdated: Date;
}

export interface Challenge {
  id: string;
  title: string;
  description: string;
  points: number;
  type: 'daily' | 'weekly' | 'one-time';
  completed: boolean;
  category: 'save' | 'report' | 'educate';
}

export interface UserProgress {
  totalPoints: number;
  level: number;
  reportsSubmitted: number;
  reportsVerified: number;
  litersRecovered: number;
  currentStreak: number;
  badges: string[];
}

export interface ColoniaRanking {
  colonia: string;
  litersRecovered: number;
  activeUsers: number;
  reportsResolved: number;
  rank: number;
  trend: 'up' | 'down' | 'same';
}

export interface Product {
  id: string;
  name: string;
  description: string;
  category: 'ahorro' | 'deteccion' | 'almacenamiento' | 'captacion';
  price: number;
  pointsPrice?: number;
  imageUrl: string;
  waterSavings: string;
}
