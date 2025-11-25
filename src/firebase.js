import { initializeApp } from "firebase/app";
import {
  getFirestore,
  collection,
  addDoc,
  serverTimestamp,
} from "firebase/firestore";

const firebaseConfig = {
    apiKey: "AIzaSyDeUJGotR0mm8hPPjsiR9Rgc3_B81A63VU",
  authDomain: "my-portfolio-ed059.firebaseapp.com",
  projectId: "my-portfolio-ed059",
  storageBucket: "my-portfolio-ed059.firebasestorage.app",
  messagingSenderId: "1045446799732",
  appId: "1:1045446799732:web:46bd752bbdff3982af3c21",
  measurementId: "G-FDYBPLZKSX"
};

const app = initializeApp(firebaseConfig);
export const db = getFirestore(app);

export async function addContactMessage(data) {
  const docRef = await addDoc(collection(db, "contacts"), {
    ...data,
    createdAt: serverTimestamp(),
  });

  return docRef.id;
}