
function startBirthday() {

    document.getElementById("welcome")
        .classList.add("hidden");

    document.getElementById("birthday")
        .classList.remove("hidden");

    createBalloons();

}

function createBalloons() {

    const container =
        document.getElementById("balloons");

    const emojis = ["🎈", "🎉", "💖", "✨", "🎊"];

    for (let i = 0; i < 35; i++) {

        const balloon = document.createElement("div");

        balloon.className = "balloon";

        balloon.textContent =
            emojis[Math.floor(Math.random() * emojis.length)];

        balloon.style.left =
            Math.random() * 100 + "vw";

        balloon.style.animationDelay =
            Math.random() * 4 + "s";

        container.appendChild(balloon);

        setTimeout(() => {
            balloon.remove();
        }, 11000);

    }

}

function showFinalMessage() {

    document.getElementById("finalMessage")
        .textContent =
        "You are special! Keep smiling forever! ❤️";

}
