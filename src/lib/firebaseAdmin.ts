import { App, cert, getApps, initializeApp } from "firebase-admin/app";
import { getFirestore } from "firebase-admin/firestore";

let app: App;

if (!getApps().length) {
  const projectId = process.env.FIREBASE_PROJECT_ID;
  const clientEmail = process.env.FIREBASE_CLIENT_EMAIL;
  const rawPrivateKey = process.env.FIREBASE_PRIVATE_KEY || "";
  const privateKey = rawPrivateKey.replace(/\\n/g, "\n");

  if (projectId && clientEmail && rawPrivateKey) {
    app = initializeApp({
      credential: cert({
        projectId,
        clientEmail,
        privateKey,
      }),
      databaseURL: process.env.FIREBASE_DATABASE_URL,
    });
  } else {
    // Fall back to Application Default Credentials (useful on Firebase Hosting/Cloud Run)
    app = initializeApp();
  }
} else {
  app = getApps()[0]!;
}

export const adminDb = getFirestore(app);


