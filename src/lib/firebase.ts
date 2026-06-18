import { initializeApp, getApps } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";
import { getAnalytics, isSupported } from "firebase/analytics";
import { firebaseConfig } from "@/firebase/config";

const app = getApps().length === 0 ? initializeApp(firebaseConfig) : getApps()[0];

// Analytics is client-side only and needs a check for SSR
export const initAnalytics = async () => {
  if (typeof window !== "undefined" && await isSupported()) {
    return getAnalytics(app);
  }
  return null;
};

export const auth = getAuth(app);
export const db = getFirestore(app);
export { app };
