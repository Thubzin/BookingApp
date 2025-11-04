
import { initializeApp, getApps, getApp } from 'firebase/app';
import { getAuth } from 'firebase/auth';


const firebaseConfig = {
  apiKey: "AIzaSyBglc6CdnUg9f5amQaqX11uMDYjWoSOqtA",
  authDomain: "bookings-ea7f9.firebaseapp.com",
  projectId: "bookings-ea7f9",
  storageBucket: "bookings-ea7f9.appspot.com",
  messagingSenderId: "559636337777",
  appId: "1:559636337777:web:cd870998f99f13ac4f77d0",
  measurementId: "G-BL2T9SBEEP"
};


const app = !getApps().length ? initializeApp(firebaseConfig) : getApp();

export const auth = getAuth(app);

