
import { auth, functions } from "./firebase.js";

import {
    onAuthStateChanged,
    signOut
} from "https://www.gstatic.com/firebasejs/11.10.0/firebase-auth.js";

import {
    httpsCallable
} from "https://www.gstatic.com/firebasejs/11.10.0/firebase-functions.js";

const form = document.getElementById("accessForm");

const message = document.getElementById("accessMessage");

const accessInput = document.getElementById("accessCode");

let currentUser = null;

onAuthStateChanged(auth, (user) => {

    if (!user) {
        window.location.replace("index.html");
        return;
    }

    currentUser = user;

});

accessInput.addEventListener("input", () => {

    accessInput.value = accessInput.value
        .replace(/\D/g, "")
        .slice(0, 5);

});

form.addEventListener("submit", async (e) => {

    e.preventDefault();

    if (!currentUser) return;

    const pin = accessInput.value.trim();

    if (!/^\d{5}$/.test(pin)) {

        message.textContent = "Enter a valid five-digit code.";
        return;

    }

    message.textContent = "Verifying access...";

    try {

        const verifyAccessPin = httpsCallable(
            functions,
            "verifyAccessPin"
        );

        const result = await verifyAccessPin({ pin });

        if (result.data.allowed === true) {

            window.location.replace("videos.html");

        } else {

            message.textContent = "Incorrect access code.";

        }

    } catch (error) {

        console.error(error);

        message.textContent =
            "Unable to verify your code. Please try again.";

    }

});

const logoutButton = document.getElementById("logoutButton");

logoutButton.addEventListener("click", async () => {

    await signOut(auth);

    window.location.replace("index.html");

});
