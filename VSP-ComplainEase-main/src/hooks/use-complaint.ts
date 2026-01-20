'use client';

import { useEffect, useState } from 'react';
import { db } from '@/lib/firebase';
import { doc, onSnapshot, Timestamp } from 'firebase/firestore';
import type { Complaint } from '@/lib/types';

function isFirebaseTimestamp(obj: any): obj is Timestamp {
  return obj && typeof obj.toDate === 'function';
}

export function useComplaint(id: string | null | undefined) {
  const [complaint, setComplaint] = useState<Complaint | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!id) {
      setComplaint(null);
      setLoading(false);
      return;
    }

    setLoading(true);
    
    const complaintDocRef = doc(db, 'complaints', id);

    const unsubscribe = onSnapshot(complaintDocRef, (docSnapshot) => {
      if (docSnapshot.exists()) {
        const docData = docSnapshot.data();
        const createdAt = docData.createdAt;
        const updatedAt = docData.updatedAt;

        const fetchedComplaint = {
          ...docData,
          id: docSnapshot.id,
          createdAt: isFirebaseTimestamp(createdAt) ? createdAt.toDate().toISOString() : new Date().toISOString(),
          updatedAt: isFirebaseTimestamp(updatedAt) ? updatedAt.toDate().toISOString() : new Date().toISOString(),
          logs: docData.logs || [],
        } as Complaint;
        setComplaint(fetchedComplaint);
      } else {
        console.warn(`Complaint with ID ${id} not found.`);
        setComplaint(null);
      }
      setLoading(false);
    }, (error) => {
      console.error(`Error fetching complaint ${id}:`, error);
      setLoading(false);
    });

    return () => unsubscribe();
  }, [id]);

  return { complaint, loading };
}
