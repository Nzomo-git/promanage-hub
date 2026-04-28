import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";

const firebaseConfig = {
  apiKey: "AIzaSyAGi-Nrj3ow04UoNPHostL7Zv27K9BIqCM",
  authDomain: "promanage-hub-19814.firebaseapp.com",
  projectId: "promanage-hub-19814",
  storageBucket: "promanage-hub-19814.firebasestorage.app",
  messagingSenderId: "1001168994032",
  appId: "1:1001168994032:web:8fd90bc36ef8ad47654c35",
  measurementId: "G-Y14LZ36JZV"
};

const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);