import type { Organization, Queue, User, Appointment } from '@/lib/types';
import { PlaceHolderImages } from '@/lib/placeholder-images';

const bankImage = PlaceHolderImages.find(p => p.id === 'bank-service');
const hospitalImage = PlaceHolderImages.find(p => p.id === 'hospital-service');
const serviceCenterImage = PlaceHolderImages.find(p => p.id === 'service-center');
const avatar1 = PlaceHolderImages.find(p => p.id === 'user-avatar-1');
const avatar2 = PlaceHolderImages.find(p => p.id === 'user-avatar-2');
const avatar3 = PlaceHolderImages.find(p => p.id === 'user-avatar-3');
const avatar4 = PlaceHolderImages.find(p => p.id === 'user-avatar-4');
const adminAvatar = PlaceHolderImages.find(p => p.id === 'admin-avatar');

export const users: User[] = [
  { id: 'user-1', name: 'Alice Johnson', email: 'alice@example.com', role: 'user', avatarUrl: avatar1?.imageUrl },
  { id: 'user-2', name: 'Bob Williams', email: 'bob@example.com', role: 'user', avatarUrl: avatar2?.imageUrl },
  { id: 'user-3', name: 'Charlie Brown', email: 'charlie@example.com', role: 'user', avatarUrl: avatar3?.imageUrl },
  { id: 'user-4', name: 'Diana Miller', email: 'diana@example.com', role: 'user', avatarUrl: avatar4?.imageUrl },
  { id: 'admin-1', name: 'Admin', email: 'admin@queueease.com', role: 'admin', avatarUrl: adminAvatar?.imageUrl },
];

export const organizations: Organization[] = [
    { id: 'org-1', name: 'City General Hospital', category: 'Hospital', imageUrl: hospitalImage?.imageUrl || '', imageHint: hospitalImage?.imageHint || 'hospital' },
    { id: 'org-2', name: 'Capital Trust Bank', category: 'Bank', imageUrl: bankImage?.imageUrl || '', imageHint: bankImage?.imageHint || 'bank' },
    { id: 'org-3', name: 'Civic Service Center', category: 'Service Center', imageUrl: serviceCenterImage?.imageUrl || '', imageHint: serviceCenterImage?.imageHint || 'government' },
];

export const queues: Queue[] = [
  { id: 'q-1', organizationId: 'org-1', name: 'Cardiology Dept.', averageServiceTime: 15, currentServingToken: 10, lastIssuedToken: 15, userCount: 5, liveUserIds: ['user-1', 'user-2', 'user-3', 'user-4'] },
  { id: 'q-2', organizationId: 'org-1', name: 'Pharmacy', averageServiceTime: 5, currentServingToken: 45, lastIssuedToken: 51, userCount: 6, liveUserIds: [] },
  { id: 'q-3', organizationId: 'org-2', name: 'Personal Banking', averageServiceTime: 10, currentServingToken: 101, lastIssuedToken: 104, userCount: 3, liveUserIds: [] },
  { id: 'q-4', organizationId: 'org-2', name: 'Business Accounts', averageServiceTime: 20, currentServingToken: 22, lastIssuedToken: 22, userCount: 0, liveUserIds: [] },
  { id: 'q-5', organizationId: 'org-3', name: 'Passport Renewal', averageServiceTime: 8, currentServingToken: 3, lastIssuedToken: 9, userCount: 6, liveUserIds: [] },
];

export const appointments: Appointment[] = [
  { id: 'apt-1', userId: 'user-1', queueId: 'q-1', tokenNumber: 13, status: 'waiting', joinTime: new Date(Date.now() - 10 * 60000).toISOString() },
  { id: 'apt-2', userId: 'user-2', queueId: 'q-1', tokenNumber: 11, status: 'next', joinTime: new Date(Date.now() - 25 * 60000).toISOString() },
  { id: 'apt-3', userId: 'user-3', queueId: 'q-1', tokenNumber: 12, status: 'waiting', joinTime: new Date(Date.now() - 15 * 60000).toISOString() },
  { id: 'apt-4', userId: 'user-4', queueId: 'q-1', tokenNumber: 10, status: 'serving', joinTime: new Date(Date.now() - 30 * 60000).toISOString() },
  // Completed appointments for analytics
  { id: 'apt-5', userId: 'user-1', queueId: 'q-1', tokenNumber: 9, status: 'completed', joinTime: new Date(new Date().setHours(10, 30, 0, 0)).toISOString() },
  { id: 'apt-6', userId: 'user-2', queueId: 'q-1', tokenNumber: 8, status: 'completed', joinTime: new Date(new Date().setHours(10, 15, 0, 0)).toISOString() },
  { id: 'apt-7', userId: 'user-3', queueId: 'q-3', tokenNumber: 100, status: 'completed', joinTime: new Date(new Date().setHours(11, 0, 0, 0)).toISOString() },
];
