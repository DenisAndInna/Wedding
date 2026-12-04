// Вставьте URL развёрнутого Google Apps Script Web App между кавычками ниже.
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
  fields.forEach((id, i) => document.getElementById(id).textContent = String(values[i]).padStart(2, "0"));
}
updateCountdown();
setInterval(updateCountdown, 1000);

const form = document.getElementById("rsvp-form");
const attendingFields = document.getElementById("attending-fields");
const companionWrap = document.getElementById("companion-wrap");
const statusEl = document.getElementById("form-status");
const submitButton = document.getElementById("submit-button");

form.addEventListener("change", (event) => {
  if (event.target.name === "attendance") {
    const attending = form.elements.attendance.value === "Да, буду";
    attendingFields.hidden = !attending;
  }
  if (event.target.name === "company") {
    companionWrap.hidden = form.elements.company.value !== "С парой";
  }
});

form.addEventListener("submit", async (event) => {
  event.preventDefault();
  statusEl.classList.remove("error");

  if (!GOOGLE_SCRIPT_URL.startsWith("https://script.google.com/")) {
    statusEl.textContent = "Анкета пока не подключена. Сначала настройте Google Apps Script по инструкции README.";
    statusEl.classList.add("error");
    return;
  }

  const data = Object.fromEntries(new FormData(form).entries());
  data.submittedAt = new Date().toISOString();
  submitButton.disabled = true;
  submitButton.textContent = "ОТПРАВЛЯЕМ…";
  statusEl.textContent = "";

  try {
    // no-cors нужен для отправки из статического сайта в Apps Script.
    // Браузер не раскрывает ответ сервера, поэтому показываем сообщение после успешной отправки запроса.
    await fetch(GOOGLE_SCRIPT_URL, {
      method: "POST",
      mode: "no-cors",
      headers: { "Content-Type": "text/plain;charset=utf-8" },
      body: JSON.stringify(data)
    });
    form.reset();
    attendingFields.hidden = true;
    companionWrap.hidden = true;
    statusEl.textContent = "Спасибо! Ваш ответ отправлен. Будем рады увидеться!";
  } catch (error) {
    statusEl.textContent = "Не удалось отправить ответ. Проверьте подключение к интернету и попробуйте ещё раз.";
    statusEl.classList.add("error");
  } finally {
    submitButton.disabled = false;
    submitButton.textContent = "ОТПРАВИТЬ ОТВЕТ";
  }
});
