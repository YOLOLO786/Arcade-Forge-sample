/* main.js — Arcade-Forge-sample interactions (anime.js) */

/* ---------- Image format map (matches exactly your files) ---------- */
const formatMap = {
  headset1: ['webp','webp','jpg','jpg','webp'],
  headset2: ['jpg','webp','webp','webp','webp'],
  keyboard1: ['jpg','webp','webp','jpg','jpg'],
  mouse1: ['webp','png','webp','jpg','jpg'],
  custompc1: ['jpg','jpg','png','jpg','webp']
};

/* ---------- Page entrance animation ---------- */
document.addEventListener('DOMContentLoaded', () => {
  // body fade in
  anime({
    targets: 'body',
    opacity: [0, 1],
    duration: 700,
    easing: 'easeOutQuad'
  });

  // headline animation
  const headline = document.querySelector('.headline');
  if (headline) {
    anime({
      targets: headline,
      translateY: [-20, 0],
      opacity: [0, 1],
      duration: 900,
      easing: 'easeOutExpo'
    });
  }

  // stagger product cards entrance
  const cards = document.querySelectorAll('.card.product');
  if (cards.length) {
    anime({
      targets: cards,
      opacity: [0, 1],
      translateY: [18, 0],
      delay: anime.stagger(100),
      duration: 700,
      easing: 'easeOutCubic'
    });
  }

  // reviews auto-rotate
  initReviews();

  // attach filters
  initFilters();

  // attach quick view modal handlers
  initQuickView();

  // attach hover-image cycling behaviour
  initHoverCycle();

  // contact form
  initForms();
});

/* ---------- Hover cycle: on click, switch to next image with animation ---------- */
function initHoverCycle(){
  document.querySelectorAll('.product[data-images]').forEach(prod => {
    const key = prod.dataset.images;
    let idx = 1; // currently shown image index (1-based)
    prod.addEventListener('click', (e) => {
      // if clicking quick-view button or other button, ignore
      if (e.target.closest('.quick') || e.target.tagName === 'BUTTON') return;

      const fmtArr = formatMap[key];
      if(!fmtArr) return;
      idx = (idx % 5) + 1; // cycle 1..5
      const newSrc = `assets/images/${key}/pic${idx}.${fmtArr[idx-1]}`;
      const imgEl = prod.querySelector('.thumb img');
      // crossfade animation
      anime({
        targets: imgEl,
        opacity: [1, 0],
        duration: 250,
        easing: 'easeInOutQuad',
        complete: () => {
          imgEl.src = newSrc;
          anime({ targets: imgEl, opacity: [0,1], duration: 280, easing: 'easeInOutQuad' });
        }
      });
    });
  });
}

/* ---------- Quick view modal ---------- */
function initQuickView(){
  const modal = document.getElementById('quickModal');
  if(!modal) return;
  const qImg = document.getElementById('qImg');
  const qTitle = document.getElementById('qTitle');
  const qPrice = document.getElementById('qPrice');
  const qSpecs = document.getElementById('qSpecs');

  document.querySelectorAll('.quick').forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.stopPropagation();
      const data = JSON.parse(btn.getAttribute('data-quick'));
      qImg.src = data.img;
      qTitle.textContent = data.title;
      qPrice.textContent = data.price;
      qSpecs.innerHTML = '';
      (data.specs || []).forEach(s => {
        const li = document.createElement('li'); li.textContent = s; qSpecs.appendChild(li);
      });
      modal.classList.add('show');
      anime({ targets: '.modal-dialog', translateY: [20, 0], opacity: [0,1], duration: 280, easing: 'easeOutCubic' });
    });
  });

  // close handlers
  modal.addEventListener('click', (e) => {
    if (e.target.hasAttribute('data-close') || e.target.classList.contains('modal-close')) {
      anime({ targets: '.modal-dialog', translateY: [0,20], opacity: [1,0], duration: 200, easing: 'easeInCubic', complete: () => {
        modal.classList.remove('show');
      }});
    }
  });
}

/* ---------- Filters for product grid ---------- */
function initFilters(){
  document.querySelectorAll('.filters').forEach(group => {
    const grid = document.querySelector('#productGrid');
    if(!grid) return;
    group.addEventListener('click', (e) => {
      const btn = e.target.closest('[data-filter]');
      if(!btn) return;
      group.querySelectorAll('.chip').forEach(c => c.classList.remove('active'));
      btn.classList.add('active');
      const filter = btn.dataset.filter;
      grid.querySelectorAll('.card.product').forEach(item => {
        const cat = item.dataset.category || '';
        const show = (filter === 'all') || (cat === filter);
        item.style.display = show ? '' : 'none';
      });
      anime({
        targets: grid.querySelectorAll('.card.product:not([style*="display: none"])'),
        opacity: [0,1],
        translateY: [12,0],
        duration: 450,
        delay: anime.stagger(60),
        easing: 'easeOutCubic'
      });
    });
  });
}

/* ---------- Reviews simple rotate ---------- */
function initReviews(){
  const slides = document.querySelectorAll('#reviews .review');
  if(!slides.length) return;
  let i = 0;
  slides.forEach((s, idx) => s.style.opacity = idx ? 0 : 1);
  setInterval(() => {
    const cur = slides[i];
    const next = slides[(i+1) % slides.length];
    anime({ targets: cur, opacity: [1,0], translateY: [-4,-8], duration: 400, easing: 'easeInCubic' });
    anime({ targets: next, opacity: [0,1], translateY: [8,0], duration: 500, easing: 'easeOutCubic' });
    i = (i+1) % slides.length;
  }, 3200);
}

/* ---------- Forms ---------- */
function initForms(){
  const contactForm = document.getElementById('contactForm');
  if(contactForm){
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();
      document.getElementById('contactStatus').textContent = '✅ Thanks — we received your message.';
      contactForm.reset();
      anime({ targets: '#contactStatus', opacity:[0,1], translateY:[8,0], duration:360, easing:'easeOutCubic' });
    });
  }
}
// Ensure images are preloaded properly
document.addEventListener("DOMContentLoaded", () => {
  const images = document.querySelectorAll("img");

  images.forEach((img) => {
    // Preload the image
    const src = img.getAttribute("src");
    if (src) {
      const preload = new Image();
      preload.src = src;
      preload.onload = () => {
        img.classList.add("loaded");
      };
    }
  });
});