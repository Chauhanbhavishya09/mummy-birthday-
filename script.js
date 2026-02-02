document.addEventListener("DOMContentLoaded", function () {
    const btn = document.getElementById("nextBtn");
    const music = document.getElementById("bgMusic");
    const overlay = document.getElementById("musicOverlay");

    // user tap to enable music
    overlay.addEventListener("click", function () {
        music.volume = 0.6;
        music.play();
        overlay.style.display = "none";
    });

    btn.addEventListener("click", function () {
        document.getElementById("page1").classList.remove("active");
        document.getElementById("page2").classList.add("active");

        launchEffects();
    });

    function launchEffects() {
        const effects = document.getElementById("effects");
        effects.innerHTML = "";

        for (let i = 0; i < 20; i++) {
            createEmoji("🎈");
            createEmoji("❤️");
        }
    }

    function createEmoji(symbol) {
        const span = document.createElement("span");
        span.textContent = symbol;
        span.style.position = "absolute";
        span.style.left = Math.random() * 100 + "vw";
        span.style.bottom = "-30px";
        span.style.fontSize = "30px";
        span.style.animation = "floatUp 4s linear forwards";
        document.getElementById("effects").appendChild(span);
    }
});
