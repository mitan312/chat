import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";

const firebaseConfig = {
  // apiKey: process.env.REACT_APP_FIREBASE_API_KEY||'AIzaSyCX_5i7KAFEOrToG8IbRdApyCmaVtGju20',
  // authDomain: process.env.REACT_APP_FIREBASE_AUTH_DOMAIN|| 'budget-f1fb9.firebaseapp.com',
  // projectId: process.env.REACT_APP_FIREBASE_PROJECT_ID||'budget-f1fb9',
  // storageBucket: process.env.REACT_APP_FIREBASE_STORAGE_BUCKET||'budget-f1fb9.firebasestorage.app',
  // messagingSenderId: process.env.REACT_APP_FIREBASE_MESSAGING_SENDER_ID||581260911317,
  // appId: process.env.REACT_APP_FIREBASE_APP_ID||'1:581260911317:web:2223dabf129f2f17dc785c' ,

  apiKey: "AIzaSyCX_5i7KAFEOrToG8IbRdApyCmaVtGju20",
  authDomain: "budget-f1fb9.firebaseapp.com",
  projectId: "budget-f1fb9",
  storageBucket: "budget-f1fb9.firebasestorage.app",
  messagingSenderId: "581260911317",
  appId: "1:581260911317:web:2223dabf129f2f17dc785c",
};

const app = initializeApp(firebaseConfig);

const auth = getAuth(app);

export default auth;
