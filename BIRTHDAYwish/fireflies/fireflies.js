
const container = document.getElementById("fireflies-container");
const popup = document.getElementById("message-popup");
const messageText = document.getElementById("message-text");
const closePopup = document.getElementById("close-popup");
const counter = document.getElementById("counter");

const messages = [
    "You are a beautiful reason for someone to smile. ❤️",
    "May your life always sparkle like these little lights.",
    "You deserve all the happiness in the universe.",
    "Never forget how special you are.",
    "Your smile makes ordinary moments magical.",
    "May every little dream find its way to you.",
    "You make the world a little brighter.",
    "Keep shining, even on cloudy days.",
    "Some people are like stars. You are one of them.",
    "May your journey always be filled with beautiful surprises.",
    "You are one of a kind. Never change that.",
    "A thousand little lights, and each one celebrates you.",
    "May happiness always find your way.",
    "You deserve beautiful memories and endless smiles.",
    "Your presence makes ordinary days special.",
    "Keep believing in all the beautiful things ahead.",
    "May every sunrise bring you a new reason to smile.",
    "You are a little bit of magic in this world.",
    "Never stop dreaming, wishing and shining.",
    "The world is brighter with people like you."
];

const totalFireflies = 100;

let discovered = 0;
let currentMessage = 0;
let heartCreated = false;
let autoStarted = false;

const fireflyElements = [];

function wait(ms) {
    return new Promise(resolve => setTimeout(resolve, ms));
}

function styleButton(button) {
    button.style.position = "absolute";
    button.style.left = "50%";
    button.style.bottom = "65px";
    button.style.transform = "translateX(-50%)";
    button.style.zIndex = "10";
    button.style.padding = "14px 24px";
    button.style.borderRadius = "30px";
    button.style.border = "1px solid #ffb8e5";
    button.style.background = "rgba(55, 25, 75, 0.95)";
    button.style.color = "#ffe4f5";
    button.style.fontSize = "14px";
    button.style.cursor = "pointer";
    button.style.boxShadow = "0 0 25px #e879d866";
    button.style.whiteSpace = "nowrap";
}

// Auto Button
const autoButton = document.createElement("button");
autoButton.textContent = "Start Auto Experience ✨";
styleButton(autoButton);
container.appendChild(autoButton);

// Create Fireflies
function createFireflies() {
    for (let i = 0; i < totalFireflies; i++) {
        const firefly = document.createElement("button");

        firefly.className = "firefly";
        firefly.type = "button";
        firefly.setAttribute("aria-label", "Discover a little light");

        firefly.style.left = (2 + Math.random() * 96) + "%";
        firefly.style.top = (28 + Math.random() * 65) + "%";
        firefly.style.animationDelay = Math.random() * 5 + "s";
        firefly.style.animationDuration = (3 + Math.random() * 6) + "s";

        firefly.addEventListener("click", () => {
            if (autoStarted || firefly.classList.contains("discovered")) return;

            firefly.classList.add("discovered");
            discovered++;
            counter.textContent = discovered;

            showMessage();
        });

        container.appendChild(firefly);
        fireflyElements.push(firefly);
    }
}

function showMessage() {
    messageText.textContent = messages[currentMessage % messages.length];
    currentMessage++;
    popup.classList.add("show");
}

function hideMessage() {
    popup.classList.remove("show");
}

closePopup.addEventListener("click", hideMessage);

popup.addEventListener("click", (event) => {
    if (event.target === popup) hideMessage();
});

// Automatic Experience
async function startAutoExperience() {
    if (autoStarted) return;

    autoStarted = true;

    autoButton.disabled = true;
    autoButton.textContent = "Magic is happening... ✨";
    autoButton.style.opacity = "0.5";

    for (let i = 0; i < totalFireflies; i++) {
        const firefly = fireflyElements[i];

        firefly.classList.add("discovered");

        discovered++;
        counter.textContent = discovered;

        showMessage();

        await wait(2500);
    }

    hideMessage();
    autoButton.remove();

    await wait(800);
    showHeartButton();
}

autoButton.addEventListener("click", startAutoExperience);

// Heart Button
function showHeartButton() {
    const heartButton = document.createElement("button");

    heartButton.textContent = "Create Our Little Universe ❤️";
    styleButton(heartButton);
    container.appendChild(heartButton);

    heartButton.addEventListener("click", () => {
        if (heartCreated) return;

        heartCreated = true;
        heartButton.remove();

        hideMessage();
        createHeart();
    });
}

// Heart Formation
function createHeart() {
    const total = fireflyElements.length;

    fireflyElements.forEach((firefly, index) => {
        const t = (index / total) * Math.PI * 2;

        const x = 16 * Math.pow(Math.sin(t), 3);

        const y =
            13 * Math.cos(t)
            - 5 * Math.cos(2 * t)
            - 2 * Math.cos(3 * t)
            - Math.cos(4 * t);

        const left = 50 + x * 1.6;
        const top = 68 - ((y + 17) / 29) * 25;

        firefly.style.animation = "none";

        firefly.style.transition =
            `left 2s ease ${index * 0.015}s, top 2s ease ${index * 0.015}s, box-shadow 1s ease`;

        firefly.style.left = left + "%";
        firefly.style.top = top + "%";

        firefly.style.width = "11px";
        firefly.style.height = "11px";
        firefly.style.background = "#ffb8e5";

        firefly.style.boxShadow =
            "0 0 12px 4px #ffb8e5, 0 0 28px 9px #ff65ca, 0 0 45px 12px #c77dff";
    });

    setTimeout(showFinalMessage, 3500);
}

// Final Message + Continue Button
function showFinalMessage() {
    const finalMessage = document.createElement("div");

    finalMessage.innerHTML = `
        <div style="font-size:38px; color:#ffb8e5; text-shadow:0 0 20px #ff65ca;">
            ♥
        </div>
        <div style="font-size:22px; color:#ffe4f5; margin-top:8px;">
            A Little Universe For You
        </div>
        <div style="font-size:14px; color:#e9d7f5; margin-top:12px; line-height:1.7;">
            Out of all the little lights in this universe,<br>
            you will always be special. ✨
        </div>
    `;

    finalMessage.style.position = "absolute";
    finalMessage.style.left = "50%";
    finalMessage.style.top = "75%";
    finalMessage.style.transform = "translate(-50%, -50%)";
    finalMessage.style.width = "90%";
    finalMessage.style.textAlign = "center";
    finalMessage.style.zIndex = "9";
    finalMessage.style.opacity = "0";
    finalMessage.style.transition = "opacity 2s ease";

    container.appendChild(finalMessage);

    requestAnimationFrame(() => {
        finalMessage.style.opacity = "1";
    });

    setTimeout(showButterflyButton, 2500);
}

// Butterfly Navigation
function showButterflyButton() {
    const nextButton = document.createElement("button");

    nextButton.textContent = "Continue to Butterfly 🦋";
    styleButton(nextButton);

    nextButton.style.bottom = "15px";

    container.appendChild(nextButton);

    nextButton.addEventListener("click", () => {
        document.body.style.transition = "opacity 1.2s ease";
        document.body.style.opacity = "0";

        setTimeout(() => {
            window.location.href = "../butterfly/fly.html";
        }, 1200);
    });
}

createFireflies();
