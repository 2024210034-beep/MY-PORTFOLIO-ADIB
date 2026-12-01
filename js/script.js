/* ==================================================
   File   : js/script.js
   Author : [Your Name]
   Course : IMD318 Individual Project
   ================================================== */

// Small helpers
const $ = (selector) => document.querySelector(selector);
const $$ = (selector) => document.querySelectorAll(selector);

// Pop-up notification
let toastTimer;
function notify(message) {
  const toast = $('.toast');
  toast.textContent = message;
  toast.hidden = false;
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => { toast.hidden = true; }, 3500);
}

/* 1. Greeting and live clock (Home page) */
const clock = $('#clock');
if (clock) {
  const tick = () => {
    const now = new Date();
    const hour = now.getHours();
    let greeting = 'Good night';
    if (hour >= 5 && hour < 12) greeting = 'Good morning';
    else if (hour >= 12 && hour < 18) greeting = 'Good afternoon';
    else if (hour >= 18 && hour < 22) greeting = 'Good evening';
    $('#greeting').textContent = greeting + ', and welcome!';
    clock.textContent = now.toLocaleDateString('en-GB', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' })
      + ' | ' + now.toLocaleTimeString('en-GB');
  };
  tick();
  setInterval(tick, 1000);
  setTimeout(() => notify('Welcome to my website!'), 800);
}

/* 2. Keep the image map accurate when the picture is resized */
const mapImage = $('.map-image');
if (mapImage) {
  const areas = $$('map[name="desk"] area');
  const original = Array.from(areas, (area) => area.coords.split(',').map(Number));
  const resize = () => {
    const scale = mapImage.clientWidth / 960;
    if (!scale) return;
    areas.forEach((area, i) => { area.coords = original[i].map((n) => Math.round(n * scale)).join(','); });
  };
  new ResizeObserver(resize).observe(mapImage);
}

/* 3. Gallery filter and enlarged view */
$$('[data-filter]').forEach((button) => {
  button.addEventListener('click', () => {
    $$('[data-filter]').forEach((b) => b.setAttribute('aria-pressed', b === button));
    const filter = button.dataset.filter;
    $$('[data-category]').forEach((figure) => {
      figure.hidden = filter !== 'all' && figure.dataset.category !== filter;
    });
  });
});
const lightbox = $('.lightbox');
$$('.photo').forEach((button) => {
  button.addEventListener('click', () => {
    const picture = button.querySelector('img');
    lightbox.querySelector('img').src = picture.src;
    lightbox.querySelector('img').alt = picture.alt;
    lightbox.querySelector('p').textContent = picture.alt;
    lightbox.showModal();
  });
});

/* 4. Contact form: open the visitor's email application */
const form = $('#contact-form');
if (form) {
  form.addEventListener('submit', (event) => {
    event.preventDefault();
    const subject = 'Website message from ' + form.elements.name.value;
    const body = form.elements.message.value + '\n\nReply to: ' + form.elements.email.value;
    location.href = 'mailto:' + form.dataset.email
      + '?subject=' + encodeURIComponent(subject) + '&body=' + encodeURIComponent(body);
    notify('Opening your email application...');
  });
}
