'use strict';

const menuButton = document.querySelector('.menu-trigger');
const menu = document.querySelector('.navigation');
const menuPanel = menu.closest('.mobile-navigation');
const menuClose = menuPanel.querySelector('.mobile-navigation-close');
const lastMenuLink = menu.querySelector('a:last-of-type');
const mobileMenu = matchMedia('(max-width: 920px)');
const menuBackground = [...document.querySelectorAll('main, .footer, .skip-link, .masthead-inner > :not(.mobile-navigation)')]
  .filter(element => !element.inert);

function setMenu(open) {
  menuButton.setAttribute('aria-expanded', String(open));
  menuPanel.classList.toggle('opened', open);
  menuPanel.inert = mobileMenu.matches && !open;
  for (const element of menuBackground) element.inert = open;

  if (open) {
    menuPanel.setAttribute('role', 'dialog');
    menuPanel.setAttribute('aria-modal', 'true');
    menuPanel.setAttribute('aria-label', 'Site menu');
    menuClose.focus({ preventScroll: true });
  } else {
    menuPanel.removeAttribute('role');
    menuPanel.removeAttribute('aria-modal');
    menuPanel.removeAttribute('aria-label');
  }
}

function closeMenu() {
  setMenu(false);
  menuButton.focus({ preventScroll: true });
}

setMenu(false);
menuButton.addEventListener('click', () => setMenu(true));
menuClose.addEventListener('click', closeMenu);
menu.addEventListener('click', event => {
  if (menuPanel.classList.contains('opened') && event.target.closest('a[href]')) closeMenu();
});
menuPanel.addEventListener('keydown', event => {
  if (!menuPanel.classList.contains('opened')) return;
  if (event.key === 'Escape') {
    event.preventDefault();
    closeMenu();
  } else if (event.key === 'Tab' && document.activeElement === (event.shiftKey ? menuClose : lastMenuLink)) {
    event.preventDefault();
    (event.shiftKey ? lastMenuLink : menuClose).focus();
  }
});
mobileMenu.addEventListener('change', () => {
  const wasOpen = menuPanel.classList.contains('opened');
  setMenu(false);
  if (wasOpen) (menu.querySelector('[aria-current]') || menu.querySelector('a')).focus({ preventScroll: true });
});

// Navigation shared by the homepage carousel and the gallery.
function addSlideControls(element, move, canSwipe = () => true) {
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
    start = canSwipe(event) && event.touches.length === 1 ? event.touches[0] : null;
  }, { passive: true });
  element.addEventListener('touchend', event => {
    if (!start || !canSwipe(event)) return;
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
  const media = hero.querySelectorAll('.hero-images > .hero-media');
  const title = hero.querySelector('h1');
  const description = hero.querySelector('.hero-copy p');
  const link = hero.querySelector('.primary');
  const counter = hero.querySelector('.count');
  const archClip = hero.querySelector('#royal-arch-clip path');
  const archEdge = hero.querySelector('.royal-arch-edge');
  const playback = hero.querySelector('.hero-playback');
  const text = [hero.querySelector('.hero-copy'), link.querySelector('span')];
  const mobileHero = matchMedia('(max-width: 735px)');
  const slides = [
    [title.innerHTML, description.textContent, '#services', 'Explore Services'],
    ['The Art of<br><em>Service.</em>', 'From welcome drinks to the final course, our team takes care of your guests.', 'services.html#service', 'Service Catering'],
    ['Live Food<br><em>Counters.</em>', 'Pure vegetarian catering with hot jalebis, crisp dosas and fresh fruit coolers made to order.', 'services.html#counters', 'Explore Live Counters']
  ];
  let current = 0;
  let busy = false;
  let timer;
  let preloadTimer;
  let touching = false;
  let visible = !('IntersectionObserver' in window);
  let paused = motion.matches;
  const hover = matchMedia('(hover: hover)');
  const slideDuration = 10500;

  function loadSlideImage(slide, immediate = false) {
    const image = slide.querySelector('img');
    if (image && immediate) image.fetchPriority = 'high';
    if (!image?.dataset.src) return image;
    for (const source of slide.querySelectorAll('source[data-srcset]')) {
      source.srcset = source.dataset.srcset;
      delete source.dataset.srcset;
    }
    image.src = image.dataset.src;
    delete image.dataset.src;
    return image;
  }

  function schedule() {
    clearTimeout(timer);
    clearTimeout(preloadTimer);
    if (!visible || busy || paused || touching || document.hidden ||
        (hover.matches && hero.matches(':hover')) || hero.matches(':focus-within')) return;
    preloadTimer = setTimeout(() => {
      if (!document.querySelector('dialog[open]')) loadSlideImage(media[(current + 1) % slides.length]);
    }, slideDuration - 2500);
    timer = setTimeout(() => {
      if (document.querySelector('dialog[open]')) schedule();
      else move(1);
    }, slideDuration);
  }

  function updateCopy() {
    const [heading, copy, href, action] = slides[current];
    title.innerHTML = heading;
    description.textContent = copy;
    link.href = href;
    link.querySelector('span').textContent = action;
    counter.firstElementChild.textContent = String(current + 1).padStart(2, '0');
    counter.style.setProperty('--slide', current * 100 + '%');
    hero.toggleAttribute('data-portrait-slide', current < 2);
    hero.classList.toggle('hero-live-copy', !!media[current].querySelector('.hero-live-photo'));
  }

  function reveal() {
    return new Promise(resolve => {
      let start;
      function frame(now) {
        start ??= now;
        const progress = motion.matches ? 1 : Math.min((now - start) / 500, 1);
        const eased = progress * progress * (3 - 2 * progress);
        // The tall jambs and scalloped crown expand together. The final
        // boundary lies beyond every corner in both portrait and landscape.
        const expansion = eased ** 1.65;
        const transform = `translate(${.63 - .13 * eased} ${.81 + .69 * expansion}) scale(${.20 + 4.30 * expansion} ${.30 + 3.70 * expansion})`;
        archClip.setAttribute('transform', transform);
        archEdge.setAttribute('transform', transform);
        archEdge.style.opacity = .6 * Math.max(0, 1 - eased * 1.65);
        if (progress < 1) requestAnimationFrame(frame);
        else resolve();
      }
      requestAnimationFrame(frame);
    });
  }

  async function move(direction) {
    if (busy) return;
    busy = true;
    clearTimeout(timer);
    clearTimeout(preloadTimer);
    const next = (current + direction + slides.length) % slides.length;
    const incoming = media[next];
    const outgoing = media[current];
    try {
      // A picture or a video uses the same mask on its media surface.
      const image = loadSlideImage(incoming, true);
      if (image) await image.decode();
      else if (incoming.readyState < HTMLMediaElement.HAVE_CURRENT_DATA) return;
      if (!motion.matches) {
        const compact = mobileHero.matches;
        let transition;
        if (compact) {
          incoming.classList.add('crossfading');
          transition = incoming.animate([{ opacity: 0 }, { opacity: 1 }], {
            duration: 360, easing: 'ease-in-out',
          }).finished;
        } else {
          archClip.setAttribute('transform', 'translate(.63 .81) scale(.20 .30)');
          archEdge.style.opacity = 0;
          incoming.classList.add('revealing');
          transition = reveal();
        }
        const copyTransition = text.map(element => element.animate(
          [{ opacity: 1 }, { opacity: 0 }], { duration: 110, delay: compact ? 40 : 120, fill: 'forwards', easing: 'ease-in-out' }
        ));
        await copyTransition[0].finished;
        current = next;
        updateCopy();
        copyTransition.forEach(animation => animation.cancel());
        if (!motion.matches) text.forEach(element => element.animate(
          [{ opacity: 0 }, { opacity: 1 }], { duration: 200, easing: 'ease-in-out' }
        ));
        await transition;
      } else {
        current = next;
        updateCopy();
      }
      incoming.classList.add('selected');
      outgoing.classList.remove('selected');
    } catch (error) {
      console.warn('Could not prepare the next banner media.', error);
    } finally {
      incoming.classList.remove('revealing', 'crossfading');
      archEdge.style.opacity = 0;
      busy = false;
      schedule();
    }
  }

  function updatePlayback() {
    playback.setAttribute('aria-label', paused ? 'Play slideshow' : 'Pause slideshow');
    playback.firstElementChild.textContent = paused ? '▶' : 'Ⅱ';
    hero.querySelector('.hero-copy').setAttribute('aria-live', paused || motion.matches ? 'polite' : 'off');
    schedule();
  }

  addSlideControls(hero, move);
  playback.addEventListener('click', () => {
    paused = !paused;
    updatePlayback();
  });
  ['pointerenter', 'pointerleave', 'focusin'].forEach(event => hero.addEventListener(event, schedule));
  hero.addEventListener('focusout', () => queueMicrotask(schedule));
  hero.addEventListener('touchstart', () => {
    touching = true;
    schedule();
  }, { passive: true });
  ['touchend', 'touchcancel'].forEach(event => {
    hero.addEventListener(event, () => {
      touching = false;
      schedule();
    });
  });
  document.addEventListener('visibilitychange', schedule);
  if ('IntersectionObserver' in window) {
    new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      schedule();
    }).observe(hero);
  }
  motion.addEventListener('change', () => {
    if (motion.matches) paused = true;
    updatePlayback();
  });
  updatePlayback();
}

function positionRoyalThread(nav, marker, link) {
  const bounds = link.querySelector(':scope > span').getBoundingClientRect();
  if (!bounds.width) {
    marker.hidden = true;
    nav.removeAttribute('data-active-thread');
    return;
  }
  const container = nav.getBoundingClientRect();
  const style = getComputedStyle(link);
  const width = bounds.width * .8;
  const x = bounds.left - container.left + nav.scrollLeft - nav.clientLeft + (bounds.width - width) / 2;
  const y = bounds.bottom - container.top + nav.scrollTop - nav.clientTop - parseFloat(style.getPropertyValue('--thread-offset')) - 2;
  marker.style.setProperty('--current-thread-width', width + 'px');
  marker.style.setProperty('--current-thread-x', x + 'px');
  marker.style.setProperty('--current-thread-y', y + 'px');
  marker.style.setProperty('--current-diamond', parseFloat(style.fontSize) * .24 + 'px');
  marker.hidden = false;
  nav.setAttribute('data-active-thread', '');
}

// Use ordinary fragment links so a service can be shared and remains accessible without JS.
const counterMenu = document.querySelector('.live-counter-selection');
const serviceNav = document.querySelector('.section-links');
if (serviceNav) {
  const links = Array.from(serviceNav.querySelectorAll('a'));
  const services = links.map(link => document.getElementById(link.hash.slice(1)));
  const browse = serviceNav.parentElement;
  const thread = serviceNav.querySelector('.navigation-current-thread');
  function finishServiceBannerEntrance(event) {
    if (event.animationName === 'service-catering-lens') event.currentTarget.classList.remove('arrived');
  }
  services.filter(section => section.classList.contains('service-catering-banner')).forEach(banner => {
    banner.addEventListener('animationend', finishServiceBannerEntrance);
    banner.addEventListener('animationcancel', finishServiceBannerEntrance);
  });
  let activeIndex = 0;
  function measureThread() {
    positionRoyalThread(serviceNav, thread, links[activeIndex]);
  }
  function displayService(index) {
    activeIndex = index;
    links.forEach((link, i) => {
      if (i === index) link.setAttribute('aria-current', 'location');
      else link.removeAttribute('aria-current');
      services[i].hidden = i !== index;
    });
    if (counterMenu) counterMenu.hidden = links[index].hash !== '#counters';
    measureThread();
  }
  function indexFromFragment() {
    const hash = counterMenu && location.hash === '#selection' ? '#counters' : location.hash;
    return links.findIndex(link => link.hash === hash);
  }
  function readFragment() {
    const index = indexFromFragment();
    if (index !== -1 || !location.hash) displayService(Math.max(0, index));
  }
  displayService(Math.max(0, indexFromFragment()));
  browse.parentElement.setAttribute('data-services-ready', '');
  window.addEventListener('hashchange', readFragment);
  window.addEventListener('resize', measureThread, { passive: true });
  document.fonts?.ready.then(measureThread);
  const sprite = new Image();
  sprite.src = serviceNav.querySelector('.service-nav-frames image').getAttribute('href');
  const spriteReady = sprite.decode().then(() => true, () => false);
  async function playServiceArt(link) {
    if (motion.matches || !(await spriteReady) || link.hasAttribute('data-service-animate')) return;
    link.setAttribute('data-service-animate', '');
    setTimeout(() => link.removeAttribute('data-service-animate'), 1010);
  }
  links.forEach(link => {
    link.addEventListener('pointerenter', event => {
      if (event.pointerType !== 'touch') playServiceArt(link);
    });
    link.addEventListener('focus', () => {
      if (link.matches(':focus-visible')) playServiceArt(link);
    });
  });
  links.forEach((link, index) => link.addEventListener('click', event => {
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    playServiceArt(link);
    displayService(index);
    if (link.hash !== location.hash) history.pushState(null, '', link.hash);
    browse.scrollIntoView({ block: 'start' });
  }));
  // Keep the service selector in view when arriving through a link on another page.
  if (indexFromFragment() !== -1) {
    const scrollToService = () => (location.hash === '#selection' ? counterMenu : browse).scrollIntoView({ behavior: 'instant' });
    if (document.readyState === 'complete') scrollToService();
    else window.addEventListener('load', scrollToService, { once: true });
  }
}

const servicesDhaba = document.querySelector('.services-dhaba-banner');
if (servicesDhaba && 'IntersectionObserver' in window) {
  let visible = false;
  function syncServicesDhabaMotion() {
    servicesDhaba.toggleAttribute('data-dhaba-visible', visible && !servicesDhaba.hidden && !document.hidden);
  }
  const dhabaVisibility = new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
    syncServicesDhabaMotion();
  }, { threshold: .08 });
  dhabaVisibility.observe(servicesDhaba.querySelector('.services-dhaba-scene'));
  document.addEventListener('visibilitychange', syncServicesDhabaMotion);
}

const caterSection = document.querySelector('#events-we-cater');
if (caterSection) {
  document.querySelector('[data-food-menu]')?.addEventListener('click', event => {
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    const url = new URL(location.href);
    url.searchParams.set('service', 'food-catering');
    url.hash = caterSection.id;
    const state = { ...history.state, foodMenuVisit: Date.now() };
    if (url.href === location.href) history.replaceState(state, '', url);
    else history.pushState(state, '', url);
    caterSection.scrollIntoView({ block: 'start', behavior: motion.matches ? 'instant' : 'smooth' });
  });
  const cards = [...caterSection.querySelectorAll('.events-cater-card')];
  const panel = caterSection.querySelector('#events-cater-panel');
  const descriptions = [...panel.querySelectorAll('[data-cater-description]')];
  let selectedCard;
  let unfold;

  function selectCategory(card) {
    const wasOpen = !panel.hidden;
    selectedCard = card;
    unfold?.cancel();
    cards.forEach(item => item.setAttribute('aria-expanded', String(item === card)));
    descriptions.forEach(item => item.setAttribute('aria-hidden', String(item.dataset.caterDescription !== card?.id)));
    panel.hidden = !card;
    if (!card) {
      panel.removeAttribute('aria-labelledby');
      return;
    }
    panel.setAttribute('aria-labelledby', card.id);
    if (!motion.matches) {
      const sheet = wasOpen ? panel.querySelector('[aria-hidden="false"]') : panel;
      unfold = sheet.animate([
        { opacity: .55, transform: 'perspective(900px) rotateX(-8deg)' },
        { opacity: 1, transform: 'none' },
      ], { duration: 320, easing: 'cubic-bezier(.2,.75,.3,1)' });
    }
  }

  function revealLinkedCategory() {
    const source = new URLSearchParams(location.search);
    caterSection.dataset.originOccasion = source.get('occasion') || '';
    caterSection.dataset.originAction = source.get('action') || '';
    const sectionLink = location.hash === '#events-we-cater';
    const category = sectionLink ? source.get('category') : location.hash.slice(1);
    const legacyIds = {
      'cater-weddings-anniversaries': source.get('occasion') === 'anniversaries' ? 'cater-anniversaries' : 'cater-weddings',
      'cater-birthdays-private-parties': source.get('occasion') === 'private-parties' ? 'cater-private-parties' : 'cater-birthdays',
    };
    const card = cards.find(item => item.id === (legacyIds[category] || category));
    if (!card) return;
    if (card !== selectedCard) selectCategory(card);
    if (!sectionLink && legacyIds[category]) card.scrollIntoView({ block: 'start' });
  }

  cards.forEach(card => card.addEventListener('click', () => selectCategory(card === selectedCard ? null : card)));
  window.addEventListener('hashchange', revealLinkedCategory);
  revealLinkedCategory();
}

const planner = document.querySelector('.planner');
const viewer = document.querySelector('.viewer');
const occasionDialog = document.querySelector('.occasion-detail');
const form = document.querySelector('#enquiry');
const plannerChoices = [...planner.querySelectorAll('[data-plan-choice]')];
const plannerDetails = planner.querySelector('#planner-details');
const plannerNext = planner.querySelector('.occasion-next');
const plannerScroll = planner.querySelector('.occasion-scroll');
let plannerTrigger;
let occasionTrigger;
let previousCounterChecks;

const counterFieldset = form.querySelector('.counter-choices');
const formCounterInputs = [...counterFieldset.querySelectorAll('input[name="counters"]')];
const menuCounterInputs = [...(counterMenu?.querySelectorAll('input[name="counters"]') ?? [])];

function selectedCountersFor(trigger) {
  if (!trigger || !counterMenu?.contains(trigger)) return undefined;
  return menuCounterInputs.filter(input => input.checked).map(input => input.value);
}

if (counterMenu) {
  const buttonCount = counterMenu.querySelector('.live-counter-button-count');
  const status = counterMenu.querySelector('.live-counter-status');
  function updateCounterCount() {
    const total = menuCounterInputs.filter(input => input.checked).length;
    buttonCount.textContent = total ? ` (${total})` : '';
    status.textContent = `${total} ${total === 1 ? 'counter' : 'counters'} selected`;
  }
  counterMenu.addEventListener('change', updateCounterCount);
  counterFieldset.addEventListener('change', () => {
    if (!previousCounterChecks) return;
    const selectedValues = new Set(formCounterInputs.filter(input => input.checked).map(input => input.value));
    menuCounterInputs.forEach(input => { input.checked = selectedValues.has(input.value); });
    updateCounterCount();
  });
  updateCounterCount();
}

function syncOccasionChoice() {
  const occasion = form.elements.occasion.value;
  const choice = plannerChoices.find(button => button.dataset.planChoice === occasion);
  plannerChoices.forEach(button => button.setAttribute('aria-pressed', String(button === choice)));
  plannerDetails.hidden = !occasion;
  plannerNext.hidden = !occasion;
  plannerNext.querySelector('[role="status"]').textContent = choice
    ? (occasion === 'Other event' ? 'Another occasion selected.' : choice.lastElementChild.textContent + ' selected.')
    : (occasion ? occasion + ' selected.' : '');
}

plannerChoices.forEach(button => button.addEventListener('click', () => {
  const key = button.dataset.occasionPlanner;
  if (key && !document.dispatchEvent(new CustomEvent('gaurav:open-occasion-planner', {
    cancelable: true,
    detail: { key, picker: planner, trigger: plannerTrigger, service: plannerTrigger?.dataset.plan, counters: selectedCountersFor(plannerTrigger) },
  }))) return;
  form.elements.occasion.value = button.dataset.planChoice;
  syncOccasionChoice();
}));
form.elements.occasion.addEventListener('change', syncOccasionChoice);
plannerNext.querySelector('a').addEventListener('click', event => {
  event.preventDefault();
  const heading = planner.querySelector('#plan-title');
  heading.focus({ preventScroll: true });
  heading.scrollIntoView({ block: 'start', behavior: motion.matches ? 'instant' : 'smooth' });
});
planner.addEventListener('close', () => {
  if (previousCounterChecks) {
    formCounterInputs.forEach((input, index) => { input.checked = previousCounterChecks[index]; });
    previousCounterChecks = undefined;
  }
  if (planner.hasAttribute('data-planner-handoff')) {
    planner.removeAttribute('data-planner-handoff');
    return;
  }
  plannerTrigger?.focus({ preventScroll: true });
});
for (const dialog of [planner, occasionDialog].filter(Boolean)) {
  dialog.addEventListener('keydown', event => {
    if (event.key !== 'Tab') return;
    const stops = [...dialog.querySelectorAll('button, a[href], input, select, video[controls]')]
      .filter(element => !element.matches(':disabled') && element.getClientRects().length);
    const first = stops[0], last = stops.at(-1);
    if (event.shiftKey ? document.activeElement === first : document.activeElement === last) {
      event.preventDefault();
      (event.shiftKey ? last : first).focus();
    }
  });
}

function updateCounterField() {
  const show = form.elements.service.value === 'Live counters';
  counterFieldset.hidden = !show;
  counterFieldset.disabled = !show;
}
form.elements.service.addEventListener('change', updateCounterField);


for (const dialog of [planner, viewer, occasionDialog].filter(Boolean)) {
  dialog.querySelector('[data-close]').addEventListener('click', () => dialog.close());
  dialog.addEventListener('click', event => {
    if (event.target !== dialog) return;
    const bounds = dialog.getBoundingClientRect();
    if (dialog === viewer || event.clientX < bounds.left || event.clientX > bounds.right ||
        event.clientY < bounds.top || event.clientY > bounds.bottom) dialog.close();
  });
}

const invitation = document.querySelector('.royal-invitation');
if (invitation && !motion.matches && 'IntersectionObserver' in window) {
  const entrance = new IntersectionObserver(([entry]) => {
    if (!entry.isIntersecting) return;
    invitation.classList.add('invitation-entered');
    entrance.disconnect();
  }, { threshold: .12 });
  entrance.observe(invitation);
}

if (invitation) {
  let press;
  let feedbackTimer;

  function clearInvitationPress() {
    clearTimeout(feedbackTimer);
    press?.card.classList.remove('invitation-pressed');
    press = null;
  }

  invitation.addEventListener('pointermove', event => {
    if (event.pointerType === 'mouse' && invitation.hasAttribute('data-touch-input')) {
      invitation.removeAttribute('data-touch-input');
    }
  }, { passive: true });

  invitation.addEventListener('pointerdown', event => {
    if (event.pointerType === 'mouse') {
      invitation.removeAttribute('data-touch-input');
      return;
    }
    const card = event.target.closest('.invitation-card');
    if (!card || !event.isPrimary || event.button !== 0) return;
    clearInvitationPress();
    invitation.setAttribute('data-touch-input', '');
    press = { card, id: event.pointerId, x: event.clientX, y: event.clientY };
    card.classList.add('invitation-pressed');
  }, { passive: true });

  document.addEventListener('pointermove', event => {
    if (press?.id === event.pointerId && Math.hypot(event.clientX - press.x, event.clientY - press.y) > 10) {
      clearInvitationPress();
    }
  }, { passive: true });

  document.addEventListener('pointercancel', event => {
    if (press?.id === event.pointerId) clearInvitationPress();
  }, { passive: true });

  document.addEventListener('pointerup', event => {
    if (press?.id !== event.pointerId) return;
    if (!press.card.contains(document.elementFromPoint(event.clientX, event.clientY))) {
      clearInvitationPress();
      return;
    }
    // Let the existing illustration finish while the occasion details open.
    feedbackTimer = setTimeout(clearInvitationPress, 1500);
  }, { passive: true });
}

if (occasionDialog && invitation) {
  const panels = [...occasionDialog.querySelectorAll('[data-occasion-panel]')];
  const scroller = occasionDialog.querySelector('.occasion-detail-scroll');
  invitation.addEventListener('click', event => {
    const card = event.target.closest('.invitation-card[data-occasion]');
    if (!card || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    const panel = panels.find(item => item.dataset.occasionPanel === card.dataset.occasion);
    if (!panel) return;
    event.preventDefault();
    invitation.querySelector('[aria-current]')?.removeAttribute('aria-current');
    card.setAttribute('aria-current', 'true');
    occasionTrigger = card;
    panels.forEach(item => { item.hidden = item !== panel; });
    occasionDialog.setAttribute('aria-labelledby', panel.querySelector('h2').id);
    occasionDialog.removeAttribute('data-occasion-handoff');
    occasionDialog.showModal();
    scroller.scrollTop = 0;
  });
  occasionDialog.addEventListener('close', () => {
    if (!occasionDialog.hasAttribute('data-occasion-handoff')) occasionTrigger?.focus({ preventScroll: true });
    occasionDialog.querySelectorAll('video').forEach(video => video.pause());
  });
  occasionDialog.addEventListener('click', event => {
    if (!event.target.closest('.occasion-action')) return;
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    occasionDialog.setAttribute('data-occasion-handoff', '');
    occasionDialog.close();
  });
}

document.querySelectorAll('[data-plan]').forEach(link => {
  link.addEventListener('click', event => {
    event.preventDefault();
    const now = new Date();
    form.elements.date.min = new Date(now.getTime() - now.getTimezoneOffset() * 60000).toISOString().slice(0, 10);
    if (link.dataset.plan) form.elements.service.value = link.dataset.plan;
    if (link.dataset.occasion) form.elements.occasion.value = link.dataset.occasion;
    const selectedCounters = selectedCountersFor(link);
    if (selectedCounters) {
      previousCounterChecks = formCounterInputs.map(input => input.checked);
      formCounterInputs.forEach(input => { input.checked = selectedCounters.includes(input.value); });
    }
    updateCounterField();
    syncOccasionChoice();
    plannerTrigger = link;
    planner.showModal();
    plannerScroll.scrollTop = 0;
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
    ['gallery/gallery-dal-baati-thali', 'Rajasthani Dal Baati Thali'],
    ['gallery/gallery-mocktails', 'Mocktail Service'],
    ['gallery/gallery-dosa', 'Live Dosa Counter'],
    ['hero-cuisine', 'Paneer in a copper kadai'],
    ['hero-wedding', 'Wedding table setting']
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
const photoArea = viewer.querySelector('.viewer-photo-area');
const zoomTools = viewer.querySelector('.viewer-zoom');
const zoomButtons = [...zoomTools.querySelectorAll('[data-zoom]')];
const zoomLevels = [1, 1.5, 2, 3, 4];
let zoomLevel = 0;
let clippingDrag;
const sets = viewer.querySelectorAll('[data-set]');
const viewerSets = viewer.querySelector('.viewer-sets');
const viewerAll = viewer.querySelector('.viewer-all');
const filmstrip = viewer.querySelector('.filmstrip');
let album, position;

function setClippingZoom(level) {
  const previous = zoomLevels[zoomLevel];
  const centerX = (photoArea.scrollLeft + photoArea.clientWidth / 2) / Math.max(photoArea.scrollWidth, 1);
  const centerY = (photoArea.scrollTop + photoArea.clientHeight / 2) / Math.max(photoArea.scrollHeight, 1);
  zoomLevel = level;
  const scale = zoomLevels[level];
  photoArea.style.setProperty('--viewer-scale', scale);
  photoArea.toggleAttribute('data-magnified', level > 0);
  if (level > 0) {
    photoArea.tabIndex = 0;
    photoArea.setAttribute('role', 'region');
    photoArea.setAttribute('aria-label', 'Magnified clipping. Use arrow keys to pan.');
    photoArea.scrollLeft = (previous === 1 ? .5 : centerX) * photoArea.scrollWidth - photoArea.clientWidth / 2;
    photoArea.scrollTop = (previous === 1 ? .5 : centerY) * photoArea.scrollHeight - photoArea.clientHeight / 2;
  } else {
    photoArea.removeAttribute('tabindex');
    photoArea.removeAttribute('role');
    photoArea.removeAttribute('aria-label');
    photoArea.scrollTo(0, 0);
  }
  zoomTools.querySelector('output').value = Math.round(scale * 100) + '%';
  zoomButtons[0].setAttribute('aria-disabled', String(level === 0));
  zoomButtons[1].setAttribute('aria-disabled', String(level === zoomLevels.length - 1));
}

zoomButtons.forEach(button => button.addEventListener('click', () => {
  if (button.getAttribute('aria-disabled') !== 'true') {
    setClippingZoom(zoomLevel + Number(button.dataset.zoom));
  }
}));
photoArea.addEventListener('keydown', event => {
  const offsets = { ArrowLeft: [-48, 0], ArrowRight: [48, 0], ArrowUp: [0, -48], ArrowDown: [0, 48] };
  if (!zoomLevel || !offsets[event.key]) return;
  event.stopPropagation();
  event.preventDefault();
  photoArea.scrollBy(...offsets[event.key]);
});
photoArea.addEventListener('pointerdown', event => {
  if (!zoomLevel || event.pointerType !== 'mouse' || event.button !== 0) return;
  clippingDrag = { x: event.clientX, y: event.clientY, left: photoArea.scrollLeft, top: photoArea.scrollTop };
  photoArea.setPointerCapture(event.pointerId);
});
photoArea.addEventListener('pointermove', event => {
  if (!clippingDrag) return;
  photoArea.scrollTo(clippingDrag.left + clippingDrag.x - event.clientX, clippingDrag.top + clippingDrag.y - event.clientY);
});
photoArea.addEventListener('lostpointercapture', () => { clippingDrag = undefined; });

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

function showGalleryCollection(returnFocus = false) {
  if (album !== 'cuisine') makeFilmstrip('cuisine');
  album = 'cuisine';
  viewer.dataset.album = album;
  viewer.setAttribute('data-gallery-grid', '');
  viewerSets.hidden = true;
  viewerAll.hidden = true;
  filmstrip.querySelectorAll('[aria-pressed]').forEach(button => button.removeAttribute('aria-pressed'));
  viewer.scrollTop = 0;
  if (returnFocus) filmstrip.children[position]?.focus();
}

function showPhoto(name, index) {
  const fromCollection = viewer.hasAttribute('data-gallery-grid');
  if (album !== name) makeFilmstrip(name);
  album = name;
  viewer.dataset.album = album;
  viewer.removeAttribute('data-gallery-grid');
  viewerSets.hidden = name === 'cuisine';
  viewerAll.hidden = name !== 'cuisine';
  const entries = albums[album];
  position = (index + entries.length) % entries.length;
  const [file, title, detail] = entries[position];
  zoomTools.hidden = name !== 'press';
  if (name === 'press') photoArea.style.setProperty('--viewer-image-ratio', position === 0 ? 780 / 1040 : 1280 / 622);
  setClippingZoom(0);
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
  if (fromCollection && viewer.open) viewerAll.focus({ preventScroll: true });
}

document.querySelectorAll('[data-gallery]').forEach(link => {
  link.addEventListener('click', event => {
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || event.defaultPrevented) return;
    event.preventDefault();
    if (link.dataset.gallery === 'cuisine') showGalleryCollection();
    else showPhoto(link.dataset.gallery, Number(link.dataset.position || 0));
    viewer.showModal();
    viewer.querySelector('[data-close]').focus();
    revealActiveThumbnail();
  });
});
viewerAll.addEventListener('click', () => showGalleryCollection(true));
sets.forEach(tab => tab.addEventListener('click', () => {
  if (tab.dataset.set === 'cuisine') showGalleryCollection();
  else showPhoto(tab.dataset.set, 0);
}));
const compactViewer = matchMedia('(max-width: 735px)');
addSlideControls(viewer, step => {
  if (viewer.hasAttribute('data-gallery-grid')) {
    const buttons = [...filmstrip.children];
    const index = buttons.indexOf(document.activeElement);
    if (index !== -1) buttons[(index + step + buttons.length) % buttons.length].focus();
  } else showPhoto(album, position + step);
}, event => zoomLevel === 0 && !viewer.hasAttribute('data-gallery-grid') &&
  (!compactViewer.matches || photoArea.contains(event.target)));

const heritageGallery = document.querySelector('.heritage-gallery');
if (heritageGallery) {
  const collection = heritageGallery.querySelector('.gallery-collection');
  heritageGallery.querySelector('.gallery-show-all').addEventListener('click', event => {
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    collection.showModal();
  });
  collection.addEventListener('click', event => {
    if (event.target === collection) collection.close();
  });
  if ('IntersectionObserver' in window && !motion.matches) {
    const galleryEntrance = new IntersectionObserver(entries => {
      entries.filter(entry => entry.isIntersecting).forEach(({ target }) => {
        target.setAttribute('data-gallery-arrived', '');
        galleryEntrance.unobserve(target);
      });
    }, { threshold: .01 });
    heritageGallery.querySelectorAll('.gallery-heading,.gallery-editorial,.gallery-press-heading,.gallery-press')
      .forEach(element => galleryEntrance.observe(element));
  }
}

// The header follows the page, the visible chapter and the existing gallery dialog.
const headerThread = menu.querySelector('.navigation-current-thread');
if (headerThread) {
  const masthead = menu.closest('.masthead');
  const page = menu.dataset.page;
  const isHome = page === 'home';
  const main = document.querySelector('main');
  const links = [...menu.querySelectorAll('[data-nav-section]')];
  const footer = document.getElementById('contact');
  const gallery = document.getElementById('gallery');
  // Each homepage boundary starts a range that continues to the next boundary.
  const landmarks = (isHome ? [
    ['services', document.getElementById('services')],
    ['journey', main.querySelector('.dhaba-live')],
    ['gallery', gallery],
    ['contact', main.querySelector('.home-planning') || footer],
  ] : [
    ['gallery', gallery],
    ['contact', footer],
  ]).filter(([, element]) => element);
  let activeSection;
  let activeLink;
  let needsMeasurement = true;
  let updateFrame = 0;
  let anchorSection;
  let anchorTimeout;

  function requestHeaderUpdate() {
    if (!updateFrame) updateFrame = requestAnimationFrame(updateHeader);
  }

  function updateHeader() {
    updateFrame = 0;
    const probe = masthead.getBoundingClientRect().height + 32;
    let section = page;
    for (const [key, element] of landmarks) {
      const bounds = element.getBoundingClientRect();
      if (bounds.top <= probe && (isHome || key !== 'gallery' || bounds.bottom > probe)) section = key;
    }
    const viewport = document.scrollingElement;
    const atBottom = viewport.scrollTop > 0 && viewport.scrollTop + viewport.clientHeight >= viewport.scrollHeight - 2;
    if (atBottom && (isHome || footer?.getBoundingClientRect().top < innerHeight)) section = 'contact';
    if (!isHome && viewer.open) section = 'gallery';
    else if (anchorSection && !atBottom) section = anchorSection;

    const sectionChanged = section !== activeSection;
    if (sectionChanged) {
      activeSection = section;
      activeLink = links.find(link => link.dataset.navSection === section);
      links.forEach(link => {
        if (link === activeLink) link.setAttribute('aria-current', section === page ? 'page' : 'location');
        else link.removeAttribute('aria-current');
      });
      needsMeasurement = true;
    }
    if (!needsMeasurement || !activeLink) return;
    needsMeasurement = false;

    positionRoyalThread(menu, headerThread, activeLink);
  }

  function releaseAnchor() {
    if (!anchorSection) return;
    clearTimeout(anchorTimeout);
    anchorSection = undefined;
    requestHeaderUpdate();
  }

  function holdAnchor(section) {
    releaseAnchor();
    anchorSection = section;
    // Native fragment scrolling normally releases this on scrollend.
    anchorTimeout = setTimeout(releaseAnchor, 900);
    requestHeaderUpdate();
  }

  function syncPageAnchor() {
    let id;
    try { id = decodeURIComponent(location.hash.slice(1)); } catch { return; }
    const target = document.getElementById(id);
    if (target) holdAnchor(landmarks.find(([, element]) => element.contains(target))?.[0] || page);
    else requestHeaderUpdate();
  }

  function measureHeader() {
    needsMeasurement = true;
    requestHeaderUpdate();
  }

  addEventListener('scroll', requestHeaderUpdate, { passive: true });
  addEventListener('hashchange', isHome ? requestHeaderUpdate : syncPageAnchor);
  addEventListener('pageshow', measureHeader);
  addEventListener('resize', measureHeader, { passive: true });
  addEventListener('wheel', releaseAnchor, { passive: true });
  addEventListener('touchstart', releaseAnchor, { passive: true });
  addEventListener('keydown', event => {
    if (['ArrowDown', 'ArrowUp', 'PageDown', 'PageUp', 'Home', 'End', ' '].includes(event.key)) releaseAnchor();
  });
  document.addEventListener('scrollend', () => {
    releaseAnchor();
    requestHeaderUpdate();
  });
  if (!isHome) new MutationObserver(requestHeaderUpdate).observe(viewer, { attributes: true, attributeFilter: ['open'] });
  // Pin the requested label for header clicks only. A restored scroll position
  // can be in a different range than the fragment still present in the URL.
  menu.addEventListener('click', event => {
    const link = event.target.closest('a[href^="#"][data-nav-section]');
    if (link?.hash && !event.ctrlKey && !event.metaKey && !event.shiftKey && !event.altKey) holdAnchor(link.dataset.navSection);
  });
  if ('ResizeObserver' in window) {
    const navResize = new ResizeObserver(entries => {
      if (entries.some(({ target }) => target === menu || target === masthead)) measureHeader();
      else requestHeaderUpdate();
    });
    navResize.observe(menu);
    navResize.observe(masthead);
    new Set([main, footer, ...landmarks.map(([, element]) => element)]).forEach(element => {
      if (element) navResize.observe(element);
    });
  }
  document.fonts?.ready.then(measureHeader);
  if (isHome) requestHeaderUpdate();
  else syncPageAnchor();
}

const homeServices = document.querySelector('.offerings');
if (homeServices) {
  const frame = homeServices.querySelector('.service-heritage-frame');
  const cards = homeServices.querySelector('#home-service-cards');
  const controls = homeServices.querySelector('.service-carousel-controls');
  const [previous, next] = controls.querySelectorAll('button');
  let servicePress;
  let framePulseTimer;

  function syncServiceControls() {
    const end = cards.scrollWidth - cards.clientWidth;
    controls.hidden = end <= 1;
    previous.disabled = cards.scrollLeft <= 1;
    next.disabled = cards.scrollLeft >= end - 1;
  }

  controls.addEventListener('click', event => {
    const button = event.target.closest('[data-service-scroll]');
    if (!button || button.disabled) return;

    const [first, second] = cards.children;
    const step = second.getBoundingClientRect().left - first.getBoundingClientRect().left;
    const index = Math.round(cards.scrollLeft / step) + Number(button.dataset.serviceScroll);
    cards.scrollTo({ left: index * step, behavior: motion.matches ? 'instant' : 'smooth' });
  });
  cards.addEventListener('scroll', syncServiceControls, { passive: true });
  if ('ResizeObserver' in window) new ResizeObserver(syncServiceControls).observe(cards);
  else window.addEventListener('resize', syncServiceControls, { passive: true });
  syncServiceControls();

  homeServices.addEventListener('pointerover', event => {
    homeServices.toggleAttribute('data-service-frame-touch', event.pointerType !== 'mouse');
  }, { passive: true });
  homeServices.addEventListener('pointermove', event => {
    if (event.pointerType === 'mouse') homeServices.removeAttribute('data-service-frame-touch');
  }, { passive: true });

  homeServices.addEventListener('click', event => {
    if (!frame || event.target.closest('a, button, input, select, textarea, summary, [contenteditable]')) return;
    clearTimeout(framePulseTimer);
    if (frame.classList.contains('service-frame-pulsing')) {
      for (const animation of frame.getAnimations({ subtree: true })) {
        if (!animation.animationName?.endsWith('-pulse')) continue;
        animation.currentTime = 0;
        animation.play();
      }
    } else {
      frame.classList.add('service-frame-pulsing');
    }
    framePulseTimer = setTimeout(() => frame.classList.remove('service-frame-pulsing'), 650);
  });

  function clearServicePress() {
    servicePress?.card.classList.remove('service-pressed');
    servicePress = null;
  }

  homeServices.addEventListener('pointerdown', event => {
    const card = event.target.closest('.service-card');
    if (!card || event.pointerType === 'mouse' || !event.isPrimary || event.button !== 0) return;
    clearServicePress();
    servicePress = { card, id: event.pointerId, x: event.clientX, y: event.clientY };
    card.classList.add('service-pressed');
  }, { passive: true });

  document.addEventListener('pointermove', event => {
    if (servicePress?.id === event.pointerId &&
        Math.hypot(event.clientX - servicePress.x, event.clientY - servicePress.y) > 10) {
      clearServicePress();
    }
  }, { passive: true });

  for (const type of ['pointerup', 'pointercancel']) {
    document.addEventListener(type, event => {
      if (servicePress?.id === event.pointerId) clearServicePress();
    }, { passive: true });
  }
}

const culinaryMenu = document.querySelector('.home-menu');
if (culinaryMenu) {
  const categories = culinaryMenu.querySelector('.culinary-categories');
  const rows = [...categories.querySelectorAll('.culinary-category')];
  const buttons = rows.map(row => row.querySelector('button'));
  const photos = [...culinaryMenu.querySelectorAll('.culinary-photo')];
  const galleryLink = culinaryMenu.querySelector('.culinary-gallery');
  const menuPlan = culinaryMenu.querySelector('.culinary-plan');
  const hoverInput = matchMedia('(any-hover: hover)');
  let selected = 0;
  let displayed = 0;
  let requested = 0;
  let transitioning = false;
  let planFeedback;

  function updatePhotoLink(index) {
    const photo = photos[index];
    galleryLink.href = photo.getAttribute('src');
    galleryLink.dataset.position = photo.dataset.position;
    galleryLink.setAttribute('aria-label', 'Open food gallery: ' + buttons[index].getAttribute('aria-label'));
  }

  async function rotatePhotos() {
    if (transitioning) return;
    transitioning = true;
    try {
      while (requested !== displayed) {
        const index = requested;
        const incoming = photos[index];
        try {
          await incoming.decode();
        } catch {
          if (requested !== index) continue;
          break;
        }
        if (requested !== index) continue;

        const outgoing = photos[displayed];
        incoming.classList.add('is-incoming');
        incoming.setAttribute('aria-hidden', 'false');
        outgoing.setAttribute('aria-hidden', 'true');
        updatePhotoLink(index);

        const time = { duration: motion.matches ? 120 : 380, easing: 'cubic-bezier(.27,.5,.35,1)' };
        const enter = motion.matches
          ? [{ opacity: 0 }, { opacity: 1 }]
          : [{ opacity: 0, transform: 'rotate(-13deg)' }, { opacity: 1, transform: 'rotate(0deg)' }];
        const exit = motion.matches
          ? [{ opacity: 1 }, { opacity: 1, offset: .75 }, { opacity: 0 }]
          : [{ opacity: 1, transform: 'rotate(0deg)' },
            { opacity: 1, transform: 'rotate(9deg)', offset: .7 },
            { opacity: 0, transform: 'rotate(14deg)' }];
        if (typeof incoming.animate === 'function') {
          await Promise.allSettled([incoming.animate(enter, time).finished, outgoing.animate(exit, time).finished]);
        }
        outgoing.classList.remove('is-shown');
        incoming.classList.replace('is-incoming', 'is-shown');
        displayed = index;
      }
    } finally {
      transitioning = false;
    }
  }

  function featureMenuItem(index) {
    rows.forEach((row, i) => row.toggleAttribute('data-featured', i === index));
    requested = index;
    void rotatePhotos();
  }

  rows.forEach((row, index) => {
    const button = buttons[index];
    button.disabled = false;
    button.addEventListener('click', () => {
      selected = index;
      buttons.forEach((candidate, i) => candidate.setAttribute('aria-pressed', String(i === index)));
      featureMenuItem(selected);
    });
    row.addEventListener('pointerenter', event => {
      if (event.pointerType === 'mouse' && hoverInput.matches) featureMenuItem(index);
    });
    row.addEventListener('focusin', event => {
      if (event.target.matches(':focus-visible')) featureMenuItem(index);
    });
  });
  categories.addEventListener('pointerleave', event => {
    if (event.pointerType === 'mouse' && hoverInput.matches) featureMenuItem(selected);
  });
  categories.addEventListener('focusout', event => {
    if (!categories.contains(event.relatedTarget)) featureMenuItem(selected);
  });
  categories.addEventListener('keydown', event => {
    const index = buttons.indexOf(event.target);
    if (index < 0 || !['ArrowDown', 'ArrowUp'].includes(event.key)) return;
    event.preventDefault();
    const next = (index + (event.key === 'ArrowDown' ? 1 : -1) + buttons.length) % buttons.length;
    buttons[next].focus({ preventScroll: true });
  });

  menuPlan.addEventListener('pointerdown', event => {
    if (event.pointerType === 'mouse' || !event.isPrimary) return;
    clearTimeout(planFeedback);
    menuPlan.setAttribute('data-pressed', '');
  }, { passive: true });
  menuPlan.addEventListener('pointercancel', () => menuPlan.removeAttribute('data-pressed'));
  menuPlan.addEventListener('pointerup', () => {
    if (menuPlan.hasAttribute('data-pressed')) {
      planFeedback = setTimeout(() => menuPlan.removeAttribute('data-pressed'), 380);
    }
  }, { passive: true });
}

const dhaba = document.querySelector('.dhaba-live');
if (dhaba) {
  const discover = dhaba.querySelector('.dhaba-discover');
  const toggle = dhaba.querySelector('.dhaba-motion-toggle');

  discover.addEventListener('pointerdown', event => {
    if (event.pointerType !== 'mouse' && event.isPrimary) discover.setAttribute('data-dhaba-pressed', '');
  }, { passive: true });
  for (const event of ['pointerup', 'pointercancel', 'lostpointercapture']) {
    discover.addEventListener(event, () => discover.removeAttribute('data-dhaba-pressed'), { passive: true });
  }

  if ('IntersectionObserver' in window) {
    let visible = false;
    let paused = false;
    const touchScreen = matchMedia('(hover: none) and (pointer: coarse)');

    function syncDhabaMotion() {
      toggle.hidden = motion.matches || touchScreen.matches;
      toggle.toggleAttribute('data-paused', paused);
      toggle.setAttribute('aria-label', paused ? 'Resume cooking animations' : 'Pause cooking animations');
      dhaba.toggleAttribute('data-dhaba-motion', visible && !document.hidden && !toggle.hidden && !paused);
    }

    const kitchenVisibility = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      syncDhabaMotion();
    }, { threshold: .08 });
    kitchenVisibility.observe(dhaba);
    toggle.addEventListener('click', () => {
      paused = !paused;
      syncDhabaMotion();
    });
    document.addEventListener('visibilitychange', syncDhabaMotion);
    motion.addEventListener('change', syncDhabaMotion);
    touchScreen.addEventListener('change', syncDhabaMotion);
    syncDhabaMotion();
  }
}

const royalJourney = document.querySelector('.royal-journey');
if (royalJourney) {
  const banner = royalJourney.querySelector('.journey-banner');
  const watch = banner?.querySelector('.journey-watch');
  const story = royalJourney.querySelector('#home-journey-story');
  const route = royalJourney.querySelector('#home-journey-route');
  const destinationButtons = [...route.querySelectorAll('.journey-destination button')];
  const destinationDetail = route.querySelector('.journey-destination-detail');
  const trails = [...route.querySelectorAll('.journey-trail')].map(trail => ({
    view: trail.querySelector('svg').viewBox.baseVal,
    segments: [...trail.querySelectorAll('.journey-trail-progress')].map(path => ({ path, length: path.getTotalLength() })),
    marker: trail.querySelector('.journey-trail-marker'),
  }));
  const journeyHover = matchMedia('(any-hover: hover)');
  let activeDestination = 0;
  let travelFrame;
  let travelPause;
  let detailAnimation;
  let foldObserver;
  let pressTimer;

  function revealStory() {
    if (!story.hasAttribute('data-journey-pending')) return;
    foldObserver?.disconnect();
    story.removeAttribute('data-journey-pending');
    story.setAttribute('data-journey-revealed', '');
  }

  banner?.addEventListener('pointerenter', event => {
    if (event.pointerType === 'mouse') revealStory();
  });
  watch?.addEventListener('click', event => {
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || !story.hasAttribute('data-journey-pending')) return;
    event.preventDefault();
    revealStory();
  });
  watch?.addEventListener('pointerdown', event => {
    if (event.pointerType === 'mouse' || !event.isPrimary) return;
    clearTimeout(pressTimer);
    watch.setAttribute('data-journey-pressed', '');
  }, { passive: true });
  watch?.addEventListener('pointercancel', () => watch.removeAttribute('data-journey-pressed'));
  watch?.addEventListener('pointerup', () => {
    if (watch.hasAttribute('data-journey-pressed')) {
      pressTimer = setTimeout(() => watch.removeAttribute('data-journey-pressed'), 390);
    }
  }, { passive: true });

  function showTrail(position) {
    for (const { view, segments, marker } of trails) {
      for (const [index, segment] of segments.entries()) {
        const fraction = Math.max(0, Math.min(position - index, 1));
        if (segment.fraction === fraction) continue;
        segment.fraction = fraction;
        segment.path.style.strokeDashoffset = 1 - fraction;
        segment.path.style.opacity = fraction > 0 ? 1 : 0;
      }
      const index = Math.min(Math.floor(position), segments.length - 1);
      const { path, length } = segments[index];
      const point = path.getPointAtLength((position - index) * length);
      marker.style.left = point.x / view.width * 100 + '%';
      marker.style.top = point.y / view.height * 100 + '%';
    }
  }

  function selectDestination(index, animateDetail = true) {
    const changed = activeDestination !== index;
    activeDestination = index;
    const button = destinationButtons[index];
    destinationButtons.forEach((item, i) => item.setAttribute('aria-pressed', String(i === index)));
    destinationDetail.querySelector('strong').textContent = button.dataset.country;
    destinationDetail.querySelector('span').textContent = button.dataset.event;
    showTrail(index);
    detailAnimation?.cancel();
    if (changed && animateDetail && !motion.matches && destinationDetail.animate) {
      detailAnimation = destinationDetail.animate([{ opacity: .65, translate: '0 3px' }, { opacity: 1, translate: '0 0' }],
        { duration: 220, easing: 'ease-out' });
    }
  }

  function stopTravel() {
    cancelAnimationFrame(travelFrame);
    clearTimeout(travelPause);
  }

  function travelFrom(index) {
    if (motion.matches || index >= destinationButtons.length - 1) return;
    let start;
    function frame(now) {
      start ??= now;
      const progress = Math.min((now - start) / 740, 1);
      const eased = progress * progress * (3 - 2 * progress);
      showTrail(index + eased);
      if (progress < 1) travelFrame = requestAnimationFrame(frame);
      else {
        selectDestination(index + 1);
        travelPause = setTimeout(() => travelFrom(index + 1), 165);
      }
    }
    travelFrame = requestAnimationFrame(frame);
  }

  function replayJourney(delay) {
    stopTravel();
    selectDestination(0, false);
    if (!motion.matches) travelPause = setTimeout(() => travelFrom(0), delay);
  }

  route.querySelector('.journey-replay').addEventListener('click', () => replayJourney(160));

  destinationButtons.forEach((button, index) => {
    const pick = () => {
      stopTravel();
      selectDestination(index);
    };
    button.addEventListener('pointerenter', event => {
      if (event.pointerType === 'mouse' && journeyHover.matches) pick();
    });
    button.addEventListener('focus', pick);
    button.addEventListener('click', pick);
    button.addEventListener('keydown', event => {
      const step = { ArrowLeft: -1, ArrowUp: -1, ArrowRight: 1, ArrowDown: 1 }[event.key];
      if (!step) return;
      event.preventDefault();
      destinationButtons[(index + step + destinationButtons.length) % destinationButtons.length].focus();
    });
  });

  if ('IntersectionObserver' in window && !motion.matches) {
    const desktopPointer = banner && matchMedia('(hover: hover) and (pointer: fine)').matches;
    // Reserve the expanded layout so revealing it never moves Gallery or the scroll position.
    story.setAttribute('data-journey-pending', '');
    foldObserver = new IntersectionObserver(entries => {
      if (entries.some(entry => entry.isIntersecting)) revealStory();
    }, { rootMargin: desktopPointer ? '0px 0px -100px 0px' : '0px' });
    if (banner && !desktopPointer) foldObserver.observe(banner);
    // Deep links and a fast swipe can skip the entire introductory banner.
    foldObserver.observe(story);

    const routeEntrance = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      routeEntrance.disconnect();
      replayJourney(650);
    });
    routeEntrance.observe(route);
  }

  motion.addEventListener('change', () => {
    if (!motion.matches) return;
    revealStory();
    stopTravel();
    detailAnimation?.cancel();
    showTrail(activeDestination);
  });
}

// Introduce each section once, without changing the native scrolling behaviour.
if ('IntersectionObserver' in window && !motion.matches) {
  const mobileEntrances = '.journey-banner-copy, .gallery-guests > h3, .contact-details';
  function countUp(element) {
    const total = Number(element.textContent);
    const duration = Number(element.dataset.count) || 1120;
    const start = performance.now();
    element.textContent = '0';
    let shown = 0;
    function render(time) {
      const progress = motion.matches ? 1 : Math.min(1, Math.max(0, time - start) / duration);
      const value = Math.round(total * (1 - (1 - progress) ** 3));
      if (value !== shown) {
        element.textContent = value;
        shown = value;
      }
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
      else target.classList.add(target.matches(mobileEntrances) ? 'mobile-arrived' : 'arrived');
    }
  }, { rootMargin: '0px 0px -20px 0px' });
  document.querySelectorAll('.reveal, [data-count], [data-journey-served], .signature-photo, .contact-intro:not(.hospitality-cta) > .wrap, .hospitality-cta, .section-heading, .offerings, .home-menu, .dhaba-live, .events-cater-grid, .food-catering-banner, .live-counter-selection').forEach(node => entrances.observe(node));
  document.querySelectorAll(mobileEntrances).forEach(node => entrances.observe(node));
}
