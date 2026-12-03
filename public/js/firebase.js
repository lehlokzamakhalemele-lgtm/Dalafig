
import { initializeApp } from
"https://www.gstatic.com/firebasejs/11.10.0/firebase-app.js";

import { getAuth } from
"https://www.gstatic.com/firebasejs/11.10.0/firebase-auth.js";

const firebaseConfig = {
    apiKey: "AIzaSyDFdekHMdLFkev4GLMtkH8IiM14O9RaoDU",
    authDomain: "dalafig.firebaseapp.com",
    projectId: "dalafig",
    storageBucket: "dalafig.firebasestorage.app",
    messagingSenderId: "1024871210481",
    appId: "1:1024871210481:web:a0bcea78910512e38f3850"
};

const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);

