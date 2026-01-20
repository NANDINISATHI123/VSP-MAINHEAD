'use client';

import { useEffect, useState } from 'react';
import { db } from '@/lib/firebase';
import { collection, query, where, onSnapshot, orderBy, Timestamp } from 'firebase/firestore';
import type { Complaint } from '@/lib/types';

function isFirebaseTimestamp(obj: any): obj is Timestamp {
  return obj && typeof obj.toDate === 'function';
}

export function useUserComplaints(userId: string | null | undefined) {
  const [complaints, setComplaints] = useState<Complaint[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!userId) {
      setComplaints([]);
      setLoading(false);
      return;
    }

    setLoading(true);
    
    const complaintsCollectionRef = collection(db, 'complaints');
    // Query for complaints by the specific user, and order them by creation date on the server.
    // This requires a composite index on `userId` and `createdAt`.
    const complaintsQuery = query(
        complaintsCollectionRef, 
        where("userId", "==", userId),
        orderBy("createdAt", "desc")
    );

    const unsubscribe = onSnapshot(complaintsQuery, (querySnapshot) => {
      const fetchedComplaints: Complaint[] = querySnapshot.docs.map((doc) => {
        const docData = doc.data();
        const createdAt = docData.createdAt;
        const updatedAt = docData.updatedAt;

        return {
          ...docData,
          id: doc.id,
          createdAt: isFirebaseTimestamp(createdAt) ? createdAt.toDate().toISOString() : new Date().toISOString(),
          updatedAt: isFirebaseTimestamp(updatedAt) ? updatedAt.toDate().toISOString() : new Date().toISOString(),
          logs: docData.logs || [],
        } as Complaint;
      });
      
      setComplaints(fetchedComplaints);
      setLoading(false);
    }, (error) => {
      console.error("Error fetching user complaints:", error);
      setLoading(false);
    });

    return () => unsubscribe();
  }, [userId]);

  return { complaints, loading };
}
