
const $ = (id) => document.getElementById(id);

const stageIds = [
    "rose-screen",
    "build-stage",
    "candle-stage",
    "wish-stage",
    "cut-stage",
    "gallery-stage",
    "final-stage"
];

function showStage(id) {
    stageIds.forEach(stageId => {
        $(stageId)?.classList.add("hidden");
    });

    $(id)?.classList.remove("hidden");
}

/* ORIGINAL CAKE */

const bakery = $("bakery");
const birthdayCake = $("birthday-cake");
const cakeWorkspace = bakery?.querySelector(".cake-workspace");

function preserveCake() {
    if (!birthdayCake || !cakeWorkspace) return;

    birthdayCake.querySelectorAll(".build-layer").forEach(layer => {
        layer.style.opacity = "1";
        layer.style.transform = "translateX(-50%) translateY(0) rotate(0)";
    });

    const cream = birthdayCake.querySelector(".build-cream");
    const drips = birthdayCake.querySelector(".cake-drips");
    const candles = birthdayCake.querySelector(".cake-candles");

    if (cream) {
        cream.style.opacity = "1";
        cream.style.transform = "scale(1)";
    }

    if (drips) {
        drips.style.opacity = "1";
        drips.style.transform = "scale(1)";
    }

    if (candles) candles.style.opacity = "1";
}

function showCakeOnly() {
    const holder = $("candle-cake-holder");

    preserveCake();

    if (!holder || !cakeWorkspace) return;

    holder.appendChild(cakeWorkspace);

    holder.style.display = "flex";
    holder.style.justifyContent = "center";
    holder.style.alignItems = "center";

    cakeWorkspace.style.display = "block";
    cakeWorkspace.style.opacity = "1";
    cakeWorkspace.style.visibility = "visible";
    cakeWorkspace.style.margin = "0 auto";
}

function restoreFullBakery() {
    if (!bakery || !cakeWorkspace) return;

    bakery.appendChild(cakeWorkspace);

    const holder = $("cut-cake-holder");

    if (holder) holder.appendChild(bakery);

    preserveCake();

    bakery.style.opacity = "1";
    bakery.style.transform = "none";

    const chef = bakery.querySelector(".chef");

    if (chef) {
        chef.style.opacity = "1";
        chef.style.transform = "translateX(0)";
    }
}

/* ROSE TO CAKE */

$("continue-button")?.addEventListener("click", () => {
    showStage("build-stage");

    const buildStage = $("build-stage");
    const caption = $("build-caption");
    const nextButton = $("build-next");

    buildStage.classList.remove("building");
    void buildStage.offsetWidth;
    buildStage.classList.add("building");

    nextButton.classList.add("hidden");
    nextButton.disabled = false;

    const captions = [
        [1400, "The first layer is ready..."],
        [2900, "Adding the second layer..."],
        [4400, "One more layer..."],
        [5700, "Adding smooth frosting..."],
        [7000, "Finishing the cake..."],
        [8100, "Your birthday cake is ready! 🎂"]
    ];

    captions.forEach(([delay, message]) => {
        setTimeout(() => {
            caption.textContent = message;
        }, delay);
    });

    setTimeout(() => {
        preserveCake();
        nextButton.classList.remove("hidden");
    }, 9000);
});

/* CANDLE SCENE */

$("build-next")?.addEventListener("click", () => {
    showCakeOnly();
    showStage("candle-stage");
});

/* BLOW CANDLES */

$("blow-button")?.addEventListener("click", () => {
    const flames = birthdayCake?.querySelectorAll(".cake-candles i");

    flames?.forEach(candle => {
        candle.classList.add("flame-off");
    });

    $("blow-button").disabled = true;
    $("blow-button").textContent = "Candles Blown! ✨";

    createConfetti();

    setTimeout(() => {
        showStage("wish-stage");
    }, 1600);
});

/* WISH */

$("wish-button")?.addEventListener("click", () => {
    restoreFullBakery();
    showStage("cut-stage");
});

/* CUT CAKE */

$("cut-button")?.addEventListener("click", () => {
    const knife = $("cake-knife");
    const button = $("cut-button");

    button.disabled = true;
    $("cut-caption").textContent = "Our chef is cutting the cake...";

    setTimeout(() => {
        knife?.classList.add("knife-cutting");
    }, 300);

    setTimeout(() => {
        $("cut-caption").textContent = "Your cake is ready to serve! ❤️";
        createConfetti();
    }, 1700);

    setTimeout(() => {
        showStage("gallery-stage");
    }, 3800);
});

/* AUTOMATIC PHOTO GALLERY */

function loadPhotos() {
    const gallery = $("photo-gallery");

    if (!gallery) return;

    const photos = [
        "photos/photo1.jpeg",
        "photos/photo2.jpeg",
        "photos/photo3.jpeg"
    ];

    gallery.innerHTML = "";

    photos.forEach((photoPath, index) => {
        const card = document.createElement("div");
        card.className = "memory-card";

        const image = document.createElement("img");
        image.src = photoPath;
        image.alt = `Beautiful birthday memory ${index + 1}`;
        image.loading = "lazy";

        image.onerror = () => {
            card.innerHTML = "Photo not found";
            card.style.color = "#ffd5ec";
            card.style.display = "flex";
            card.style.alignItems = "center";
            card.style.justifyContent = "center";
            card.style.fontSize = "12px";
        };

        card.appendChild(image);
        gallery.appendChild(card);
    });
}

loadPhotos();

/* GALLERY TO FIREFLIES GARDEN */

$("gallery-next")?.addEventListener("click", () => {
    document.body.style.transition = "opacity 1.2s ease";
    document.body.style.opacity = "0";

    setTimeout(() => {
        window.location.href = "fireflies/fireflies.html";
    }, 1200);
});

/* CONFETTI */

function createConfetti() {
    const area = $("confetti");
    if (!area) return;

    const colors = [
        "#ff8ac7",
        "#d6a3ff",
        "#fff0a6",
        "#ffffff",
        "#ff5b9c"
    ];

    for (let i = 0; i < 65; i++) {
        const piece = document.createElement("div");

        piece.className = "confetti-piece";
        piece.style.left = Math.random() * 100 + "%";

        piece.style.setProperty(
            "--confetti-color",
            colors[Math.floor(Math.random() * colors.length)]
        );

        piece.style.setProperty(
            "--fall-time",
            (2 + Math.random() * 3) + "s"
        );

        piece.style.setProperty(
            "--drift",
            (Math.random() * 200 - 100) + "px"
        );

        area.appendChild(piece);

        setTimeout(() => piece.remove(), 5500);
    }
}

/* LANGUAGE POPUP */

$("close-popup")?.addEventListener("click", () => {
    $("phrase-popup")?.classList.add("hidden");
});

function openPhrase(language, phrase) {
    $("popup-language").textContent = language;
    $("popup-phrase").textContent = phrase;
    $("phrase-popup").classList.remove("hidden");
}
