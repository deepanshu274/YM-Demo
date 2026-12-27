/**
 * YoungMark Global Advisory - Christmas Decorations
 *
 * 1. String lights under the navbar
 * 2. Santa's sleigh and reindeer flying behind the page content
 * 3. Spiral confetti ribbons down both sides
 *
 * Styles are in css/christmas.css. To remove the decorations, delete the
 * christmas.css and christmas.js tags from the pages.
 */
(function () {
  const RED = '#C8322B';
  const GOLD = '#E0A526';
  const GREEN = '#3F8F46';
  const ICE = '#6FB1CF';

  const FLIGHT_MS = 15000;       // time Santa takes to cross the screen
  const FIRST_FLIGHT_MS = 1500;  // wait before the first flight
  const FLIGHT_GAP_MS = 9000;    // wait between flights

  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  const header = document.querySelector('.site-header');

  /* ---------- 1. String lights ---------- */
  function initLights() {
    if (!header) return;
    const lights = document.createElement('div');
    lights.className = 'xmas-lights';
    lights.setAttribute('aria-hidden', 'true');
    header.appendChild(lights);

    const colors = [RED, GOLD, GREEN, ICE];
    const sag = 15;
    let drawnWidth = 0;

    function draw() {
      const width = header.clientWidth;
      if (width === drawnWidth) return;
      drawnWidth = width;

      const swags = Math.max(2, Math.round(width / 190));
      const span = width / swags;
      const perSwag = 5;
      let wire = 'M0 0';
      let bulbs = '';

      for (let s = 0; s < swags; s++) {
        wire += ` Q${(s + 0.5) * span} ${sag * 2} ${(s + 1) * span} 0`;
        for (let b = 0; b < perSwag; b++) {
          const t = (b + 0.5) / perSwag;
          const x = (s + t) * span;
          const y = 4 * sag * t * (1 - t);
          const tilt = (0.5 - t) * 24;
          const index = s * perSwag + b;
          const color = colors[index % colors.length];
          const delay = -((index * 0.8) % 3.2);
          bulbs += `<g transform="translate(${x.toFixed(1)} ${y.toFixed(1)}) rotate(${tilt.toFixed(1)})">
            <circle class="xmas-bulb-lit" style="animation-delay:${delay}s" cy="11" r="13" fill="${color}" fill-opacity="0.22"/>
            <path d="M0 4C5 7 5.5 12 0 19C-5.5 12 -5 7 0 4Z" fill="${color}"/>
            <path class="xmas-bulb-lit" style="animation-delay:${delay}s" d="M-1.6 8C-2.8 10 -2.4 12 -1 14" stroke="#fff" stroke-width="1.6" stroke-linecap="round" fill="none"/>
            <rect x="-2.6" y="-1" width="5.2" height="5.6" rx="1.2" fill="#24462A"/>
          </g>`;
        }
      }
      lights.innerHTML = `<svg width="${width}" height="46" viewBox="0 0 ${width} 46">
        <path d="${wire}" fill="none" stroke="#24462A" stroke-width="1.8"/>${bulbs}</svg>`;
    }

    draw();
    window.addEventListener('resize', draw, { passive: true });
  }

  /* ---------- 2. Santa's sleigh ---------- */
  function reindeerMarkup(x, y, isLeader, delay) {
    return `<g transform="translate(${x} ${y})"><g class="xmas-reindeer" style="animation-delay:${delay}s">
      <g fill="none" stroke-linecap="round" stroke-linejoin="round">
        <path d="M66 66L80 78L93 74M34 66L19 80L7 77" stroke="#5E3B20" stroke-width="5"/>
        <path d="M84 24C78 17 79 9 83 2M80 14L72 9M88 23C88 15 92 10 98 6M89 15L88 6" stroke="#8A6238" stroke-width="3"/>
      </g>
      <path d="M20 58C22 47 38 46 54 48C66 48 71 40 77 28L90 34C87 48 84 62 71 67C56 72 34 71 25 67C21 65 19 62 20 58Z" fill="#8B5A33"/>
      <path d="M34 68C46 71 60 71 70 67C64 63 44 63 34 68Z" fill="#C79B6D"/>
      <path d="M22 56C15 55 12 50 13 45C19 45 24 49 26 53Z" fill="#E9D3B4"/>
      <path d="M75 30C75 23 82 20 88 22C96 25 104 30 106 35C107 40 101 42 96 41C88 41 77 39 75 30Z" fill="#8B5A33"/>
      <path d="M78 25C71 25 67 21 66 17C72 16 78 19 81 23Z" fill="#6F4526"/>
      <circle cx="89" cy="29" r="1.8" fill="#22150B"/>
      <circle cx="105" cy="35" r="${isLeader ? 4.6 : 3}" fill="${isLeader ? '#E3261F' : '#2B1A0E'}"/>
      ${isLeader ? '<circle cx="105" cy="35" r="9" fill="#E3261F" opacity="0.22"/>' : ''}
      <path d="M72 38L86 45" stroke="${RED}" stroke-width="5" stroke-linecap="round"/>
      <circle cx="80" cy="46" r="3" fill="${GOLD}"/>
      <path d="M50 48C47 56 48 63 51 70" stroke="${RED}" stroke-width="4" fill="none"/>
      <g fill="none" stroke="#8B5A33" stroke-width="5.5" stroke-linecap="round" stroke-linejoin="round">
        <path d="M72 62L89 67L100 60M28 62L12 68L2 60"/>
      </g>
    </g></g>`;
  }

  const SLEIGH_SVG = `<svg viewBox="0 0 640 200" aria-hidden="true">
    <g fill="${GOLD}">
      <path d="M8 120l2.4 6 6 2.4-6 2.4-2.4 6-2.4-6-6-2.4 6-2.4z"/>
      <path d="M-22 150l1.8 4.4 4.4 1.8-4.4 1.8-1.8 4.4-1.8-4.4-4.4-1.8 4.4-1.8z"/>
      <circle cx="-8" cy="104" r="2.4"/><circle cx="-42" cy="134" r="2"/><circle cx="-60" cy="158" r="1.6"/>
    </g>
    <path d="M176 118C240 128 300 118 352 98S470 82 588 62" fill="none" stroke="#7A4A22" stroke-width="2"/>
    ${reindeerMarkup(214, 66, false, 0)}
    ${reindeerMarkup(314, 50, false, -0.45)}
    ${reindeerMarkup(414, 34, false, -0.9)}
    ${reindeerMarkup(514, 18, true, -1.35)}
    <!-- Sack and presents -->
    <path d="M34 122C18 96 28 66 52 58C48 52 50 47 56 46L70 48C74 50 73 55 70 58C92 68 98 96 88 122Z" fill="#7C5A34"/>
    <path d="M50 58C56 61 64 61 71 58" stroke="${GOLD}" stroke-width="4" stroke-linecap="round" fill="none"/>
    <!-- Santa -->
    <path d="M88 126C84 100 92 80 112 78C132 79 142 98 140 126Z" fill="${RED}"/>
    <path d="M87 113H141V121H87Z" fill="#23190F"/>
    <rect x="112" y="111.5" width="12" height="11" rx="2" fill="${GOLD}"/>
    <path d="M112 90C124 90 136 98 152 106" stroke="#A92822" stroke-width="13" stroke-linecap="round" fill="none"/>
    <path d="M149 99L144 111" stroke="#FFFDF8" stroke-width="7" stroke-linecap="round"/>
    <circle cx="157" cy="109" r="6.5" fill="#24462A"/>
    <circle cx="117" cy="62" r="14" fill="#F1C3A0"/>
    <path d="M103 62C102 82 110 94 124 93C136 90 137 76 131 67C126 72 118 71 114 66C111 62 106 60 103 62Z" fill="#FFFDF8" stroke="#DDD6C6" stroke-width="1"/>
    <circle cx="131" cy="62" r="3.6" fill="#E39A78"/>
    <circle cx="123" cy="57" r="1.8" fill="#22150B"/>
    <path d="M102 52C100 34 112 26 124 34C112 34 128 40 131 51Z" fill="${RED}"/>
    <path d="M106 34C96 32 86 38 82 48C90 46 98 46 104 50Z" fill="${RED}"/>
    <circle cx="82" cy="50" r="6" fill="#FFFDF8" stroke="#DDD6C6" stroke-width="1"/>
    <path d="M102 53C112 48 122 48 132 53" stroke="#FFFDF8" stroke-width="8" stroke-linecap="round" fill="none"/>
    <!-- Sleigh -->
    <path d="M14 92C10 80 -4 82 -2 94C0 104 10 106 14 118C18 148 36 156 62 156H142C168 156 182 140 184 114C186 104 178 100 172 106C162 118 150 120 138 120H58C36 120 22 112 14 92Z" fill="#B3261E"/>
    <path d="M14 92C22 112 36 120 58 120H138C150 120 162 118 172 106" fill="none" stroke="${GOLD}" stroke-width="5" stroke-linecap="round"/>
    <path d="M44 138C62 128 74 148 92 138S124 128 142 138" fill="none" stroke="${GOLD}" stroke-width="3" stroke-linecap="round"/>
    <path d="M56 156V172M136 156V172" stroke="#A97A1B" stroke-width="5"/>
    <path d="M18 172H168C188 172 198 160 194 148C191 141 182 143 184 150" fill="none" stroke="${GOLD}" stroke-width="5.5" stroke-linecap="round"/>
  </svg>`;

  // The section behind the upper part of the screen, so each flight is visible.
  function findSky() {
    const y = window.innerHeight * 0.35;
    const sections = Array.from(document.querySelectorAll('main > section'));
    return sections.find((s) => {
      const rect = s.getBoundingClientRect();
      return rect.top <= y && rect.bottom > y;
    }) || (sections.length ? null : document.querySelector('main'));
  }

  function initSanta() {
    const sky = document.createElement('div');
    sky.className = 'xmas-sky';
    sky.setAttribute('aria-hidden', 'true');
    const sleigh = document.createElement('div');
    sleigh.className = 'xmas-sleigh';
    sleigh.innerHTML = SLEIGH_SVG;
    sky.appendChild(sleigh);

    function land() {
      if (sky.parentNode) sky.parentNode.classList.remove('xmas-sky-host');
      sky.remove();
    }

    function place() {
      const host = findSky();
      if (!host) return false;
      host.classList.add('xmas-sky-host');
      host.appendChild(sky);
      const headerHeight = header ? header.offsetHeight : 0;
      const top = Math.max(0, -host.getBoundingClientRect().top) + headerHeight;
      sleigh.style.top = Math.round(top + window.innerHeight * 0.06) + 'px';
      return true;
    }

    function fly() {
      const introPlaying = document.body.classList.contains('intro-active');
      if (document.hidden || introPlaying || !place()) {
        setTimeout(fly, 1000);
        return;
      }
      const start = -sleigh.offsetWidth * 1.15;
      const end = sky.clientWidth + 20;
      const at = (part) => start + (end - start) * part;
      const flight = sleigh.animate([
        { transform: `translate(${at(0)}px, 70px) rotate(-3deg)` },
        { transform: `translate(${at(0.35)}px, 25px) rotate(-1deg)` },
        { transform: `translate(${at(0.7)}px, 30px) rotate(1deg)` },
        { transform: `translate(${at(1)}px, -20px) rotate(-4deg)` }
      ], { duration: FLIGHT_MS, fill: 'both' });
      flight.onfinish = () => {
        flight.cancel();
        land();
        setTimeout(fly, FLIGHT_GAP_MS);
      };
    }

    if (!sleigh.animate) return;
    if (reducedMotion.matches) {
      // No flight: park the sleigh in the opening section.
      if (place()) sleigh.style.transform = `translateX(${sky.clientWidth - sleigh.offsetWidth - 100}px)`;
      return;
    }
    setTimeout(fly, FIRST_FLIGHT_MS);
  }

  /* ---------- 3. Spiral confetti ---------- */
  function initConfetti() {
    const palette = [
      { front: '#D8433B', back: '#8E1F1A' },
      { front: '#EDB93F', back: '#A87614' },
      { front: '#4F9F56', back: '#24562B' }
    ];
    const strips = ['left', 'right'].map((side) => {
      const canvas = document.createElement('canvas');
      canvas.className = `xmas-confetti xmas-confetti-${side}`;
      canvas.setAttribute('aria-hidden', 'true');
      document.body.appendChild(canvas);
      return { side, canvas, ctx: canvas.getContext('2d'), ribbons: [], pieces: [] };
    });
    let width = 0;
    let height = 0;
    let frameId = 0;
    let lastTime = 0;
    let clock = 0;

    // A curled ribbon: a flat band wound round a vertical axis. The far half of
    // each turn is drawn first in the darker shade, then the near half over it.
    function drawSpiral(ctx, r, time) {
      const step = 2;
      const k = (Math.PI * 2) / r.pitch;
      [false, true].forEach((front) => {
        ctx.fillStyle = front ? r.color.front : r.color.back;
        ctx.beginPath();
        for (let y = 0; y < r.length; y += step) {
          const a = y * k - time * r.turn;
          if (Math.cos(a + (step * k) / 2) > 0 !== front) continue;
          const point = (py) => {
            const drift = Math.sin(time * 0.7 + r.phase + py * 0.006) * r.sway * (py / r.length);
            const taper = Math.min(1, (r.length - py) / (r.length * 0.25) + 0.25);
            return r.x + drift + Math.sin(py * k - time * r.turn) * r.radius * taper;
          };
          const x1 = point(y);
          const x2 = point(y + step);
          ctx.moveTo(x1, y);
          ctx.lineTo(x2, y + step + 0.4);
          ctx.lineTo(x2, y + step + r.band);
          ctx.lineTo(x1, y + r.band);
        }
        ctx.fill();
      });
    }

    function createPiece(index) {
      const color = palette[index % palette.length];
      return {
        x: Math.random() * width,
        y: Math.random() * height,
        fall: 24 + Math.random() * 26,
        angle: Math.random() * Math.PI * 2,
        spin: (Math.random() - 0.5) * 1.6,
        curl: {
          x: 0, length: 20, pitch: 9, band: 3.5, radius: 4, sway: 0,
          turn: 1.5, phase: Math.random() * 6, color
        }
      };
    }

    function resize() {
      const ratio = Math.min(window.devicePixelRatio || 1, 2);
      const newWidth = Math.round(Math.min(96, Math.max(26, window.innerWidth * 0.06)));
      const newHeight = window.innerHeight - (header ? header.offsetHeight : 0);
      const widthChanged = newWidth !== width;
      width = newWidth;
      height = newHeight;
      const isNarrow = width < 60;
      // Free margin beside the site's 1240px container (plus its 24px padding).
      const gutter = Math.max(0, (window.innerWidth - 1240) / 2) + 24;

      strips.forEach((strip) => {
        strip.canvas.width = width * ratio;
        strip.canvas.height = height * ratio;
        strip.canvas.style.width = width + 'px';
        strip.canvas.style.height = height + 'px';
        strip.ctx.setTransform(ratio, 0, 0, ratio, 0, 0);

        // Longest ribbon nearest the screen edge; phones get one per side.
        const layout = isNarrow
          ? [{ at: 0.3, length: 0.5 }]
          : [{ at: 0.18, length: 0.78 }, { at: 0.48, length: 0.52 }, { at: 0.78, length: 0.3 }];
        const isLeft = strip.side === 'left';
        strip.ribbons = layout.map((item, i) => ({
          overlapsContent: i > 0 && width * item.at + 12 > gutter,
          x: width * (isLeft ? item.at : 1 - item.at),
          length: height * item.length,
          pitch: isNarrow ? 22 : 32,
          band: isNarrow ? 8 : 12,
          radius: isNarrow ? 5 : Math.min(10, width * 0.11),
          sway: isNarrow ? 3 : 7,
          turn: 0.9 + i * 0.15,
          phase: i * 2 + (isLeft ? 0 : 1),
          color: palette[(i + (isLeft ? 0 : 1)) % palette.length]
        }));
        if (widthChanged) {
          strip.pieces = Array.from({ length: isNarrow ? 4 : 9 }, (_, i) => createPiece(i));
        }
      });
      draw();
    }

    function draw() {
      strips.forEach(({ ctx, ribbons, pieces }) => {
        ctx.clearRect(0, 0, width, height);
        ribbons.forEach((r) => {
          // Ribbons that would cover left-aligned text fade out below the hero.
          ctx.globalAlpha = r.overlapsContent ? 0.9 * Math.max(0, 1 - window.scrollY / 350) : 0.9;
          if (ctx.globalAlpha > 0) drawSpiral(ctx, r, clock);
        });
        ctx.globalAlpha = 0.9;
        pieces.forEach((p) => {
          ctx.save();
          ctx.translate(p.x, p.y);
          ctx.rotate(p.angle);
          ctx.translate(0, -p.curl.length / 2);
          drawSpiral(ctx, p.curl, clock);
          ctx.restore();
        });
      });
    }

    function tick(time) {
      const seconds = Math.min((time - lastTime) / 1000, 0.05);
      lastTime = time;
      clock += seconds;
      strips.forEach(({ pieces }) => pieces.forEach((p) => {
        p.y += p.fall * seconds;
        p.angle += p.spin * seconds;
        if (p.y > height + 20) {
          p.y = -20;
          p.x = Math.random() * width;
        }
      }));
      draw();
      frameId = requestAnimationFrame(tick);
    }

    function syncAnimation() {
      cancelAnimationFrame(frameId);
      if (document.hidden || reducedMotion.matches) return;
      lastTime = performance.now();
      frameId = requestAnimationFrame(tick);
    }

    resize();
    syncAnimation();
    window.addEventListener('resize', resize, { passive: true });
    window.addEventListener('scroll', () => {
      if (reducedMotion.matches) draw(); // otherwise tick() redraws every frame
    }, { passive: true });
    document.addEventListener('visibilitychange', syncAnimation);
    if (reducedMotion.addEventListener) reducedMotion.addEventListener('change', syncAnimation);
  }

  initLights();
  initSanta();
  initConfetti();
})();
