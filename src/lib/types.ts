export type User = {
  id: string;
  name: string;
  email: string;
  role: 'user' | 'admin';
  avatarUrl?: string;
};

export type Queue = {
  id: string;
  organizationId: string;
  name: string;
  averageServiceTime: number; // in minutes
  currentServingToken: number;
  lastIssuedToken: number;
  userCount: number;
  liveUserIds: string[];
};

export type Organization = {
    id: string;
    name: string;
    category: 'Hospital' | 'Bank' | 'Service Center';
    imageUrl: string;
    imageHint: string;
}

export type Appointment = {
  id: string;
  userId: string;
  queueId: string;
  tokenNumber: number;
  status: 'waiting' | 'next' | 'serving' | 'completed' | 'skipped' | 'cancelled';
  joinTime: string; // ISO 8601 format
};
