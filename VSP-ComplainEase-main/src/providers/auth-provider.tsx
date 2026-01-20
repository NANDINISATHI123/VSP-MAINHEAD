'use client';

import { useState, useEffect, type ReactNode } from 'react';
import { AuthContext } from '@/hooks/use-auth';
import type { User } from '@/lib/types';
import { db, firebaseConfig } from '@/lib/firebase';
import { 
    collection, 
    query, 
    getDocs,
    getDoc, 
    doc,
    limit
} from "firebase/firestore";
import { Button } from '@/components/ui/button';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { Terminal } from 'lucide-react';


function FirebaseErrorDisplay({ code, message, projectId }: { code: string | null, message: string, projectId: string | undefined }) {
    if (!projectId || projectId.includes('YOUR_PROJECT_ID') || !firebaseConfig.apiKey.startsWith('AIza')) {
      return (
        <div className="flex flex-col items-center justify-center h-screen w-full gap-4 text-center p-4 bg-background">
          <Alert variant="destructive" className="max-w-2xl">
            <Terminal className="h-4 w-4" />
            <AlertTitle className="text-xl font-bold">Action Required: Configure Firebase</AlertTitle>
            <AlertDescription className="text-base space-y-3 py-2 text-left">
              <p>Your Firebase project credentials are not set up in the code.</p>
              <p>Please open the file <code className="p-1 rounded bg-muted font-mono text-sm">src/lib/firebase.ts</code> and paste your project's configuration object into the `firebaseConfig` variable.</p>
              <p className="text-sm text-muted-foreground">You can find this configuration in your project's settings in the Firebase Console.</p>
            </AlertDescription>
          </Alert>
           <Button onClick={() => window.location.reload()}>I have fixed my settings. Retry Connection.</Button>
        </div>
      );
    }

    const firestoreRulesUrl = `https://console.firebase.google.com/project/${projectId}/firestore/rules`;

    return (
        <div className="flex flex-col items-center justify-center h-screen w-full gap-4 text-center p-4 bg-background">
            <Alert variant="destructive" className="max-w-3xl">
                <Terminal className="h-4 w-4" />
                <AlertTitle className="text-xl font-bold">Firebase Connection Error</AlertTitle>
                <AlertDescription className="text-base text-left space-y-4 py-2">
                    <p>The app is failing to connect to your Firestore database. The most likely cause is incorrect security rules in the Firebase console.</p>
                    
                     <div className="p-4 border-yellow-500/50 rounded-md bg-yellow-500/10">
                        <h3 className="font-semibold text-lg text-yellow-900 dark:text-yellow-200">Technical Details</h3>
                        <p className="text-sm text-yellow-800 dark:text-yellow-300 mt-1">The specific error from Firebase is:</p>
                        <pre className='mt-2 p-2 rounded bg-black/10 text-destructive text-xs overflow-x-auto font-mono'>
                            Code: {code || 'unknown'}{'\n'}
                            Message: {message}
                        </pre>
                        <p className="text-xs text-yellow-700 dark:text-yellow-400 mt-2">This error confirms the app is communicating with Firebase, but a specific request was denied by your security rules.</p>
                    </div>

                    <div className="p-4 border rounded-md">
                        <h3 className="font-semibold text-lg">1. Create a Firestore Database</h3>
                        <p className="text-sm">First, ensure you have created a Firestore database instance within your Firebase project (<span className="font-mono">{projectId}</span>). Go to the "Build" &gt; "Firestore Database" section in the Firebase Console and click "Create database" if you haven't already.</p>
                    </div>

                    <div className="p-4 border rounded-md">
                        <h3 className="font-semibold text-lg">2. Update Security Rules (Most Likely Cause)</h3>
                        <p className="text-sm mb-2">For development, your Firestore security rules must allow read and write access. Your current rules are likely too restrictive.</p>
                        <p className="text-sm mb-2">
                            <a href={firestoreRulesUrl} target="_blank" rel="noopener noreferrer" className="underline text-primary">Click here to go to your Firestore Rules page</a>, then replace the entire content of the editor with the following:
                        </p>
                         <pre className='p-2 rounded bg-muted text-muted-foreground text-xs overflow-x-auto'>
{`rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    // This rule allows anyone to read and write to any document.
    // This is insecure and for development only.
    match /{document=**} {
      allow read, write: if true;
    }
  }
}`}
                      </pre>
                       <p className="text-xs text-muted-foreground mt-2">After pasting the new rules, click the "Publish" button and then refresh this page.</p>
                    </div>
                </AlertDescription>
            </Alert>
            <Button onClick={() => window.location.reload()}>I have fixed my settings. Retry Connection.</Button>
        </div>
    );
}

export function AuthProvider({ children }: { children: ReactNode }) {
  const [currentUser, setCurrentUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<{ code: string | null, message: string } | null>(null);

  useEffect(() => {
    const initializeAuth = async () => {
      try {
        if (!firebaseConfig.projectId || firebaseConfig.projectId.includes('YOUR_PROJECT_ID') || !firebaseConfig.apiKey.startsWith('AIza') || !firebaseConfig.authDomain) {
          throw new Error('Firebase config is not set.');
        }

        // 1. Test Firestore connection by trying to read from a collection.
        const testQuery = query(collection(db, "users"), limit(1));
        await getDocs(testQuery);

        // 2. Check for a stored user session.
        const storedUser = localStorage.getItem('currentUser');
        if (storedUser) {
          const parsedUser: User = JSON.parse(storedUser);
          
          // Special handling for the admin user, which doesn't exist in Firestore.
          if (parsedUser.id === 'admin') {
            setCurrentUser(parsedUser);
          } else {
            // For regular users, verify they still exist in the database.
            const userDocRef = doc(db, 'users', parsedUser.id);
            const docSnap = await getDoc(userDocRef);
            if (docSnap.exists()) {
               setCurrentUser({ id: docSnap.id, ...docSnap.data() } as User);
            } else {
              // The user existed in storage but not in the DB, so clear the session.
              console.warn(`User with ID ${parsedUser.id} found in localStorage but not in Firestore. Clearing session.`);
              localStorage.removeItem('currentUser');
            }
          }
        }
        setError(null);
      } catch (err: any) {
        console.error("Firebase Initialization Error:", err);
        setError({
          code: err.code || 'initialization-error',
          message: err.message || "An unknown error occurred during initialization."
        });
      } finally {
        setLoading(false);
      }
    };

    initializeAuth();
  }, []);

  const logout = () => {
    localStorage.removeItem('currentUser');
    setCurrentUser(null);
  };
  
  const value = { currentUser, setCurrentUser, logout };

  if (loading) {
    return <div className="flex items-center justify-center h-screen w-full">Loading...</div>;
  }
  
  if (error) {
    return (
      <FirebaseErrorDisplay 
        code={error.code} 
        message={error.message}
        projectId={firebaseConfig.projectId}
      />
    );
  }

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
}
