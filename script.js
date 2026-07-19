document.addEventListener("DOMContentLoaded", () => {
    const photoBtn = document.getElementById("photoBtn");
    const audio = document.getElementById("secret-audio");

    // Click trigger on the polaroid image box
    photoBtn.addEventListener("click", () => {
        if (audio.paused) {
            audio.play().catch(error => {
                console.log("Audio playback failed. Ensure your file path is correct and user interacted with the page.", error);
            });
        } else {
            // If already playing, reset to beginning
            audio.currentTime = 0;
            audio.play();
        }
    });
});
