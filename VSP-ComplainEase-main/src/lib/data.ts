import type { Complaint, User, Worker } from './types';

// Mock data is now fetched from Firestore. These arrays are kept for type reference but are not used at runtime.
export const mockUsers: User[] = [];
export const mockWorkers: Worker[] = [];

// mockComplaints is now deprecated in favor of Firestore.
// It will be removed in a future update.
export const mockComplaints: Complaint[] = [];
