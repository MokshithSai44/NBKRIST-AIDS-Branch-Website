import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

/* Firebase Configuration */
const firebaseConfig = {
  apiKey: "AIzaSyDtsphFJtpYjK-1sOCRq5zwsgHIsTss6Is",
  authDomain: "department-website-7e67c.firebaseapp.com",
  projectId: "department-website-7e67c",
  storageBucket: "department-website-7e67c.appspot.com",
  messagingSenderId: "286212805912",
  appId: "1:286212805912:web:b1bbad856d862919507a6d"
};

/* Initialize Firebase */
const app = initializeApp(firebaseConfig);

/* Export Services */
export const auth = getAuth(app);
export const db = getFirestore(app);
