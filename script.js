// ======================================================
// ⚙️ CONFIG - WhatsApp Number (0717893590)
// ======================================================
const WHATSAPP_NUMBER = "94717893590";

// ======================================================
// 1. URL GUEST NAME (?to=Name)
// ======================================================
function getGuestName() {
    const params = new URLSearchParams(window.location.search);
    const to = params.get("to");
    if (to && to.trim() !== "") {
        return decodeURIComponent(to).trim();
    }
    return "Guest";
}

const guestName = getGuestName();

document.getElementById("seal-guest-name").innerText = `Dear ${guestName}`;
document.querySelectorAll(".guest-name-display").forEach(el => {
    el.innerText = `Dear ${guestName}`;
});
document.getElementById("guest-name").value = guestName !== "Guest" ? guestName : "";

// ======================================================
// 2. FALLING FLOWER PETALS (මල් පෙති වැස්ස)
// ======================================================
function createPetals() {
    const container = document.getElementById("petals-container");
    const totalPetals = 28;

    for (let i = 0; i < totalPetals; i++) {
        const petal = document.createElement("div");
        petal.classList.add("petal");
        if (i % 3 === 1) petal.classList.add("p2");
        if (i % 3 === 2) petal.classList.add("p3");

        const left = Math.random() * 100;
        const duration = 7 + Math.random() * 8;      // 7s - 15s
        const delay = Math.random() * 10;
        const size = 12 + Math.random() * 14;        // 12px - 26px

        petal.style.left = `${left}vw`;
        petal.style.width = `${size}px`;
        petal.style.height = `${size}px`;
        petal.style.animationDuration = `${duration}s, ${2 + Math.random() * 2}s`;
        petal.style.animationDelay = `${delay}s, ${Math.random() * 2}s`;

        container.appendChild(petal);
    }
}
createPetals();

// ======================================================
// 3. SEAL BREAK & MUSIC
// ======================================================
function openInvitation() {
    const seal = document.getElementById("seal-screen");
    const app = document.getElementById("app");
    const music = document.getElementById("bg-music");

    seal.style.opacity = "0";
    seal.style.transform = "scale(1.08)";

    setTimeout(() => {
        seal.style.display = "none";
        app.style.display = "block";
        music.play().catch(() => {});
    }, 650);
}

// ======================================================
// 4. COUNTDOWN - 11 March 2027 10:21 AM
// ======================================================
const targetDate = new Date("March 11, 2027 10:21:00").getTime();

setInterval(() => {
    const now = new Date().getTime();
    const diff = targetDate - now;
    if (diff <= 0) return;

    const d = Math.floor(diff / (1000 * 60 * 60 * 24));
    const h = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    const m = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
    const s = Math.floor((diff % (1000 * 60)) / 1000);

    document.getElementById("days").innerText = String(d).padStart(2, "0");
    document.getElementById("hours").innerText = String(h).padStart(2, "0");
    document.getElementById("minutes").innerText = String(m).padStart(2, "0");
    document.getElementById("seconds").innerText = String(s).padStart(2, "0");
}, 1000);

// ======================================================
// 5. MUSIC TOGGLE
// ======================================================
let playing = false;
function toggleMusic() {
    const music = document.getElementById("bg-music");
    const icon = document.getElementById("audio-icon");

    if (playing) {
        music.pause();
        icon.className = "fa-solid fa-volume-xmark";
        playing = false;
    } else {
        music.play();
        icon.className = "fa-solid fa-volume-high";
        playing = true;
    }
}

// ======================================================
// 6. SAVE OUR DATE (.ics)
// ======================================================
function addToCalendar(e) {
    e.preventDefault();
    const ics = `BEGIN:VCALENDAR
VERSION:2.0
BEGIN:VEVENT
SUMMARY:Wedding of Pathum & Dilmi
DTSTART:20270311T102100
DTEND:20270311T150000
LOCATION:Hotel Relidiya, Pinnawala
DESCRIPTION:Poruwa Ceremony at 10:21 AM
END:VEVENT
END:VCALENDAR`;

    const blob = new Blob([ics], { type: "text/calendar" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "Pathum_Dilmi_Wedding.ics";
    a.click();
}

// ======================================================
// 7. RSVP PAGE
// ======================================================
let attendStatus = "Joyfully Accept";
let guestCount = 1;

function selectAttend(val) {
    const yesBox = document.getElementById("attend-yes");
    const noBox = document.getElementById("attend-no");

    if (val === "yes") {
        yesBox.classList.add("active");
        noBox.classList.remove("active");
        attendStatus = "Joyfully Accept";
    } else {
        noBox.classList.add("active");
        yesBox.classList.remove("active");
        attendStatus = "Regretfully Decline";
    }
}

function changeGuests(delta) {
    guestCount = Math.max(1, guestCount + delta);
    document.getElementById("guest-count").innerText = guestCount;
}

function submitRSVP() {
    const name = document.getElementById("guest-name").value.trim();

    if (!name) {
        alert("Please enter your full name");
        return;
    }

    const message =
`*Wedding RSVP - Pathum & Dilmi*%0A%0A` +
`👤 Name: ${encodeURIComponent(name)}%0A` +
`💌 Response: ${encodeURIComponent(attendStatus)}%0A` +
`👥 Guests: ${guestCount}`;

    window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${message}`, "_blank");
}

// ======================================================
// 8. LIGHTBOX PREVIEW
// ======================================================
function openLightbox(src) {
    const lb = document.getElementById("lightbox");
    const img = document.getElementById("lightbox-img");
    img.src = src;
    lb.style.display = "flex";
}

function closeLightbox(e) {
    if (e.target.id === "lightbox" || e.target.classList.contains("lightbox-close")) {
        document.getElementById("lightbox").style.display = "none";
    }
}

// Close lightbox with ESC key
document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
        document.getElementById("lightbox").style.display = "none";
    }
});

// ======================================================
// 9. ACTIVE NAV HIGHLIGHT
// ======================================================
const sections = document.querySelectorAll("section");
const navLinks = document.querySelectorAll(".bottom-nav a[href^='#']");

window.addEventListener("scroll", () => {
    let current = "";
    sections.forEach(sec => {
        if (scrollY >= sec.offsetTop - 160) {
            current = sec.getAttribute("id");
        }
    });

    navLinks.forEach(link => {
        link.classList.remove("active");
        if (link.getAttribute("href") === `#${current}`) {
            link.classList.add("active");
        }
    });
});
