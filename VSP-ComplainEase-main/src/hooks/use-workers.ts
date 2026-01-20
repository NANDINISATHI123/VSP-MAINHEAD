'use client';

import { useState, useEffect } from 'react';
import type { Worker } from '@/lib/types';

// A constant list of workers for the application.
const constantWorkers: Worker[] = [
    { id: 'worker-sidd', name: 'sidd', shift: 'A', expertise: 'Mechanical', isAvailable: true },
    { id: 'worker-nandini', name: 'nandini', shift: 'B', expertise: 'Electrical', isAvailable: true },
    { id: 'worker-khyati', name: 'khyati', shift: 'C', expertise: 'Logistics', isAvailable: true },
];

export function useWorkers() {
  const [workers, setWorkers] = useState<Worker[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // This hook now returns a constant list of workers instead of fetching from Firestore.
    setWorkers(constantWorkers);
    setLoading(false);
  }, []);

  return { workers, loading };
}
