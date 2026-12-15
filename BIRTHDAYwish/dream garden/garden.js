
const $ = (id) => document.getElementById(id);

const intro = $("intro");
const gardenScene = $("garden-scene");
const seed = $("magical-seed");
const flower = $("flower");
const gardenMessage = $("garden-message");
const giftScene = $("gift-scene");

function wait(ms) {
    return new Promise(resolve => setTimeout(resolve, ms));
}

/* STARS */

function createStars() {
    const stars = $("stars");
    if (!stars) return;

    stars.innerHTML = "";

    for (let i = 0; i < 130; i++) {
        const star = document.createElement("span");
        star.className = "star";
        star.style.left = Math.random() * 100 + "%";
        star.style.top = Math.random() * 75 + "%";
        star.style.animationDelay = Math.random() * 4 + "s";
        star.style.opacity = 0.3 + Math.random() * 0.7;
        stars.appendChild(star);
    }
}

/* BUTTERFLIES */

function createButterflies() {
    const container = $("butterflies");
    if (!container) return;

    container.innerHTML = "";

    for (let i = 0; i < 7; i++) {
        const butterfly = document.createElement("span");

        butterfly.className = "floating-butterfly";
        butterfly.textContent = "🦋";
        butterfly.style.left = (5 + Math.random() * 90) + "%";
        butterfly.style.top = (12 + Math.random() * 65) + "%";
        butterfly.style.animationDelay = (Math.random() * 5) + "s";
        butterfly.style.animationDuration = (7 + Math.random() * 7) + "s";
        butterfly.style.fontSize = (17 + Math.random() * 12) + "px";

        container.appendChild(butterfly);
    }
}

/* FALLING PETALS */

function createPetals() {
    const container = $("floating-petals");
    if (!container) return;

    container.innerHTML = "";

    for (let i = 0; i < 28; i++) {
        const petal = document.createElement("span");

        petal.className = "floating-petal";
        petal.textContent = "✿";
        petal.style.left = Math.random() * 100 + "%";
        petal.style.animationDelay = (Math.random() * 10) + "s";
        petal.style.animationDuration = (8 + Math.random() * 8) + "s";
        petal.style.fontSize = (10 + Math.random() * 12) + "px";

        container.appendChild(petal);
    }
}

/* START GARDEN */

async function startGarden() {
    const startButton = $("start-garden");

    if (startButton.disabled) return;

    startButton.disabled = true;
    intro.classList.add("hidden");
    gardenScene.classList.remove("hidden");

    await wait(1200);

    seed.classList.add("growing");

    await wait(2600);

    seed.style.display = "none";

    flower.classList.add("bloom");

    await wait(2800);

    createButterflies();
    createPetals();

    gardenMessage.classList.add("show");
}

/* MOVE TO GIFT */

$("gift-button").addEventListener("click", async () => {
    const button = $("gift-button");

    if (button.disabled) return;

    button.disabled = true;

    gardenScene.style.transition = "opacity 1.8s ease";
    gardenScene.style.opacity = "0";

    await wait(1800);

    gardenScene.classList.add("hidden");

    giftScene.classList.remove("hidden");
    giftScene.style.opacity = "0";

    requestAnimationFrame(() => {
        giftScene.style.transition = "opacity 1.8s ease";
        giftScene.style.opacity = "1";
    });
});

/* FINAL BIRTHDAY MESSAGE */

function showFinalMessage() {
    const giftBox = $("gift-box");
    const giftTitle = giftScene.querySelector("h2");
    const giftText = giftScene.querySelector("p");
    const openButton = $("open-gift");

    giftBox.style.display = "none";
    giftTitle.style.display = "none";
    giftText.style.display = "none";
    openButton.style.display = "none";

    const finalMessage = document.createElement("article");
    finalMessage.className = "final-message";

    finalMessage.innerHTML = `
        <div class="eyebrow">A LITTLE MESSAGE FOR YOU</div>

        <h2>Thank You For Your Patience ❤️</h2>

        <p>
            Thank you for being patient and taking the time
            to experience every little moment of this surprise.
        </p>

        <p>
            I hope this little world brought a smile to your face.
            Every detail was made with the hope of making your
            special day a little more beautiful.
        </p>

        <p>
            You deserve happiness, endless smiles, beautiful
            memories, and all the wonderful things life has to offer.
        </p>

        <div class="birthday-line">
            Happy Birthday! 🎂✨
        </div>

        <p>
            May your new year of life be filled with love,
            laughter, peaceful moments, and dreams coming true.
        </p>

        <p>With lots of warm wishes. ❤️</p>
    `;

    giftScene.appendChild(finalMessage);
}

/* OPEN PRESENT */

$("open-gift").addEventListener("click", async () => {
    const giftBox = $("gift-box");
    const button = $("open-gift");

    if (button.disabled) return;

    button.disabled = true;
    button.textContent = "Opening Your Surprise... ✨";

    giftBox.style.transition =
        "transform 1.5s ease, opacity 1.5s ease";

    giftBox.style.transform =
        "translateY(-130px) scale(1.4) rotate(12deg)";

    giftBox.style.opacity = "0";

    await wait(1600);

    showFinalMessage();
});

/* INITIALIZE */

createStars();

$("start-garden").addEventListener("click", startGarden);
