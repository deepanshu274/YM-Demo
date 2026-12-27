/**
 * YoungMark Global Advisory - Opening Logo Animation (home page)
 *
 * The YM mark zooms in from the distance as two solid 3D pieces that lock
 * together, the company name rises in, and the finished logo then glides into
 * the header while the page appears behind it.
 *
 * Loaded as the first thing in <body>, so the logo is what a visitor sees
 * first. It plays once per visit; add ?intro=1 to the address to replay it.
 * A click, key press or scroll skips it. Visitors whose device asks for
 * reduced motion get a short fade instead. Styles are in css/intro.css.
 */
(function () {
  const PLAYED_KEY = 'ym_intro_played';
  const DEPTH_LAYERS = 20;      // slices that make up the solid sides
  const HOLD_MS = 350;          // pause on the finished logo
  const DOCK_MS = 950;          // flight into the header
  const REVEAL_DELAY_MS = 380;  // the page starts to appear during the flight
  const REVEAL_MS = 850;
  const SKIP_MS = 260;
  const GIVE_UP_MS = 9000;      // never keep a visitor from the page

  // Logo artwork, drawn on the same 381 x 222 canvas as assets/Logo.png.
  // A box is [x, y, width, height].
  const ART_BOX = [0, 0, 381, 222];
  const PIECES = [
    { name: 'y', box: [117, 8, 63, 111], path: 'M118 9H138.3L174 55 162.7 67.2ZM163 73 178.8 59V118H163Z' },
    { name: 'm', box: [191, 8, 67, 111], path: 'M243.5 9H257V118H240.5V38L202.3 82 192 70.3Z' }
  ];
  // YOUNGMARK, one entry per letter: x, width, outline
  const LETTERS = [
    [7, 31, 'M19.9 180V168.9L21.1 172.1L8.9 152H14.5L24.2 168.2H21.1L31 152H36.1L23.9 172.1L25.1 168.9V180Z'],
    [46, 33, 'M62.5 180.4Q59.3 180.4 56.5 179.3Q53.7 178.2 51.7 176.3Q49.7 174.4 48.5 171.7Q47.4 169.1 47.4 166Q47.4 162.9 48.5 160.3Q49.7 157.6 51.7 155.7Q53.7 153.8 56.5 152.7Q59.3 151.6 62.5 151.6Q65.8 151.6 68.5 152.7Q71.3 153.8 73.3 155.7Q75.3 157.6 76.5 160.3Q77.6 162.9 77.6 166Q77.6 169.1 76.5 171.8Q75.3 174.4 73.3 176.3Q71.3 178.2 68.5 179.3Q65.8 180.4 62.5 180.4ZM62.5 175.8Q64.6 175.8 66.4 175.1Q68.2 174.4 69.5 173.1Q70.9 171.7 71.6 169.9Q72.3 168.2 72.3 166Q72.3 163.8 71.6 162.1Q70.9 160.3 69.5 158.9Q68.2 157.6 66.4 156.9Q64.6 156.2 62.5 156.2Q60.4 156.2 58.6 156.9Q56.8 157.6 55.5 158.9Q54.1 160.3 53.4 162.1Q52.7 163.8 52.7 166Q52.7 168.1 53.4 169.9Q54.1 171.7 55.5 173.1Q56.8 174.4 58.6 175.1Q60.4 175.8 62.5 175.8Z'],
    [92, 28, 'M106 180.4Q100.3 180.4 97 177.2Q93.7 173.9 93.7 167.8V152H98.9V167.6Q98.9 171.9 100.8 173.9Q102.7 175.8 106.1 175.8Q109.5 175.8 111.3 173.9Q113.1 171.9 113.1 167.6V152H118.3V167.8Q118.3 173.9 115 177.2Q111.7 180.4 106 180.4Z'],
    [134, 29, 'M136.1 180V152H140.3L157.9 173.6H155.8V152H160.9V180H156.7L139.1 158.4H141.2V180Z'],
    [175, 31, 'M192.4 180.4Q189.1 180.4 186.4 179.3Q183.6 178.3 181.6 176.3Q179.5 174.4 178.4 171.8Q177.3 169.1 177.3 166Q177.3 162.9 178.4 160.2Q179.5 157.6 181.6 155.7Q183.7 153.7 186.4 152.7Q189.2 151.6 192.5 151.6Q196 151.6 198.9 152.8Q201.7 153.9 203.7 156.2L200.4 159.4Q198.8 157.7 196.9 156.9Q195 156.2 192.7 156.2Q190.5 156.2 188.6 156.9Q186.7 157.6 185.4 158.9Q184 160.2 183.3 162Q182.5 163.8 182.5 166Q182.5 168.1 183.3 169.9Q184 171.7 185.4 173.1Q186.7 174.4 188.6 175.1Q190.4 175.8 192.7 175.8Q194.7 175.8 196.7 175.2Q198.6 174.5 200.4 173L203.3 176.8Q201.1 178.6 198.2 179.5Q195.3 180.4 192.4 180.4ZM203.3 176.8 198.4 176.2V165.7H203.3Z'],
    [219, 33, 'M220.2 180V152H224.5L236.7 172.4H234.5L246.5 152H250.8L250.8 180H245.9L245.9 159.7H246.9L236.7 176.8H234.3L223.9 159.7H225.1V180Z'],
    [263, 33, 'M264.3 180 276.9 152H282L294.7 180H289.2L278.4 154.8H280.5L269.7 180ZM270.1 173.5 271.5 169.4H286.6L288 173.5Z'],
    [307, 27, 'M308.5 180V152H320Q325.6 152 328.8 154.6Q332 157.3 332 162Q332 165 330.5 167.3Q329.1 169.5 326.4 170.7Q323.8 171.8 320.1 171.8H311.4L313.7 169.5V180ZM326.9 180 319.8 169.8H325.3L332.5 180ZM313.7 170 311.4 167.6H319.8Q323.3 167.6 325 166.1Q326.7 164.6 326.7 162Q326.7 159.3 325 157.8Q323.3 156.4 319.8 156.4H311.4L313.7 153.8Z'],
    [347, 28, 'M352.8 173.4 352.6 167.2 367.2 152H373.1L360.9 165L358 168.1ZM348.2 180V152H353.4V180ZM367.7 180 357 167.2 360.4 163.4 373.8 180Z']
  ];
  const TAGLINE = 'M57.1 214.1Q55.5 214.1 54.1 213.6Q52.8 213.1 51.8 212.1Q50.8 211.1 50.2 209.8Q49.7 208.5 49.7 207Q49.7 205.5 50.2 204.2Q50.8 202.9 51.8 201.9Q52.8 200.9 54.2 200.4Q55.5 199.9 57.1 199.9Q58.7 199.9 60 200.4Q61.4 200.9 62.3 201.9L61.4 202.8Q60.5 202 59.4 201.6Q58.4 201.2 57.2 201.2Q55.9 201.2 54.8 201.6Q53.7 202.1 52.9 202.8Q52.1 203.6 51.6 204.7Q51.2 205.7 51.2 207Q51.2 208.2 51.6 209.3Q52.1 210.4 52.9 211.2Q53.7 211.9 54.8 212.4Q55.9 212.8 57.1 212.8Q58.3 212.8 59.4 212.4Q60.5 212.1 61.4 211.2L62.2 212.3Q61.2 213.2 59.9 213.7Q58.5 214.1 57.1 214.1ZM62.2 212.3 60.8 212.2V207H62.2ZM71.3 214V200H72.8V212.7H80.7V214ZM95.5 214.1Q93.9 214.1 92.6 213.6Q91.2 213.1 90.2 212.1Q89.2 211.1 88.7 209.8Q88.2 208.5 88.2 207Q88.2 205.5 88.7 204.2Q89.2 202.9 90.2 201.9Q91.2 200.9 92.6 200.4Q93.9 199.9 95.5 199.9Q97.1 199.9 98.4 200.4Q99.8 200.9 100.8 201.9Q101.8 202.9 102.3 204.2Q102.8 205.5 102.8 207Q102.8 208.5 102.3 209.8Q101.8 211.1 100.8 212.1Q99.8 213.1 98.4 213.6Q97.1 214.1 95.5 214.1ZM95.5 212.8Q96.8 212.8 97.8 212.4Q98.9 211.9 99.7 211.2Q100.5 210.4 100.9 209.3Q101.4 208.3 101.4 207Q101.4 205.7 100.9 204.7Q100.5 203.6 99.7 202.8Q98.9 202.1 97.8 201.6Q96.8 201.2 95.5 201.2Q94.2 201.2 93.2 201.6Q92.1 202.1 91.3 202.8Q90.5 203.6 90.1 204.7Q89.6 205.7 89.6 207Q89.6 208.2 90.1 209.3Q90.5 210.4 91.3 211.2Q92.1 211.9 93.2 212.4Q94.2 212.8 95.5 212.8ZM111.7 214V200H117.7Q120 200 121.3 200.9Q122.6 201.9 122.6 203.6Q122.6 204.7 122.1 205.5Q121.6 206.3 120.6 206.7Q119.7 207.1 118.7 207.1L119 206.6Q120.3 206.6 121.3 207Q122.3 207.4 122.8 208.2Q123.4 209.1 123.4 210.3Q123.4 212 122 213Q120.7 214 118.1 214ZM113.1 212.8H118.1Q119.9 212.8 120.9 212.2Q121.9 211.5 121.9 210.1Q121.9 208.8 120.9 208.2Q119.9 207.5 118.1 207.5H113V206.3H117.6Q119.3 206.3 120.2 205.7Q121.1 205 121.1 203.8Q121.1 202.5 120.2 201.8Q119.3 201.2 117.6 201.2H113.1ZM130.9 214 137.3 200H138.7L145.1 214H143.6L137.7 200.9H138.3L132.4 214ZM133.4 210.3 133.8 209.1H142L142.4 210.3ZM152.8 214V200H154.3V212.7H162.2V214ZM183.4 214 189.8 200H191.2L197.6 214H196.1L190.2 200.9H190.8L184.9 214ZM185.9 210.3 186.3 209.1H194.5L194.9 210.3ZM205.4 214V200H211.1Q213.3 200 215 200.9Q216.7 201.8 217.7 203.4Q218.6 204.9 218.6 207Q218.6 209.1 217.7 210.6Q216.7 212.2 215 213.1Q213.3 214 211.1 214ZM206.9 212.7H211Q212.9 212.7 214.2 212Q215.6 211.3 216.4 210Q217.1 208.7 217.1 207Q217.1 205.3 216.4 204Q215.6 202.7 214.2 202Q212.9 201.3 211 201.3H206.9ZM231.8 214 225.6 200H227.2L233 213.2H232.1L237.9 200H239.4L233.2 214ZM248.3 214V200H249.7V214ZM265 214.1Q263.4 214.1 262 213.6Q260.6 213.1 259.8 212.3L260.4 211.2Q261.1 211.9 262.4 212.4Q263.6 212.9 265 212.9Q266.3 212.9 267.1 212.5Q268 212.2 268.4 211.6Q268.8 211.1 268.8 210.4Q268.8 209.6 268.3 209.1Q267.8 208.6 267.1 208.3Q266.3 208 265.4 207.8Q264.5 207.6 263.5 207.3Q262.6 207.1 261.8 206.6Q261.1 206.2 260.6 205.5Q260.1 204.8 260.1 203.7Q260.1 202.7 260.7 201.8Q261.2 200.9 262.4 200.4Q263.5 199.9 265.3 199.9Q266.5 199.9 267.6 200.2Q268.8 200.5 269.6 201.1L269.1 202.3Q268.2 201.7 267.2 201.4Q266.2 201.1 265.3 201.1Q264 201.1 263.2 201.5Q262.4 201.8 262 202.4Q261.6 203 261.6 203.7Q261.6 204.5 262.1 205Q262.5 205.5 263.3 205.8Q264.1 206.1 265 206.3Q265.9 206.5 266.8 206.8Q267.7 207 268.5 207.4Q269.3 207.8 269.7 208.5Q270.2 209.2 270.2 210.3Q270.2 211.3 269.7 212.2Q269.1 213.1 267.9 213.6Q266.8 214.1 265 214.1ZM286 214.1Q284.4 214.1 283.1 213.6Q281.7 213.1 280.7 212.1Q279.7 211.1 279.2 209.8Q278.6 208.5 278.6 207Q278.6 205.5 279.2 204.2Q279.7 202.9 280.7 201.9Q281.7 200.9 283.1 200.4Q284.4 199.9 286 199.9Q287.6 199.9 288.9 200.4Q290.3 200.9 291.3 201.9Q292.2 202.9 292.8 204.2Q293.3 205.5 293.3 207Q293.3 208.5 292.8 209.8Q292.2 211.1 291.3 212.1Q290.3 213.1 288.9 213.6Q287.6 214.1 286 214.1ZM286 212.8Q287.3 212.8 288.3 212.4Q289.4 211.9 290.2 211.2Q291 210.4 291.4 209.3Q291.9 208.3 291.9 207Q291.9 205.7 291.4 204.7Q291 203.6 290.2 202.8Q289.4 202.1 288.3 201.6Q287.3 201.2 286 201.2Q284.7 201.2 283.7 201.6Q282.6 202.1 281.8 202.8Q281 203.6 280.6 204.7Q280.1 205.7 280.1 207Q280.1 208.2 280.6 209.3Q281 210.4 281.8 211.2Q282.6 211.9 283.7 212.4Q284.7 212.8 286 212.8ZM302.4 214V200H307.7Q310.3 200 311.8 201.3Q313.4 202.5 313.4 204.8Q313.4 206.3 312.7 207.3Q312 208.4 310.7 209Q309.4 209.6 307.7 209.6H303.2L303.9 208.9V214ZM312 214 308.4 208.9H310L313.6 214ZM303.9 209 303.2 208.3H307.6Q309.7 208.3 310.8 207.4Q311.9 206.5 311.9 204.8Q311.9 203.1 310.8 202.2Q309.7 201.3 307.6 201.3H303.2L303.9 200.6ZM326.3 214V208.8L326.6 209.7L320.7 200H322.3L327.5 208.5H326.6L331.9 200H333.3L327.4 209.7L327.7 208.8V214Z';

  const root = document.documentElement;

  function alreadyPlayed() {
    if (window.location.search.includes('intro=1')) return false;
    try {
      return sessionStorage.getItem(PLAYED_KEY) === 'true';
    } catch (e) {
      return false; // storage blocked: play it
    }
  }

  if (alreadyPlayed()) return;

  const place = (box) =>
    `left:${box[0] / ART_BOX[2] * 100}%;top:${box[1] / ART_BOX[3] * 100}%;` +
    `width:${box[2] / ART_BOX[2] * 100}%;height:${box[3] / ART_BOX[3] * 100}%`;

  const drawing = (className, box, body, style) =>
    `<svg class="${className}" viewBox="${box.join(' ')}" style="${style || ''}">${body}</svg>`;

  function pieceMarkup({ name, box, path }) {
    let sides = '';
    for (let i = DEPTH_LAYERS; i >= 1; i--) {
      sides += drawing('intro-side', box, `<path d="${path}"/>`, `--i:${i}`);
    }
    const face = `
      <defs>
        <linearGradient id="intro-face-${name}" x1="0" y1="0" x2="0.4" y2="1">
          <stop offset="0" class="intro-face-light"/><stop offset="1" class="intro-face-deep"/>
        </linearGradient>
        <linearGradient id="intro-shine-${name}">
          <stop offset="0" stop-color="#fff" stop-opacity="0"/>
          <stop offset="0.5" stop-color="#fff" stop-opacity="0.75"/>
          <stop offset="1" stop-color="#fff" stop-opacity="0"/>
        </linearGradient>
        <clipPath id="intro-clip-${name}"><path d="${path}"/></clipPath>
      </defs>
      <path d="${path}" fill="url(#intro-face-${name})"/>
      <g clip-path="url(#intro-clip-${name})">
        <g class="intro-shine"><rect x="60" y="-20" width="46" height="170" transform="skewX(-20)" fill="url(#intro-shine-${name})"/></g>
      </g>`;
    return `<div class="intro-piece intro-piece-${name}" style="${place(box)}">${sides}${drawing('intro-face', box, face)}</div>`;
  }

  const letterMarkup = ([x, width, path], n) => {
    const box = [x, 148, width, 36];
    return drawing('intro-letter', box, `<path d="${path}"/>`, `${place(box)};--n:${n}`);
  };

  const overlay = document.createElement('div');
  overlay.className = 'intro-overlay';
  overlay.setAttribute('aria-hidden', 'true');
  // The image is shown instead of the 3D artwork only when the content editor
  // sets a different logo (js/site-content.js fills in its address).
  overlay.innerHTML = `
    <div class="intro-curtain"><div class="intro-glow"></div></div>
    <div class="intro-dock">
      <div class="intro-scene">
        <img class="intro-custom-logo" id="intro-logo-img" src="assets/Logo.png" alt="">
        <div class="intro-rig">
          ${PIECES.map(pieceMarkup).join('')}
          ${LETTERS.map(letterMarkup).join('')}
          ${drawing('intro-tagline', ART_BOX, `<path d="${TAGLINE}"/>`)}
        </div>
      </div>
    </div>`;
  document.body.prepend(overlay);
  root.classList.add('intro-playing');

  const curtain = overlay.querySelector('.intro-curtain');
  const dock = overlay.querySelector('.intro-dock');
  const tagline = overlay.querySelector('.intro-tagline');
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const wait = (ms) => new Promise((resolve) => setTimeout(resolve, ms));
  let finished = false;

  function finish() {
    if (finished) return;
    finished = true;
    clearTimeout(giveUpTimer);
    SKIP_EVENTS.forEach((type) => window.removeEventListener(type, skip));
    overlay.remove();
    root.classList.remove('intro-playing', 'intro-revealing');
    try {
      sessionStorage.setItem(PLAYED_KEY, 'true');
    } catch (e) {
      /* storage blocked: it plays again on the next visit to the page */
    }
  }

  function fadeOut(ms) {
    root.classList.add('intro-revealing');
    overlay.style.pointerEvents = 'none';
    overlay.animate([{ opacity: 1 }, { opacity: 0 }], { duration: ms, easing: 'ease', fill: 'forwards' })
      .finished.then(finish, finish);
  }

  const SKIP_EVENTS = ['pointerdown', 'keydown', 'wheel', 'touchmove'];
  let skipped = false;
  function skip() {
    if (skipped) return;
    skipped = true;
    fadeOut(SKIP_MS);
  }
  SKIP_EVENTS.forEach((type) => window.addEventListener(type, skip, { passive: true }));

  const giveUpTimer = setTimeout(finish, GIVE_UP_MS);

  function flyToHeader() {
    const target = document.querySelector('#brand-home-link .brand-logo-img');
    const to = target && target.getBoundingClientRect();
    if (!to || !to.width || !to.height) {
      fadeOut(REVEAL_MS);
      return;
    }
    const from = dock.getBoundingClientRect();
    const dx = to.left + to.width / 2 - (from.left + from.width / 2);
    const dy = to.top + to.height / 2 - (from.top + from.height / 2);
    const scale = to.height / from.height;

    overlay.classList.add('is-docking');
    overlay.style.pointerEvents = 'none';
    dock.animate(
      [{ transform: 'none' }, { transform: `translate(${dx}px, ${dy}px) scale(${scale})` }],
      { duration: DOCK_MS, easing: 'cubic-bezier(0.65, 0, 0.2, 1)', fill: 'forwards' }
    );
    curtain.animate(
      [{ opacity: 1 }, { opacity: 0 }],
      { duration: REVEAL_MS, delay: REVEAL_DELAY_MS, easing: 'ease-in-out', fill: 'forwards' }
    ).finished.then(finish, finish);
    setTimeout(() => root.classList.add('intro-revealing'), REVEAL_DELAY_MS);
  }

  // The tagline is the last part to arrive.
  const logoComplete = new Promise((resolve) => {
    tagline.addEventListener('animationend', resolve, { once: true });
  });
  const pageReady = new Promise((resolve) => {
    document.addEventListener('DOMContentLoaded', resolve, { once: true });
  });

  Promise.all([logoComplete, pageReady])
    .then(() => wait(HOLD_MS))
    .then(() => {
      if (skipped || finished) return;
      if (reducedMotion) fadeOut(REVEAL_MS);
      else flyToHeader();
    });
})();
