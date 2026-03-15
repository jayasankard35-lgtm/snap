import { initializeApp } from "https://www.gstatic.com/firebasejs/10.12.0/firebase-app.js";
import { getFirestore } from "https://www.gstatic.com/firebasejs/10.12.0/firebase-firestore.js";

 const firebaseConfig = {
    apiKey: "AIzaSyAxvcRNx-wfK3fK2pFkFbZ62X6mmbC4MOQ",
    authDomain: "snap-c4b13.firebaseapp.com",
    projectId: "snap-c4b13",
    storageBucket: "snap-c4b13.firebasestorage.app",
    messagingSenderId: "1061195540492",
    appId: "1:1061195540492:web:7283cc70093066d645a629",
    measurementId: "G-4FNJPZGGZP"
  };

const app = initializeApp(firebaseConfig);

export const db = getFirestore(app);