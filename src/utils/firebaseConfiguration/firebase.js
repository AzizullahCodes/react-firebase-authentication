//firebase.js 
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";
const firebaseConfig = {
  apiKey: "AIzaSyDXCBA570XCnI7xPjPUtrgbt_ZCDsCxeYs",
  authDomain: "reactjs-authentication-153b5.firebaseapp.com",
  projectId: "reactjs-authentication-153b5",
  storageBucket: "reactjs-authentication-153b5.firebasestorage.app",
  messagingSenderId: "82531454972",
  appId: "1:82531454972:web:868188c2b0f004b8986c79"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
const db = getFirestore(app)
export {auth,db}