// firebase-config.js
import { initializeApp } from "https://www.gstatic.com/firebasejs/11.9.1/firebase-app.js";
import { getAnalytics } from "https://www.gstatic.com/firebasejs/11.9.1/firebase-analytics.js";
import { getDatabase } from "https://www.gstatic.com/firebasejs/11.9.1/firebase-database.js";

// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  
  
  
  ADD YOUR FIREBASE SDK
  
  
  
  apiKey: "AIzaSyAcKXR6HmHpCRifbHdSkrBjcywOz_Q7CNM",
  authDomain: "panel-c1a2a.firebaseapp.com",
  databaseURL: "https://panel-c1a2a-default-rtdb.firebaseio.com",
  projectId: "panel-c1a2a",
  storageBucket: "panel-c1a2a.firebasestorage.app",
  messagingSenderId: "233286389642",
  appId: "1:233286389642:web:a26d0b661f116ff2d54273",
  measurementId: "G-GLY5RNMTQP"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);
const db = getDatabase(app);

// Export the initialized services
export { app, analytics, db };