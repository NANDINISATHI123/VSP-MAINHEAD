'use server';

import { collection, getDocs, addDoc, query, where } from 'firebase/firestore';
import { db } from '@/lib/firebase';
import type { User } from '@/lib/types';

export type AuthState = {
  success: boolean;
  error?: string;
  user?: User;
  isAdmin?: boolean;
} | null;

export async function loginAction(prevState: AuthState, formData: FormData): Promise<AuthState> {
  const name = formData.get('name') as string;
  const password = formData.get('password') as string;
  const intendedRole = formData.get('role') as 'user' | 'admin';

  if (!name || !password) {
    return { success: false, error: 'All fields are required.' };
  }

  if (intendedRole === 'admin') {
    if (name === 'siddx' && password === 'sidd@1111') {
        const adminUser: User = { id: 'admin', name: 'Admin', phone: 'admin@vsp.co.in' };
        return { success: true, user: adminUser, isAdmin: true };
    } else {
        return { success: false, error: "Invalid admin ID or password." };
    }
  }

  try {
    const usersRef = collection(db, 'users');
    const q = query(usersRef, where('name', '==', name));
    const querySnapshot = await getDocs(q);

    if (querySnapshot.empty) {
      return { success: false, error: "Invalid credentials. User not found." };
    }

    const userDoc = querySnapshot.docs[0];
    const user = { id: userDoc.id, ...userDoc.data() } as User;
    
    // Check password
    if (user.password !== password) {
      return { success: false, error: "Invalid credentials. Incorrect password." };
    }
    
    return { success: true, user, isAdmin: false };

  } catch (error) {
    console.error('Login error:', error);
    return { success: false, error: 'An unexpected server error occurred.' };
  }
}

export async function registerAction(prevState: AuthState, formData: FormData): Promise<AuthState> {
    const name = formData.get('name') as string;
    const phone = formData.get('phone') as string;
    const password = formData.get('password') as string;

    if (!name || !phone || !password) {
        return { success: false, error: 'All fields are required.' };
    }

    try {
        const usersRef = collection(db, 'users');
        const q = query(usersRef, where("name", "==", name));
        const querySnapshot = await getDocs(q);
        if (!querySnapshot.empty) {
            return { success: false, error: 'A user with this name already exists.' };
        }

        const docRef = await addDoc(usersRef, { name, phone, password });
        const newUser: User = { id: docRef.id, name, phone, password };

        return { success: true, user: newUser, isAdmin: false };

    } catch (error) {
        console.error('Registration error:', error);
        return { success: false, error: 'An unexpected server error occurred.' };
    }
}
