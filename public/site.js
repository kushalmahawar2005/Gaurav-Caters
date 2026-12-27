'use strict';

const menuButton = document.querySelector('.menu-trigger');
const menu = document.querySelector('.navigation');

function setMenu(open) {
  menuButton.setAttribute('aria-expanded', String(open));
  menuButton.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
  menu.classList.toggle('opened', open);
}

menuButton.addEventListener('click', event => {
  const open = !menu.classList.contains('opened');
  setMenu(open);
  if (open && event.detail === 0) menu.querySelector('a').focus();
});
document.addEventListener('click', event => {
  if (!menuButton.contains(event.target)) setMenu(false);
});
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && menu.classList.contains('opened')) {
    setMenu(false);
    menuButton.focus();
  }
});
document.addEventListener('focusin', event => {
  if (!event.target.closest('.masthead')) setMenu(false);
});
matchMedia('(max-width: 920px)').addEventListener('change', () => setMenu(false));

// Navigation shared by the manual homepage slides and the gallery.
function addSlideControls(element, move) {
  element.querySelectorAll('[data-shift]').forEach(button => {
    button.addEventListener('click', () => move(Number(button.dataset.shift)));
  });
  element.addEventListener('keydown', event => {
    if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') {
      event.preventDefault();
      move(event.key === 'ArrowLeft' ? -1 : 1);
      if (event.target.closest('.filmstrip')) {
        element.querySelector('.filmstrip [aria-pressed=true]')?.focus({ preventScroll: true });
      }
    }
  });
  let start;
  element.addEventListener('touchstart', event => {
    start = event.touches.length === 1 ? event.touches[0] : null;
  }, { passive: true });
  element.addEventListener('touchend', event => {
    if (!start) return;
    const end = event.changedTouches[0];
    const distance = start.clientX - end.clientX;
    if (Math.abs(distance) > 48 && Math.abs(distance) > 1.6 * Math.abs(start.clientY - end.clientY)) {
      move(distance > 0 ? 1 : -1);
    }
    start = null;
  }, { passive: true });
}

const motion = matchMedia('(prefers-reduced-motion: reduce)');
const hero = document.querySelector('.hero');
if (hero) {
  const images = hero.querySelectorAll('.hero-images img');
  const title = hero.querySelector('h1');
  const description = hero.querySelector('.hero-copy p');
  const link = hero.querySelector('.primary');
  const counter = hero.querySelector('.count');
  const slides = [
    [title.innerHTML, description.textContent, '#services', 'Explore Services'],
    ['The Art of<br><em>Service.</em>', 'From welcome drinks to the final course, our team takes care of your guests.', 'services.html#service', 'Service Catering'],
    ['Live Food<br><em>Counters.</em>', 'Fresh dosas and chilled mocktails, prepared to order in front of your guests.', 'services.html#counters', 'Live Counters']
  ];
  let current = 0;
  addSlideControls(hero, direction => {
    current = (current + direction + slides.length) % slides.length;
    const [heading, copy, href, action] = slides[current];
    images.forEach((image, i) => image.classList.toggle('selected', i === current));
    title.innerHTML = heading;
    description.textContent = copy;
    link.href = href;
    link.querySelector('span').textContent = action;
    counter.firstElementChild.textContent = String(current + 1).padStart(2, '0');
    counter.style.setProperty('--slide', current * 100 + '%');
  });
}

// Use ordinary fragment links so a service can be shared and remains accessible without JS.
const serviceNav = document.querySelector('.section-links');
if (serviceNav) {
  const links = Array.from(serviceNav.querySelectorAll('a'));
  const services = Array.from(document.querySelectorAll('.feature'));
  const browse = serviceNav.parentElement;
  function displayService(index) {
    links.forEach((link, i) => {
      if (i === index) link.setAttribute('aria-current', 'location');
      else link.removeAttribute('aria-current');
      services[i].hidden = i !== index;
    });
  }
  function readFragment() {
    const index = links.findIndex(link => link.hash === location.hash);
    if (index !== -1 || !location.hash) displayService(Math.max(0, index));
  }
  displayService(0);
  readFragment();
  window.addEventListener('hashchange', readFragment);
  links.forEach((link, index) => link.addEventListener('click', event => {
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    displayService(index);
    if (link.hash !== location.hash) history.pushState(null, '', link.hash);
    browse.scrollIntoView({ block: 'start' });
  }));
  // Keep the service selector in view when arriving through a link on another page.
  if (links.some(link => link.hash === location.hash)) {
    const scrollToService = () => browse.scrollIntoView({ behavior: 'instant' });
    if (document.readyState === 'complete') scrollToService();
    else window.addEventListener('load', scrollToService, { once: true });
  }
}

const planner = document.querySelector('.planner');
const viewer = document.querySelector('.viewer');
const form = document.querySelector('#enquiry');

const counterFieldset = form.querySelector('.counter-choices');
const counterMenu = document.querySelector('.counter-menu');
function updateCounterField() {
  const show = form.elements.service.value === 'Live counters';
  counterFieldset.hidden = !show;
  counterFieldset.disabled = !show;
}
form.elements.service.addEventListener('change', updateCounterField);
if (counterMenu) {
  const menuChoices = counterMenu.querySelectorAll('input');
  const formChoices = counterFieldset.querySelectorAll('input');
  const picked = counterMenu.querySelector('.picked');
  function syncCounters(from, to) {
    from.forEach((input, i) => { to[i].checked = input.checked; });
    const count = counterMenu.querySelectorAll(':checked').length;
    picked.textContent = count ? count : '';
  }
  counterMenu.addEventListener('change', () => syncCounters(menuChoices, formChoices));
  counterFieldset.addEventListener('change', () => syncCounters(formChoices, menuChoices));
}


for (const dialog of [planner, viewer]) {
  dialog.querySelector('[data-close]').addEventListener('click', () => dialog.close());
  dialog.addEventListener('click', event => {
    if (event.target === dialog) dialog.close();
  });
}

document.querySelectorAll('[data-plan]').forEach(link => {
  link.addEventListener('click', event => {
    event.preventDefault();
    const now = new Date();
    form.elements.date.min = new Date(now.getTime() - now.getTimezoneOffset() * 60000).toISOString().slice(0, 10);
    if (link.dataset.plan) form.elements.service.value = link.dataset.plan;
    if (link.dataset.occasion) form.elements.occasion.value = link.dataset.occasion;
    updateCounterField();
    planner.showModal();
    planner.scrollTop = 0;
  });
});

form.addEventListener('submit', event => {
  event.preventDefault();
  const data = new FormData(form);
  const service = data.get('service');
  const occasion = data.get('occasion');
  const city = data.get('city').trim();
  const date = data.get('date');
  const recipient = service === 'Bijainagar Dhaba' ? 'Bjnr.Dhaba@gmail.com' : 'Caters.Gaurav@gmail.com';
  const subject = 'Catering enquiry — ' + occasion + ' in ' + city;
  const body = [
    'Hello Gaurav Caters,', '',
    'I am planning an event and would like to discuss availability and pricing.', '',
    'Occasion: ' + occasion,
    'City: ' + city,
    'Date: ' + (date ? new Date(date + 'T12:00:00').toLocaleDateString('en-IN', { dateStyle: 'long' }) : 'To be decided'),
    'Guests: ' + (data.get('guests') || 'To be confirmed'),
    'Service: ' + service,
    ...(data.has('counters') ? ['Counters: ' + data.getAll('counters').join(', ')] : []),
    '', 'Thank you.'
  ].join('\r\n');
  window.location.href = 'mailto:' + recipient + '?subject=' + encodeURIComponent(subject) + '&body=' + encodeURIComponent(body);
});

const albums = {
  cuisine: [
    ['food', 'Rajasthani thali'],
    ['service', 'Welcome mocktails'],
    ['counters', 'Live dosa counter'],
    ['hero-cuisine', 'Paneer in a copper kadai'],
    ['hero-wedding', 'Wedding table setting'],
    ['hero-live', 'Fresh jalebis'],
    ['moti-roti', 'Moti Roti']
  ],
  events: [
    ['mauritius', 'Mukesh Khanna', 'Donear Group wedding · Mauritius'],
    ['ahmedabad', 'Chef Ajay Chopra', 'Red Earth Garden · Ahmedabad'],
    ['jaipur', 'Harji Lal Atal', 'Shri Jagmahal Resort · Jaipur'],
    ['ceremony', 'Diya Kumari', 'Wedding ceremony'],
    ['reception', 'Madan Dilawar', 'Event archive'],
    ['guests', 'Acharya Manish Ji', 'Event archive'],
    ['meet', 'Anita Bhadel', 'Event archive'],
    ['gathering', 'Balmukund Acharya', 'Event archive']
  ],
  press: [
    ['news-mauritius', 'Bijainagar Gulabpura News', 'Mauritius · 24 March 2015'],
    ['news-sri-lanka', 'Kharitat Sandesh', 'Sri Lanka · 2017']
  ]
};
const photo = viewer.querySelector('.viewer-stage img');
const sets = viewer.querySelectorAll('[data-set]');
const filmstrip = viewer.querySelector('.filmstrip');
let album, position;

function makeFilmstrip(name) {
  filmstrip.replaceChildren(...albums[name].map(([file, title], i) => {
    const button = document.createElement('button');
    button.type = 'button';
    button.setAttribute('aria-label', 'Show ' + title);
    const thumbnail = document.createElement('img');
    thumbnail.src = 'assets/images/' + file + '.webp';
    thumbnail.alt = '';
    button.append(thumbnail);
    button.addEventListener('click', () => showPhoto(name, i));
    return button;
  }));
}

function revealActiveThumbnail() {
  const active = filmstrip.querySelector('[aria-pressed="true"]');
  if (!active || filmstrip.scrollWidth <= filmstrip.clientWidth) return;
  const thumbnail = active.getBoundingClientRect();
  const strip = filmstrip.getBoundingClientRect();
  filmstrip.scrollLeft += thumbnail.left + thumbnail.width / 2 - (strip.left + strip.width / 2);
}

function showPhoto(name, index) {
  if (album !== name) makeFilmstrip(name);
  album = name;
  viewer.dataset.album = album;
  const entries = albums[album];
  position = (index + entries.length) % entries.length;
  const [file, title, detail] = entries[position];
  photo.src = 'assets/images/' + file + '.webp';
  photo.alt = title;
  Array.from(filmstrip.children).forEach((item, i) => {
    item.setAttribute('aria-pressed', String(i === position));
  });
  revealActiveThumbnail();
  if (viewer.open && !motion.matches) {
    photo.animate([{ opacity: .3, scale: .975 }, { opacity: 1, scale: 1 }],
      { duration: 410, easing: 'cubic-bezier(.16,.75,.25,1)' });
    viewer.querySelector('.viewer-caption div').animate([{ opacity: 0, translate: '0 7px' }, { opacity: 1, translate: '0 0' }],
      { duration: 320 });
  }
  viewer.querySelector('.viewer-caption h2').textContent = title;
  viewer.querySelector('.viewer-caption p').textContent = detail || 'Food & service · Illustrative image';
  viewer.querySelector('.viewer-number').textContent = (position + 1) + ' / ' + entries.length;
  viewer.querySelector('.viewer-caption a').href = photo.src;
  sets.forEach(tab => tab.setAttribute('aria-pressed', String(tab.dataset.set === album)));
}

document.querySelectorAll('[data-gallery]').forEach(link => {
  link.addEventListener('click', event => {
    event.preventDefault();
    showPhoto(link.dataset.gallery, Number(link.dataset.position || 0));
    viewer.showModal();
    viewer.querySelector('[data-close]').focus();
    revealActiveThumbnail();
  });
});
sets.forEach(tab => tab.addEventListener('click', () => showPhoto(tab.dataset.set, 0)));
addSlideControls(viewer, step => showPhoto(album, position + step));

// Introduce each section once, without changing the native scrolling behaviour.
if ('IntersectionObserver' in window && !motion.matches) {
  function countUp(element) {
    const total = Number(element.textContent);
    const start = performance.now();
    function render(time) {
      const progress = motion.matches ? 1 : Math.min(1, Math.max(0, time - start) / 1120);
      element.textContent = Math.round(total * (1 - (1 - progress) ** 3));
      if (progress < 1) requestAnimationFrame(render);
    }
    requestAnimationFrame(render);
  }
  const entrances = new IntersectionObserver(entries => {
    for (const { target, isIntersecting } of entries) {
      if (!isIntersecting) continue;
      entrances.unobserve(target);
      if (motion.matches) continue;
      if (target.matches('[data-count]')) countUp(target);
      else target.classList.add('arrived');
    }
  }, { rootMargin: '0px 0px -20px 0px' });
  document.querySelectorAll('.reveal, [data-count], .signature-photo, .split-list > div, .event-grid a, .press-links a, .contact-intro > *, .chapter > *, .section-heading').forEach(node => entrances.observe(node));
}

const archive = document.querySelector('.event-grid');
if (archive) {
  const controls = document.querySelector('.album-controls');
  const [previous, next] = controls.querySelectorAll('button');
  const track = controls.querySelector('.album-position');
  function syncArchive() {
    const { scrollLeft, scrollWidth, clientWidth } = archive;
    previous.disabled = scrollLeft < 2;
    next.disabled = scrollLeft + clientWidth >= scrollWidth - 2;
    track.style.setProperty('--view', clientWidth * 100 / scrollWidth + '%');
    track.style.setProperty('--offset', scrollLeft * 100 / scrollWidth + '%');
  }
  function shiftCard(step) {
    const [first, second] = archive.children;
    archive.scrollBy({ left: step * (second.offsetLeft - first.offsetLeft) });
  }
  previous.addEventListener('click', () => shiftCard(-1));
  next.addEventListener('click', () => shiftCard(1));
  archive.addEventListener('scroll', syncArchive, { passive: true });
  window.addEventListener('resize', syncArchive);
  syncArchive();
}
