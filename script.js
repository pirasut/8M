const scrollButtons = document.querySelectorAll("[data-scroll]");
const heartsButton = document.querySelector(".music-toggle");
const daysTogether = document.querySelector("#daysTogether");

scrollButtons.forEach((button) => {
  button.addEventListener("click", () => {
    document.querySelector(button.dataset.scroll)?.scrollIntoView({ behavior: "smooth" });
  });
});

const startDate = new Date("2025-11-29T00:00:00+07:00");
const today = new Date();
const elapsed = Math.max(0, Math.floor((today - startDate) / 86400000));
daysTogether.textContent = String(elapsed);

let heartTimer = null;

function createHeart() {
  const heart = document.createElement("span");
  heart.className = "heart";
  heart.textContent = "♥";
  heart.style.setProperty("--x", `${Math.random() * 94 + 3}%`);
  heart.style.setProperty("--s", `${Math.random() * 18 + 16}px`);
  heart.style.setProperty("--d", `${Math.random() * 2.5 + 4.5}s`);
  heart.style.setProperty("--drift", `${Math.random() * 140 - 70}px`);
  document.body.appendChild(heart);
  heart.addEventListener("animationend", () => heart.remove(), { once: true });
}

heartsButton.addEventListener("click", () => {
  const active = heartsButton.getAttribute("aria-pressed") === "true";
  heartsButton.setAttribute("aria-pressed", String(!active));
  heartsButton.querySelector("span").textContent = active ? "หัวใจ" : "หยุด";

  if (active) {
    clearInterval(heartTimer);
    heartTimer = null;
    return;
  }

  createHeart();
  heartTimer = setInterval(createHeart, 420);
});
