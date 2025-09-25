// Mock Data for SpectrumCare Admin Dashboard
// This data simulates backend responses for FYP demonstration

export interface User {
  id: string;
  name: string;
  email: string;
  registrationDate: string;
  lastActive: string;
  screeningsCompleted: number;
  status: 'active' | 'inactive';
  riskLevel?: 'low' | 'moderate' | 'high';
}

export interface ScreeningResult {
  id: string;
  userId: string;
  userName: string;
  date: string;
  score: number;
  riskLevel: 'low' | 'moderate' | 'high';
  accuracy: number;
  duration: number; // in minutes
}

export interface CommunityPost {
  id: string;
  userId: string;
  userName: string;
  content: string;
  timestamp: string;
  flagged: boolean;
  reports: number;
  status: 'approved' | 'pending' | 'removed';
  category: 'question' | 'experience' | 'support' | 'resource';
}

export interface DashboardMetrics {
  totalUsers: number;
  activeUsers: number;
  screeningsCompleted: number;
  communityPosts: number;
  avgAccuracy: number;
  newUsersThisWeek: number;
}

export interface MLModelStats {
  accuracy: number;
  precision: number;
  recall: number;
  f1Score: number;
  totalPredictions: number;
  lastUpdated: string;
}

export interface ActivityData {
  date: string;
  users: number;
  screenings: number;
  posts: number;
}

// Mock Dashboard Metrics
export const dashboardMetrics: DashboardMetrics = {
  totalUsers: 1247,
  activeUsers: 892,
  screeningsCompleted: 2156,
  communityPosts: 743,
  avgAccuracy: 89.4,
  newUsersThisWeek: 34
};

// Mock Users Data
export const mockUsers: User[] = [
  {
    id: '1',
    name: 'Sarah Johnson',
    email: 'sarah.j@email.com',
    registrationDate: '2024-01-15',
    lastActive: '2024-01-20',
    screeningsCompleted: 3,
    status: 'active',
    riskLevel: 'moderate'
  },
  {
    id: '2',
    name: 'Michael Chen',
    email: 'mchen@email.com',
    registrationDate: '2024-01-10',
    lastActive: '2024-01-19',
    screeningsCompleted: 1,
    status: 'active',
    riskLevel: 'low'
  },
  {
    id: '3',
    name: 'Emily Rodriguez',
    email: 'emily.r@email.com',
    registrationDate: '2024-01-05',
    lastActive: '2024-01-15',
    screeningsCompleted: 5,
    status: 'inactive',
    riskLevel: 'high'
  }
];

// Mock Screening Results
export const mockScreeningResults: ScreeningResult[] = [
  {
    id: 'sc1',
    userId: '1',
    userName: 'Sarah Johnson',
    date: '2024-01-20',
    score: 65,
    riskLevel: 'moderate',
    accuracy: 92.3,
    duration: 15
  },
  {
    id: 'sc2',
    userId: '2',
    userName: 'Michael Chen',
    date: '2024-01-19',
    score: 35,
    riskLevel: 'low',
    accuracy: 89.7,
    duration: 12
  },
  {
    id: 'sc3',
    userId: '3',
    userName: 'Emily Rodriguez',
    date: '2024-01-18',
    score: 78,
    riskLevel: 'high',
    accuracy: 94.1,
    duration: 18
  }
];

// Mock Community Posts
export const mockCommunityPosts: CommunityPost[] = [
  {
    id: 'post1',
    userId: '1',
    userName: 'Sarah Johnson',
    content: 'Looking for advice on helping my child with social interactions at school. Any tips from other parents?',
    timestamp: '2024-01-20T10:30:00Z',
    flagged: false,
    reports: 0,
    status: 'approved',
    category: 'question'
  },
  {
    id: 'post2',
    userId: '2',
    userName: 'Michael Chen',
    content: 'Great experience with the screening process! Very thorough and helpful.',
    timestamp: '2024-01-19T15:45:00Z',
    flagged: false,
    reports: 0,
    status: 'approved',
    category: 'experience'
  },
  {
    id: 'post3',
    userId: '3',
    userName: 'Anonymous User',
    content: 'This content has been flagged for inappropriate language and requires moderation review.',
    timestamp: '2024-01-18T20:15:00Z',
    flagged: true,
    reports: 3,
    status: 'pending',
    category: 'support'
  },
  {
    id: 'post4',
    userId: '4',
    userName: 'Lisa Wang',
    content: 'Sharing some helpful resources I found for autism support groups in our area.',
    timestamp: '2024-01-17T09:20:00Z',
    flagged: false,
    reports: 0,
    status: 'approved',
    category: 'resource'
  }
];

// Mock ML Model Statistics
export const mockMLStats: MLModelStats = {
  accuracy: 89.4,
  precision: 87.2,
  recall: 91.8,
  f1Score: 89.4,
  totalPredictions: 2156,
  lastUpdated: '2024-01-20T08:00:00Z'
};

// Mock Activity Data for Charts
export const mockActivityData: ActivityData[] = [
  { date: '2024-01-14', users: 45, screenings: 23, posts: 12 },
  { date: '2024-01-15', users: 52, screenings: 31, posts: 15 },
  { date: '2024-01-16', users: 48, screenings: 28, posts: 9 },
  { date: '2024-01-17', users: 61, screenings: 35, posts: 18 },
  { date: '2024-01-18', users: 55, screenings: 42, posts: 14 },
  { date: '2024-01-19', users: 67, screenings: 38, posts: 21 },
  { date: '2024-01-20', users: 73, screenings: 45, posts: 16 }
];

// Login credentials for mock authentication
export const mockCredentials = {
  username: 'admin@spectrumcare.com',
  password: 'admin123'
};