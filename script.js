// Your WhatsApp number: country code then number, digits only.
// Ghana is 233, and you drop the leading 0.
const WHATSAPP_NUMBER = "";

const toggle = document.querySelector(".menu-toggle");
const menu = document.getElementById("menu");

function setMenu(open) {
  menu.classList.toggle("open", open);
  toggle.setAttribute("aria-expanded", String(open));
}

toggle.hidden = false;
toggle.addEventListener("click", () => setMenu(!menu.classList.contains("open")));
menu.addEventListener("click", (e) => {
  if (e.target.closest("a")) setMenu(false);
});

// Stop people picking a date in the past.
const dateInput = document.getElementById("date");
const now = new Date();
dateInput.min = new Date(now - now.getTimezoneOffset() * 60000).toISOString().slice(0, 10);

document.getElementById("booking-form").addEventListener("submit", (e) => {
  e.preventDefault();
  const status = document.getElementById("form-status");
  if (!WHATSAPP_NUMBER) {
    status.textContent = "Online booking is not set up yet.";
    return;
  }
  const data = new FormData(e.target);
  const message = `Hello Fade Masters, I'm ${data.get("name")}. I'd like to book: ${data.get("service")} on ${data.get("date")} at ${data.get("time")}.`;
  status.textContent = "Opening WhatsApp. Press send there to request your booking.";
  window.location.href = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
});

document.getElementById("year").textContent = new Date().getFullYear();

// Show each gallery picture once its file exists; otherwise keep the placeholder.
document.querySelectorAll(".tile[data-src]").forEach((tile) => {
  const img = new Image();
  img.alt = tile.dataset.alt;
  img.onload = () => tile.replaceChildren(img);
  img.src = tile.dataset.src;
});
