// ======================================================
// CONFIG - WhatsApp Number (0717893590)
// ======================================================
const WHATSAPP_NUMBER = "94717893590";

// ======================================================
// 1. URL GUEST NAME (?to=Name)
// ======================================================
function getGuestName() {
    const params = new URLSearchParams(window.location.search);
    const to = params.get("to");
    if (to && to.trim() !== "") return decodeURIComponent(to).trim();
    return "Guest";
}
const guestName = getGuestName();
document.getElementById("seal-guest-name").innerText = `Dear ${guestName}`;
document.querySelectorAll(".guest-name-display").forEach(el => el.innerText = `Dear ${guestName}`);
document.getElementById("guest-name").value = guestName !== "Guest" ? guestName : "";

// ======================================================
// 2. SEAL BREAK & MUSIC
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
        initReveal();
    }, 650);
}

// ======================================================
// 3. COUNTDOWN - 11 March 2027 10:21 AM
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
// 4. MUSIC TOGGLE
// ======================================================
let playing = false;
function toggleMusic() {
    const music = document.getElementById("bg-music");
    const icon = document.getElementById("audio-icon");
    if (playing) {
        music.pause(); icon.className = "fa-solid fa-volume-xmark"; playing = false;
    } else {
        music.play(); icon.className = "fa-solid fa-volume-high"; playing = true;
    }
}

// ======================================================
// 5. SAVE OUR DATE (.ics)
// ======================================================
function addToCalendar(e) {
    e.preventDefault();
    const ics = `BEGIN:VCALENDAR
VERSION:2.0
BEGIN:VEVENT
SUMMARY:Wedding of Pathum & Dilmi
DTSTART:20270311T102100
DTEND:20270311T153000
LOCATION:Hotel Relidiya, Pinnawala
DESCRIPTION:Poruwa Ceremony at 10:21 AM
END:VEVENT
END:VCALENDAR`;
    const blob = new Blob([ics], { type: "text/calendar" });
    const a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = "Pathum_Dilmi_Wedding.ics";
    a.click();
}

// ======================================================
// 6. RSVP MODAL + WHATSAPP
// ======================================================
function openRSVP() { document.getElementById("rsvp-modal").style.display = "flex"; }
function submitRSVP() {
    const name = document.getElementById("guest-name").value.trim();
    const attend = document.getElementById("guest-attend").value;
    const count = document.getElementById("guest-count").value;
    if (!name) { alert("Please enter your name"); return; }
    const message =
`*Wedding RSVP - Pathum & Dilmi*%0A%0A` +
`👤 Name: ${encodeURIComponent(name)}%0A` +
`💌 Response: ${encodeURIComponent(attend)}%0A` +
`👥 Guests: ${encodeURIComponent(count)}`;
    window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${message}`, "_blank");
    document.getElementById("rsvp-modal").style.display = "none";
}

// ======================================================
// 7. ACTIVE NAV
// ======================================================
const sections = document.querySelectorAll("section");
const navLinks = document.querySelectorAll(".nav-link");
window.addEventListener("scroll", () => {
    let current = "";
    sections.forEach(sec => { if (scrollY >= sec.offsetTop - 160) current = sec.getAttribute("id"); });
    navLinks.forEach(link => {
        link.classList.remove("active");
        if (link.getAttribute("href") === `#${current}`) link.classList.add("active");
    });
});

// ======================================================
// 8. SCROLL REVEAL
// ======================================================
function initReveal() {
    const reveals = document.querySelectorAll(".reveal");
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) entry.target.classList.add("active");
        });
    }, { threshold: 0.12 });
    reveals.forEach(el => observer.observe(el));
}

// ======================================================
// 9. LIGHTBOX
// ======================================================
function openLightbox(src) {
    const lb = document.getElementById("lightbox");
    document.getElementById("lightbox-img").src = src;
    lb.style.display = "flex";
}
function closeLightbox() {
    document.getElementById("lightbox").style.display = "none";
}

// ======================================================
// 10. PETALS & SPARKLES
// ======================================================
function createPetals() {
    const container = document.getElementById("petals");
    for (let i = 0; i < 16; i++) {
        const p = document.createElement("div");
        p.className = "petal";
        p.style.left = Math.random() * 100 + "vw";
        p.style.animationDuration = (7 + Math.random() * 8) + "s";
        p.style.animationDelay = (Math.random() * 6) + "s";
        p.style.width = (7 + Math.random() * 7) + "px";
        p.style.height = p.style.width;
        p.style.opacity = 0.25 + Math.random() * 0.35;
        container.appendChild(p);
    }
}
function createSparkles() {
    const container = document.getElementById("sparkles");
    for (let i = 0; i < 25; i++) {
        const s = document.createElement("div");
        s.className = "sparkle";
        s.style.left = Math.random() * 100 + "vw";
        s.style.top = Math.random() * 100 + "vh";
        s.style.animationDelay = (Math.random() * 3) + "s";
        s.style.animationDuration = (2 + Math.random() * 3) + "s";
        container.appendChild(s);
    }
}
createPetals();
createSparkles();
