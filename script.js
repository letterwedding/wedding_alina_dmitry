const wedding = {
  date: "2026-08-28T16:00:00+05:00",
  dateText: "28 августа 2026"
};

const dateText = document.querySelector("[data-wedding-date-text]");
if (dateText) {
  dateText.innerHTML = wedding.dateText
    .toUpperCase()
    .split("")
    .map((char, index) => `<span style="--letter-index:${index}">${char === " " ? "&nbsp;" : char}</span>`)
    .join("");
}

const countdownFields = {
  weeks: document.querySelector("[data-weeks]"),
  days: document.querySelector("[data-days]"),
  hours: document.querySelector("[data-hours]"),
  minutes: document.querySelector("[data-minutes]"),
  seconds: document.querySelector("[data-seconds]")
};

function pad(value) {
  return String(value).padStart(2, "0");
}

function updateCountdown() {
  const target = new Date(wedding.date).getTime();
  const diff = Math.max(0, target - Date.now());
  const totalSeconds = Math.floor(diff / 1000);
  const weeks = Math.floor(totalSeconds / 604800);
  const days = Math.floor((totalSeconds % 604800) / 86400);
  const hours = Math.floor((totalSeconds % 86400) / 3600);
  const minutes = Math.floor((totalSeconds % 3600) / 60);
  const seconds = totalSeconds % 60;

  countdownFields.weeks.textContent = pad(weeks);
  countdownFields.days.textContent = pad(days);
  countdownFields.hours.textContent = pad(hours);
  countdownFields.minutes.textContent = pad(minutes);
  countdownFields.seconds.textContent = pad(seconds);
}

updateCountdown();
setInterval(updateCountdown, 1000);

const animatedNodes = document.querySelectorAll(
  ".message-card, .location-timing-card, .details-final-card, .timing-item, .location-polaroid, .final-photo, .flowers-block"
);

animatedNodes.forEach((node, index) => {
  node.classList.add("reveal");
  node.style.setProperty("--reveal-delay", `${Math.min(index * 70, 420)}ms`);
});

const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        revealObserver.unobserve(entry.target);
      }
    });
  },
  {
    threshold: 0.16,
    rootMargin: "0px 0px -8% 0px"
  }
);

animatedNodes.forEach((node) => revealObserver.observe(node));
