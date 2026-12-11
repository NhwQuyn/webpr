
/* =================================
   CLOCK
================================= */

function updateClock() {
    const now = new Date();

    document.getElementById("clock").textContent =
        now.toLocaleTimeString("vi-VN", { hour12: false });

    document.getElementById("date").textContent =
        now.toLocaleDateString("vi-VN", {
            weekday: "long",
            day: "2-digit",
            month: "2-digit",
            year: "numeric"
        });

    document.getElementById("year").textContent =
        now.getFullYear();
}

updateClock();
setInterval(updateClock, 1000);


/* =================================
   MOBILE NAVIGATION
================================= */

const sidebar = document.getElementById("sidebar");
const menuButton = document.getElementById("menuButton");

menuButton.addEventListener("click", () => {
    sidebar.classList.toggle("open");

    menuButton.innerHTML = sidebar.classList.contains("open")
        ? '<i class="fa-solid fa-xmark"></i>'
        : '<i class="fa-solid fa-bars"></i>';
});

document.querySelectorAll(".nav a").forEach(link => {
    link.addEventListener("click", () => {
        document.querySelectorAll(".nav a").forEach(item => {
            item.classList.remove("active");
        });

        link.classList.add("active");
        sidebar.classList.remove("open");
        menuButton.innerHTML = '<i class="fa-solid fa-bars"></i>';
    });
});


/* =================================
   TOAST
================================= */

let toastTimeout;

function showToast(message) {
    const toast = document.getElementById("toast");

    toast.textContent = message;
    toast.classList.add("show");

    clearTimeout(toastTimeout);

    toastTimeout = setTimeout(() => {
        toast.classList.remove("show");
    }, 2000);
}


/* =================================
   LOCAL VISIT COUNTER
================================= */

try {
    let visits = Number(localStorage.getItem("portfolio_visits") || 0);

    visits++;

    localStorage.setItem("portfolio_visits", visits);

    document.getElementById("visitCount").textContent =
        visits.toLocaleString("vi-VN");

} catch (error) {
    document.getElementById("visitCount").textContent = "—";
}


/* =================================
   DYNAMIC COUNTERS
================================= */

document.getElementById("skillCount").textContent =
    document.querySelectorAll(".skill").length;

document.getElementById("projectCount").textContent =
    document.querySelectorAll(".project").length;


/* =================================
   MUSIC PLAYER
================================= */

const audio = document.getElementById("audio");
const playButton = document.getElementById("playButton");
const progressFill = document.getElementById("progressFill");

const currentTime = document.getElementById("currentTime");
const duration = document.getElementById("duration");

const musicName = document.getElementById("musicName");
const musicStatus = document.getElementById("musicStatus");

function formatTime(seconds) {
    if (!Number.isFinite(seconds)) return "00:00";

    const min = Math.floor(seconds / 60);
    const sec = Math.floor(seconds % 60);

    return String(min).padStart(2, "0") +
        ":" + String(sec).padStart(2, "0");
}

function updatePlayButton() {
    playButton.innerHTML = audio.paused
        ? '<i class="fa-solid fa-play"></i>'
        : '<i class="fa-solid fa-pause"></i>';
}

async function togglePlay() {
    if (!audio.src) {
        showToast("HÃY THÊM LINK NHẠC TRƯỚC");
        return;
    }

    if (audio.paused) {
        try {
            await audio.play();
        } catch {
            showToast("KHÔNG THỂ PHÁT NHẠC");
        }
    } else {
        audio.pause();
    }

    updatePlayButton();
}

playButton.addEventListener("click", togglePlay);


/* LOAD AUDIO */

document.getElementById("loadAudio").addEventListener("click", () => {
    const url = document.getElementById("audioUrl").value.trim();

    if (!url) {
        showToast("VUI LÒNG NHẬP LINK MP3");
        return;
    }

    try {
        const parsed = new URL(url);

        if (!["https:", "http:"].includes(parsed.protocol)) {
            throw new Error("Invalid URL");
        }

        audio.src = parsed.href;
        audio.load();

        musicName.textContent =
            decodeURIComponent(parsed.pathname.split("/").pop()) || "Audio Track";

        musicStatus.textContent = "Audio loaded";

        showToast("ĐÃ TẢI NGUỒN NHẠC");

    } catch {
        showToast("LINK KHÔNG HỢP LỆ");
    }
});


/* AUDIO EVENTS */

audio.addEventListener("loadedmetadata", () => {
    duration.textContent = formatTime(audio.duration);
});

audio.addEventListener("timeupdate", () => {
    currentTime.textContent = formatTime(audio.currentTime);

    if (audio.duration) {
        progressFill.style.width =
            (audio.currentTime / audio.duration * 100) + "%";
    }
});

audio.addEventListener("play", () => {
    musicStatus.textContent = "Now playing";
    updatePlayButton();
});

audio.addEventListener("pause", () => {
    musicStatus.textContent = "Playback paused";
    updatePlayButton();
});

audio.addEventListener("ended", () => {
    musicStatus.textContent = "Track finished";
    updatePlayButton();
});

audio.addEventListener("error", () => {
    musicStatus.textContent = "Audio unavailable";
    showToast("LỖI NGUỒN ÂM THANH");
});


/* AUDIO CONTROLS */

document.getElementById("backward").addEventListener("click", () => {
    if (audio.src) {
        audio.currentTime = Math.max(0, audio.currentTime - 10);
    }
});

document.getElementById("forward").addEventListener("click", () => {
    if (audio.src && Number.isFinite(audio.duration)) {
        audio.currentTime = Math.min(audio.duration, audio.currentTime + 10);
    }
});

document.getElementById("volumeButton").addEventListener("click", event => {
    audio.muted = !audio.muted;

    event.currentTarget.innerHTML = audio.muted
        ? '<i class="fa-solid fa-volume-xmark"></i>'
        : '<i class="fa-solid fa-volume-high"></i>';
});


/* =================================
   PARTICLES
================================= */

const canvas = document.getElementById("particles");
const ctx = canvas.getContext("2d");

let particles = [];
let animationFrame;

function resizeCanvas() {
    const ratio = window.devicePixelRatio || 1;

    canvas.width = window.innerWidth * ratio;
    canvas.height = window.innerHeight * ratio;

    ctx.setTransform(ratio, 0, 0, ratio, 0, 0);

    particles = [];

    const count = Math.min(
        90,
        Math.floor(window.innerWidth / 12)
    );

    for (let i = 0; i < count; i++) {
        particles.push({
            x: Math.random() * window.innerWidth,
            y: Math.random() * window.innerHeight,
            size: Math.random() * 1.8 + .5,
            speed: Math.random() * .35 + .1,
            alpha: Math.random() * .55 + .15
        });
    }
}

function animateParticles() {
    ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);

    particles.forEach(p => {
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);

        ctx.fillStyle = `rgba(65,180,255,${p.alpha})`;
        ctx.fill();

        p.y -= p.speed;

        if (p.y < -5) {
            p.y = window.innerHeight + 5;
            p.x = Math.random() * window.innerWidth;
        }
    });

    animationFrame = requestAnimationFrame(animateParticles);
}

resizeCanvas();
animateParticles();

window.addEventListener("resize", resizeCanvas);


/* =================================
   NAVIGATION ACTIVE SECTION
================================= */

const sections = document.querySelectorAll(
    "#home, #about, #skills, #projects, #gallery, #contact"
);

const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            const id = entry.target.id;

            document.querySelectorAll(".nav a").forEach(link => {
                link.classList.toggle(
                    "active",
                    link.getAttribute("href") === "#" + id
                );
            });
        }
    });
}, {
    threshold: .35
});

sections.forEach(section => observer.observe(section));


/* =================================
   VISIBILITY PERFORMANCE
================================= */

document.addEventListener("visibilitychange", () => {
    if (document.hidden) {
        cancelAnimationFrame(animationFrame);
    } else {
        animateParticles();
    }
});
