/**
 * YoungMark Global Advisory - Settling Snow
 *
 * Snow slowly piles up along the top edges of the site's cards, buttons, icons
 * and other shapes. Moving the cursor (or a finger) over it brushes it off, and
 * it builds up again. The piles are only painted: they never intercept clicks.
 * To remove the effect, delete the snow-piles.js <script> tag from the pages.
 */
(function () {
  const SETTINGS = {
    buildUpSeconds: 24,   // lower = snow piles up faster
    returnDelay: [2, 5],  // seconds before snow settles again on a brushed spot
    brush: 26,            // reach of the cursor, px
    fingerBrush: 36,
    maxClumps: 140        // loose snow in the air at once
  };
  const COLORS = {
    // The page is ivory and its cards are white, so light mode needs icy snow.
    light: { snow: '#E6F1F7', shade: '#AECBDA', edge: '#BCD3DF' },
    dark: { snow: '#F1F7FA', shade: '#AFC7D4', edge: 'rgba(255, 255, 255, 0)' }
  };
  const MARGIN = 220;     // extra canvas above and below the screen, px
  const MAX_PIXELS = 9e6;

  const root = document.documentElement;
  const header = document.querySelector('.site-header');
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  const seconds = () => performance.now() / 1000;
  const random = (min, max) => min + Math.random() * (max - min);
  const clamp = (value, min, max) => Math.min(max, Math.max(min, value));

  // With reduced motion the snow has already settled when the page opens.
  const startedAt = reducedMotion.matches ? -1000 : seconds();

  /* The page canvas is part of the document, so piles scroll with their shapes.
     The navbar is fixed and gets a small canvas of its own. */
  function createLayer(parent, zIndex) {
    const canvas = document.createElement('canvas');
    canvas.className = 'snow-canvas';
    canvas.setAttribute('aria-hidden', 'true');
    canvas.style.cssText = `position:absolute;top:0;left:0;pointer-events:none;z-index:${zIndex}`;
    parent.appendChild(canvas);
    return { canvas, ctx: canvas.getContext('2d'), top: 0, width: 0, height: 0, changed: true };
  }
  const page = createLayer(document.body, 940); // below Santa's fight (945)
  const bar = header && createLayer(header, 5);
  if (!page.ctx) return;

  const piles = new Map(); // element -> pile
  let clumps = [];

  /* ---------- Finding shapes ---------- */

  function isShape(element) {
    if (element.closest('.xmas-sky, .snow-canvas') || (element.closest('svg') && element.tagName !== 'svg')) return false;
    const width = element.offsetWidth || element.clientWidth;
    const height = element.offsetHeight || element.clientHeight;
    if (width < 24 || height < 24 || width > window.innerWidth * 0.97) return false;
    const style = getComputedStyle(element);
    if (style.pointerEvents === 'none' || parseFloat(style.borderTopLeftRadius) < 4) return false;
    const isFilled = !/^(transparent|rgba\(\d+, \d+, \d+, 0\))$/.test(style.backgroundColor) ||
      (style.backgroundImage !== 'none' && style.webkitBackgroundClip !== 'text');
    return isFilled || parseFloat(style.borderTopWidth) > 0;
  }

  function createPile(element) {
    const clips = [];
    for (let up = element.parentElement; up && up !== document.body; up = up.parentElement) {
      if (getComputedStyle(up).overflowX !== 'visible') clips.push(up);
    }
    return {
      element, clips, layer: header && header.contains(element) ? bar : page,
      seed: Math.random() * 100, near: false, shown: true, width: 0, height: 0, x: 0, y: 0,
      step: 4, surface: [], room: [], brushedAt: [], depth: [], paths: null
    };
  }

  const nearby = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      const pile = piles.get(entry.target);
      if (!pile) return;
      pile.near = entry.isIntersecting;
      pile.layer.changed = true;
    });
  }, { rootMargin: `${MARGIN}px 0px` });

  function findShapes() {
    piles.forEach((pile, element) => {
      if (element.isConnected) return;
      nearby.unobserve(element);
      piles.delete(element);
      pile.layer.changed = true;
    });
    document.querySelectorAll('header *, main *, footer *').forEach((element) => {
      if (piles.has(element) || !isShape(element)) return;
      // A shape just inside the top of another one would show its snow twice.
      const outer = element.parentElement.closest('[data-snow]');
      if (outer && Math.abs(outer.getBoundingClientRect().top - element.getBoundingClientRect().top) < 12) return;
      element.setAttribute('data-snow', '');
      piles.set(element, createPile(element));
      nearby.observe(element);
    });
  }

  /* ---------- Shaping a pile ---------- */

  // Where the top edge runs, and how much snow it can hold at each point.
  function measure(pile, width, height) {
    const style = getComputedStyle(pile.element);
    const radius = (value) => Math.min(value.endsWith('%') ? (parseFloat(value) / 100) * width : parseFloat(value) || 0, height / 2, width / 2);
    const left = radius(style.borderTopLeftRadius);
    const right = radius(style.borderTopRightRadius);
    const fullDepth = height < 40 ? 6 : height < 80 ? 9 : height < 150 ? 12 : 16;

    pile.width = width;
    pile.height = height;
    pile.step = width > 500 ? 6 : 4;
    const count = Math.ceil(width / pile.step) + 1;
    const old = pile.brushedAt;
    pile.surface = [];
    pile.room = [];
    pile.brushedAt = [];
    for (let i = 0; i < count; i++) {
      const x = Math.min(width, i * pile.step);
      let drop = 0;
      let flat = 1;
      const corner = x < left ? [left, left - x] : x > width - right ? [right, x - (width - right)] : null;
      if (corner && corner[0] > 0) {
        const rise = Math.sqrt(Math.max(0, corner[0] * corner[0] - corner[1] * corner[1]));
        drop = corner[0] - rise;
        flat = clamp((rise / corner[0] - 0.62) / 0.38, 0, 1); // snow slides off the steep part
      }
      const bumps = 0.78 + 0.13 * Math.sin(x * 0.043 + pile.seed) + 0.09 * Math.sin(x * 0.117 + pile.seed * 3);
      pile.surface.push(drop);
      pile.room.push(fullDepth * flat * bumps * Math.min(1, (Math.min(x, width - x) + 2) / 8));
      pile.brushedAt.push(old.length ? old[Math.min(old.length - 1, Math.round((i / count) * old.length))] : startedAt);
    }
  }

  function settle(pile, now) {
    let depth = pile.room.map((room, i) => {
      const age = Math.max(0, now - pile.brushedAt[i]);
      return room * (1 - Math.exp(-age / SETTINGS.buildUpSeconds));
    });
    // Loose snow has no sharp steps.
    for (let pass = 0; pass < 2; pass++) {
      depth = depth.map((d, i) => (d * 2 + (i ? depth[i - 1] : 0) + (depth[i + 1] || 0)) / 4);
    }
    pile.depth = depth;

    const { surface, step, width, seed } = pile;
    const snow = new Path2D();
    const shade = new Path2D();
    const edge = new Path2D();
    const at = (i) => Math.min(width, i * step);
    for (let from = 0; from < depth.length; from++) {
      if (depth[from] < 0.5) continue;
      let to = from;
      while (to + 1 < depth.length && depth[to + 1] >= 0.5) to++;
      if (to - from > 1) {
        const top = (i) => surface[i] - depth[i];
        // The snow hangs a little over the front of the shape.
        const lip = (i) => surface[i] + Math.min(3.5, depth[i] * 0.35) * (0.65 + 0.35 * Math.sin(at(i) * 0.09 + seed));
        [snow, shade, edge].forEach((path) => {
          path.moveTo(at(from), surface[from]);
          for (let i = from; i < to; i++) {
            path.quadraticCurveTo(at(i), top(i), (at(i) + at(i + 1)) / 2, (top(i) + top(i + 1)) / 2);
          }
          path.lineTo(at(to), surface[to]);
        });
        for (let i = to; i >= from; i--) {
          shade.lineTo(at(i), lip(i));
          snow.lineTo(at(i), lip(i) - Math.min(3, depth[i] * 0.34));
        }
        shade.closePath();
        snow.closePath();
      }
      from = to;
    }
    pile.paths = { snow, shade, edge };
    pile.layer.changed = true;
  }

  /* ---------- Painting ---------- */

  function resizeLayer(layer, width, height) {
    if (layer.width === width && layer.height === height) return;
    layer.width = width;
    layer.height = height;
    const ratio = Math.min(window.devicePixelRatio || 1, 2, Math.sqrt(MAX_PIXELS / (width * height)));
    layer.canvas.width = Math.round(width * ratio);
    layer.canvas.height = Math.round(height * ratio);
    layer.canvas.style.width = `${width}px`;
    layer.canvas.style.height = `${height}px`;
    layer.ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
    layer.changed = true;
  }

  // Keeps the page canvas around the visible part of the page, never beyond its end.
  function followScroll() {
    const last = document.querySelector('.site-footer') || document.querySelector('main');
    const pageHeight = Math.max(window.innerHeight, last ? last.getBoundingClientRect().bottom + window.scrollY : 0);
    const height = Math.min(window.innerHeight + MARGIN * 2, Math.floor(pageHeight));
    const ideal = clamp(window.scrollY - MARGIN, 0, Math.max(0, Math.floor(pageHeight) - height));
    resizeLayer(page, root.clientWidth, height);
    const isFar = Math.abs(ideal - page.top) > MARGIN * 0.6;
    if (isFar || page.top + height > pageHeight) {
      page.top = ideal;
      page.canvas.style.top = `${ideal}px`;
      page.changed = true;
    }
  }

  function paint(layer) {
    const colors = COLORS[root.getAttribute('data-theme') === 'dark' ? 'dark' : 'light'];
    const { ctx } = layer;
    ctx.clearRect(0, 0, layer.width, layer.height);
    ctx.lineWidth = 1;
    piles.forEach((pile) => {
      if (pile.layer !== layer || !pile.near || !pile.shown || !pile.paths) return;
      ctx.save();
      if (pile.clips.length) {
        // Cards that have slid out of a carousel take their snow with them.
        let left = 0;
        let right = layer.width;
        pile.clips.forEach((clip) => {
          const rect = clip.getBoundingClientRect();
          left = Math.max(left, rect.left);
          right = Math.min(right, rect.right);
        });
        ctx.beginPath();
        ctx.rect(left, 0, Math.max(0, right - left), layer.height);
        ctx.clip();
      }
      ctx.translate(pile.x, pile.y - layer.top);
      ctx.fillStyle = colors.shade;
      ctx.fill(pile.paths.shade);
      ctx.fillStyle = colors.snow;
      ctx.fill(pile.paths.snow);
      ctx.strokeStyle = colors.edge;
      ctx.stroke(pile.paths.edge);
      ctx.restore();
    });
    if (layer !== page) return;
    ctx.fillStyle = colors.snow;
    ctx.strokeStyle = colors.edge;
    clumps.forEach((clump) => {
      ctx.globalAlpha = clamp(clump.life * 2.5, 0, 1);
      ctx.beginPath();
      ctx.arc(clump.x, clump.y - layer.top, clump.size, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
    });
    ctx.globalAlpha = 1;
  }

  let lastFrame = seconds();
  let lastSettle = -Infinity;

  function frame() {
    const now = seconds();
    const passed = Math.min(now - lastFrame, 0.05);
    lastFrame = now;
    followScroll();
    if (bar) resizeLayer(bar, header.clientWidth, header.clientHeight);
    const barRect = bar && header.getBoundingClientRect();
    const isSettling = now - lastSettle > 0.3;
    if (isSettling) lastSettle = now;

    piles.forEach((pile) => {
      if (!pile.near) return;
      const rect = pile.element.getBoundingClientRect();
      const x = pile.layer === page ? rect.left + window.scrollX : rect.left - barRect.left;
      const y = pile.layer === page ? rect.top + window.scrollY : rect.top - barRect.top;
      if (Math.abs(x - pile.x) > 0.3 || Math.abs(y - pile.y) > 0.3) {
        pile.x = x;
        pile.y = y;
        pile.layer.changed = true;
      }
      if (isSettling && pile.element.checkVisibility) {
        const shown = pile.element.checkVisibility({ checkOpacity: true, checkVisibilityCSS: true });
        if (shown !== pile.shown) pile.layer.changed = true;
        pile.shown = shown;
      }
      const isResized = Math.abs(rect.width - pile.width) > 1.5 || Math.abs(rect.height - pile.height) > 1.5;
      if (isResized && rect.width) measure(pile, rect.width, rect.height);
      if (pile.width && (isSettling || isResized || pile.brushed)) settle(pile, now);
      pile.brushed = false;
    });

    if (clumps.length) {
      clumps.forEach((clump) => {
        clump.vy += 620 * passed;
        clump.x += clump.vx * passed;
        clump.y += clump.vy * passed;
        clump.life -= passed;
      });
      clumps = clumps.filter((clump) => clump.life > 0);
      page.changed = true;
    }

    [page, bar].forEach((layer) => {
      if (!layer || !layer.changed) return;
      layer.changed = false;
      paint(layer);
    });
    if (!document.hidden) requestAnimationFrame(frame);
  }

  /* ---------- Brushing snow off ---------- */

  function brushAt(x, y, reach, push) {
    const now = seconds();
    piles.forEach((pile) => {
      if (!pile.near || !pile.shown || !pile.depth.length) return;
      const isPage = pile.layer === page;
      const left = pile.x - (isPage ? window.scrollX : 0);
      const top = pile.y - (isPage ? window.scrollY : 0);
      if (x < left - reach || x > left + pile.width + reach || y < top - reach - 16 || y > top + reach + pile.height / 2) return;
      const from = Math.max(0, Math.floor((x - reach - left) / pile.step));
      const to = Math.min(pile.depth.length - 1, Math.ceil((x + reach - left) / pile.step));
      for (let i = from; i <= to; i++) {
        const dx = left + i * pile.step - x;
        const dy = top + pile.surface[i] - pile.depth[i] / 2 - y;
        if (dx * dx + dy * dy > reach * reach || pile.brushedAt[i] > now) continue;
        if (pile.depth[i] > 1.5 && Math.random() < 0.55 && clumps.length < SETTINGS.maxClumps && !reducedMotion.matches) {
          clumps.push({
            x: left + i * pile.step + window.scrollX, y: top + pile.surface[i] - pile.depth[i] / 2 + window.scrollY,
            vx: clamp(push * 5, -150, 150) + random(-35, 35), vy: random(-120, -20),
            size: random(1.2, 1.6 + pile.depth[i] * 0.2), life: random(0.5, 1)
          });
        }
        pile.brushedAt[i] = now + random(...SETTINGS.returnDelay);
        pile.brushed = true;
      }
    });
  }

  // Fills in the path between two events, so a quick sweep leaves no gaps.
  let last = null;
  function brushTo(x, y, reach) {
    const steps = last ? Math.min(30, Math.ceil(Math.hypot(x - last.x, y - last.y) / (reach * 0.7))) : 1;
    for (let i = 1; i <= steps; i++) {
      const t = i / steps;
      brushAt(last ? last.x + (x - last.x) * t : x, last ? last.y + (y - last.y) * t : y, reach, last ? x - last.x : 0);
    }
    last = { x, y };
  }

  window.addEventListener('pointermove', (event) => {
    if (event.pointerType !== 'touch') brushTo(event.clientX, event.clientY, SETTINGS.brush);
  }, { passive: true });
  document.addEventListener('pointerleave', () => { last = null; });
  ['touchstart', 'touchmove'].forEach((type) => window.addEventListener(type, (event) => {
    if (type === 'touchstart') last = null;
    const touch = event.touches[0];
    brushTo(touch.clientX, touch.clientY, SETTINGS.fingerBrush);
  }, { passive: true }));

  /* ---------- Start ---------- */

  let searchTimer = 0;
  const searchSoon = () => {
    clearTimeout(searchTimer);
    searchTimer = setTimeout(findShapes, 300);
  };
  const contentChanges = new MutationObserver(searchSoon);
  document.querySelectorAll('main, footer').forEach((area) => contentChanges.observe(area, { childList: true, subtree: true }));
  window.addEventListener('load', searchSoon);
  window.addEventListener('resize', searchSoon, { passive: true });
  document.addEventListener('ym:themechange', () => {
    page.changed = true;
    if (bar) bar.changed = true;
  });
  document.addEventListener('visibilitychange', () => {
    if (!document.hidden) requestAnimationFrame(frame);
  });

  findShapes();
  requestAnimationFrame(frame);
})();
