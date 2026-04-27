// Select elements
const body = document.body;
const btnDark = document.querySelector(".dark-btn");
const btnLight = document.querySelector(".light-btn");
const btnRandom = document.querySelector(".random-btn");
const colorInfo = document.querySelector(".color-info span");

// Platform URL (Change this to your actual hosted URL for LinkedIn to "see" your site)
const PLATFORM_URL = "https://talalkhattak.github.io/color-studio";

// Helper to generate random colors
function getRandomHex() {
    const chars = '0123456789ABCDEF';
    let hex = '#';
    for (let i = 0; i < 6; i++) {
        hex += chars[Math.floor(Math.random() * 16)];
    }
    return hex;
}

// Function to apply color
function applyColor(hex) {
    body.style.backgroundColor = hex;
    colorInfo.textContent = hex.toUpperCase();
    
    // Auto-contrast text color based on brightness
    const r = parseInt(hex.slice(1, 3), 16);
    const g = parseInt(hex.slice(3, 5), 16);
    const b = parseInt(hex.slice(5, 7), 16);
    const brightness = (r * 299 + g * 587 + b * 114) / 1000;
    body.style.color = brightness > 128 ? "#0f172a" : "#f8fafc";
}

// Dark Mode Toggle
btnDark.addEventListener("click", () => {
    body.classList.add("dark-mode");
    applyColor("#0F172A");
});

// Light Mode Toggle
btnLight.addEventListener("click", () => {
    body.classList.remove("dark-mode");
    applyColor("#F8FAFC");
});

// Random BG Color
btnRandom.addEventListener("click", () => {
    const randomColor = getRandomHex();
    applyColor(randomColor);
});



// Toast Notification Helper
function showToast(message) {
    const toast = document.createElement("div");
    toast.className = "custom-toast";
    toast.textContent = message;
    document.body.appendChild(toast);
    
    setTimeout(() => toast.classList.add("show"), 10);
    setTimeout(() => {
        toast.classList.remove("show");
        setTimeout(() => toast.remove(), 500);
    }, 2500);
}

// Initial Setup & Load from URL
window.addEventListener("DOMContentLoaded", () => {
    const params = new URLSearchParams(window.location.search);
    const sharedColor = params.get("color");
    if (sharedColor && /^#[0-9A-F]{6}$/i.test(sharedColor)) {
        applyColor(sharedColor);
    }
    console.log("Color Studio Initialized");
});
