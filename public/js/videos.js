
import { auth, functions } from "./firebase.js";

import {
    onAuthStateChanged,
    signOut
} from "https://www.gstatic.com/firebasejs/11.10.0/firebase-auth.js";

import {
    httpsCallable
} from "https://www.gstatic.com/firebasejs/11.10.0/firebase-functions.js";

const resourceLinks = document.querySelectorAll(".resource-link");

const videoPlayer = document.getElementById("videoPlayer");

const videoFrame = document.getElementById("videoFrame");

const videoTitle = document.getElementById("videoTitle");

let initialized = false;

onAuthStateChanged(auth, async (user) => {

    if (!user) {
        window.location.replace("index.html");
        return;
    }

    try {

        const checkVideoAccess = httpsCallable(
            functions,
            "checkVideoAccess"
        );

        const result = await checkVideoAccess();

        if (!result.data.allowed) {
            window.location.replace("caution.html");
            return;
        }

        initializeVideoLinks();

    } catch (error) {

        console.error(error);

        window.location.replace("caution.html");

    }

});

function getYouTubeId(url) {

    try {

        const parsed = new URL(url);

        if (parsed.hostname === "youtu.be") {
            return parsed.pathname.slice(1);
        }

        if (parsed.hostname.endsWith("youtube.com")) {

            if (parsed.pathname === "/watch") {
                return parsed.searchParams.get("v");
            }

            if (parsed.pathname.startsWith("/embed/")) {
                return parsed.pathname.split("/")[2];
            }

        }

    } catch (error) {

        return null;

    }

    return null;

}

function initializeVideoLinks() {

    if (initialized) return;

    initialized = true;

    resourceLinks.forEach((link) => {

        link.addEventListener("click", () => {

            const videoURL = link.dataset.video;

            const videoID = getYouTubeId(videoURL);

            if (!videoID) {

                alert("This video link is not valid.");

                return;

            }

            videoTitle.textContent = link.textContent.trim();

            videoFrame.src =
                "https://www.youtube.com/embed/" +
                encodeURIComponent(videoID) +
                "?autoplay=1&controls=1&rel=0";

            videoPlayer.classList.add("active");

            videoPlayer.scrollIntoView({
                behavior: "smooth",
                block: "start"
            });

        });

    });

}

const logoutButton = document.getElementById("logoutButton");

logoutButton.addEventListener("click", async () => {

    await signOut(auth);

    window.location.replace("index.html");

});
