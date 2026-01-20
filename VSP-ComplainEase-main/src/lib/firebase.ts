// Import the functions you need from the SDKs you need
import { initializeApp, getApps, getApp } from "firebase/app";
import { getFirestore, connectFirestoreEmulator } from "firebase/firestore";

// ======================================================================================
// ======================================================================================
// 🔥🔥🔥🔥🔥🔥🔥🔥🔥  ACTION REQUIRED! 🔥🔥🔥🔥🔥🔥🔥🔥🔥
// ======================================================================================
// ======================================================================================
//
// 1. Go to your Firebase project's settings in the Firebase Console:
//    https://console.firebase.google.com/project/vsp-complainease/settings/general
//
// 2. In the "Your apps" section, find your web app.
//
// 3. In the "SDK setup and configuration" section, select "Config".
//
// 4. Copy the entire 'firebaseConfig' object and paste it below,
//    REPLACING the placeholder object that starts with `projectId: "MUST_BE_REPLACED"`.
//
// ======================================================================================
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyBPAVRJKC6ot7tqMJ0qYDaCwrxyWKIBN6s",
  authDomain: "vsp-complainease.firebaseapp.com",
  projectId: "vsp-complainease",
  storageBucket: "vsp-complainease.firebasestorage.app",
  messagingSenderId: "503840467177",
  appId: "1:503840467177:web:890fa6aafeb17423136878",
  measurementId: "G-K218J99R60"
};
// ======================================================================================
// ======================================================================================


// Initialize Firebase
const app = getApps().length ? getApp() : initializeApp(firebaseConfig);
const db = getFirestore(app);


// Connect to Firestore emulator if the environment variable is set
if (process.env.NEXT_PUBLIC_USE_EMULATORS === 'true') {
  console.log("Development mode: Connecting to Firestore Emulator on 127.0.0.1:8082");
  try {
    // Make sure we only connect once, especially in dev with hot-reloading
    // @ts-ignore
    if (!db._settings.host) {
       connectFirestoreEmulator(db, '127.0.0.1', 7002);
    }
  } catch (e) {
    console.error("Error connecting to Firestore emulator. It might already be connected or not running.", e);
  }
}

export { db, firebaseConfig };
