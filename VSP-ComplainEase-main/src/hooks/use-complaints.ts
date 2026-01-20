'use client';

import { createContext, useContext } from 'react';
import type { Complaint } from '@/lib/types';

export type ComplaintsContextType = {
  complaints: Complaint[];
  loading: boolean;
  addComplaint: (newComplaintData: {
    description: string;
    category: string;
    imagePreview: string | null;
    location: { lat: number; lng: number };
    userName: string;
    userId: string;
  }) => Promise<void>;
  updateComplaint: (id: string, data: Partial<Complaint>) => Promise<void>;
};

export const ComplaintsContext = createContext<ComplaintsContextType | undefined>(
  undefined
);

export function useComplaints() {
  const context = useContext(ComplaintsContext);
  if (context === undefined) {
    throw new Error('useComplaints must be used within a ComplaintsProvider');
  }
  return context;
}
