import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyDIGOKjScXKrDUJ2OTUFmnLr1VfdleocB4",
  authDomain: "fantamatoriale-bonito.firebaseapp.com",
  projectId: "fantamatoriale-bonito",
  storageBucket: "fantamatoriale-bonito.firebasestorage.app",
  messagingSenderId: "1098920625265",
  appId: "1:1098920625265:web:6dde4d5d578302bf8787d0",
};

const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);
export const db = getFirestore(app);

export default app;