import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";

const firebaseConfig = {
  apiKey: "AIzaSyBFxyuv3YXTRf1JlEpEe6BQr80e2tfP7U0",
  authDomain: "ontor-vai-ass-9.firebaseapp.com",
  projectId: "ontor-vai-ass-9",
  storageBucket: "ontor-vai-ass-9.firebasestorage.app",
  messagingSenderId: "504668302379",
  appId: "1:504668302379:web:842bc8c414badb8fed0e6e"
};

const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);