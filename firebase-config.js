// firebase-config.js
import { initializeApp } from "https://www.gstatic.com/firebasejs/11.9.1/firebase-app.js";
import { getAnalytics } from "https://www.gstatic.com/firebasejs/11.9.1/firebase-analytics.js";
import { getDatabase } from "https://www.gstatic.com/firebasejs/11.9.1/firebase-database.js";

const firebaseConfig = {
  apiKey: "AIzaSyBSxsHH3a25abe5AxF03RwgdPsAbqKfnBA",
  authDomain: "ffmax-ca4f7.firebaseapp.com",
  databaseURL: "https://ffmax-ca4f7-default-rtdb.firebaseio.com",
  projectId: "ffmax-ca4f7",
  storageBucket: "ffmax-ca4f7.firebasestorage.app",
  messagingSenderId: "376671374246",
  appId: "1:376671374246:android:3de7539facb114ffb4dd67"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);
const db = getDatabase(app);

// Export the initialized services
export { app, analytics, db };