/**
 * YoungMark Global Advisory - Winter Snow Effect
 *
 * Draws falling snow on a fixed canvas above the page content and below the
 * navbar. It never intercepts clicks. To remove the effect, delete the
 * snow.js <script> tag from the pages.
 */
(function () {
  const SETTINGS = {
    areaPerFlake: 13000,  // lower = more snow (px² of screen per flake)
    minFlakes: 28,
    maxFlakes: 130,
    crystalShare: 0.3,    // share of flakes drawn as six-armed crystals
    goldShare: 0.12,      // share of crystals tinted festive gold
    zIndex: 950           // above content (max 900), below the navbar (1000)
  };

  // The page is ivory, so pure white snow would be invisible: use frosty tints.
  const LIGHT_FROST = ['#8FB3C4', '#A3C1CE', '#9DB8AE'];
  const LIGHT_GOLD = '#C8962E';
  // In dark mode the snow can be near white.
  const DARK_FROST = ['#E6F0F5', '#D3E4EC', '#DDEBE2'];
  const DARK_GOLD = '#E3BC66';
  const SPRITE_SIZE = 64;

  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  const canvas = document.createElement('canvas');
  const ctx = canvas.getContext('2d');
  if (!ctx) return;

  canvas.className = 'snow-canvas';
  canvas.setAttribute('aria-hidden', 'true');
  canvas.style.cssText =
    'position:fixed;top:0;left:0;width:100%;height:100%;pointer-events:none;z-index:' + SETTINGS.zIndex;

  let width = 0;
  let height = 0;
  let flakes = [];
  let frameId = 0;
  let lastTime = 0;

  function createSprite(draw) {
    const sprite = document.createElement('canvas');
    sprite.width = sprite.height = SPRITE_SIZE;
    const sctx = sprite.getContext('2d');
    sctx.translate(SPRITE_SIZE / 2, SPRITE_SIZE / 2);
    draw(sctx, SPRITE_SIZE / 2);
    return sprite;
  }

  function createSoftFlake(color) {
    return createSprite((c, r) => {
      const gradient = c.createRadialGradient(0, 0, 0, 0, 0, r);
      gradient.addColorStop(0, color);
      gradient.addColorStop(0.45, color);
      gradient.addColorStop(1, color + '00');
      c.fillStyle = gradient;
      c.fillRect(-r, -r, r * 2, r * 2);
    });
  }

  function createCrystal(color) {
    return createSprite((c, r) => {
      const arm = r * 0.88;
      c.strokeStyle = color;
      c.lineWidth = 4;
      c.lineCap = 'round';
      for (let i = 0; i < 6; i++) {
        c.beginPath();
        c.moveTo(0, 0);
        c.lineTo(0, -arm);
        [0.45, 0.72].forEach((at) => {
          const branch = arm * (1 - at) * 0.62;
          c.moveTo(-branch, -arm * at - branch);
          c.lineTo(0, -arm * at);
          c.lineTo(branch, -arm * at - branch);
        });
        c.stroke();
        c.rotate(Math.PI / 3);
      }
    });
  }

  function createSprites(frost, gold) {
    return {
      soft: frost.map(createSoftFlake),
      crystal: frost.map(createCrystal),
      gold: [createCrystal(gold)]
    };
  }

  const lightSprites = createSprites(LIGHT_FROST, LIGHT_GOLD);
  const darkSprites = createSprites(DARK_FROST, DARK_GOLD);

  const random = (min, max) => min + Math.random() * (max - min);

  function createFlake() {
    const isCrystal = Math.random() < SETTINGS.crystalShare;
    const isGold = isCrystal && Math.random() < SETTINGS.goldShare;
    const depth = Math.random(); // 0 = far (small, slow, faint), 1 = near
    return {
      kind: isGold ? 'gold' : isCrystal ? 'crystal' : 'soft',
      tint: Math.floor(Math.random() * LIGHT_FROST.length),
      size: isCrystal ? 11 + depth * 13 : 4 + depth * 7,
      alpha: 0.4 + depth * 0.4,
      x: Math.random() * width,
      y: Math.random() * height,
      fall: 22 + depth * 42,          // px per second
      sway: random(8, 26),            // px
      swaySpeed: random(0.4, 1.1),    // radians per second
      phase: random(0, Math.PI * 2),
      angle: random(0, Math.PI * 2),
      spin: isCrystal ? random(-0.5, 0.5) : 0
    };
  }

  function resize() {
    const oldWidth = width;
    const oldHeight = height;
    width = window.innerWidth;
    height = window.innerHeight;

    const ratio = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = Math.round(width * ratio);
    canvas.height = Math.round(height * ratio);
    ctx.setTransform(ratio, 0, 0, ratio, 0, 0);

    // Spread existing flakes over the new size, then add or drop the difference.
    if (oldWidth && oldHeight) {
      flakes.forEach((f) => {
        f.x *= width / oldWidth;
        f.y *= height / oldHeight;
      });
    }
    const target = Math.round(Math.min(SETTINGS.maxFlakes,
      Math.max(SETTINGS.minFlakes, (width * height) / SETTINGS.areaPerFlake)));
    flakes.length = Math.min(flakes.length, target);
    while (flakes.length < target) flakes.push(createFlake());

    draw();
  }

  function update(seconds) {
    flakes.forEach((f) => {
      f.y += f.fall * seconds;
      f.phase += f.swaySpeed * seconds;
      f.angle += f.spin * seconds;
      if (f.y > height + f.size) {
        f.y = -f.size;
        f.x = Math.random() * width;
      }
    });
  }

  function draw() {
    const isDark = document.documentElement.getAttribute('data-theme') === 'dark';
    const sprites = isDark ? darkSprites : lightSprites;
    ctx.clearRect(0, 0, width, height);
    flakes.forEach((f) => {
      ctx.save();
      ctx.globalAlpha = f.alpha;
      ctx.translate(f.x + Math.sin(f.phase) * f.sway, f.y);
      ctx.rotate(f.angle);
      const shades = sprites[f.kind];
      ctx.drawImage(shades[f.tint % shades.length], -f.size / 2, -f.size / 2, f.size, f.size);
      ctx.restore();
    });
  }

  function tick(time) {
    // Cap the step so flakes do not jump after a stall.
    update(Math.min((time - lastTime) / 1000, 0.05));
    lastTime = time;
    draw();
    frameId = requestAnimationFrame(tick);
  }

  // Animate only while the tab is visible; with reduced motion the snow stays still.
  function syncAnimation() {
    cancelAnimationFrame(frameId);
    if (document.hidden || reducedMotion.matches) return;
    lastTime = performance.now();
    frameId = requestAnimationFrame(tick);
  }

  document.body.appendChild(canvas);
  resize();
  syncAnimation();

  window.addEventListener('resize', resize, { passive: true });
  document.addEventListener('visibilitychange', syncAnimation);
  document.addEventListener('ym:themechange', draw); // repaint still snow (reduced motion)
  if (reducedMotion.addEventListener) reducedMotion.addEventListener('change', syncAnimation);
})();
