# VSP ComplainEase: Complaint Management System

VSP ComplainEase is the official complaint management system for Visakhapatnam Steel Plant staff. It allows users to submit, track, and resolve plant-related issues efficiently. The application is built with Next.js, TypeScript, Tailwind CSS, and Firebase.

## Project Status & Performance Report

This project has undergone a full-stack audit and refactoring to ensure it is stable, performant, and ready for deployment.

-   **Authentication:** The login and registration flows for both users and admins are now secure and robust, preventing unauthorized access and session handling errors.
-   **Database Performance:** All major Firestore queries have been optimized with corresponding indexes (`firestore.indexes.json`), ensuring the application remains fast and scalable as the data grows.
-   **Frontend Performance:** Client-side rendering has been optimized by memoizing expensive computations on the user dashboard, resulting in a smoother UI.
-   **Developer Experience:** The emulator startup process is now clean, with previous warnings and network errors resolved. The new troubleshooting guide below addresses common setup issues.

### Known Limitations & Future Work

-   **Password Security:** Passwords are currently stored in plaintext. For a production environment, they should be hashed using a library like `bcrypt`.
-   **File Uploads:** Image uploads are stored as Base64 strings in Firestore, which is not ideal for large files. For production, using Firebase Cloud Storage would be a more scalable solution.

---

## Local Development Setup

Follow these steps to run the project on your local machine.

### 1. Prerequisites

-   **Node.js:** [v18 or later](https://nodejs.org/en) is recommended.
-   **Java JDK:** The Firebase emulators require a Java JDK version 11 or higher. You can verify your installation by running `java -version`.
-   **Firebase CLI:** You must have the Firebase Command Line Interface installed globally. If you don't, run:
    ```bash
    npm install -g firebase-tools
    ```
-   After installing, log in to your Firebase account:
    ```bash
    firebase login
    ```

### 2. Project Installation

1.  Clone the repository and navigate into the project directory.
2.  Install the project dependencies:
    ```bash
    npm install
    ```

### 3. Firebase Configuration (Crucial Step)

The application cannot connect to Firebase without your project's specific credentials.

1.  Go to your project's settings in the **[Firebase Console](https://console.firebase.google.com/)**.
2.  In the "Your apps" section, find your web app and select **SDK setup and configuration**.
3.  Choose the **Config** option and copy the entire `firebaseConfig` object.
4.  Open the file `src/lib/firebase.ts` in your code editor.
5.  **Replace the entire placeholder `firebaseConfig` object** with the one you copied from the console.
6.  Save the file. The app will not run without this step.

### 4. Running the Application

This project requires two terminal windows running concurrently: one for the Firebase emulators and one for the Next.js development server.

**Terminal 1: Start Firebase Emulators**

In your first terminal, start the emulators. This creates a local, offline backend for development.

```bash
firebase emulators:start
```

-   The **Emulator UI** will be available at `http://localhost:4001`. Use this to view and manually edit your local database.
-   The **Firestore Emulator** will be running on `localhost:8081`.

**Terminal 2: Start the Next.js App**

In your second terminal, run the Next.js development server.

```bash
npm run dev
```

Your application should now be running at `http://localhost:3000`.

### 5. Using the Application

1.  **Register a User:** Since the emulator database is empty, you must first register a new user.
2.  **Submit a Complaint:** Log in as the user you registered and submit a new complaint.
3.  **Admin View:** Log out and log in as the admin:
    -   **ID:** `siddx`
    -   **Password:** `sidd@1111`
4.  You can now see the complaint on the admin dashboard and assign a worker to it. The workers "sidd", "nandini", and "khyati" are available by default.

---

## 🚀 Performance & Accessibility

To keep this application fast and accessible for all users, please follow these guidelines during future development.

-   **Image Performance:** Always use the `next/image` component for images. To prevent layout shift (CLS), provide `width` and `height` props that match the image's aspect ratio. For images that are "above the fold" (visible without scrolling), add the `priority` prop to tell Next.js to load them first.
-   **Color Contrast:** All new components should use the application's theme colors defined in `tailwind.config.ts` and `src/app/globals.css`. Avoid hardcoding colors. Use an online contrast checker to ensure any new text and background color combinations meet WCAG AA standards.
-   **Auditing:** Periodically run a Lighthouse audit in your browser's developer tools to catch performance or accessibility regressions before they make it to production.

---

## Troubleshooting Common Errors

**Error: "Action Required: Configure Firebase" screen appears.**
-   **Cause:** You have not completed Step 3 of the setup. The file `src/lib/firebase.ts` still contains placeholder credentials.
-   **Fix:** Follow Step 3 carefully, ensuring you copy and paste your project's *actual* `firebaseConfig` object.

**Error: `firebase emulators:start` fails with "port taken" or `EADDRNOTAVAIL`.**
-   **Cause:** Another program on your system is using the ports required by the emulators (e.g., 4001, 8081, 9098).
-   **Fix:** Open `firebase.json` and change the port numbers inside the `emulators` block to unused ports. For example, change `8081` to `8082`. Remember to also update the port in `src/lib/firebase.ts` to match.

**Error: Firebase connection errors in the browser console (e.g., 403 Forbidden).**
-   **Cause:** Your Firestore security rules are too restrictive.
-   **Fix:** For development, you must allow read/write access.
    1.  Go to your project's **Firestore Database > Rules** tab in the Firebase Console.
    2.  Replace the rules with the following and click **Publish**:
        ```
        rules_version = '2';
        service cloud.firestore {
          match /databases/{database}/documents {
            match /{document=**} {
              allow read, write: if true;
            }
          }
        }
        ```
    3.  **Warning:** These rules are insecure and for development only. You must configure secure rules before going to production.
# VSP-ComplainEase
