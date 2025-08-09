
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
import { getAuth, GoogleAuthProvider } from "firebase/auth";

const firebaseConfig = {
  apiKey: "AIzaSyCqu0BK8Qdhti5m7kqf5jMrLUg30ZaWBP0",
  authDomain: "deepnexus-17a58.firebaseapp.com",
  projectId: "deepnexus-17a58",
  storageBucket: "deepnexus-17a58.firebasestorage.app",
  messagingSenderId: "1084206384823",
  appId: "1:1084206384823:web:62854f531c00ace9aaef32",
  measurementId: "G-B8FFWRE4TR"
};

// Initialize Firebase
export const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);
export const auth = getAuth(app)
export const googleProvider = new GoogleAuthProvider()