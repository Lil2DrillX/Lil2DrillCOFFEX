document.addEventListener('DOMContentLoaded', () => {
  // 1. Мобильное меню с шапкой и крестиком ✕
  const burger = document.getElementById('burgerBtn');
  const mainNav = document.getElementById('mainNav');

  if (mainNav && !mainNav.querySelector('.nav__mobile-head')) {
    const mobileHead = document.createElement('div');
    mobileHead.className = 'nav__mobile-head';
    mobileHead.innerHTML = `
      <span class="nav__mobile-brand">Lil2DrillcoffeX</span>
      <button type="button" class="nav__close" aria-label="Закрыть меню">✕</button>
    `;
    mainNav.prepend(mobileHead);
    mobileHead.querySelector('.nav__close').addEventListener('click', () => {
      mainNav.classList.remove('is-open');
    });
  }

  if (burger && mainNav) {
    burger.addEventListener('click', () => mainNav.classList.toggle('is-open'));
  }

  // 2. Переключатель темы
  const topbarInner = document.querySelector('.topbar__inner');
  if (topbarInner && !document.getElementById('themeSwitcher')) {
    const themeBtn = document.createElement('button');
    themeBtn.type = 'button';
    themeBtn.id = 'themeSwitcher';
    themeBtn.className = 'theme-btn';
    const saved = localStorage.getItem('lil2drillcoffex-theme') || 'light';
    document.documentElement.setAttribute('data-theme', saved);
    themeBtn.textContent = saved === 'dark' ? 'Светлая тема' : 'Тёмная тема';

    themeBtn.addEventListener('click', () => {
      const cur = document.documentElement.getAttribute('data-theme');
      const next = cur === 'dark' ? 'light' : 'dark';
      document.documentElement.setAttribute('data-theme', next);
      localStorage.setItem('lil2drillcoffex-theme', next);
      themeBtn.textContent = next === 'dark' ? 'Светлая тема' : 'Тёмная тема';
    });

    if (burger) {
      topbarInner.insertBefore(themeBtn, burger);
    } else {
      topbarInner.appendChild(themeBtn);
    }
  }

  // 3. Анимация появления при скролле
  const reveals = document.querySelectorAll('.reveal');
  const io = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          io.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12 }
  );
  reveals.forEach((el) => io.observe(el));

  // 4. Подбор под момент на главной
  const moodPresets = {
    calm: 'Кофейня №5 — светлый зал, выпечка и спокойный кофе без спешки.',
    talk: 'discovery coffee — тёплая атмосфера для разговоров и новых идей.',
    filter: 'Krendel — чистый фильтр-кофе и камерная кофейная культура.'
  };
  const pills = document.querySelectorAll('[data-mood]');
  const moodOutput = document.getElementById('moodOutput');
  pills.forEach((btn) => {
    btn.addEventListener('click', () => {
      pills.forEach((b) => b.classList.remove('is-selected'));
      btn.classList.add('is-selected');
      if (moodOutput && moodPresets[btn.dataset.mood]) {
        moodOutput.textContent = moodPresets[btn.dataset.mood];
      }
    });
  });

  // 5. Фильтры и сортировка на странице Кофейни (places.html)
  const filterBtns = document.querySelectorAll('.filter-btn[data-zone]');
  const catalogCards = Array.from(document.querySelectorAll('.catalog-grid .place-card'));
  const catalogGrid = document.querySelector('.catalog-grid');
  const countEl = document.getElementById('placesCount');
  const sortBtn = document.getElementById('sortRecommended');
  let ascOrder = false;

  if (filterBtns.length && catalogCards.length) {
    filterBtns.forEach((btn) => {
      btn.addEventListener('click', () => {
        filterBtns.forEach((b) => b.classList.remove('is-active'));
        btn.classList.add('is-active');
        const zone = btn.dataset.zone;
        let visible = 0;

        catalogCards.forEach((card) => {
          const match = zone === 'all' || card.dataset.zone === zone;
          card.style.display = match ? '' : 'none';
          if (match) visible += 1;
        });

        if (countEl) {
          countEl.textContent = `НАЙДЕНО ${String(visible).padStart(2, '0')} МЕСТ`;
        }
      });
    });

    if (sortBtn && catalogGrid) {
      sortBtn.addEventListener('click', () => {
        ascOrder = !ascOrder;
        const sorted = [...catalogCards].sort((a, b) => {
          const ra = Number(a.dataset.rank || 0);
          const rb = Number(b.dataset.rank || 0);
          return ascOrder ? rb - ra : ra - rb;
        });
        sorted.forEach((el) => catalogGrid.appendChild(el));
        sortBtn.textContent = ascOrder ? 'ПО ПОПУЛЯРНОСТИ ↗' : 'СНАЧАЛА РЕКОМЕНДУЕМЫЕ ↗';
      });
    }
  }

  // 6. База всех 6 кофеен для страницы История (story.html)
  const cafesDb = {
    'cafe-5': {
      meta: 'ЦЕНТР · 08:00–21:00',
      title: 'Кофейня №5',
      subtitle: 'Место, где день начинается чуть медленнее.',
      storyHeading: 'Пауза посреди города',
      storyText: 'За большими окнами — тёплое дерево, свежая выпечка и разговоры вполголоса.',
      address: 'ул. Султанмахмут Торайгырова 36',
      hours: 'Ежедневно · 08:00–21:00',
      mapNote: 'Координаты: ул. Султанмахмут Торайгырова 36 · тихий зал с видом на улицу.',
      cover: 'img/cafe-5-1.webp',
      gallery: [
        { src: 'img/cafe-5-1.webp', alt: 'Кофейня №5 — общий вид' },
        { src: 'img/cafe-5-2.webp', alt: 'Кофейня №5 — подача кофе' },
        { src: 'img/cafe-5-3.webp', alt: 'Кофейня №5 — интерьер' }
      ],
      related: [
        { slug: 'discovery', meta: 'СЕВЕР · 09:00–22:00', name: 'discovery coffee', text: 'Место для разговоров и новых идей.', img: 'img/discovery-1.webp' },
        { slug: 'krendel', meta: 'ЮГ · 08:30–20:00', name: 'Krendel', text: 'Фильтр-кофе и люди по соседству.', img: 'img/krendel-1.webp' }
      ]
    },
    'discovery': {
      meta: 'СЕВЕР · 09:00–22:00',
      title: 'discovery coffee',
      subtitle: 'Место для разговоров и новых идей.',
      storyHeading: 'Вечера за одной стойкой',
      storyText: 'Сюда заходят обсудить планы, поработать над проектами и взять тёплый напиток по дороге домой.',
      address: 'улица Лермонтова 44',
      hours: 'Ежедневно · 09:00–22:00',
      mapNote: 'улица Лермонтова 44 · удобная посадка для встреч и долгих бесед.',
      cover: 'img/discovery-1.webp',
      gallery: [
        { src: 'img/discovery-1.webp', alt: 'discovery coffee — общий вид' },
        { src: 'img/discovery-2.webp', alt: 'discovery coffee — напитки' },
        { src: 'img/discovery-3.webp', alt: 'discovery coffee — интерьер' }
      ],
      related: [
        { slug: 'cafe-5', meta: 'ЦЕНТР · 08:00–21:00', name: 'Кофейня №5', text: 'Свет, выпечка и кофе без спешки.', img: 'img/cafe-5-1.webp' },
        { slug: 'biskvit', meta: 'СЕВЕР · 09:00–22:00', name: 'Бисквит', text: 'Свежая выпечка и спокойный разговор.', img: 'img/biskvit-1.webp' }
      ]
    },
    'krendel': {
      meta: 'ЮГ · 08:30–20:00',
      title: 'Krendel',
      subtitle: 'Фильтр-кофе и люди по соседству.',
      storyHeading: 'Свой ритм на юге города',
      storyText: 'Камерная точка с акцентом на чистый фильтр-кофе, свежую выпечку и знакомые лица.',
      address: 'улица Академика Сатпаева 130',
      hours: 'Ежедневно · 08:30–20:00',
      mapNote: 'улица Академика Сатпаева 130 · уютное место для короткой паузы и фильтр-кофе.',
      cover: 'img/krendel-1.webp',
      gallery: [
        { src: 'img/krendel-1.webp', alt: 'Krendel — общий вид' },
        { src: 'img/krendel-2.webp', alt: 'Krendel — подача' },
        { src: 'img/krendel-3.webp', alt: 'Krendel — зал' }
      ],
      related: [
        { slug: 'hizhina', meta: 'ЮГ · 08:30–20:00', name: 'Хижина', text: 'Уютная кофейня в южном районе.', img: 'img/hizhina-1.webp' },
        { slug: 'cafe-5', meta: 'ЦЕНТР · 08:00–21:00', name: 'Кофейня №5', text: 'Свет, выпечка и кофе без спешки.', img: 'img/cafe-5-1.webp' }
      ]
    },
    'coffee-boom': {
      meta: 'ЦЕНТР · 08:00–21:00',
      title: 'Coffee Boom',
      subtitle: 'Бодрый ритм, эспрессо и свежая выпечка в центре.',
      storyHeading: 'Бодрое начало дня в центре',
      storyText: 'Динамичная кофейня в центральной части города, где всегда пахнет свежим эспрессо и выпечкой.',
      address: 'улица Естая 142/5',
      hours: 'Ежедневно · 08:00–21:00',
      mapNote: 'улица Естая 142/5 · рядом с основными пешеходными маршрутами.',
      cover: 'img/boom-1.webp',
      gallery: [
        { src: 'img/boom-1.webp', alt: 'Coffee Boom — общий вид' },
        { src: 'img/boom-2.webp', alt: 'Coffee Boom — подача' },
        { src: 'img/boom-3.webp', alt: 'Coffee Boom — зал' }
      ],
      related: [
        { slug: 'cafe-5', meta: 'ЦЕНТР · 08:00–21:00', name: 'Кофейня №5', text: 'Свет, выпечка и кофе без спешки.', img: 'img/cafe-5-1.webp' },
        { slug: 'discovery', meta: 'СЕВЕР · 09:00–22:00', name: 'discovery coffee', text: 'Место для разговоров и новых идей.', img: 'img/discovery-1.webp' }
      ]
    },
    'biskvit': {
      meta: 'СЕВЕР · 09:00–22:00',
      title: 'Бисквит',
      subtitle: 'Домашняя выпечка, десерты и тёплый приём.',
      storyHeading: 'Десерты и тёплый приём',
      storyText: 'Уютное пространство на севере города, куда заглядывают за домашней выпечкой и спокойным кофе.',
      address: 'улица Луначарского 10',
      hours: 'Ежедневно · 09:00–22:00',
      mapNote: 'улица Луначарского 10 · спокойная обстановка для встречи с друзьями.',
      cover: 'img/biskvit-1.webp',
      gallery: [
        { src: 'img/biskvit-1.webp', alt: 'Бисквит — общий вид' },
        { src: 'img/biskvit-2.webp', alt: 'Бисквит — десерты и кофе' },
        { src: 'img/biskvit-3.webp', alt: 'Бисквит — зал' }
      ],
      related: [
        { slug: 'discovery', meta: 'СЕВЕР · 09:00–22:00', name: 'discovery coffee', text: 'Место для разговоров и новых идей.', img: 'img/discovery-1.webp' },
        { slug: 'krendel', meta: 'ЮГ · 08:30–20:00', name: 'Krendel', text: 'Фильтр-кофе и люди по соседству.', img: 'img/krendel-1.webp' }
      ]
    },
    'hizhina': {
      meta: 'ЮГ · 08:30–20:00',
      title: 'Хижина',
      subtitle: 'Камерная точка на юге для неспешного отдыха.',
      storyHeading: 'Укрытие от суеты на юге',
      storyText: 'Тёплая локальная кофейня с характером, где ценят простой разговор и честный кофе.',
      address: 'Торайгырова 65',
      hours: 'Ежедневно · 08:30–20:00',
      mapNote: 'Торайгырова 65 · камерная кофейня для неспешного отдыха.',
      cover: 'img/hizhina-1.webp',
      gallery: [
        { src: 'img/hizhina-1.webp', alt: 'Хижина — общий вид' },
        { src: 'img/hizhina-2.webp', alt: 'Хижина — подача' },
        { src: 'img/hizhina-3.webp', alt: 'Хижина — атмосфера' }
      ],
      related: [
        { slug: 'krendel', meta: 'ЮГ · 08:30–20:00', name: 'Krendel', text: 'Фильтр-кофе и люди по соседству.', img: 'img/krendel-1.webp' },
        { slug: 'cafe-5', meta: 'ЦЕНТР · 08:00–21:00', name: 'Кофейня №5', text: 'Свет, выпечка и кофе без спешки.', img: 'img/cafe-5-1.webp' }
      ]
    }
  };

  const slideImg = document.getElementById('storySlideImg');
  if (slideImg) {
    const params = new URLSearchParams(window.location.search);
    const currentSlug = cafesDb[params.get('cafe')] ? params.get('cafe') : 'cafe-5';
    const cafe = cafesDb[currentSlug];

    document.title = `${cafe.title} — История — Lil2DrillcoffeX`;

    const setText = (sel, val) => {
      const el = document.querySelector(sel);
      if (el) el.textContent = val;
    };

    setText('.story-hero__meta', cafe.meta);
    setText('.story-hero__title', cafe.title);
    setText('.story-hero__sub', cafe.subtitle);
    setText('.story-info__title', cafe.storyHeading);
    setText('.story-info__text', cafe.storyText);

    const addrValues = document.querySelectorAll('.address-card__value');
    if (addrValues[0]) addrValues[0].textContent = cafe.address;
    if (addrValues[1]) addrValues[1].textContent = cafe.hours;

    const mapNote = document.getElementById('mapNoteBox');
    if (mapNote) mapNote.textContent = cafe.mapNote;

    const mapBtn = document.getElementById('showMapBtn');
    if (mapBtn && mapNote) {
      mapBtn.addEventListener('click', () => mapNote.classList.toggle('is-visible'));
    }

    const coverImg = document.querySelector('.story-hero__cover img');
    if (coverImg) {
      coverImg.src = cafe.cover;
      coverImg.alt = cafe.title;
    }

    const counterEl = document.getElementById('storySlideCounter');
    const prevBtn = document.getElementById('storyPrev');
    const nextBtn = document.getElementById('storyNext');
    let gIdx = 0;

    function renderGallery() {
      const item = cafe.gallery[gIdx];
      slideImg.src = item.src;
      slideImg.alt = item.alt;
      if (counterEl) counterEl.textContent = `0${gIdx + 1} / 0${cafe.gallery.length}`;
    }

    renderGallery();
    if (prevBtn) {
      prevBtn.addEventListener('click', () => {
        gIdx = (gIdx - 1 + cafe.gallery.length) % cafe.gallery.length;
        renderGallery();
      });
    }
    if (nextBtn) {
      nextBtn.addEventListener('click', () => {
        gIdx = (gIdx + 1) % cafe.gallery.length;
        renderGallery();
      });
    }

    const relCards = document.querySelectorAll('.related-grid .place-card');
    cafe.related.forEach((rel, i) => {
      const card = relCards[i];
      if (!card) return;
      const img = card.querySelector('.place-card__thumb img');
      const meta = card.querySelector('.place-card__meta');
      const name = card.querySelector('.place-card__name');
      const text = card.querySelector('.place-card__text');
      const link = card.querySelector('.place-card__link');
      if (img) { img.src = rel.img; img.alt = rel.name; }
      if (meta) meta.textContent = rel.meta;
      if (name) name.textContent = rel.name;
      if (text) text.textContent = rel.text;
      if (link) link.href = `story.html?cafe=${rel.slug}`;
    });
  }

  // 7. Карта кофейных историй на странице О проекте (about.html)
  const mapFilterBtns = document.querySelectorAll('[data-map-zone]');
  const mapPins = document.querySelectorAll('.map-pin[data-story]');
  const previewImg = document.getElementById('mapPreviewImg');
  const previewMeta = document.getElementById('mapPreviewMeta');
  const previewTitle = document.getElementById('mapPreviewTitle');
  const previewDesc = document.getElementById('mapPreviewDesc');
  const previewLink = document.getElementById('mapPreviewLink');

  const mapStories = {
    center: {
      slug: 'cafe-5',
      meta: 'ЦЕНТР · 08:00–21:00 · УЛ. ТОРАЙГЫРОВА 36',
      title: 'Кофейня №5 · Тихое утро',
      desc: 'Большие окна, тёплое дерево и утренний фильтр без спешки. Место, с которого начинается маршрут по центру.',
      img: 'img/cafe-5-1.webp'
    },
    north: {
      slug: 'discovery',
      meta: 'СЕВЕР · 09:00–22:00 · УЛ. ЛЕРМОНТОВА 44',
      title: 'discovery coffee · Смена',
      desc: 'Тёплый свет, авторские напитки и разговоры о новых идеях до позднего вечера.',
      img: 'img/discovery-1.webp'
    },
    south: {
      slug: 'krendel',
      meta: 'ЮГ · 08:30–20:00 · УЛ. САТПАЕВА 130',
      title: 'Krendel · Зерно и точка',
      desc: 'Чистый фильтр-кофе, свежая выпечка и камерная атмосфера для соседей.',
      img: 'img/krendel-1.webp'
    }
  };

  function selectPin(key) {
    const data = mapStories[key];
    if (!data) return;
    mapPins.forEach((p) => p.classList.toggle('is-active', p.dataset.story === key));
    if (previewMeta) previewMeta.textContent = data.meta;
    if (previewTitle) previewTitle.textContent = data.title;
    if (previewDesc) previewDesc.textContent = data.desc;
    if (previewLink) previewLink.href = `story.html?cafe=${data.slug}`;
    if (previewImg) {
      previewImg.src = data.img;
      previewImg.alt = data.title;
    }
  }

  if (mapPins.length) {
    mapPins.forEach((pin) => {
      pin.addEventListener('click', () => selectPin(pin.dataset.story));
    });

    mapFilterBtns.forEach((btn) => {
      btn.addEventListener('click', () => {
        mapFilterBtns.forEach((b) => b.classList.remove('is-active'));
        btn.classList.add('is-active');
        const zone = btn.dataset.mapZone;

        let firstMatch = null;
        mapPins.forEach((pin) => {
          const match = zone === 'all' || pin.dataset.zone === zone;
          pin.classList.toggle('is-dimmed', !match);
          if (match && !firstMatch) firstMatch = pin.dataset.story;
        });

        if (firstMatch && zone !== 'all') {
          selectPin(firstMatch);
        }
      });
    });
  }

  // 8. Форма и FAQ на странице Контакты (contacts.html)
  const fbForm = document.getElementById('feedbackForm');
  if (fbForm) {
    fbForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const nameInput = document.getElementById('fbName');
      const emailInput = document.getElementById('fbEmail');
      const msgInput = document.getElementById('fbMsg');
      const errName = document.getElementById('errFbName');
      const errEmail = document.getElementById('errFbEmail');
      const errMsg = document.getElementById('errFbMsg');
      const successCard = document.getElementById('fbSuccessCard');

      [nameInput, emailInput, msgInput].forEach((el) => el && el.classList.remove('is-error'));
      errName.textContent = '';
      errEmail.textContent = '';
      errMsg.textContent = '';
      if (successCard) successCard.classList.remove('is-visible');

      let valid = true;
      if (!nameInput.value.trim()) {
        nameInput.classList.add('is-error');
        errName.textContent = 'Введите ваше имя';
        valid = false;
      }
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(emailInput.value.trim())) {
        emailInput.classList.add('is-error');
        errEmail.textContent = 'Введите корректный email';
        valid = false;
      }
      if (msgInput.value.trim().length < 5) {
        msgInput.classList.add('is-error');
        errMsg.textContent = 'Введите текст сообщения';
        valid = false;
      }

      if (valid && successCard) {
        successCard.classList.add('is-visible');
        fbForm.reset();
      }
    });
  }

  const faqTriggers = document.querySelectorAll('.faq-trigger');
  faqTriggers.forEach((btn) => {
    btn.addEventListener('click', () => {
      const item = btn.closest('.faq-item');
      if (!item) return;
      const open = item.classList.toggle('is-open');
      const sign = btn.querySelector('.faq-sign');
      if (sign) sign.textContent = open ? '−' : '+';
    });
  });
});




