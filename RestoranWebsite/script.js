/**
 * Website Restoran Modern — script.js
 * Dibuat oleh: lautandigital.id
 * Hak Cipta © 2026 lautandigital.id — Semua hak dilindungi.
 */

'use strict';

/* ===========================
   DATA MENU
=========================== */
const menuData = {
  populer: [
    { nama: 'Rendang Sapi Spesial', desc: 'Daging sapi empuk dengan bumbu rendang kaya rempah khas Padang.', harga: 'Rp 65.000', emoji: '🍖', badge: '🔥 Terlaris' },
    { nama: 'Ayam Bakar Madu', desc: 'Ayam kampung bakar dengan glaze madu dan kecap manis yang karamelisasi sempurna.', harga: 'Rp 55.000', emoji: '🍗', badge: '❤️ Favorit' },
    { nama: 'Soto Betawi Komplit', desc: 'Kuah santan gurih dengan jeroan sapi, tomat, dan emping melinjo.', harga: 'Rp 45.000', emoji: '🍲', badge: '⭐ Rating 5.0' },
    { nama: 'Nasi Goreng Seafood', desc: 'Nasi goreng dengan udang, cumi, dan kerang segar bumbu spesial.', harga: 'Rp 58.000', emoji: '🍳', badge: '🆕 Baru' },
  ],
  utama: [
    { nama: 'Gulai Ikan Kakap', desc: 'Ikan kakap segar dalam kuah gulai kuning pedas yang kaya rempah.', harga: 'Rp 72.000', emoji: '🐟', badge: null },
    { nama: 'Opor Ayam', desc: 'Ayam kampung dalam kuah opor santan kental dengan ketupat.', harga: 'Rp 48.000', emoji: '🍛', badge: null },
    { nama: 'Pecel Lele Sambal Hijau', desc: 'Lele goreng garing dengan sambal hijau segar dan lalapan lengkap.', harga: 'Rp 35.000', emoji: '🐠', badge: '💰 Hemat' },
    { nama: 'Bebek Goreng Kremes', desc: 'Bebek goreng renyah dengan kremes gurih dan sambal bawang merah.', harga: 'Rp 68.000', emoji: '🦆', badge: null },
  ],
  minuman: [
    { nama: 'Es Dawet Duren', desc: 'Dawet segar dengan gula merah, santan, dan potongan durian Montong.', harga: 'Rp 28.000', emoji: '🥤', badge: '🔥 Hits' },
    { nama: 'Jus Alpukat Kental', desc: 'Alpukat matang blended dengan susu kental manis dan cokelat.', harga: 'Rp 25.000', emoji: '🥑', badge: null },
    { nama: 'Es Teh Sereh Jahe', desc: 'Perpaduan teh premium dengan sereh dan jahe segar yang menyegarkan.', harga: 'Rp 18.000', emoji: '🍵', badge: null },
    { nama: 'Es Kelapa Muda Pandan', desc: 'Kelapa muda segar langsung dari buahnya dengan sirup pandan.', harga: 'Rp 22.000', emoji: '🥥', badge: null },
  ],
  dessert: [
    { nama: 'Klepon Ubi Ungu', desc: 'Klepon lembut dari ubi ungu dengan isian gula merah dan kelapa parut.', harga: 'Rp 20.000', emoji: '🟣', badge: '🌿 Sehat' },
    { nama: 'Dadar Gulung', desc: 'Pancake pandan tipis dengan isian kelapa parut gula merah yang legit.', harga: 'Rp 18.000', emoji: '🥞', badge: null },
    { nama: 'Pudding Cokelat Lava', desc: 'Pudding cokelat premium dengan lava cokelat cair di dalamnya.', harga: 'Rp 32.000', emoji: '🍮', badge: '👑 Premium' },
    { nama: 'Es Krim Pandan Kelapa', desc: 'Es krim homemade rasa pandan dengan topping kelapa sangrai.', harga: 'Rp 26.000', emoji: '🍦', badge: null },
  ]
};

/* ===========================
   NAVBAR — SCROLL & MOBILE
=========================== */
const navbar      = document.getElementById('navbar');
const hamburger   = document.getElementById('hamburger');
const navLinks    = document.getElementById('navLinks');

window.addEventListener('scroll', () => {
  navbar.classList.toggle('scrolled', window.scrollY > 60);
  backTop.classList.toggle('visible', window.scrollY > 400);
});

hamburger.addEventListener('click', () => {
  hamburger.classList.toggle('open');
  navLinks.classList.toggle('open');
});

navLinks.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => {
    hamburger.classList.remove('open');
    navLinks.classList.remove('open');
  });
});

/* ===========================
   MENU — TABS + RENDER
=========================== */
const menuGrid = document.getElementById('menuGrid');
const tabBtns  = document.querySelectorAll('.tab-btn');

function renderMenu(category) {
  menuGrid.innerHTML = '';
  menuData[category].forEach((item, i) => {
    const card = document.createElement('div');
    card.className = 'menu-card fade-up';
    card.style.transitionDelay = `${i * 80}ms`;
    card.innerHTML = `
      ${item.badge ? `<div class="menu-card-badge">${item.badge}</div>` : ''}
      <div class="menu-card-img">${item.emoji}</div>
      <div class="menu-card-body">
        <h3>${item.nama}</h3>
        <p>${item.desc}</p>
        <div class="menu-card-footer">
          <span class="menu-price">${item.harga}</span>
          <button class="btn-add" aria-label="Tambah ke pesanan" title="Tambah ke pesanan">+</button>
        </div>
      </div>
    `;

    card.querySelector('.btn-add').addEventListener('click', function () {
      showToast(`✅ ${item.nama} ditambahkan!`, 'success');
      this.textContent = '✓';
      this.style.background = 'var(--green)';
      setTimeout(() => {
        this.textContent = '+';
        this.style.background = '';
      }, 2000);
    });

    menuGrid.appendChild(card);
  });

  requestAnimationFrame(() => {
    menuGrid.querySelectorAll('.fade-up').forEach(el => el.classList.add('visible'));
  });
}

tabBtns.forEach(btn => {
  btn.addEventListener('click', () => {
    tabBtns.forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    renderMenu(btn.dataset.tab);
  });
});

renderMenu('populer');

/* ===========================
   ULASAN — SLIDER
=========================== */
const track      = document.getElementById('ulasanTrack');
const dotsWrap   = document.getElementById('sliderDots');
const cards      = track.querySelectorAll('.ulasan-card');

let currentSlide    = 0;
let slidesPerView   = getSlidesPerView();
let autoplayTimer   = null;
const totalSlides   = cards.length;

function getSlidesPerView() {
  if (window.innerWidth <= 768) return 1;
  if (window.innerWidth <= 992) return 2;
  return 3;
}

function getTotalPositions() {
  return Math.ceil(totalSlides / slidesPerView);
}

function buildDots() {
  dotsWrap.innerHTML = '';
  const total = getTotalPositions();
  for (let i = 0; i < total; i++) {
    const dot = document.createElement('button');
    dot.className = 'dot' + (i === 0 ? ' active' : '');
    dot.setAttribute('aria-label', `Slide ${i + 1}`);
    dot.addEventListener('click', () => goToSlide(i));
    dotsWrap.appendChild(dot);
  }
}

function goToSlide(index) {
  const totalPos = getTotalPositions();
  currentSlide = Math.max(0, Math.min(index, totalPos - 1));

  const cardWidth   = cards[0].offsetWidth + 24;
  const offset      = currentSlide * slidesPerView * cardWidth;
  track.style.transform = `translateX(-${offset}px)`;

  dotsWrap.querySelectorAll('.dot').forEach((d, i) => {
    d.classList.toggle('active', i === currentSlide);
  });
}

function nextSlide() {
  const totalPos = getTotalPositions();
  goToSlide(currentSlide + 1 >= totalPos ? 0 : currentSlide + 1);
}

function startAutoplay() {
  stopAutoplay();
  autoplayTimer = setInterval(nextSlide, 4000);
}

function stopAutoplay() {
  clearInterval(autoplayTimer);
}

buildDots();
startAutoplay();

track.parentElement.addEventListener('mouseenter', stopAutoplay);
track.parentElement.addEventListener('mouseleave', startAutoplay);

window.addEventListener('resize', () => {
  const newSPV = getSlidesPerView();
  if (newSPV !== slidesPerView) {
    slidesPerView = newSPV;
    currentSlide  = 0;
    buildDots();
    goToSlide(0);
  }
});

/* ===========================
   RESERVASI — FORM
=========================== */
const form       = document.getElementById('reservasiForm');
const tamuMinus  = document.getElementById('tamuMinus');
const tamuPlus   = document.getElementById('tamuPlus');
const tamuCount  = document.getElementById('tamuCount');
const tamuInput  = document.getElementById('tamu');

let tamu = 2;

tamuMinus.addEventListener('click', () => {
  if (tamu > 1) { tamu--; tamuCount.textContent = tamu; tamuInput.value = tamu; }
});
tamuPlus.addEventListener('click', () => {
  if (tamu < 20) { tamu++; tamuCount.textContent = tamu; tamuInput.value = tamu; }
});

const minDate = new Date();
minDate.setDate(minDate.getDate() + 1);
document.getElementById('tanggal').min = minDate.toISOString().split('T')[0];

form.addEventListener('submit', async function (e) {
  e.preventDefault();
  if (!validateForm()) return;

  const btnText   = form.querySelector('.btn-text');
  const btnLoader = form.querySelector('.btn-loader');
  btnText.style.display   = 'none';
  btnLoader.style.display = 'inline';

  await new Promise(r => setTimeout(r, 1800));

  btnText.style.display   = 'inline';
  btnLoader.style.display = 'none';

  showToast('🎉 Reservasi berhasil! Kami akan menghubungi Anda segera.', 'success');
  form.reset();
  tamu = 2;
  tamuCount.textContent = 2;
  tamuInput.value = 2;
});

function validateForm() {
  let valid = true;

  const nama     = document.getElementById('nama');
  const telepon  = document.getElementById('telepon');
  const tanggal  = document.getElementById('tanggal');
  const waktu    = document.getElementById('waktu');

  const checks = [
    { el: nama,    errId: 'namaError',    test: v => v.trim().length >= 3, msg: 'Nama minimal 3 karakter.' },
    { el: telepon, errId: 'teleponError', test: v => /^[0-9+\-\s]{8,15}$/.test(v), msg: 'Nomor telepon tidak valid.' },
    { el: tanggal, errId: 'tanggalError', test: v => !!v, msg: 'Pilih tanggal kunjungan.' },
    { el: waktu,   errId: 'waktuError',   test: v => !!v, msg: 'Pilih waktu kunjungan.' },
  ];

  checks.forEach(({ el, errId, test, msg }) => {
    const errEl = document.getElementById(errId);
    if (!test(el.value)) {
      el.classList.add('error');
      errEl.textContent = msg;
      valid = false;
    } else {
      el.classList.remove('error');
      errEl.textContent = '';
    }
  });

  return valid;
}

document.querySelectorAll('#reservasiForm input, #reservasiForm select').forEach(el => {
  el.addEventListener('input', () => {
    el.classList.remove('error');
    const errEl = document.getElementById(el.id + 'Error');
    if (errEl) errEl.textContent = '';
  });
});

/* ===========================
   TOAST
=========================== */
let toastTimer = null;

function showToast(msg, type = '') {
  const toast = document.getElementById('toast');
  toast.textContent = msg;
  toast.className   = 'toast ' + type;
  toast.classList.add('show');

  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove('show'), 3500);
}

/* ===========================
   BACK TO TOP
=========================== */
const backTop = document.getElementById('backTop');
backTop.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));

/* ===========================
   INTERSECTION OBSERVER (fade-up)
=========================== */
const observer = new IntersectionObserver(
  entries => entries.forEach(e => { if (e.isIntersecting) e.target.classList.add('visible'); }),
  { threshold: 0.12 }
);

document.querySelectorAll(
  '.tentang-text, .tentang-visual, .reservasi-info, .reservasi-form, .banner-text, .banner-cta .btn-white'
).forEach(el => {
  el.classList.add('fade-up');
  observer.observe(el);
});

/* ===========================
   ACTIVE NAV LINK — SCROLL SPY
=========================== */
const sections   = document.querySelectorAll('section[id]');
const allNavLinks = document.querySelectorAll('.nav-links a');

window.addEventListener('scroll', () => {
  let current = '';
  sections.forEach(sec => {
    if (window.scrollY >= sec.offsetTop - 120) current = sec.id;
  });
  allNavLinks.forEach(a => {
    a.style.color = a.getAttribute('href') === `#${current}` ? 'var(--primary)' : '';
  });
}, { passive: true });
