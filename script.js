
:root {
  --sky: #DCE3D5;
  --blue: #B8C6AE;
  --mint: #AAB99F;
  --mint-deep: #74866D;
  --milk: #F7EAE7;
  --sage: #DCE3D5;
  --stone: #EBD5D2;
  --powder: #F3E4E1;
  --ink: #484D45;
  --muted: #77766F;
  --line: #D8D4C9;
  --white: #FFFFFF;
}

/* ===== БАЗОВЫЕ НАСТРОЙКИ ===== */

* {
  box-sizing: border-box;
}

html {
  scroll-behavior: smooth;
  scroll-snap-type: y proximity;
  overflow-y: scroll;
}

body {
  margin: 0;
  background: var(--milk);
  color: var(--ink);
  font-family: "Nunito", sans-serif;
  font-weight: 300;
  font-size: 15px;
  line-height: 1.7;
}

/* ===== ОСНОВНЫЕ СЕКЦИИ ===== */

.page {
  min-height: 100svh;
  scroll-snap-align: start;
  scroll-snap-stop: normal;
  scroll-margin-top: 0;
  display: grid;
  place-items: center;
  position: relative;
  padding: 70px 22px;
  overflow: hidden;
  isolation: isolate;
  transition: background-color 1.2s ease;
}

.page::after {
  content: "";
  position: absolute;
  inset: 0;
  z-index: 0;
  pointer-events: none;
  background-image: url("botanical-emboss.png");
  background-size: 680px 680px;
  background-repeat: repeat;
  background-position: center;
  opacity: .20;
  filter: grayscale(1) contrast(1.12);
  mix-blend-mode: multiply;
}

.page > * {
  position: relative;
  z-index: 1;
}

.page__inner {
  width: 100%;
  max-width: 760px;
  text-align: center;
}

.section--sky {
  background: var(--sky);
}

.section--stone {
  background: var(--stone);
}

.section--sky::after,
.section--stone::after,
.hero::after {
  opacity: .23;
}

/* ===== КОНВЕРТ ===== */

.intro {
  position: fixed;
  inset: 0;
  z-index: 50;
  display: grid;
  place-items: center;
  text-align: center;
  padding:
    max(10px, env(safe-area-inset-top))
    12px
    max(10px, env(safe-area-inset-bottom));
  background: #A9877E;
  overflow: hidden;
  transition: opacity 1.1s ease, visibility 1.1s ease;
}



.intro__inner {
  position: relative;
  z-index: 1;
  width: 100%;
  height: 100%;
  display: grid;
  place-items: center;
}

.intro.gone {
  opacity: 0;
  visibility: hidden;
  pointer-events: none;
}

/* Корпус конверта */

.envelope {
  position: relative;
  width: min(92vw, 760px);
  height: min(88svh, 900px);
  min-height: min(560px, 82svh);
  aspect-ratio: auto;
  border-radius: 5px;
  background: var(--sky);
  cursor: pointer;
  overflow: hidden;
  isolation: isolate;
  perspective: 1200px;
  box-shadow:
    0 28px 75px rgba(62,73,57,.22),
    0 3px 12px rgba(62,73,57,.12);
}

/* Внутренняя бумага */

.envelope__paper {
  position: absolute;
  inset: 3.2%;
  z-index: 1;
  border-radius: 3px;
  background: linear-gradient(145deg, #FBF2EF 0%, #F1DFDB 100%);
  box-shadow:
    inset 0 0 0 1px rgba(255,255,255,.85),
    0 2px 7px rgba(83,72,65,.10);
}

.envelope__paper::after {
  content: "";
  position: absolute;
  inset: 0;
  background: url("botanical-emboss.png") center / 390px 390px repeat;
  opacity: .35;
  filter: grayscale(1) contrast(1.1);
  mix-blend-mode: multiply;
  pointer-events: none;
}

/* Карточка приглашения */

.envelope__card {
  position: absolute;
  z-index: 2;
  left: 3.2%;
  right: 3.2%;
  top: 3.2%;
  bottom: 3.2%;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: clamp(18px, 3.2vh, 32px);
  padding: 12% 9% 9%;
  background: rgba(250,242,239,.48);
  border: 0;
  text-align: center;
  transition: transform 1.2s cubic-bezier(.22,.75,.22,1) .15s;
}

.envelope__card .eyebrow {
  margin: 0;
  color: #68765F;
  font-size: clamp(11px, 1.8vh, 15px);
  letter-spacing: .24em;
}

.envelope__names {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 0;
  margin: 0;
  color: #333A30;
  font-family: "Bodoni Moda", "Cormorant Garamond", serif;
  font-size: clamp(56px, 9.5vh, 100px);
  font-weight: 400;
  line-height: .92;
  letter-spacing: -.045em;
}

.envelope__names i {
  font-family: "Great Vibes", cursive;
  font-style: normal;
  font-size: .58em;
  line-height: 1.1;
  color: #A9877E;
}

.envelope__date {
  margin: 0;
  font-size: clamp(12px, 1.8vh, 16px);
  letter-spacing: .3em;
  color: #626D59;
}

/* Передняя часть конверта */

.envelope__front {
  position: absolute;
  inset: 0;
  z-index: 3;
  overflow: hidden;
  background: linear-gradient(145deg, #E5EBDD, #BFCBB5);
  clip-path: polygon(
    0 0,
    50% 52%,
    100% 0,
    100% 100%,
    0 100%
  );
  transition: transform 1.2s ease, opacity 1.2s ease;
}

.envelope__front::after {
  content: "";
  position: absolute;
  inset: 0;
  background: url("botanical-emboss.png") center / 380px 380px repeat;
  opacity: .52;
  filter: grayscale(1) contrast(1.12);
  mix-blend-mode: multiply;
  pointer-events: none;
}


.envelope__flap {
  position: absolute;
  left: 0;
  top: 0;
  width: 100%;
  height: 52%;
  z-index: 4;

  background: linear-gradient(145deg, #E5EBDD, #BFCBB5);

  clip-path: polygon(0 0, 100% 0, 50% 100%);
  transform-origin: top;

  /* Убираем тень */
  filter: none;

  transition: transform 1.1s cubic-bezier(.22,.75,.22,1);
  
}
.envelope__flap {
  outline: 1px solid rgba(100, 105, 95, 0.35);
}
.envelope__flap::after {
  content: "";
  position: absolute;
  inset: 0;

  background: url("botanical-emboss.png") center / 380px 380px repeat;
  opacity: .52;
  filter: grayscale(1) contrast(1.12);
  mix-blend-mode: multiply;

  pointer-events: none;
}


/* Печать */

.envelope__seal {
  position: absolute;
  z-index: 5;
  top: 43%;
  left: 50%;
  width: clamp(66px, 11vh, 92px);
  height: clamp(66px, 11vh, 92px);
  display: flex;
  flex-direction: row;
  align-items: center;
  justify-content: center;
  gap: 2px;
  border: 1px solid rgba(255,255,255,.75);
  border-radius: 50%;
  background: radial-gradient(circle at 35% 28%, #F7F1E8, #D8CFC0 76%);
  color: #77836D;
  font-family: "Cormorant Garamond", serif;
  font-size: 22px;
  box-shadow:
    0 4px 12px rgba(70,78,61,.2),
    inset 0 2px 4px rgba(255,255,255,.9),
    inset 0 -3px 6px rgba(132,119,99,.16);
  transform: translate(-50%,-50%);
  transition: opacity .55s, transform .6s;
  cursor: pointer;
}

.envelope__seal span:nth-child(2) {
  font-family: "Great Vibes", cursive;
  color: #B58F85;
  font-size: 18px;
}

/* Анимация открытия */

.envelope.open .envelope__flap {
  transform: rotateX(-175deg);
}

.envelope.open .envelope__front {
  transform: translateY(100%);
  opacity: 0;
}

.envelope.open .envelope__card {
  transform: translateY(-1%);
}

.envelope.open .envelope__seal {
  opacity: 0;
  transform: translate(-50%,-50%) scale(.65);
}

/* Кнопка открытия */

.intro__open {
  min-height: 54px;
  margin-top: 8px;
  padding: 15px 32px;
  font-size: 11px;
  letter-spacing: .15em;
  background: #87977D;
  color: #fff;
  box-shadow: 0 5px 15px rgba(86,102,77,.18);
}

.intro__open:hover {
  background: #6F8267;
}

.intro__hint {
  color: #69765F;
  font-size: 10px;
  letter-spacing: .23em;
  text-transform: uppercase;
  margin: 0;
}

/* ===== ГЛАВНАЯ ОБЛОЖКА ===== */

.hero {
  position: relative;
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  gap: 0;
  min-height: 100svh;
  padding: clamp(42px, 7vh, 76px) 18px 150px;
  background: linear-gradient(145deg, #F8EFEC 0%, #F0E2DE 100%);
  color: var(--ink);
}

.hero__veil {
  position: absolute;
  inset: 18px;
  border: 1px solid rgba(91,101,83,.25);
  pointer-events: none;
  z-index: 2;
}

/* Монограмма */

.monogram {
  position: relative;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  width: min(760px, 94vw);
  margin: 0 auto;
  padding: 0;
  color: #353A35;
  flex: 0 0 auto;
}

.monogram__names {
  display: flex;
  flex-direction: column;
  align-items: center;
  width: 100%;
  font-family: "Bodoni Moda", "Cormorant Garamond", serif;
  font-weight: 400;
  line-height: .82;
  letter-spacing: -.075em;
  color: #242923;
  text-shadow: 0 1px 0 rgba(255,255,255,.55);
}

.name-line {
  display: block;
  white-space: nowrap;
  font-family: "Bodoni Moda", "Cormorant Garamond", serif;
  font-size: clamp(78px, 15vw, 164px);
  font-weight: 400;
  line-height: .82;
  letter-spacing: -.075em;
  transform: scaleX(.92);
}

.name-line--second {
  font-size: clamp(82px, 15.8vw, 172px);
  margin-top: 9px;
  letter-spacing: -.085em;
}

.name-connector {
  display: block;
  margin: 0 0 -1px;
  padding: 0 16px;
  font-family: "Great Vibes", "Marck Script", cursive;
  font-size: clamp(35px, 5vw, 52px);
  color: #A9877E;
  background: transparent;
  line-height: .9;
  letter-spacing: 0;
}

.monogram__ornament {
  width: min(280px, 75%);
  height: 45px;
  margin-top: 24px;
  color: #87947E;
}

.monogram__ornament svg {
  display: block;
  width: 100%;
  height: 100%;
}

/* Подписи на обложке */

.eyebrow {
  font-family: "Nunito", sans-serif;
  font-weight: 500;
  font-size: 10px;
  letter-spacing: .24em;
  text-transform: uppercase;
  color: var(--mint-deep);
  margin: 0 0 17px;
}

.hero .eyebrow {
  color: var(--mint-deep);
}

.hero__date {
  letter-spacing: .32em;
  font-size: 20px;
  margin: 24px 0 24px;
  color: var(--muted);
  position: relative;
  z-index: 3;
}

.hero > .button {
  flex: 0 0 auto;
  margin: 0;
  position: relative;
  z-index: 3;
}

/* Нижняя надпись */

.hero__bottom {
  position: absolute;
  left: 15px;
  right: 15px;
  bottom: 55px;
  width: auto;
  margin: 0;
  font-size: 9px;
  letter-spacing: .16em;
  line-height: 1.5;
  color: #88877F;
  text-align: center;
  z-index: 4;
}

/* Стрелка прокрутки */

.scroll-hint {
  position: absolute;
  left: 50%;
  bottom: 18px;
  transform: translateX(-50%);
  font-size: 18px;
  color: var(--mint);
  opacity: .6;
  animation: bounce 2s infinite;
  z-index: 3;
}

@keyframes bounce {
  0%, 100% {
    transform: translateX(-50%) translateY(0);
  }

  50% {
    transform: translateX(-50%) translateY(8px);
  }
}

/* ===== КНОПКИ ===== */

.button {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  min-height: 50px;
  border: 0;
  border-radius: 26px;
  padding: 14px 28px;
  background: var(--mint);
  color: #fff;
  font-family: "Nunito", sans-serif;
  font-weight: 500;
  font-size: 11px;
  letter-spacing: .11em;
  text-transform: uppercase;
  text-decoration: none;
  cursor: pointer;
  transition:
    transform .6s cubic-bezier(.22,.75,.22,1),
    box-shadow .6s ease,
    background-color .6s ease;
}

.button:hover {
  background: var(--mint-deep);
  transform: translateY(-1px);
}

/* ===== ЗАГОЛОВКИ И ТЕКСТ ===== */

h2 {
  font-family: "Cormorant Infant", serif;
  font-weight: 300;
  font-size: clamp(38px, 7vw, 58px);
  line-height: 1.1;
  margin: 0 0 22px;
  color: #455860;
}

.body-copy {
  max-width: 570px;
  margin: 0 auto;
  color: var(--muted);
  font-size: 14px;
}

.divider {
  display: flex;
  align-items: center;
  gap: 18px;
  justify-content: center;
  color: var(--mint);
  margin: 40px auto 26px;
  max-width: 250px;
}

.divider::before,
.divider::after {
  content: "";
  height: 1px;
  background: var(--line);
  flex: 1;
}

.date-line {
  font-size: 10px;
  letter-spacing: .2em;
  color: var(--muted);
  text-transform: uppercase;
}

/* ===== ТАЙМЕР ===== */

.countdown {
  display: flex;
  justify-content: center;
  gap: clamp(14px, 5vw, 40px);
  margin-top: 24px;
}

.countdown div {
  display: grid;
  gap: 2px;
  min-width: 56px;
  background: rgba(255,255,255,.6);
  border: 1px solid rgba(255,255,255,.9);
  padding: 14px 8px;
  border-radius: 16px;
  transition:
    transform .6s cubic-bezier(.22,.75,.22,1),
    box-shadow .6s ease,
    background-color .6s ease;
}

.countdown strong {
  font-family: "Cormorant Infant", serif;
  font-weight: 400;
  font-size: 38px;
  color: var(--mint-deep);
}

.countdown span {
  font-size: 9px;
  color: var(--muted);
  letter-spacing: .12em;
  text-transform: uppercase;
}

/* ===== МЕСТО ПРОВЕДЕНИЯ ===== */

.venue {
  max-width: 900px;
  margin: 46px auto 0;
  display: grid;
  grid-template-columns: 1.1fr 1fr;
  text-align: left;
  background: var(--white);
  border: 1px solid var(--line);
  border-radius: 20px;
  overflow: hidden;
  transition:
    transform .6s cubic-bezier(.22,.75,.22,1),
    box-shadow .6s ease,
    background-color .6s ease;
}

.venue__photo {
  overflow: hidden;
}

.venue__photo img {
  width: 100%;
  height: 100%;
  min-height: 320px;
  object-fit: cover;
  display: block;
  transition: transform 1.4s ease;
}

.venue:hover .venue__photo img {
  transform: scale(1.04);
}

.venue__info {
  padding: 34px 30px;
}

.venue__info h3 {
  font-family: "Cormorant Infant", serif;
  font-weight: 400;
  font-size: 28px;
  margin: 0 0 10px;
  color: #455860;
}

.venue__info p {
  color: var(--muted);
  font-size: 13px;
  margin: 0 0 14px;
}

.venue__address {
  color: var(--ink) !important;
  font-size: 12px;
  letter-spacing: .04em;
}

/* ===== ТАЙМИНГ СВАДЬБЫ ===== */

.timeline {
  max-width: 540px;
  margin: 44px auto;
  text-align: left;
}

.timeline__item {
  display: flex;
  gap: 22px;
  padding: 20px 0;
  border-bottom: 1px solid #DAD3CB;
}

.timeline__icon {
  display: grid;
  place-items: center;
  width: 43px;
  height: 43px;
  flex: 0 0 43px;
  border: 1px solid var(--blue);
  border-radius: 50%;
  color: var(--mint-deep);
  font-size: 19px;
}

.timeline h3 {
  font-family: "Cormorant Infant", serif;
  font-weight: 400;
  font-size: 28px;
  margin: 0;
  color: #455860;
}

.timeline p {
  margin: 2px 0 4px;
  color: var(--muted);
  font-size: 13px;
}

.timeline small {
  color: var(--mint-deep);
  font-size: 10px;
  letter-spacing: .08em;
}

/* ===== ПАЛИТРА ===== */

.palette {
  list-style: none;
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: 18px 22px;
  padding: 0;
  margin: 40px auto 0;
  max-width: 640px;
}

.palette li {
  display: grid;
  gap: 8px;
  justify-items: center;
  font-family: "Nunito", sans-serif;
  font-size: 10px;
  letter-spacing: .12em;
  text-transform: uppercase;
  color: var(--muted);
}

.sw {
  width: 58px;
  height: 58px;
  border-radius: 50%;
  background: var(--c);
  border: 1px solid rgba(52,67,74,.12);
  box-shadow: 0 6px 14px rgba(52,67,74,.1);
  transition: transform .3s;
}

.sw:hover {
  transform: translateY(-4px);
}

/* ===== ДРЕСС-КОД ===== */

.dress-note {
  max-width: 560px;
  margin: 34px auto 0;
  background: var(--white);
  border: 1px solid var(--line);
  padding: 24px;
  border-radius: 20px;
  transition:
    transform .6s cubic-bezier(.22,.75,.22,1),
    box-shadow .6s ease,
    background-color .6s ease;
}

.dress-note p {
  margin: 0 0 8px;
  font-size: 13px;
  color: var(--muted);
}

.dress-note b {
  color: var(--ink);
  font-weight: 500;
}

.chips {
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: 10px;
  margin-top: 26px;
}

.chips span {
  border: 1px solid rgba(255,255,255,.9);
  background: rgba(255,255,255,.6);
  padding: 8px 14px;
  font-size: 12px;
  color: var(--ink);
  border-radius: 20px;
}

/* ===== ДОПОЛНИТЕЛЬНАЯ ЗАМЕТКА ===== */

.note {
  max-width: 540px;
  margin: 0 auto;
  padding: 26px;
  border: 1px solid var(--stone);
  background: rgba(255,255,255,.55);
  border-radius: 20px;
  transition:
    transform .6s cubic-bezier(.22,.75,.22,1),
    box-shadow .6s ease,
    background-color .6s ease;
}

.note b {
  font-family: "Cormorant Infant", serif;
  font-weight: 400;
  font-size: 25px;
  display: block;
  margin-bottom: 8px;
}

.note p {
  color: var(--muted);
  font-size: 13px;
  margin: 0;
}

/* ===== АНКЕТА RSVP ===== */

.rsvp .page__inner {
  max-width: 520px;
}

#rsvp-form {
  margin: 40px auto 0;
  text-align: left;
}

#rsvp-form > label,
.conditional > label {
  display: block;
  margin: 0 0 22px;
  font-family: "Nunito", sans-serif;
  font-weight: 500;
  font-size: 12px;
  color: #4C5F68;
}

em {
  color: var(--mint-deep);
  font-style: normal;
}

input:not([type=radio]),
textarea {
  display: block;
  width: 100%;
  margin-top: 8px;
  border: 1px solid var(--line);
  border-radius: 14px;
  background: var(--white);
  padding: 13px 14px;
  color: var(--ink);
  font-family: "Nunito", sans-serif;
  font-size: 13px;
  outline: none;
}

input:focus,
textarea:focus {
  border-color: var(--mint);
  box-shadow: 0 0 0 3px rgba(155,196,217,.2);
}

textarea {
  resize: vertical;
}

fieldset {
  border: 0;
  padding: 0;
  margin: 0 0 22px;
}

legend {
  font-family: "Nunito", sans-serif;
  font-weight: 500;
  font-size: 12px;
  margin-bottom: 10px;
  color: #4C5F68;
}

.choice {
  display: flex;
  align-items: center;
  gap: 10px;
  margin: 9px 0;
  color: var(--muted);
  font-size: 13px;
  cursor: pointer;
}

.choice input {
  accent-color: var(--mint);
  width: 16px;
  height: 16px;
}

.conditional {
  padding: 20px;
  margin: 6px 0 22px;
  background: var(--sage);
  border: 1px solid var(--line);
  border-radius: 16px;
}

.conditional .conditional {
  background: var(--white);
}

[hidden] {
  display: none !important;
}

#submit-button {
  width: 100%;
}

.form-status {
  min-height: 24px;
  text-align: center;
  font-size: 12px;
  color: #4E7A5C;
  margin: 14px 0 0;
}

.form-status.error {
  color: #A44F4F;
}

.privacy {
  color: var(--muted);
  font-size: 10px;
  text-align: center;
  margin: 12px auto 0;
  max-width: 390px;
}

/* ===== ФУТЕР ===== */

footer {
  background: var(--sage);
}

footer .divider {
  margin-top: 0;
}

.footer-names {
  font-family: "Cormorant Infant", serif;
  font-weight: 300;
  font-size: 42px;
  color: #455860;
  margin: 0;
  text-transform: uppercase;
  letter-spacing: .04em;
}

.footer-amp {
  font-family: "Marck Script", cursive;
  text-transform: none;
  font-size: 52px;
  color: var(--mint);
  margin: 0 10px;
}

footer small {
  letter-spacing: .2em;
  font-size: 10px;
  color: var(--muted);
}

/* ===== АНИМАЦИЯ ПОЯВЛЕНИЯ ===== */

.reveal {
  opacity: 0;
  transform: translate3d(0, 30px, 0) scale(.992);
  transition:
    opacity 1.25s cubic-bezier(.22,.75,.22,1),
    transform 1.35s cubic-bezier(.22,.75,.22,1);
  will-change: opacity, transform;
}

.reveal.in {
  opacity: 1;
  transform: translate3d(0,0,0) scale(1);
}

/* ===== АДАПТАЦИЯ ДЛЯ ПЛАНШЕТОВ ===== */

@media (max-width: 760px) {
  .venue {
    grid-template-columns: 1fr;
  }

  .venue__photo img {
    min-height: 240px;
  }
}

/* ===== АДАПТАЦИЯ ДЛЯ ТЕЛЕФОНОВ ===== */

@media (max-width: 600px) {

  html {
    scroll-snap-type: none;
  }

  .page {
    min-height: auto;
    padding: 60px 20px;
  }

  .hero {
    min-height: 100svh;
    padding: 42px 14px 150px;
  }

  .hero__veil {
    inset: 10px;
  }

  .monogram {
    width: 96vw;
  }

  .name-line {
    font-size: clamp(70px, 17vw, 112px);
  }

  .name-line--second {
    font-size: clamp(76px, 18vw, 118px);
    margin-top: 8px;
  }

  .name-connector {
    font-size: 39px;
  }

  .monogram__ornament {
    margin-top: 18px;
  }

  .hero__date {
    margin: 18px 0 22px;
  }

  .hero__bottom {
    bottom: 48px;
    font-size: 8px;
    letter-spacing: .10em;
    padding: 0 10px;
  }

  .scroll-hint {
    bottom: 15px;
  }

  .countdown strong {
    font-size: 32px;
  }

  .countdown div {
    min-width: 48px;
    padding: 10px 6px;
  }

  .section {
    padding: 50px 20px;
  }

  .footer-names {
    font-size: 34px;
  }

  .footer-amp {
    font-size: 42px;
  }

  .envelope {
    width: 94vw;
    height: 88svh;
    min-height: 0;
  }

  .envelope__card {
    gap: clamp(16px, 3vh, 25px);
    padding: 12% 7% 8%;
  }

  .envelope__names {
    font-size: clamp(52px, 9.2vh, 76px);
  }

  .envelope__seal {
    width: 66px;
    height: 66px;
    top: 43%;
  }

  .intro__open {
    min-height: 44px;
    font-size: 10px;
    padding: 11px 18px;
  }
}

/* ===== АДАПТАЦИЯ ДЛЯ НИЗКИХ ЭКРАНОВ ===== */

@media (max-height: 650px) {
  .envelope {
    width: min(88vw, 720px);
    height: 92svh;
    min-height: 0;
  }

  .envelope__card {
    gap: 12px;
    padding: 8% 7% 5%;
  }

  .envelope__names {
    font-size: clamp(44px, 8vh, 68px);
  }

  .envelope__seal {
    width: 58px;
    height: 58px;
    top: 42%;
  }
}

/* ===== ОТКЛЮЧЕНИЕ АНИМАЦИЙ ПРИ НЕОБХОДИМОСТИ ===== */

@media (prefers-reduced-motion: reduce) {

  html {
    scroll-behavior: auto;
    scroll-snap-type: none;
  }

  .reveal {
    opacity: 1;
    transform: none;
    transition: none;
  }

  .scroll-hint {
    display: none;
  }

  .intro,
  .page,
  .button,
  .countdown div,
  .venue,
  .note,
  .dress-note {
    transition: none;
  }
}

/* ===== ЧЕРЕДОВАНИЕ ЦВЕТОВ СТРАНИЦ ===== */

.section--sage {
  background: var(--sky);
}

.section--powder {
  background: var(--powder);
}

/* Главная обложка — пудровая */
.hero {
  background: linear-gradient(
    145deg,
    var(--milk) 0%,
    var(--powder) 100%
  );
}

/* Футер — шалфейный */
footer.section--sage {
  background: var(--sky);
}
