
const loveLanguages = [
    ["English", "I love you"],
    ["Hindi", "मैं तुमसे प्यार करता हूँ"],
    ["Urdu", "میں تم سے محبت کرتا ہوں"],
    ["Arabic", "أحبك"],
    ["French", "Je t'aime"],
    ["Spanish", "Te amo"],
    ["Italian", "Ti amo"],
    ["German", "Ich liebe dich"],
    ["Portuguese", "Eu te amo"],
    ["Turkish", "Seni seviyorum"],
    ["Russian", "Я тебя люблю"],
    ["Japanese", "愛してる"],
    ["Korean", "사랑해"],
    ["Chinese", "我爱你"],
    ["Bengali", "আমি তোমাকে ভালোবাসি"],
    ["Punjabi", "ਮੈਂ ਤੈਨੂੰ ਪਿਆਰ ਕਰਦਾ ਹਾਂ"],
    ["Gujarati", "હું તને પ્રેમ કરું છું"],
    ["Marathi", "मी तुझ्यावर प्रेम करतो"],
    ["Tamil", "நான் உன்னை காதலிக்கிறேன்"],
    ["Telugu", "నేను నిన్ను ప్రేమిస్తున్నాను"],
    ["Malayalam", "ഞാൻ നിന്നെ സ്നേഹിക്കുന്നു"],
    ["Kannada", "ನಾನು ನಿನ್ನನ್ನು ಪ್ರೀತಿಸುತ್ತೇನೆ"],
    ["Nepali", "म तिमीलाई माया गर्छु"],
    ["Persian", "دوستت دارم"],
    ["Greek", "Σ' αγαπώ"],
    ["Dutch", "Ik hou van jou"],
    ["Swedish", "Jag älskar dig"],
    ["Norwegian", "Jeg elsker deg"],
    ["Danish", "Jeg elsker dig"],
    ["Finnish", "Rakastan sinua"],
    ["Polish", "Kocham cię"],
    ["Czech", "Miluji tě"],
    ["Romanian", "Te iubesc"],
    ["Hungarian", "Szeretlek"],
    ["Thai", "ฉันรักคุณ"],
    ["Vietnamese", "Anh yêu em"],
    ["Indonesian", "Aku cinta kamu"],
    ["Malay", "Saya cintakan awak"],
    ["Filipino", "Mahal kita"],
    ["Swahili", "Nakupenda"],
    ["Hebrew", "אני אוהב אותך"],
    ["Ukrainian", "Я тебе кохаю"],
    ["Serbian", "Волим те"],
    ["Croatian", "Volim te"],
    ["Bulgarian", "Обичам те"],
    ["Albanian", "Të dua"],
    ["Armenian", "Ես քեզ սիրում եմ"],
    ["Georgian", "მიყვარხარ"],
    ["Azerbaijani", "Mən səni sevirəm"],
    ["Kurdish", "Ez ji te hez dikim"],
    ["Pashto", "زه تا سره مینه لرم"]
];

/* CREATE LOVE LANGUAGE SIDEBAR */

function createLoveSidebar() {
    const track = document.getElementById("love-track");

    if (!track) return;

    track.innerHTML = "";

    const entries = [...loveLanguages, ...loveLanguages];

    entries.forEach(([language, phrase]) => {
        const item = document.createElement("button");

        item.className = "love-line";
        item.type = "button";

        const languageName = document.createElement("span");
        languageName.textContent = language;

        const small = document.createElement("small");
        small.textContent = "Tap to reveal";

        item.appendChild(languageName);
        item.appendChild(small);

        item.addEventListener("click", () => {
            if (typeof openPhrase === "function") {
                openPhrase(language, phrase);
            }
        });

        track.appendChild(item);
    });
}

/* CREATE ROSE PETALS */

function createPetals() {
    const flower = document.getElementById("petal-flower");

    if (!flower) return;

    flower.innerHTML = "";

    const petalCount = 24;

    for (let i = 0; i < petalCount; i++) {
        const petal = document.createElement("div");

        petal.className = "petal";

        const angle = (360 / petalCount) * i;
        const distance = i % 2 === 0 ? -65 : -35;
        const delay = (i * 0.09).toFixed(2) + "s";

        petal.style.setProperty("--angle", angle + "deg");
        petal.style.setProperty("--distance", distance + "px");
        petal.style.setProperty("--delay", delay);
        petal.style.setProperty("--pw", (65 + (i % 3) * 8) + "px");
        petal.style.setProperty("--ph", (100 + (i % 3) * 10) + "px");

        flower.appendChild(petal);
    }
}

/* START */

createLoveSidebar();
createPetals();
