import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";
import { getAnalytics, isSupported, logEvent } from "firebase/analytics";

const firebaseConfig = {
  apiKey: import.meta.env.VITE_FIREBASE_API_KEY,
  authDomain: import.meta.env.VITE_FIREBASE_AUTH_DOMAIN,
  projectId: import.meta.env.VITE_FIREBASE_PROJECT_ID,
  storageBucket: import.meta.env.VITE_FIREBASE_STORAGE_BUCKET,
  messagingSenderId: import.meta.env.VITE_FIREBASE_MESSAGING_SENDER_ID,
  appId: import.meta.env.VITE_FIREBASE_APP_ID,
  measurementId: import.meta.env.VITE_FIREBASE_MEASUREMENT_ID
};

const hasFirebaseConfig = Object.values(firebaseConfig).every(Boolean);

let app = null;
let db = null;
let analytics = null;
let analyticsReady = Promise.resolve(null);

if (hasFirebaseConfig) {
  app = initializeApp(firebaseConfig);
  db = getFirestore(app);
  // Analytics works only in browser environments and supported contexts.
  if (typeof window !== "undefined") {
    analyticsReady = isSupported().then((supported) => {
      if (supported) analytics = getAnalytics(app);
      return analytics;
    }).catch(() => {
      analytics = null;
      return null;
    });
  }
}

async function trackEvent(name, params = {}) {
  try {
    const analyticsInstance = await analyticsReady;
    if (!analyticsInstance) return;
    logEvent(analyticsInstance, name, params);
  } catch {
    // Ignore analytics runtime errors so UI never breaks.
  }
}

export { db, analytics, hasFirebaseConfig, trackEvent };
export default app;
