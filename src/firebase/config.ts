
// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics, isSupported } from "firebase/analytics";

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyAAV1TwYwximIC8pYKwgs69jIE4J6F-qqA",
  authDomain: "uyguncuavm.firebaseapp.com",
  projectId: "uyguncuavm",
  storageBucket: "uyguncuavm.firebasestorage.app",
  messagingSenderId: "789870829367",
  appId: "1:789870829367:web:aeb90b093573cfdf3644b2",
  measurementId: "G-NW931QB5D5"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Initialize Analytics (SSR compatibility check)
if (typeof window !== "undefined") {
  isSupported().then((supported) => {
    if (supported) {
      getAnalytics(app);
    }
  });
}

export { app, firebaseConfig };
