
import { auth } from "./firebase.js";

import {
    createUserWithEmailAndPassword,
    signInWithEmailAndPassword,
    onAuthStateChanged,
    signOut
} from "https://www.gstatic.com/firebasejs/11.10.0/firebase-auth.js";

// REGISTRATION
const registerForm = document.getElementById("registerForm");

if (registerForm) {
    registerForm.addEventListener("submit", async (e) => {
        e.preventDefault();

        const email = document.getElementById("registerEmail").value.trim();
        const password = document.getElementById("registerPassword").value;
        const confirmPassword = document.getElementById("confirmPassword").value;
        const message = document.getElementById("registerMessage");

        if (password !== confirmPassword) {
            message.textContent = "Passwords do not match.";
            return;
        }

        try {
            await createUserWithEmailAndPassword(auth, email, password);
            await signOut(auth);

            window.location.href = "login.html";
        } catch (error) {
            console.error("Registration error:", error);
            message.textContent = error.message;
        }
    });
}

// LOGIN
const loginForm = document.getElementById("loginForm");

if (loginForm) {
    loginForm.addEventListener("submit", async (e) => {
        e.preventDefault();

        const email = document.getElementById("loginEmail").value.trim();
        const password = document.getElementById("loginPassword").value;
        const message = document.getElementById("loginMessage");
        const button = loginForm.querySelector('button[type="submit"]');

        button.disabled = true;
        button.textContent = "Logging in...";
        message.textContent = "";

        try {
            const credential = await signInWithEmailAndPassword(
                auth,
                email,
                password
            );

            console.log("Login successful:", credential.user.uid);

            window.location.replace("content.html");

        } catch (error) {
            console.error("Login error:", error.code, error.message);

            message.textContent =
                `${error.code}: ${error.message}`;

            button.disabled = false;
            button.textContent = "Login";
        }
    });
}

// REDIRECT ALREADY AUTHENTICATED USERS
const currentPage = window.location.pathname;

if (
    currentPage.endsWith("/login.html") ||
    currentPage.endsWith("/register.html")
) {
    onAuthStateChanged(auth, (user) => {
        if (user) {
            window.location.replace("content.html");
        }
    });
}

