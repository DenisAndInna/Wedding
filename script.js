// URL развёрнутого Google Apps Script Web App
// При каждом обновлении начинаем страницу с самого верха
if ("scrollRestoration" in history) {
  history.scrollRestoration = "manual";
}

window.addEventListener("load", () => {
  window.scrollTo(0, 0);
});
const GOOGLE_SCRIPT_URL = "https://script.google.com/macros/s/AKfycbxXOf-u_kthTbyeiXVyy3AM8fwcT41iOJsdN64mDB6OAehpfSumkZ-BbNB2fMjL_vBfBg/exec";

const weddingDate = new Date("2027-07-03T15:00:00+03:00");
const fields = ["days", "hours", "minutes", "seconds"];

function updateCountdown() {
  let diff = Math.max(0, weddingDate.getTime() - Date.now());
  const values = [
    Math.floor(diff / 86400000),
    Math.floor((diff % 86400000) / 3600000),
    Math.floor((diff % 3600000) / 60000),
    Math.floor((diff % 60000) / 1000)
  ];
  fields.forEach((id, i) => {
    const el = document.getElementById(id);
    if (el) el.textContent = String(values[i]).padStart(2, "0");
  });
}
updateCountdown();
setInterval(updateCountdown, 1000);



// ---------- Автоматическое открытие конверта ----------

// ---------- Открытие конверта по нажатию на печать ----------
const intro = document.getElementById("intro");
const envelope = document.getElementById("envelope");
const seal = envelope.querySelector(".envelope__seal");

let inviteOpening = false;

function openInvite() {
  if (inviteOpening) return;

  inviteOpening = true;

  // Открываем конверт
  envelope.classList.add("open");

  // Через 5,5 секунды переходим к основной странице
  setTimeout(() => {
    intro.classList.add("gone");

    document.body.style.overflow = "";

    // После открытия показываем основную страницу сверху
    window.scrollTo({
      top: 0,
      left: 0,
      behavior: "instant"
    });

    setTimeout(() => {
      intro.style.display = "none";
    }, 1100);

  }, 5500);
}

// Открытие только нажатием на печать
seal.addEventListener("click", openInvite);

// Также поддерживаем Enter и пробел
seal.addEventListener("keydown", (event) => {
  if (event.key === "Enter" || event.key === " ") {
    event.preventDefault();
    openInvite();
  }
});

// До нажатия на печать страница не прокручивается
document.body.style.overflow = "hidden";



// ---------- Появление блоков при прокрутке ----------
const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add("in");
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.15 });
document.querySelectorAll(".reveal").forEach(el => observer.observe(el));

// ---------- Анкета ----------
const form = document.getElementById("rsvp-form");
const attendingFields = document.getElementById("attending-fields");
const companionsWrap = document.getElementById("companions-wrap");
const statusEl = document.getElementById("form-status");
const submitButton = document.getElementById("submit-button");

form.addEventListener("change", (event) => {
  if (event.target.name === "attendance") {
    attendingFields.hidden = form.elements.attendance.value !== "Да, приду";
  }
  if (event.target.name === "guests") {
    companionsWrap.hidden = form.elements.guests.value === "1";
  }
});

form.addEventListener("submit", async (event) => {
  event.preventDefault();
  statusEl.classList.remove("error");

  if (!GOOGLE_SCRIPT_URL.startsWith("https://script.google.com/")) {
    statusEl.textContent = "Анкета пока не подключена. Сначала настройте Google Apps Script.";
    statusEl.classList.add("error");
    return;
  }

  const data = Object.fromEntries(new FormData(form).entries());
  data.submittedAt = new Date().toISOString();
  submitButton.disabled = true;
  submitButton.textContent = "ОТПРАВЛЯЕМ…";
  statusEl.textContent = "";

  try {
    await fetch(GOOGLE_SCRIPT_URL, {
      method: "POST",
      mode: "no-cors",
      headers: { "Content-Type": "text/plain;charset=utf-8" },
      body: JSON.stringify(data)
    });
    form.reset();
    attendingFields.hidden = true;
    companionsWrap.hidden = true;
    statusEl.textContent = "Спасибо! Ваш ответ отправлен. Будем рады увидеться!";
  } catch (error) {
    statusEl.textContent = "Не удалось отправить ответ. Проверьте подключение к интернету.";
    statusEl.classList.add("error");
  } finally {
    submitButton.disabled = false;
    submitButton.textContent = "ОТПРАВИТЬ ОТВЕТ";
  }
});
