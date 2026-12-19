// Денис & Инна — 3 июля 2027
// Отправка RSVP в Google Sheets и Telegram через существующий Google Apps Script.
const GOOGLE_SCRIPT_URL = "https://script.google.com/macros/s/AKfycbxXOf-u_kthTbyeiXVyy3AM8fwcT41iOJsdN64mDB6OAehpfSumkZ-BbNB2fMjL_vBfBg/exec";

document.addEventListener("DOMContentLoaded", () => {
  const intro = document.getElementById("intro");
  const envelope = document.getElementById("envelope");
  const envelopeSeal = envelope?.querySelector(".envelope__seal");
  const music = document.getElementById("wedding-music");
  const musicToggle = document.querySelector(".music-player__toggle");
  const musicMute = document.querySelector(".music-player__mute");
  const musicVolume = document.querySelector(".music-player__volume input");
  let envelopeOpened = false;

  if (music instanceof HTMLAudioElement && musicVolume instanceof HTMLInputElement) {
    music.volume = Number(musicVolume.value) / 100;
    musicVolume.addEventListener("input", () => {
      music.volume = Number(musicVolume.value) / 100;
    });
    musicToggle?.addEventListener("click", () => {
      if (music.paused) {
        music.play().catch(error => {
          console.error("Не удалось включить музыку:", error);
          musicToggle.title = "Не удалось включить музыку. Попробуйте ещё раз";
        });
      } else {
        music.pause();
      }
    });
    musicMute?.addEventListener("click", () => {
      music.muted = !music.muted;
      updateMuteToggle();
    });
    const updateMusicToggle = () => {
      const playing = !music.paused;
      musicToggle?.classList.toggle("is-playing", playing);
      musicToggle?.setAttribute("aria-label", playing ? "Поставить музыку на паузу" : "Включить музыку");
      if (musicToggle) musicToggle.title = playing ? "Поставить музыку на паузу" : "Включить музыку";
    };
    const updateMuteToggle = () => {
      const muted = music.muted;
      musicMute?.classList.toggle("is-muted", muted);
      musicMute?.setAttribute("aria-label", muted ? "Включить звук" : "Выключить звук");
      if (musicMute) musicMute.title = muted ? "Включить звук" : "Выключить звук";
    };
    music.addEventListener("play", updateMusicToggle);
    music.addEventListener("pause", updateMusicToggle);
    music.addEventListener("volumechange", updateMuteToggle);
    updateMuteToggle();
  }

  function openEnvelope() {
    if (envelopeOpened) return;
    envelopeOpened = true;
    if (music instanceof HTMLAudioElement && musicToggle) {
      music.volume = 0;
      music.play().catch(error => {
        console.error("Не удалось автоматически включить музыку:", error);
        musicToggle.title = "Нажмите, чтобы включить музыку";
      });
    }
    envelope?.classList.add("open");
    window.setTimeout(() => {
      intro?.classList.add("gone");
      document.body.style.overflow = "";
      window.scrollTo({ top: 0, behavior: "instant" });
      if (music instanceof HTMLAudioElement && musicToggle) {
        music.volume = musicVolume instanceof HTMLInputElement ? Number(musicVolume.value) / 100 : 0.15;
      }
      if (musicToggle) musicToggle.disabled = false;
      if (musicMute) musicMute.disabled = false;
    }, 4200);
  }
  envelopeSeal?.addEventListener("click", openEnvelope);
  if (intro && !intro.classList.contains("gone")) document.body.style.overflow = "hidden";

  const nav = document.querySelector(".site-nav");
  const menuButton = document.querySelector(".site-nav__menu-button");
  const navLinks = document.querySelector(".site-nav__links");
  menuButton?.addEventListener("click", () => {
    const isOpen = nav?.classList.toggle("menu-open") ?? false;
    menuButton.setAttribute("aria-expanded", String(isOpen));
  });
  navLinks?.addEventListener("click", event => {
    if (event.target instanceof HTMLAnchorElement) {
      nav?.classList.remove("menu-open");
      menuButton?.setAttribute("aria-expanded", "false");
    }
  });

  const venueGallery = document.querySelector(".venue__photo");
  const venueImage = venueGallery?.querySelector("img");
  const venueCounter = venueGallery?.querySelector(".venue__gallery-counter");
  const venuePrevious = venueGallery?.querySelector(".venue__gallery-button--previous");
  const venueNext = venueGallery?.querySelector(".venue__gallery-button--next");
  const venuePhotos = [
    { src: "images/usadba.jpg", alt: "Агроусадьба «Качье»" },
    { src: "images/kotteg.jpg", alt: "Коттедж на территории агроусадьбы" },
    { src: "images/besedka.jpg", alt: "Беседка на территории агроусадьбы" },
    { src: "images/lug.jpg", alt: "Территория агроусадьбы" }
  ];
  let venuePhotoIndex = 0;
  const showVenuePhoto = index => {
    if (!(venueImage instanceof HTMLImageElement)) return;
    venuePhotoIndex = (index + venuePhotos.length) % venuePhotos.length;
    venueImage.src = venuePhotos[venuePhotoIndex].src;
    venueImage.alt = venuePhotos[venuePhotoIndex].alt;
    if (venueCounter) venueCounter.textContent = `${venuePhotoIndex + 1} из ${venuePhotos.length}`;
  };
  venuePrevious?.addEventListener("click", () => showVenuePhoto(venuePhotoIndex - 1));
  venueNext?.addEventListener("click", () => showVenuePhoto(venuePhotoIndex + 1));
  venueGallery?.addEventListener("keydown", event => {
    if (event.key === "ArrowLeft") showVenuePhoto(venuePhotoIndex - 1);
    if (event.key === "ArrowRight") showVenuePhoto(venuePhotoIndex + 1);
  });
  let venueTouchStartX = 0;
  venueGallery?.addEventListener("touchstart", event => {
    venueTouchStartX = event.changedTouches[0]?.screenX ?? 0;
  }, { passive: true });
  venueGallery?.addEventListener("touchend", event => {
    const touchEndX = event.changedTouches[0]?.screenX ?? venueTouchStartX;
    const swipeDistance = touchEndX - venueTouchStartX;
    if (Math.abs(swipeDistance) > 50) showVenuePhoto(venuePhotoIndex + (swipeDistance < 0 ? 1 : -1));
  }, { passive: true });

  // Плавное появление секций
  const revealItems = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });
    revealItems.forEach(el => observer.observe(el));
  } else revealItems.forEach(el => el.classList.add("is-visible"));

  // Обратный отсчёт
  const weddingDate = new Date("2027-07-03T15:00:00+03:00").getTime();
  const ids = ["days", "hours", "minutes", "seconds"];
  function updateCountdown() {
    const diff = Math.max(0, weddingDate - Date.now());
    const values = [
      Math.floor(diff / 86400000),
      Math.floor((diff % 86400000) / 3600000),
      Math.floor((diff % 3600000) / 60000),
      Math.floor((diff % 60000) / 1000)
    ];
    ids.forEach((id, i) => {
      const node = document.getElementById(id);
      if (node) node.textContent = String(values[i]).padStart(2, "0");
    });
  }
  updateCountdown();
  window.setInterval(updateCountdown, 1000);

  // Условные поля анкеты
  const form = document.getElementById("rsvp-form");
  const attendingFields = document.getElementById("attending-fields");
  const companionsWrap = document.getElementById("companions-wrap");

  function updateConditionalFields() {
    const attendance = form?.querySelector('input[name="attendance"]:checked')?.value;
    const attending = attendance === "Да, приду";
    if (attendingFields) attendingFields.hidden = !attending;
    const guests = form?.querySelector('input[name="guests"]:checked')?.value;
    if (companionsWrap) companionsWrap.hidden = !(attending && guests === "2");
  }
  form?.querySelectorAll('input[name="attendance"], input[name="guests"]').forEach(input =>
    input.addEventListener("change", updateConditionalFields)
  );
  updateConditionalFields();

  // Отправка данных в Google Apps Script (таблица + Telegram).
  form?.addEventListener("submit", async event => {
    event.preventDefault();
    const button = document.getElementById("submit-button");
    const status = document.getElementById("form-status");
    if (!form.reportValidity()) return;
    const originalText = button?.innerHTML || "Отправить ответ";
    if (button) { button.disabled = true; button.textContent = "Отправляем…"; }
    if (status) status.textContent = "Пожалуйста, подождите…";

    const formData = new FormData(form);
    const payload = Object.fromEntries(formData.entries());
    payload.alco = formData.getAll("alco").join(", ");
    try {
      await fetch(GOOGLE_SCRIPT_URL, {
        method: "POST",
        mode: "no-cors",
        headers: { "Content-Type": "text/plain;charset=utf-8" },
        body: JSON.stringify(payload)
      });
      if (status) status.textContent = "Спасибо! Ваш ответ отправлен.";
      form.reset();
      updateConditionalFields();
    } catch (error) {
      console.error("Ошибка отправки анкеты:", error);
      if (status) status.textContent = "Не удалось отправить ответ. Попробуйте ещё раз.";
    } finally {
      if (button) { button.disabled = false; button.innerHTML = originalText; }
    }
  });
});
