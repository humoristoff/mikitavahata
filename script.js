/**
 * Основные настройки сайта «Мікітава хата».
 * Телефон, ссылки и цены меняются здесь.
 */
const SITE_CONFIG = {
  phoneRaw: "+375295525448",
  phoneDisplay: "+375 (29) 552-54-48",
  instagramUrl: "https://www.instagram.com/mikitavahata/",
  threadsUrl: "https://www.threads.com/@mikitavahata",
  telegramUrl: "https://t.me/+375295525448",
  viberPhoneRaw: "+375295525448",
  priceHouse: "от 180 BYN",
  priceHouseNote: "/ сутки",
  priceBath: "от 60 BYN",
  // Если захотите перенести видео на YouTube/VK Видео — вставьте embed-ссылку сюда
  videoEmbedUrl: "",
};

const BROAD_SHOWCASES = [
  {
    id: "inside",
    title: "Внутри дома",
    desc: "Весь дом сделан из дерева и обставлен по-домашнему: 6 основных и 2 дополнительных спальных места, белёная печь, камин, кухня с посудой и светлый санузел с горячей водой.",
    features: [
      "Постельное бельё, полотенца и вся посуда уже на месте",
      "Печь и камин на дровах",
      "Спокойный отдых без других постояльцев",
    ],
    photos: [
      { src: "assets/img/room-stove-wide.jpg", cap: "Внутри дома" },
      { src: "assets/img/stove-fire.jpg", cap: "Живой огонь в белёной печи" },
      { src: "assets/img/lounge-wide.jpg", cap: "Деревянная отделка и камин" },
      { src: "assets/img/kitchen-wide.jpg", cap: "Кухня" },
      { src: "assets/img/homemade-feast.jpg", cap: "Домашнее застолье в усадьбе" },
      { src: "assets/img/stove-evening.jpg", cap: "Вечернее тепло у печи" },
      { src: "assets/img/lamp-cozy.jpg", cap: "Тёплый вечерний свет в доме" },
      { src: "assets/img/bath-wide.jpg", cap: "Санузел" },
      { src: "assets/img/room-woodwall-bed.jpg", cap: "Интерьер дома" },
      { src: "assets/img/lounge-full-angle.jpg", cap: "У камина" },
      { src: "assets/img/kitchen-emerald.jpg", cap: "Кухонная зона" },
      { src: "assets/img/room-chest-walls.jpg", cap: "Предметы белорусского быта" },
      { src: "assets/img/lounge-sofa-stove.jpg", cap: "Зона отдыха внутри" },
      { src: "assets/img/kitchen-table.jpg", cap: "Обеденный стол" },
      { src: "assets/img/bath-bright.jpg", cap: "Душевая и санузел" },
      { src: "assets/img/winter-mug-window.jpg", cap: "Тёплый напиток у зимнего окна" },
      { src: "assets/img/room-bed-vertical.jpg", cap: "Уютный деревянный интерьер" },
    ],
  },
  {
    id: "outside",
    title: "На участке и рядом",
    desc: "Большой огороженный двор с выходом к полю, качели, подвесное кресло под деревом, уютная терраса, мангал, место под костёр, велосипеды, баня-бочка и горячий чан — красиво в любое время года.",
    features: [
      "Баня-бочка (60 BYN при аренде дома) и чан (150 BYN)",
      "Летняя терраса, костровая зона, качели и велосипеды",
      "Своя парковка прямо у дома",
    ],
    nearbyText:
      "<strong>Куда съездить на машине:</strong> Меловой карьер (~19 мин), водохранилище Селец (~45 мин), аквапарк в Кобрине (~45 мин), Беловежская пуща через Пружаны (меньше 1 часа), Коссовский замок (~55 мин), Ружанский дворец (~1 час).",
    photos: [
      { src: "assets/img/banya-exterior.jpg", cap: "Деревянная баня-бочка на участке" },
      { src: "assets/img/chan-closeup.jpg", cap: "Горячий банный чан под открытым небом" },
      { src: "assets/img/dog-bicycle.jpg", cap: "Велосипед и пушистый талисман усадьбы" },
      { src: "assets/img/veranda-curtains.jpg", cap: "Летняя терраса со шторами и плетёной мебелью" },
      { src: "assets/img/terrace-curtain-view.jpg", cap: "Вид с летней террасы на сад" },
      { src: "assets/img/spring-rapeseed.jpg", cap: "Яркая весна и жёлтое рапсовое поле рядом" },
      { src: "assets/img/green-alley-spring.jpg", cap: "Весенняя зелёная аллея рядом" },
      { src: "assets/img/meadow-horse.jpg", cap: "Зелёные луга вокруг хутора" },
      { src: "assets/img/dog-hammock.jpg", cap: "Отдых в гамаке под яблоней" },
      { src: "assets/img/evening-lights.jpg", cap: "Вечерняя подсветка на участке" },
      { src: "assets/img/mangal-evening.jpg", cap: "Вечерний мангал с живым огнём" },
      { src: "assets/img/autumn-veranda-pumpkin.jpg", cap: "Осенний вид с террасы" },
      { src: "assets/img/autumn-yard-view.jpg", cap: "Золотая осень во дворе" },
      { src: "assets/img/winter-swing.jpg", cap: "Зимнее утро и качели во дворе" },
      { src: "assets/img/winter-sunrise.jpg", cap: "Зимний рассвет над полем" },
      { src: "assets/img/winter-dogs-road.jpg", cap: "Зимняя прогулка со шпицами" },
      { src: "assets/img/winter-frost.jpg", cap: "Морозный иней в окрестностях" },
      { src: "assets/img/winter-snowman.jpg", cap: "Зимнее настроение во дворе" },
      { src: "assets/img/summer-sunset.jpg", cap: "Тёплый летний закат" },
      { src: "assets/img/hero-house.jpg", cap: "Дом и забор" },
    ],
  },
];

let lightboxList = [];
let lightboxIdx = 0;
let ecIndex = 0;
let ecTimer = null;

function applyConfig() {
  const phones = [
    document.getElementById("headerPhone"),
    document.getElementById("mobilePhone"),
    document.getElementById("linkPhone"),
  ];
  phones.forEach((el) => {
    if (!el) return;
    el.href = `tel:${SITE_CONFIG.phoneRaw}`;
    if (el.id !== "linkPhone") el.textContent = SITE_CONFIG.phoneDisplay;
  });

  const phoneDisplay = document.getElementById("phoneDisplay");
  if (phoneDisplay) phoneDisplay.textContent = SITE_CONFIG.phoneDisplay;

  [document.getElementById("linkInstagram"), document.getElementById("footerInstagram")].forEach((el) => {
    if (el) el.href = SITE_CONFIG.instagramUrl;
  });

  [document.getElementById("linkThreads"), document.getElementById("footerThreads")].forEach((el) => {
    if (el) el.href = SITE_CONFIG.threadsUrl;
  });

  [document.getElementById("linkTelegram"), document.getElementById("footerTelegram")].forEach((el) => {
    if (el) el.href = SITE_CONFIG.telegramUrl;
  });

  [document.getElementById("linkViber"), document.getElementById("footerViber")].forEach((el) => {
    if (el) el.href = `viber://chat?number=${encodeURIComponent(SITE_CONFIG.viberPhoneRaw)}`;
  });

  const priceHouse = document.getElementById("priceHouse");
  if (priceHouse) priceHouse.innerHTML = `${SITE_CONFIG.priceHouse} <small>${SITE_CONFIG.priceHouseNote}</small>`;

  const priceBath = document.getElementById("priceBath");
  if (priceBath) priceBath.textContent = SITE_CONFIG.priceBath;

  if (SITE_CONFIG.videoEmbedUrl) {
    const wrap = document.getElementById("vtPlayerWrap");
    if (wrap) {
      wrap.innerHTML = `<iframe src="${SITE_CONFIG.videoEmbedUrl}" title="Видеообзор усадьбы Мікітава хата" allowfullscreen loading="lazy"></iframe>`;
    }
  }
}

function initCalculator() {
  const state = { day: "weekday", nights: 2, guests: 4, banya: false, chan: false };
  const nightsVal = document.getElementById("calcNightsVal");
  const guestsVal = document.getElementById("calcGuestsVal");
  const totalEl = document.getElementById("calcTotal");
  const breakEl = document.getElementById("calcBreakdown");
  const banyaEl = document.getElementById("addonBanya");
  const chanEl = document.getElementById("addonChan");

  if (!totalEl || !breakEl) return;

  function nightlyRate(day, guests) {
    const base2 = day === "weekday" ? 180 : 260;
    const base4 = day === "weekday" ? 250 : 350;
    if (guests <= 2) return base2;
    if (guests <= 4) return base4;
    return base4 + (guests - 4) * 50;
  }

  function formatSummaryText(total, perNight, hasDiscount) {
    const dayText = state.day === "weekday" ? "Пн–Чт (будни)" : "Пт–Вс (выходные)";
    const extras = [];
    if (state.banya) extras.push("баня-бочка безлимит (+60 BYN)");
    if (state.chan) extras.push("горячий чан (+150 BYN)");
    const extraStr = extras.length ? `, доп. опции: ${extras.join(", ")}` : "";
    const discountStr = hasDiscount ? " с учётом −50% на 2-е сутки" : "";
    return `Здравствуйте! Хотели бы уточнить бронь в «Мікітавай хаце»: ${state.nights} сут., ${dayText}, ${state.guests} гост.${extraStr}. Расчёт${discountStr} — ${total} BYN (базовый тариф ${perNight} BYN/сут). Свободны ли даты?`;
  }

  function render() {
    nightsVal.textContent = String(state.nights);
    guestsVal.textContent = String(state.guests);

    const perNight = nightlyRate(state.day, state.guests);
    const hasWeekdayDiscount = state.day === "weekday" && state.nights === 2;
    const houseCost = hasWeekdayDiscount ? Math.round(perNight * 1.5) : perNight * state.nights;
    const banyaCost = state.banya ? 60 : 0;
    const chanCost = state.chan ? 150 : 0;
    const total = houseCost + banyaCost + chanCost;

    totalEl.textContent = `${total} BYN`;

    const lines = [];
    if (hasWeekdayDiscount) {
      lines.push(`<div>Проживание: 1-е сутки ${perNight} BYN + 2-е ${Math.round(perNight * 0.5)} BYN</div>`);
      lines.push(`<div class="calc-promo-tag">Учтена скидка Пн–Чт: −50% на 2-ю ночь</div>`);
    } else {
      lines.push(`<div>Проживание: ${state.nights} сут. × ${perNight} BYN = ${houseCost} BYN</div>`);
    }
    if (state.banya) lines.push(`<div>Баня-бочка (безлимит): +60 BYN</div>`);
    if (state.chan) lines.push(`<div>Горячий чан: +150 BYN</div>`);
    lines.push(`<div>Дети до 5 лет — бесплатно</div>`);
    breakEl.innerHTML = lines.join("");

    render._lastMessage = formatSummaryText(total, perNight, hasWeekdayDiscount);
  }

  document.querySelectorAll(".seg-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      state.day = btn.dataset.day;
      document.querySelectorAll(".seg-btn").forEach((b) => b.classList.toggle("is-active", b === btn));
      render();
    });
  });

  document.getElementById("nightsMinus").addEventListener("click", () => {
    state.nights = Math.max(1, state.nights - 1);
    render();
  });
  document.getElementById("nightsPlus").addEventListener("click", () => {
    state.nights = Math.min(14, state.nights + 1);
    render();
  });
  document.getElementById("guestsMinus").addEventListener("click", () => {
    state.guests = Math.max(1, state.guests - 1);
    render();
  });
  document.getElementById("guestsPlus").addEventListener("click", () => {
    state.guests = Math.min(8, state.guests + 1);
    render();
  });

  banyaEl.addEventListener("change", () => {
    state.banya = banyaEl.checked;
    render();
  });
  chanEl.addEventListener("change", () => {
    state.chan = chanEl.checked;
    render();
  });

  document.getElementById("copyCalcBtn").addEventListener("click", async () => {
    const msg = render._lastMessage || "";
    try {
      await navigator.clipboard.writeText(msg);
      showToast("Расчёт скопирован — отправьте его в Telegram, Viber или Direct");
    } catch {
      showToast(msg);
    }
  });

  render();
}

function initEventsCarousel() {
  const slides = Array.from(document.querySelectorAll(".ec-slide"));
  const dotsWrap = document.getElementById("ecDots");
  if (!slides.length || !dotsWrap) return;

  dotsWrap.innerHTML = slides
    .map((_, i) => `<button type="button" class="ec-dot ${i === 0 ? "is-active" : ""}" aria-label="Слайд ${i + 1}"></button>`)
    .join("");

  const dots = Array.from(dotsWrap.querySelectorAll(".ec-dot"));

  function goTo(idx) {
    ecIndex = (idx + slides.length) % slides.length;
    slides.forEach((s, i) => s.classList.toggle("is-active", i === ecIndex));
    dots.forEach((d, i) => d.classList.toggle("is-active", i === ecIndex));
  }

  function resetAuto() {
    clearInterval(ecTimer);
    ecTimer = setInterval(() => goTo(ecIndex + 1), 6500);
  }

  document.getElementById("ecPrev").addEventListener("click", () => {
    goTo(ecIndex - 1);
    resetAuto();
  });
  document.getElementById("ecNext").addEventListener("click", () => {
    goTo(ecIndex + 1);
    resetAuto();
  });
  dots.forEach((dot, i) =>
    dot.addEventListener("click", () => {
      goTo(i);
      resetAuto();
    })
  );

  resetAuto();
}

function renderBroadShowcases() {
  const container = document.getElementById("broadShowcases");
  if (!container) return;

  container.innerHTML = BROAD_SHOWCASES.map((item, idx) => {
    const reversed = idx % 2 === 1 ? "is-reversed" : "";
    const dots = item.photos
      .map((_, i) => `<button type="button" class="broad-dot ${i === 0 ? "is-active" : ""}" aria-label="Фото ${i + 1}"></button>`)
      .join("");
    const feats = item.features.map((f) => `<li>${f}</li>`).join("");
    const nearbyHtml = item.nearbyText ? `<div class="nearby-box">${item.nearbyText}</div>` : "";

    return `
      <article class="broad-row ${reversed}">
        <div class="broad-carousel">
          <button type="button" class="broad-slide-btn" aria-label="Увеличить фото">
            <img src="${item.photos[0].src}" alt="${item.photos[0].cap}" loading="lazy">
          </button>
          <span class="broad-count">1 / ${item.photos.length}</span>
          <button type="button" class="broad-arrow broad-prev" aria-label="Предыдущее фото">&#10094;</button>
          <button type="button" class="broad-arrow broad-next" aria-label="Следующее фото">&#10095;</button>
          <div class="broad-dots">${dots}</div>
        </div>

        <div class="broad-info">
          <h3>${item.title}</h3>
          <p>${item.desc}</p>
          <ul class="broad-list">${feats}</ul>
          ${nearbyHtml}
        </div>
      </article>
    `;
  }).join("");

  container.querySelectorAll(".broad-row").forEach((row, rowIdx) => {
    const data = BROAD_SHOWCASES[rowIdx];
    let cur = 0;
    const img = row.querySelector(".broad-slide-btn img");
    const count = row.querySelector(".broad-count");
    const dots = Array.from(row.querySelectorAll(".broad-dot"));

    function setPhoto(next) {
      cur = (next + data.photos.length) % data.photos.length;
      const p = data.photos[cur];
      img.src = p.src;
      img.alt = p.cap;
      count.textContent = `${cur + 1} / ${data.photos.length}`;
      dots.forEach((d, i) => d.classList.toggle("is-active", i === cur));
    }

    row.querySelector(".broad-prev").addEventListener("click", () => setPhoto(cur - 1));
    row.querySelector(".broad-next").addEventListener("click", () => setPhoto(cur + 1));
    dots.forEach((d, i) => d.addEventListener("click", () => setPhoto(i)));
    row.querySelector(".broad-slide-btn").addEventListener("click", () => openLightbox(data.photos, cur));
  });
}

let galleryExpanded = false;
let currentGalleryFilter = "all";
const INITIAL_GALLERY_COUNT = 16;

function filterGallery(cat) {
  currentGalleryFilter = cat;
  const thumbs = Array.from(document.querySelectorAll("#fullPhotoGrid .grid-thumb"));
  const matching = thumbs.filter((btn) => cat === "all" || btn.dataset.cat === cat);
  const limit = cat === "all" && !galleryExpanded ? INITIAL_GALLERY_COUNT : matching.length;

  thumbs.forEach((btn) => btn.classList.add("is-hidden"));
  matching.forEach((btn, idx) => {
    btn.classList.toggle("is-hidden", idx >= limit);
  });

  document.querySelectorAll(".filter-btn").forEach((btn) => {
    btn.classList.toggle("is-active", btn.dataset.filter === cat);
  });

  const moreWrap = document.getElementById("galleryMoreWrap");
  const moreBtn = document.getElementById("toggleMorePhotos");
  if (moreWrap && moreBtn) {
    if (cat === "all" && matching.length > INITIAL_GALLERY_COUNT) {
      moreWrap.hidden = false;
      moreBtn.textContent = galleryExpanded
        ? "Свернуть часть фото"
        : `Показать все фото (${matching.length})`;
    } else {
      moreWrap.hidden = true;
    }
  }
}

function openLightbox(items, startIndex) {
  lightboxList = items;
  lightboxIdx = Math.max(0, startIndex);
  renderLightbox();
  document.getElementById("lightbox").hidden = false;
  document.body.style.overflow = "hidden";
}

function closeLightbox() {
  document.getElementById("lightbox").hidden = true;
  document.body.style.overflow = "";
}

function stepLightbox(delta) {
  if (!lightboxList.length) return;
  lightboxIdx = (lightboxIdx + delta + lightboxList.length) % lightboxList.length;
  renderLightbox();
}

function renderLightbox() {
  const item = lightboxList[lightboxIdx];
  if (!item) return;
  const img = document.getElementById("lbImg");
  img.src = item.src;
  img.alt = item.cap || "";
  document.getElementById("lbCaptionText").textContent = item.cap || "";
  document.getElementById("lbCounter").textContent = `${lightboxIdx + 1} / ${lightboxList.length}`;
}

function showToast(msg) {
  const toast = document.getElementById("toast");
  toast.textContent = msg;
  toast.hidden = false;
  clearTimeout(showToast._timer);
  showToast._timer = setTimeout(() => {
    toast.hidden = true;
  }, 2400);
}

function initInteractions() {
  document.querySelectorAll(".filter-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      galleryExpanded = false;
      filterGallery(btn.dataset.filter);
    });
  });

  const moreBtn = document.getElementById("toggleMorePhotos");
  if (moreBtn) {
    moreBtn.addEventListener("click", () => {
      galleryExpanded = !galleryExpanded;
      filterGallery(currentGalleryFilter);
    });
  }

  document.querySelectorAll(".zoom-trigger").forEach((btn) => {
    btn.addEventListener("click", () => {
      const visible = Array.from(document.querySelectorAll(".zoom-trigger:not(.is-hidden)"));
      const items = visible.map((el) => ({ src: el.dataset.src, cap: el.dataset.caption || "" }));
      const idx = Math.max(0, visible.indexOf(btn));
      openLightbox(items, idx);
    });
  });

  document.getElementById("lbClose").addEventListener("click", closeLightbox);
  document.getElementById("lbPrev").addEventListener("click", () => stepLightbox(-1));
  document.getElementById("lbNext").addEventListener("click", () => stepLightbox(1));

  document.getElementById("lightbox").addEventListener("click", (e) => {
    if (e.target.id === "lightbox") closeLightbox();
  });

  document.addEventListener("keydown", (e) => {
    const lb = document.getElementById("lightbox");
    if (lb.hidden) return;
    if (e.key === "Escape") closeLightbox();
    if (e.key === "ArrowLeft") stepLightbox(-1);
    if (e.key === "ArrowRight") stepLightbox(1);
  });

  const menuToggle = document.querySelector(".menu-toggle");
  const mobileMenu = document.getElementById("mobileMenu");
  menuToggle.addEventListener("click", () => {
    const open = !mobileMenu.hidden;
    mobileMenu.hidden = open;
    menuToggle.setAttribute("aria-expanded", String(!open));
  });
  mobileMenu.querySelectorAll("a").forEach((a) => {
    a.addEventListener("click", () => {
      mobileMenu.hidden = true;
      menuToggle.setAttribute("aria-expanded", "false");
    });
  });

  document.querySelectorAll('a[href="#top"]').forEach((link) => {
    link.addEventListener("click", (e) => {
      e.preventDefault();
      window.scrollTo({ top: 0, behavior: "smooth" });
    });
  });

  document.getElementById("copyAddressBtn").addEventListener("click", async () => {
    const addr = "д. Грицевичи, ул. Западная, 24, Берёзовский район, Брестская область (52.441389, 24.746389)";
    try {
      await navigator.clipboard.writeText(addr);
      showToast("Адрес скопирован в буфер обмена");
    } catch {
      showToast(addr);
    }
  });
}

document.addEventListener("DOMContentLoaded", () => {
  applyConfig();
  initEventsCarousel();
  renderBroadShowcases();
  filterGallery("all");
  initCalculator();
  initInteractions();
});
