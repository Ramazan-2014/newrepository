const WISHES = [
  [
    "От всей души поздравляю с наступающим Новым годом и Светлым Рождеством! Пусть в вашем доме всегда живут тепло, уют, гармония и искренний смех, а каждый день нового года приносит добрые вести и светлые надежды.",
    "Пусть рождественская звезда освещает ваш путь, оберегает от любых тревог и помогает сбываться самым заветным мечтам. Крепкого здоровья, душевного покоя и бесконечного счастья вам и вашим близким!"
  ],
  [
    "Пусть волшебство новогодней ночи и свет Рождества наполнят сердце радостью, вдохновением и верой в самые добрые чудеса. Желаю, чтобы рядом всегда были любящие люди, готовые поддержать и разделить каждый счастливый миг.",
    "Пусть уходящий год заберёт с собой все заботы, а 2027-й откроет двери для ярких побед, тёплых встреч, благополучия и настоящего душевного уюта!"
  ],
  [
    "С Новым годом и Рождеством! Желаю, чтобы в вашей жизни всегда хватало времени на главное: на объятия родных, искренние разговоры, тихие зимние вечера и мечты, которые обязательно становятся реальностью.",
    "Пусть в доме царят мир и достаток, здоровье будет крепким, а удача мягко сопровождает во всех начинаниях весь будущий год!"
  ],
  [
    "Пусть рождественский свет согреет душу, подарит спокойствие и наполнит дом атмосферой праздника и любви. Желаю светлых мыслей, добрых событий и множества поводов для искренней улыбки каждый день.",
    "Пусть новый год принесёт приятные сюрпризы, исполнение давних желаний и ощущение настоящего счастья рядом с дорогими сердцу людьми!"
  ]
];

const THEMES = [
  { className: "", label: "🌌 Ночь" },
  { className: "theme-crimson", label: "🍷 Бордо" },
  { className: "theme-emerald", label: "🌲 Изумруд" }
];

const themeBtn = document.getElementById("themeBtn");
const messageEl = document.getElementById("message");
const nextWishBtn = document.getElementById("nextWishBtn");
const saluteBtn = document.getElementById("saluteBtn");
const copyBtn = document.getElementById("copyBtn");
const treeBtn = document.getElementById("treeBtn");
const confettiLayer = document.getElementById("confettiLayer");

const timerLabel = document.getElementById("timerLabel");
const cdDays = document.getElementById("cd-d");
const cdHours = document.getElementById("cd-h");
const cdMins = document.getElementById("cd-m");
const cdSecs = document.getElementById("cd-s");

const cdDaysLabel = document.getElementById("cd-d-label");
const cdHoursLabel = document.getElementById("cd-h-label");
const cdMinsLabel = document.getElementById("cd-m-label");
const cdSecsLabel = document.getElementById("cd-s-label");

let wishIndex = 0;
let themeIndex = Number(localStorage.getItem("holidayTheme") || 0) % THEMES.length;

function applyTheme(index) {
  document.body.classList.remove("theme-crimson", "theme-emerald");
  const theme = THEMES[index];
  if (theme.className) {
    document.body.classList.add(theme.className);
  }
  themeBtn.textContent = theme.label;
  localStorage.setItem("holidayTheme", String(index));
}

applyTheme(themeIndex);

themeBtn.addEventListener("click", () => {
  themeIndex = (themeIndex + 1) % THEMES.length;
  applyTheme(themeIndex);
});

function launchConfetti(x, y) {
  const icons = ["✨", "⭐", "❄️", "🎉", "💛", "🎄"];
  for (let i = 0; i < 20; i++) {
    const spark = document.createElement("span");
    spark.className = "spark";
    spark.textContent = icons[Math.floor(Math.random() * icons.length)];

    const angle = (Math.PI * 2 * i) / 20 + Math.random() * 0.3;
    const distance = 60 + Math.random() * 130;
    spark.style.left = `${x}px`;
    spark.style.top = `${y}px`;
    spark.style.setProperty("--dx", `${Math.cos(angle) * distance}px`);
    spark.style.setProperty("--dy", `${Math.sin(angle) * distance - 20}px`);

    confettiLayer.appendChild(spark);
    setTimeout(() => spark.remove(), 1000);
  }
}

treeBtn.addEventListener("click", () => {
  const rect = treeBtn.getBoundingClientRect();
  launchConfetti(rect.left + rect.width / 2, rect.top + rect.height / 2);
});

saluteBtn.addEventListener("click", () => {
  launchConfetti(window.innerWidth * 0.35, window.innerHeight * 0.35);
  setTimeout(() => {
    launchConfetti(window.innerWidth * 0.65, window.innerHeight * 0.35);
  }, 180);
});

nextWishBtn.addEventListener("click", () => {
  wishIndex = (wishIndex + 1) % WISHES.length;
  messageEl.classList.add("fade");

  setTimeout(() => {
    messageEl.innerHTML = WISHES[wishIndex].map((text) => `<p>${text}</p>`).join("");
    messageEl.classList.remove("fade");
  }, 200);
});

copyBtn.addEventListener("click", async () => {
  const text = `С Новым годом и Рождеством!\n\n${WISHES[wishIndex].join("\n\n")}`;
  try {
    await navigator.clipboard.writeText(text);
    const old = copyBtn.textContent;
    copyBtn.textContent = "✅ Скопировано!";
    setTimeout(() => (copyBtn.textContent = old), 1800);
  } catch {
    copyBtn.textContent = "Ошибка копирования";
  }
});

function declOfNum(n, titles) {
  const mod100 = Math.abs(n) % 100;
  const mod10 = mod100 % 10;
  if (mod100 > 10 && mod100 < 20) return titles[2];
  if (mod10 > 1 && mod10 < 5) return titles[1];
  if (mod10 === 1) return titles[0];
  return titles[2];
}

function updateCountdown() {
  const now = new Date();
  const nextYear = now.getFullYear() + 1;
  const target = new Date(`${nextYear}-01-01T00:00:00`);
  const diff = target - now;

  if (now.getMonth() === 0 && now.getDate() === 1) {
    timerLabel.textContent = `🎉 С наступившим ${now.getFullYear()} годом! 🎉`;
    cdDays.textContent = "00";
    cdHours.textContent = "00";
    cdMins.textContent = "00";
    cdSecs.textContent = "00";
    return;
  }

  timerLabel.textContent = `До Нового ${nextYear} года осталось:`;

  const totalSec = Math.max(0, Math.floor(diff / 1000));
  const d = Math.floor(totalSec / 86400);
  const h = Math.floor((totalSec % 86400) / 3600);
  const m = Math.floor((totalSec % 3600) / 60);
  const s = totalSec % 60;

  cdDays.textContent = String(d).padStart(2, "0");
  cdHours.textContent = String(h).padStart(2, "0");
  cdMins.textContent = String(m).padStart(2, "0");
  cdSecs.textContent = String(s).padStart(2, "0");

  cdDaysLabel.textContent = declOfNum(d, ["день", "дня", "дней"]);
  cdHoursLabel.textContent = declOfNum(h, ["час", "часа", "часов"]);
  cdMinsLabel.textContent = declOfNum(m, ["минута", "минуты", "минут"]);
  cdSecsLabel.textContent = declOfNum(s, ["секунда", "секунды", "секунд"]);
}

setInterval(updateCountdown, 1000);
updateCountdown();

