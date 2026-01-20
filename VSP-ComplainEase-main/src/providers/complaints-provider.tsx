'use client';

import {
  useEffect,
  useState,
  type ReactNode,
  useCallback
} from 'react';
import type { Complaint } from '@/lib/types';
import { ComplaintsContext } from '@/hooks/use-complaints';
import { db } from '@/lib/firebase';
import { 
    collection, 
    addDoc, 
    doc, 
    updateDoc, 
    Timestamp, 
    serverTimestamp, 
    query, 
    orderBy, 
    onSnapshot 
} from "firebase/firestore";


function isFirebaseTimestamp(obj: any): obj is Timestamp {
  return obj && typeof obj.toDate === 'function';
}

export function ComplaintsProvider({ children }: { children: ReactNode }) {
  const [complaints, setComplaints] = useState<Complaint[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const complaintsCollectionRef = collection(db, 'complaints');
    const complaintsQuery = query(complaintsCollectionRef, orderBy("createdAt", "desc"));
    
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
    }, (err: any) => {
      console.error("Error with real-time listener for complaints:", err);
      // The main user-facing error is now handled by AuthProvider.
      // We can still log this for debugging but won't show a UI error here.
      setLoading(false);
    });

    return () => unsubscribe();
  }, []);

  const addComplaint = useCallback(async (newComplaintData: {
    description: string;
    category: string;
    imagePreview: string | null;
    location: { lat: number; lng: number };
    userName: string;
    userId: string;
  }) => {
     try {
      const complaintsCollectionRef = collection(db, 'complaints');
      const complaintToAdd = {
        userId: newComplaintData.userId,
        userName: newComplaintData.userName,
        description: newComplaintData.description,
        category: newComplaintData.category,
        imageUrl: newComplaintData.imagePreview || "",
        location: newComplaintData.location,
        status: 'Pending' as const,
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
        logs: [
          {
            timestamp: new Date().toISOString(),
            status: 'Pending' as const,
            notes: 'Complaint registered.',
          },
        ],
      };
      await addDoc(complaintsCollectionRef, complaintToAdd);
    } catch (error) {
        console.error("Error adding complaint to Firestore:", error);
        throw new Error("Failed to submit complaint.");
    }
  }, []);

  const updateComplaint = useCallback(async (id: string, data: Partial<Complaint>) => {
    try {
        const complaintDoc = doc(db, 'complaints', id);
        await updateDoc(complaintDoc, {
            ...data,
            updatedAt: serverTimestamp()
        });
    } catch (error) {
        console.error("Error updating complaint:", error);
        throw new Error("Failed to update complaint.");
    }
  }, []);

  const value = { complaints, loading, addComplaint, updateComplaint };

  return (
    <ComplaintsContext.Provider value={value}>
      {children}
    </ComplaintsContext.Provider>
  );
}
