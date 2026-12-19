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

const invitedGuestName = getGuestName();

// Display on Seal Screen & Home Card
document.getElementById("seal-guest-name").innerText = `Dear ${invitedGuestName}`;
document.querySelectorAll(".guest-name-display").forEach(el => {
    el.innerText = `Dear ${invitedGuestName}`;
});

// Pre-fill RSVP Name
document.getElementById("guest-name").value =
    invitedGuestName !== "Guest" ? invitedGuestName : "";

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
// 5. SAVE OUR DATE (.ics)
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
// 6. RSVP PAGE + AUTO WHATSAPP GUEST MESSAGE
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
    const typedName = document.getElementById("guest-name").value.trim();

    if (!typedName) {
        alert("Please enter your full name");
        return;
    }

    // URL එකෙන් ආපු නම සහ Form එකේ නම දෙකම යවනවා
    const message =
`*Wedding RSVP - Pathum & Dilmi*%0A%0A` +
`💌 *Invited Guest:* ${encodeURIComponent(invitedGuestName)}%0A` +
`👤 *Replied Name:* ${encodeURIComponent(typedName)}%0A` +
`✅ *Response:* ${encodeURIComponent(attendStatus)}%0A` +
`👥 *No. of Guests:* ${guestCount}`;

    window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${message}`, "_blank");
}

// ======================================================
// 7. GALLERY LIGHTBOX (Photos 5 Only)
// ======================================================
const galleryImages = [
    "gallery-2.jpg",
    "gallery-4.jpg",
    "gallery-5.jpg",
    "gallery-6.jpg",
    "gallery-7.jpg"
];

let currentIndex = 0;

function openLightbox(index) {
    currentIndex = index;
    document.getElementById("lb-img").src = galleryImages[currentIndex];
    document.getElementById("lightbox").classList.add("active");
}

function closeLightbox() {
    document.getElementById("lightbox").classList.remove("active");
}

function changeSlide(dir) {
    currentIndex = (currentIndex + dir + galleryImages.length) % galleryImages.length;
    document.getElementById("lb-img").src = galleryImages[currentIndex];
}

document.getElementById("lightbox").addEventListener("click", (e) => {
    if (e.target.id === "lightbox") closeLightbox();
});

document.addEventListener("keydown", (e) => {
    if (!document.getElementById("lightbox").classList.contains("active")) return;
    if (e.key === "Escape") closeLightbox();
    if (e.key === "ArrowRight") changeSlide(1);
    if (e.key === "ArrowLeft") changeSlide(-1);
});

// ======================================================
// 8. ACTIVE NAV HIGHLIGHT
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
