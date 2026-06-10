import { initializeApp } from "firebase/app";

import { getAuth } from "firebase/auth";

import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyBSkDuopML01n5dVn_IGtvupYl2MkN-jJg",
  authDomain: "fir-proyectoken.firebaseapp.com",
  projectId: "fir-proyectoken",
  storageBucket: "fir-proyectoken.firebasestorage.app",
  messagingSenderId: "561486253129",
  appId: "1:561486253129:web:3da51601d6277c08bb0398",
};

const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);

export const db = getFirestore(app);
