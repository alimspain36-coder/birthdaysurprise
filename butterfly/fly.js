
const butterfly = document.getElementById("butterfly");
const message = document.getElementById("love-message");
const continueButton = document.getElementById("continue-button");

function wait(ms) {
    return new Promise(resolve => setTimeout(resolve, ms));
}

/* BUTTERFLY MOVEMENT */

function flyTo(x, y, duration = 1800) {
    return new Promise(resolve => {
        butterfly.style.transition =
            `left ${duration}ms ease-in-out, top ${duration}ms ease-in-out`;

        butterfly.style.left = `${x}px`;
        butterfly.style.top = `${y}px`;

        setTimeout(resolve, duration);
    });
}

/* START BUTTERFLY JOURNEY */

async function startButterfly() {
    if (!butterfly || !message) return;

    butterfly.style.left = "-100px";
    butterfly.style.top = "50%";
    butterfly.style.opacity = "0";

    await wait(1000);

    butterfly.style.opacity = "1";

    await flyTo(window.innerWidth * 0.2, window.innerHeight * 0.3);
    await flyTo(window.innerWidth * 0.8, window.innerHeight * 0.2);
    await flyTo(window.innerWidth * 0.85, window.innerHeight * 0.65);
    await flyTo(window.innerWidth * 0.15, window.innerHeight * 0.75);
    await flyTo(window.innerWidth * 0.7, window.innerHeight * 0.4);
    await flyTo(window.innerWidth * 0.5, window.innerHeight * 0.55, 2500);

    await wait(1000);

    butterfly.style.transform = "scale(1.4)";

    await wait(1200);

    message.classList.remove("hidden");
}

/* CONTINUE TO DREAM GARDEN */

if (continueButton) {
    continueButton.addEventListener("click", async () => {

        if (continueButton.disabled) return;

        continueButton.disabled = true;
        continueButton.textContent = "Entering A Magical Garden... ✨";

        document.body.classList.add("leaving");

        await wait(1500);

        window.location.href = "../dream%20garden/garden.html";
    });
}

/* INITIALIZE */

window.addEventListener("load", startButterfly);
