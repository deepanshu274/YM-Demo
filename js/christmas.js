/**
 * YoungMark Global Advisory - Christmas Decorations
 *
 * Santa's sleigh and reindeer fly behind the page content. On each flight a
 * dwarf hooks a gift off the sleigh, and Santa jumps down to fight him for it.
 * They take turns winning.
 *
 * Styles are in css/christmas.css. To remove the effect, delete the
 * christmas.css and christmas.js tags from the pages.
 */
(function () {
  const RED = '#C8322B';
  const GOLD = '#E0A526';

  const SVG_NS = 'http://www.w3.org/2000/svg';
  const FLIGHT_SECONDS = 15;     // time Santa takes to cross, without the fight
  const FIRST_FLIGHT_MS = 1500;  // wait before the first flight
  const FLIGHT_GAP_MS = 12000;   // wait between flights

  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  const header = document.querySelector('.site-header');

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

  // A wrapped present, 40 x 40, centred on (0, 0).
  const GIFT_MARKUP = `
    <rect x="-17" y="-9" width="34" height="27" rx="2.5" fill="#3E8FB8"/>
    <rect x="-20" y="-15" width="40" height="10" rx="2.5" fill="#56A9D1"/>
    <path d="M0 -15V18" stroke="${GOLD}" stroke-width="6"/>
    <path d="M0 -15C-5 -27 -18 -25 -14 -18C-12 -15 -5 -15 0 -15C5 -15 12 -15 14 -18C18 -25 5 -27 0 -15Z" fill="none" stroke="${GOLD}" stroke-width="3.5" stroke-linejoin="round"/>`;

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
    <!-- Sack, with the present that gets stolen -->
    <g class="xmas-sleigh-gift" transform="translate(56 34) rotate(-10)">${GIFT_MARKUP}</g>
    <path d="M34 122C18 96 28 66 52 58C48 52 50 47 56 46L70 48C74 50 73 55 70 58C92 68 98 96 88 122Z" fill="#7C5A34"/>
    <path d="M50 58C56 61 64 61 71 58" stroke="${GOLD}" stroke-width="4" stroke-linecap="round" fill="none"/>
    <!-- Santa -->
    <g class="xmas-sleigh-santa">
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
    </g>
    <!-- Sleigh -->
    <path d="M14 92C10 80 -4 82 -2 94C0 104 10 106 14 118C18 148 36 156 62 156H142C168 156 182 140 184 114C186 104 178 100 172 106C162 118 150 120 138 120H58C36 120 22 112 14 92Z" fill="#B3261E"/>
    <path d="M14 92C22 112 36 120 58 120H138C150 120 162 118 172 106" fill="none" stroke="${GOLD}" stroke-width="5" stroke-linecap="round"/>
    <path d="M44 138C62 128 74 148 92 138S124 128 142 138" fill="none" stroke="${GOLD}" stroke-width="3" stroke-linecap="round"/>
    <path d="M56 156V172M136 156V172" stroke="#A97A1B" stroke-width="5"/>
    <path d="M18 172H168C188 172 198 160 194 148C191 141 182 143 184 150" fill="none" stroke="${GOLD}" stroke-width="5.5" stroke-linecap="round"/>
  </svg>`;

  /* ---------- Characters ----------
     Both are drawn facing right. Bodies are fixed artwork; arms and legs are
     two-part limbs whose elbows and knees are worked out from where the hand
     or foot has to be, so they bend naturally. */

  const DWARF = {
    center: 60, ground: 158, middle: 70,
    shoulders: [{ x: 48, y: 95 }, { x: 74, y: 94 }], arm: 25, armWidth: 12, hand: 7,
    hips: [{ x: 51, y: 118 }, { x: 69, y: 118 }], leg: 18, legWidth: 13, ankle: 10,
    sleeve: ['#42549A', '#3A4A8A'], skin: '#F1C3A0',
    trousers: ['#6B5442', '#5A4636'], boots: ['#A5602F', '#8A4F2A'], bootScale: 1,
    torso: `
      <path d="M32 127C27 98 38 78 60 78C82 78 93 98 88 127C70 132 50 132 32 127Z" fill="#5468B4"/>
      <path d="M31 113C50 119 70 119 89 113V121C70 127 50 127 31 121Z" fill="#4A3020"/>
      <rect x="62" y="113" width="13" height="12" rx="2" fill="${GOLD}"/>`,
    neck: { x: 60, y: 84 },
    head: `
      <circle cx="62" cy="64" r="20" fill="#F1C3A0"/>
      <circle cx="42" cy="65" r="5" fill="#E5AE88"/>
      <path d="M42 62C36 92 48 112 66 119C82 110 90 88 84 66C80 74 74 73 68 72C58 74 48 72 42 62Z" fill="#DB7A2E"/>
      <path d="M56 90C58 100 62 106 66 110M70 88C71 97 70 103 69 108" stroke="#B75E1E" stroke-width="2" stroke-linecap="round" fill="none"/>
      <path d="M73 71C66 68 56 71 53 79C61 82 69 79 73 74C77 79 84 80 89 76C86 70 79 68 73 71Z" fill="#EE9345"/>
      <g class="xmas-eyes"><circle cx="65" cy="58" r="2.4" fill="#22150B"/><circle cx="79" cy="58" r="2.4" fill="#22150B"/>
        <path d="M59 51L68 54M85 51L77 54" stroke="#B75E1E" stroke-width="3" stroke-linecap="round"/></g>
      <path class="xmas-eyes-dizzy" d="M62 55l6 6m0-6l-6 6M76 55l6 6m0-6l-6 6" stroke="#22150B" stroke-width="2.2" stroke-linecap="round"/>
      <circle cx="74" cy="66" r="6" fill="#E8956F"/>
      <path d="M38 50C42 30 36 18 18 14C46 0 80 18 87 49C70 42 54 43 38 50Z" fill="#2F9455"/>
      <path d="M39 50C54 43 70 42 86 49" stroke="#FFFDF8" stroke-width="8" stroke-linecap="round" fill="none"/>
      <circle cx="18" cy="15" r="7" fill="${GOLD}"/>`
  };

  const SANTA = {
    center: 70, ground: 190, middle: 85,
    shoulders: [{ x: 50, y: 106 }, { x: 90, y: 106 }], arm: 29, armWidth: 16, hand: 9,
    hips: [{ x: 58, y: 150 }, { x: 82, y: 150 }], leg: 18, legWidth: 17, ankle: 12,
    sleeve: ['#A92822', '#8E1F1A'], skin: '#2C5A35',
    trousers: ['#B3261E', '#8E1F1A'], boots: ['#3A2C22', '#2A1F18'], bootScale: 1.2,
    torso: `
      <path d="M32 156C24 114 38 88 70 88C102 88 116 114 108 156C86 163 54 163 32 156Z" fill="${RED}"/>
      <path d="M86 92C94 112 95 134 91 156" stroke="#FFFDF8" stroke-width="7" fill="none"/>
      <path d="M33 155C54 162 86 162 107 155" stroke="#FFFDF8" stroke-width="10" stroke-linecap="round" fill="none"/>
      <path d="M28 128C54 137 86 137 112 128V138C86 147 54 147 28 138Z" fill="#23190F"/>
      <rect x="82" y="129" width="17" height="15" rx="2.5" fill="none" stroke="${GOLD}" stroke-width="4"/>`,
    neck: { x: 70, y: 92 },
    head: `
      <circle cx="73" cy="66" r="21" fill="#F1C3A0"/>
      <path d="M51 62C44 92 56 116 77 122C97 114 104 92 96 68C91 76 84 76 78 74C68 77 58 74 51 62Z" fill="#FFFDF8" stroke="#D5CFC0" stroke-width="1.2"/>
      <path d="M84 74C76 70 65 74 62 82C71 85 80 82 84 77C88 82 96 83 101 79C98 72 91 71 84 74Z" fill="#FFFFFF" stroke="#D5CFC0" stroke-width="1.2"/>
      <g class="xmas-eyes"><circle cx="76" cy="60" r="2.5" fill="#22150B"/><circle cx="90" cy="60" r="2.5" fill="#22150B"/>
        <path d="M69 52L79 56M97 52L88 56" stroke="#FFFDF8" stroke-width="4" stroke-linecap="round"/></g>
      <path class="xmas-eyes-dizzy" d="M73 57l6 6m0-6l-6 6M87 57l6 6m0-6l-6 6" stroke="#22150B" stroke-width="2.4" stroke-linecap="round"/>
      <circle cx="85" cy="68" r="5.5" fill="#E39A78"/>
      <path d="M48 52C46 28 34 22 22 34C28 2 86 6 98 50C80 42 64 44 48 52Z" fill="${RED}"/>
      <path d="M49 52C64 44 82 43 97 50" stroke="#FFFDF8" stroke-width="9" stroke-linecap="round" fill="none"/>
      <circle cx="22" cy="35" r="8" fill="#FFFDF8" stroke="#D5CFC0" stroke-width="1.2"/>`
  };

  const clamp01 = (value) => Math.min(1, Math.max(0, value));
  const mix = (a, b, t) => a + (b - a) * t;
  const mixPoint = (a, b, t) => ({ x: mix(a.x, b.x, t), y: mix(a.y, b.y, t) });
  const part = (time, from, to) => clamp01((time - from) / (to - from));
  const smooth = (t) => t * t * (3 - 2 * t);
  const easeOut = (t) => 1 - (1 - t) * (1 - t);
  const arc = (t) => 4 * t * (1 - t); // 0 -> 1 -> 0, like a jump

  // Two equal bones from a towards b. Returns the joint and the reachable end.
  function bend(a, b, bone, side) {
    const dx = b.x - a.x;
    const dy = b.y - a.y;
    const distance = Math.hypot(dx, dy) || 0.01;
    const reach = Math.min(distance, bone * 2 - 0.2);
    const ux = dx / distance;
    const uy = dy / distance;
    const out = Math.sqrt(bone * bone - (reach * reach) / 4) * side;
    return {
      joint: { x: a.x + (ux * reach) / 2 - uy * out, y: a.y + (uy * reach) / 2 + ux * out },
      end: { x: a.x + ux * reach, y: a.y + uy * reach }
    };
  }

  // Builds a character. pose() moves every part; the near arm is a separate
  // layer so that a present can sit between it and the body.
  function createCharacter(rig, bodyLayer, armLayer) {
    const limb = (color, width) => `<path fill="none" stroke="${color}" stroke-width="${width}"
      stroke-linecap="round" stroke-linejoin="round"/>`;
    const boot = (color) => `<path d="M-7 -5H6C16 -3 21 3 20 10H-7Z" fill="${color}"/>`;
    const body = document.createElementNS(SVG_NS, 'g');
    body.innerHTML = `${limb(rig.sleeve[1], rig.armWidth)}<circle r="${rig.hand}" fill="${rig.skin}"/>
      ${limb(rig.trousers[1], rig.legWidth)}${boot(rig.boots[1])}
      ${limb(rig.trousers[0], rig.legWidth)}${boot(rig.boots[0])}
      <g>${rig.torso}</g><g class="xmas-head">${rig.head}</g>`;
    const near = document.createElementNS(SVG_NS, 'g');
    near.innerHTML = `${limb(rig.sleeve[0], rig.armWidth)}<circle r="${rig.hand}" fill="${rig.skin}"/>`;
    bodyLayer.appendChild(body);
    armLayer.appendChild(near);

    const [farArm, farHand, farLeg, farBoot, nearLeg, nearBoot, torso, head] = body.children;
    const [nearArm, nearHand] = near.children;

    function drawLimb(path, tip, from, to, bone, side, tipTransform) {
      const { joint, end } = bend(from, to, bone, side);
      path.setAttribute('d', `M${from.x} ${from.y}L${joint.x} ${joint.y}L${end.x} ${end.y}`);
      tip.setAttribute('transform', `translate(${end.x} ${end.y}) ${tipTransform || ''}`);
    }

    /* p: x, y (feet, px), scale, dir (1 right, -1 left), lean and spin (deg),
       squash (1 = none), drop (how far the body sinks), head (deg), dizzy,
       hands [near, far] and feet [near, far]. Feet are { x, y, turn }, measured
       from below the hips and up from the ground. Hands are in artwork
       coordinates, or on screen if they have world: true. */
    function pose(p) {
      const squash = p.squash || 1;
      const drop = p.drop || 0;
      const matrix = new DOMMatrix()
        .translate(p.x, p.y - rig.middle * p.scale)
        .rotate(p.spin || 0)
        .translate(0, rig.middle * p.scale)
        .rotate(p.lean || 0)
        .scale((p.dir * p.scale) / Math.sqrt(squash), p.scale * squash)
        .translate(-rig.center, -rig.ground);
      const inverse = matrix.inverse();
      const place = (hand) => {
        if (!hand.world) return { x: hand.x, y: hand.y + drop };
        const local = inverse.transformPoint({ x: hand.x, y: hand.y });
        return { x: local.x, y: local.y };
      };
      const lower = (point) => ({ x: point.x, y: point.y + drop });

      body.setAttribute('transform', matrix.toString());
      near.setAttribute('transform', matrix.toString());
      torso.setAttribute('transform', `translate(0 ${drop})`);
      head.setAttribute('transform',
        `translate(0 ${drop}) rotate(${p.head || 0} ${rig.neck.x} ${rig.neck.y})`);
      body.classList.toggle('is-dizzy', Boolean(p.dizzy));

      [[nearLeg, nearBoot], [farLeg, farBoot]].forEach(([leg, bootPath], i) => {
        const foot = p.feet[i];
        const ankle = { x: rig.hips[i].x + foot.x, y: rig.ground - rig.ankle - foot.y };
        drawLimb(leg, bootPath, lower(rig.hips[i]), ankle, rig.leg, -1,
          `rotate(${foot.turn || 0}) scale(${rig.bootScale})`);
      });
      drawLimb(nearArm, nearHand, lower(rig.shoulders[0]), place(p.hands[0]), rig.arm, 1);
      drawLimb(farArm, farHand, lower(rig.shoulders[1]), place(p.hands[1]), rig.arm, 1);
      return matrix;
    }

    function show(visible) {
      body.style.display = near.style.display = visible ? '' : 'none';
    }

    return { pose, show };
  }

  /* ---------- Poses ---------- */

  const STAND = [{ x: -2, y: 0 }, { x: 2, y: 0 }];

  // A run whose feet push against the ground at the speed the body travels.
  function runCycle(distance, scale) {
    const stride = 17;
    const phase = (distance / (4 * stride * scale)) * Math.PI * 2;
    const foot = (angle) => {
      const lift = Math.max(0, Math.sin(angle));
      return { x: -Math.cos(angle) * stride, y: lift * 15, turn: lift * 38 - Math.max(0, Math.cos(angle)) * 8 };
    };
    return {
      phase,
      feet: [foot(phase), foot(phase + Math.PI)],
      hop: Math.abs(Math.sin(phase)) * 5,
      swing: Math.cos(phase)
    };
  }

  /* ---------- The gift fight ----------
     Seconds from the moment the hook bites. */
  const BEAT = {
    enter: -4.4,      // dwarf runs in from the left
    skid: -2.1,       // digs his heels in
    windUp: -1.4,     // swings the rod back
    cast: -0.95,      // throws the line
    snap: 0.6,        // the gift comes loose
    caught: 1.6,      // and lands in his arms
    leap: 1.9,        // Santa jumps out of the sleigh
    dash: 2.1,        // dwarf makes a run for it
    land: 2.8,        // Santa lands in his way
    grab: 3.45,       // both have hold of the gift
    brawl: 6.3,       // they vanish into a cloud of snow
    burst: 8.5,       // it bursts: one of them has the gift
    climb: 10.5,      // Santa jumps back up
    resume: 11.5,     // sleigh sets off again
    end: 13           // everyone has left the ground
  };

  // Tug-of-war: [time, sideways pull]. Negative is towards the dwarf.
  const PULLS = [[3.45, 0], [3.9, -20], [4.35, 16], [4.9, -30], [5.45, 30], [5.8, -8], [6.3, 0]];

  function pullAt(time) {
    for (let i = 1; i < PULLS.length; i++) {
      const [from, a] = PULLS[i - 1];
      const [to, b] = PULLS[i];
      if (time < to) return mix(a, b, smooth(part(time, from, to)));
    }
    return 0;
  }

  const star = (x, y, size, turn) => `<path transform="translate(${x} ${y}) rotate(${turn}) scale(${size})"
    d="M0 -10L2.6 -3.4L9.5 -3.1L4.1 1.3L5.9 8.1L0 4.2L-5.9 8.1L-4.1 1.3L-9.5 -3.1L-2.6 -3.4Z" fill="${GOLD}"/>`;

  // Creates the front layer. update() draws the scene for one moment in time.
  function createFight(sleigh, theftX, santaWins) {
    const stage = document.createElement('div');
    stage.className = 'xmas-stage';
    stage.setAttribute('aria-hidden', 'true');
    stage.innerHTML = `<svg width="100%" height="100%">
      <g></g><g><path class="xmas-line" fill="none"/><g>${GIFT_MARKUP}</g></g><g></g>
      <path stroke="#A9743F" fill="none" stroke-linecap="round"/><g></g></svg>`;
    document.body.appendChild(stage);

    const [bodies, giftLayer, arms, rod, effects] = stage.firstElementChild.children;
    const [line, gift] = giftLayer.children;
    const santa = createCharacter(SANTA, bodies, arms);
    const dwarf = createCharacter(DWARF, bodies, arms);
    const sleighGift = sleigh.querySelector('.xmas-sleigh-gift');
    const sleighSanta = sleigh.querySelector('.xmas-sleigh-santa');

    let loose = null;     // where the gift left the sleigh
    let jumpFrom = null;  // where Santa left the sleigh

    // Centre of a sleigh part, kept on screen if the page has been scrolled.
    function onSleigh(element) {
      const rect = element.getBoundingClientRect();
      const top = (header ? header.offsetHeight : 0) + 20;
      return {
        x: rect.left + rect.width / 2,
        y: Math.min(window.innerHeight * 0.6, Math.max(top, rect.top + rect.height / 2))
      };
    }

    function drawGift(point, scale, turn) {
      gift.style.display = point ? '' : 'none';
      if (point) {
        gift.setAttribute('transform', `translate(${point.x} ${point.y}) rotate(${turn || 0}) scale(${scale})`);
      }
    }

    // Snow kicked up from the ground at a given moment.
    function kickUp(time, at, x, ground, scale, amount) {
      const age = time - at;
      if (age < 0 || age > 0.7) return '';
      let puffs = '';
      for (let i = 0; i < amount; i++) {
        const side = i % 2 ? 1 : -1;
        const reach = 14 + ((i * 37) % 40);
        puffs += `<circle cx="${x + side * reach * easeOut(age / 0.7) * 1.5 * scale}"
          cy="${ground - 6 * scale - arc(age / 0.7) * (8 + ((i * 23) % 22)) * scale}"
          r="${(4 + (i % 3) * 2.5) * scale * (1 - age / 0.9)}" class="xmas-puff" opacity="${1 - age / 0.7}"/>`;
      }
      return puffs;
    }

    function drawCloud(time, x, ground, scale) {
      const size = 1.25 * smooth(part(time, BEAT.brawl - 0.1, BEAT.brawl + 0.2)) *
        (1 + 0.7 * part(time, BEAT.burst, BEAT.burst + 0.3));
      const fade = 1 - part(time, BEAT.burst, BEAT.burst + 0.3);
      if (size <= 0 || fade <= 0) return '';
      const s = scale * size;
      const cx = x + Math.sin(time * 23) * 5 * s;
      const cy = ground - 66 * s + Math.sin(time * 31) * 4 * s;
      let markup = '';

      // Fists and boots that shoot out of the cloud.
      for (let i = 0; i < 6; i++) {
        const beat = time * 2.6 + i * 0.37;
        const punch = Math.max(0, Math.sin(beat * Math.PI * 2));
        const angle = -160 + ((i * 67 + Math.floor(beat) * 83) % 140);
        const isSanta = i % 2;
        const color = isSanta ? SANTA.sleeve[0] : DWARF.sleeve[0];
        markup += `<g transform="translate(${cx} ${cy}) rotate(${angle}) scale(${s})">
          <path d="M20 0H${58 + punch * 44}" stroke="${color}" stroke-width="14" stroke-linecap="round"/>
          <circle cx="${62 + punch * 44}" r="11" fill="${isSanta ? SANTA.skin : DWARF.skin}"/></g>`;
      }
      for (let i = 0; i < 11; i++) {
        const angle = (i / 11) * Math.PI * 2 + time * 1.7;
        const wobble = 1 + 0.16 * Math.sin(time * 15 + i * 2.1);
        markup += `<circle cx="${cx + Math.cos(angle) * 42 * s * wobble}" cy="${cy + Math.sin(angle) * 32 * s * wobble}"
          r="${(24 + (i % 3) * 5) * s}" class="xmas-cloud"/>`;
      }
      markup += `<ellipse cx="${cx}" cy="${cy}" rx="${46 * s}" ry="${36 * s}" class="xmas-cloud-core"/>
        <path transform="translate(${cx} ${cy}) rotate(${time * 200}) scale(${s})" class="xmas-swirl"
          d="M0 0C6 -8 18 0 10 11C0 22 -20 12 -17 -6C-13 -27 18 -30 27 -9"/>`;
      for (let i = 0; i < 5; i++) {
        const life = (time * 1.3 + i * 0.2) % 1;
        const angle = -Math.PI * (0.12 + ((i * 0.31 + Math.floor(time * 1.3 + i * 0.2) * 0.17) % 0.76));
        markup += star(cx + Math.cos(angle) * mix(40, 125, life) * s, cy + Math.sin(angle) * mix(30, 100, life) * s,
          s * (1.1 - life * 0.6), life * 300);
      }
      return `<g opacity="${fade}">${markup}</g>`;
    }

    function dizzyStars(time, x, y, scale) {
      return [0, 1, 2].map((i) => {
        const angle = time * 5 + (i * Math.PI * 2) / 3;
        return star(x + Math.cos(angle) * 26 * scale, y + Math.sin(angle) * 7 * scale, scale * 0.6, time * 120);
      }).join('');
    }

    function update(time) {
      const active = time >= BEAT.enter && time < BEAT.end;
      stage.style.visibility = active ? 'visible' : 'hidden';
      if (!active) return;

      const scale = Math.min(0.92, Math.max(0.56, window.innerWidth / 1450));
      const ground = window.innerHeight - 2;
      const post = theftX - 78 * scale;             // where the dwarf fishes
      const stopX = post + 42 * scale;              // where Santa cuts him off
      const fightX = stopX + 34 * scale;            // middle of the tug-of-war
      const outside = 90 * scale;
      const sleighScale = sleigh.offsetWidth / 640;
      let fx = '';
      let giftAt = null;
      let giftScale = scale;
      let giftTurn = 0;
      let hook = null;
      let sag = 0;

      /* --- Dwarf --- */
      const d = {
        x: post, y: ground, scale, dir: 1, lean: 0, head: 0, feet: STAND,
        hands: [{ x: 86, y: 112 }, { x: 100, y: 104 }]
      };
      const holdGift = (jiggle) => {
        d.hands = [{ x: 92, y: 116 }, { x: 116, y: 106 }];
        return { x: 104, y: 98 + (jiggle || 0) };
      };
      const run = (distance, dir, lean) => {
        const cycle = runCycle(distance, scale);
        d.dir = dir;
        d.lean = lean * dir;
        d.feet = cycle.feet;
        d.y = ground - cycle.hop * scale;
        d.head = -lean * 0.5 + cycle.swing * 3;
        return cycle;
      };
      let heldLocal = null;
      let rodAngle = null;   // degrees from upright
      let rodBend = 0;
      let dwarfVisible = true;

      if (time < BEAT.skid) {
        // Runs in, easing off slightly before the skid.
        d.x = mix(-outside, post - 26 * scale, part(time, BEAT.enter, BEAT.skid));
        const cycle = run(d.x + outside, 1, 12);
        rodAngle = 38 + cycle.swing * 5;
      } else if (time < BEAT.snap) {
        const skid = easeOut(part(time, BEAT.skid, BEAT.skid + 0.4));
        const settle = smooth(part(time, BEAT.skid + 0.35, BEAT.skid + 0.65));
        const windUp = smooth(part(time, BEAT.windUp, BEAT.cast));
        const cast = easeOut(part(time, BEAT.cast, BEAT.cast + 0.25));
        const tug = part(time, 0, 0.12);
        const heave = tug * (0.6 + 0.4 * Math.sin(time * 26));
        d.x = mix(post - 26 * scale, post, skid);
        d.lean = mix(-16, 0, settle) - windUp * 12 + cast * 20 - tug * 24 - heave * 5;
        d.head = mix(6, -16, settle) + tug * 8;
        d.feet = [{ x: mix(16, -8 + tug * 14, settle), y: 0, turn: mix(-22, -tug * 10, settle) },
          { x: mix(20, 6 + tug * 14, settle), y: 0, turn: mix(-22, -tug * 14, settle) }];
        d.drop = mix(6, 0, settle) + windUp * 4 - cast * 4 + tug * 6;
        rodAngle = mix(30, 24, settle) - windUp * 72 + cast * 86 - tug * 30 - heave * 6;
        rodBend = tug * (26 + heave * 8) - Math.sin(windUp * Math.PI) * 8;
        fx += kickUp(time, BEAT.skid, post, ground, scale, 8);
        if (tug) fx += kickUp(time, 0.05, post + 14 * scale, ground, scale, 5);
      } else if (time < BEAT.dash) {
        // Stumbles back as the line goes slack, then watches the gift fall.
        const stumble = part(time, BEAT.snap, BEAT.snap + 0.45);
        const reachUp = smooth(part(time, BEAT.snap + 0.3, BEAT.caught - 0.1));
        const impact = part(time, BEAT.caught, BEAT.caught + 0.3);
        const giggle = time > BEAT.caught + 0.2 ? Math.abs(Math.sin(time * 19)) : 0;
        d.x = post - Math.sin(stumble * Math.PI) * 9 * scale;
        d.lean = mix(-28, 0, smooth(stumble)) - reachUp * 5 * (1 - impact);
        d.head = mix(-10, -24, reachUp) * (1 - impact) - giggle * 6;
        d.drop = Math.sin(impact * Math.PI) * 13;
        d.y = ground - giggle * 4 * scale;
        d.feet = [{ x: -9, y: arc(stumble) * 9 }, { x: 8, y: 0 }];
        if (time < BEAT.caught) {
          d.hands = [mixPoint({ x: 86, y: 108 }, { x: 88, y: 74 }, reachUp),
            mixPoint({ x: 98, y: 98 }, { x: 118, y: 66 }, reachUp)];
        } else {
          heldLocal = holdGift(-Math.sin(impact * Math.PI) * 4);
        }
      } else if (time < BEAT.grab) {
        // Dashes off, then Santa drops in front of him.
        const dash = part(time, BEAT.dash, BEAT.land);
        d.x = mix(post, stopX, dash);
        if (dash < 1) {
          run((d.x - post) * 2.6, 1, 14);
        } else {
          const shock = part(time, BEAT.land, BEAT.land + 0.35);
          d.y = ground - arc(shock) * 20 * scale;
          d.lean = -14 * smooth(shock);
          d.head = -8;
          d.feet = [{ x: 4, y: arc(shock) * 6, turn: -10 }, { x: 16, y: arc(shock) * 6, turn: -10 }];
        }
        heldLocal = holdGift(Math.sin(time * 24) * 1.5);
      } else if (time < BEAT.brawl + 0.2) {
        const pull = pullAt(time);
        const strain = Math.sin(time * 41) * 1.1;
        d.x = fightX + (pull - 35) * scale;
        d.lean = -17 + pull * 0.42 + strain;
        d.head = 8 + pull * 0.25 + strain * 2;
        d.drop = 5 + strain;
        // He skids forward when Santa pulls and digs back in on his own turn.
        const slip = Math.max(0, pull) * 0.35;
        d.feet = [{ x: -2 + slip, y: 0, turn: -12 - slip }, { x: 11 + slip, y: 0, turn: -16 - slip }];
      } else if (time < BEAT.burst) {
        dwarfVisible = false;
      } else if (santaWins) {
        // Thrown clear, sits there seeing stars, then runs away.
        const thrown = part(time, BEAT.burst, BEAT.burst + 0.75);
        const bounce = part(time, BEAT.burst + 0.75, BEAT.burst + 1.05);
        const landing = fightX - 150 * scale;
        const upAt = BEAT.burst + 2.1;
        if (time < upAt) {
          const sit = smooth(part(time, BEAT.burst + 0.6, BEAT.burst + 0.9)) *
            (1 - smooth(part(time, upAt - 0.3, upAt)));
          d.x = mix(fightX - 20 * scale, landing, thrown) - bounce * 14 * scale;
          d.y = ground - (arc(thrown) * 95 + arc(bounce) * 16) * scale;
          d.spin = -360 * easeOut(thrown);
          d.drop = sit * 26;
          d.lean = -sit * 12;
          d.head = Math.sin(time * 6) * 10 * sit;
          d.dizzy = true;
          d.feet = [{ x: mix(-6, 24, sit), y: 0, turn: -sit * 50 }, { x: mix(8, 22, sit), y: 0, turn: -sit * 60 }];
          const flail = (1 - bounce) * Math.sin(time * 28) * 16;
          d.hands = [{ x: mix(20, 34, sit), y: mix(66, 126, sit) + flail }, { x: mix(104, 90, sit), y: mix(60, 124, sit) - flail }];
          if (bounce > 0) fx += dizzyStars(time, d.x + 4 * scale, ground - 128 * scale, scale);
          fx += kickUp(time, BEAT.burst + 0.75, landing, ground, scale, 10);
        } else {
          const start = landing - 14 * scale;
          const flee = part(time, upAt, BEAT.end - 0.3);
          d.x = mix(start, -outside, flee * flee * 0.4 + flee * 0.6);
          const cycle = run(start - d.x, -1, 15);
          // Holds on to his hat as he runs.
          d.hands = [{ x: 44, y: 46 }, { x: 88 + cycle.swing * 16, y: 104 }];
        }
      } else {
        // Slips out of the cloud with the gift and is gone.
        const flee = part(time, BEAT.burst + 0.1, BEAT.climb + 0.2);
        d.x = mix(fightX, window.innerWidth + outside, flee);
        run(d.x - fightX, 1, 16);
        heldLocal = holdGift(Math.sin(time * 30) * 2);
      }

      /* --- Santa --- */
      const s = {
        x: fightX + 84 * scale, y: ground, scale, dir: -1, lean: 0, head: 0, feet: STAND,
        hands: [{ x: 84, y: 138 }, { x: 116, y: 130 }]
      };
      let santaVisible = time >= BEAT.leap;
      let santaHolds = false;
      const seat = onSleigh(sleighSanta);
      const seatFeet = { x: seat.x, y: seat.y + 95 * sleighScale };

      if (time < BEAT.leap) {
        jumpFrom = null;
      } else if (time < BEAT.land) {
        // Up and over the side, then down.
        if (!jumpFrom) jumpFrom = seatFeet;
        const fall = part(time, BEAT.leap, BEAT.land);
        s.x = mix(jumpFrom.x, s.x, smooth(fall));
        s.y = mix(jumpFrom.y, ground, fall * fall) - arc(fall) * 46 * scale;
        s.scale = mix(sleighScale, scale, smooth(clamp01(fall * 1.6)));
        s.lean = mix(18, 0, fall);
        s.squash = 1 + 0.1 * arc(fall);
        const flap = Math.sin(time * 22) * 8;
        s.hands = [{ x: 14, y: 72 + flap }, { x: 124, y: 70 - flap }];
        s.feet = [{ x: -10, y: 14 * (1 - fall), turn: 20 }, { x: 12, y: 8 * (1 - fall), turn: 10 }];
      } else if (time < BEAT.grab) {
        const impact = part(time, BEAT.land, BEAT.land + 0.4);
        const step = smooth(part(time, BEAT.land + 0.3, BEAT.grab));
        s.squash = 1 - 0.24 * Math.sin(impact * Math.PI) * (1 - impact * 0.4);
        s.x = mix(s.x, fightX + 42 * scale, step);
        s.feet = [{ x: -8, y: arc(step) * 8 }, { x: 10, y: 0 }];
        s.hands = [mixPoint({ x: 84, y: 134 }, { x: 102, y: 118 }, step),
          mixPoint({ x: 118, y: 128 }, { x: 126, y: 104 }, step)];
        s.head = 6;
        fx += kickUp(time, BEAT.land, fightX + 84 * scale, ground, scale, 14);
      } else if (time < BEAT.brawl + 0.2) {
        const pull = pullAt(time);
        const strain = Math.sin(time * 37 + 1) * 0.9;
        s.x = fightX + (pull + 42) * scale;
        s.lean = 13 + pull * 0.36 + strain;
        s.head = 6 - pull * 0.2 + strain * 2;
        s.drop = 4 + strain;
        const slip = Math.max(0, -pull) * 0.35;
        s.feet = [{ x: -3 + slip, y: 0, turn: -10 - slip }, { x: 9 + slip, y: 0, turn: -14 - slip }];
      } else if (time < BEAT.burst) {
        santaVisible = false;
      } else if (time < BEAT.climb) {
        const wait = time - BEAT.burst;
        const crouch = smooth(part(time, BEAT.climb - 0.25, BEAT.climb));
        s.x = santaWins ? fightX + 20 * scale : fightX - 24 * scale;
        if (santaWins) {
          // Hugs the gift, pumps his fist and bounces with joy.
          const hop = wait > 0.35 && wait < 1.55 ? Math.abs(Math.sin((wait - 0.35) * Math.PI / 0.4)) : 0;
          s.y = ground - hop * 17 * scale;
          s.squash = 1 + (hop - 0.4) * 0.07;
          s.head = -8 + Math.sin(time * 8) * 4;
          s.feet = [{ x: -4, y: 0, turn: hop * 14 }, { x: 4, y: 0, turn: hop * 14 }];
          santaHolds = true;
        } else {
          // Shakes it off, then shakes his fist.
          const recover = smooth(part(wait, 0.45, 0.75));
          s.dir = 1;
          s.dizzy = recover < 0.5;
          s.lean = Math.sin(time * 7) * 7 * (1 - recover) + recover * 7;
          s.head = Math.sin(time * 9) * 9 * (1 - recover) - recover * 5;
          s.hands = [mixPoint({ x: 40, y: 146 }, { x: 40, y: 146 }, recover),
            mixPoint({ x: 104, y: 146 }, { x: 122 + Math.sin(time * 24) * 7, y: 64 }, recover)];
          if (s.dizzy) fx += dizzyStars(time, s.x, ground - 184 * scale, scale);
        }
        s.drop = (s.drop || 0) + crouch * 14;
      } else if (time < BEAT.resume) {
        // Springs back up into his seat.
        const rise = part(time, BEAT.climb, BEAT.resume);
        const from = santaWins ? fightX + 20 * scale : fightX - 24 * scale;
        s.dir = 1;
        s.x = mix(from, seatFeet.x, smooth(rise));
        s.y = mix(ground, seatFeet.y, easeOut(rise)) - arc(rise) * 30 * scale;
        s.scale = mix(scale, sleighScale, smooth(rise));
        s.squash = 1 + 0.16 * (1 - rise) * Math.min(1, rise * 6);
        s.feet = [{ x: -8, y: 0, turn: 34 }, { x: 4, y: 7, turn: 26 }];
        s.hands = [{ x: 22, y: 78 }, { x: 126, y: 66 }];
        santaHolds = santaWins;
        fx += kickUp(time, BEAT.climb, from, ground, scale, 10);
      } else {
        santaVisible = false;
      }
      if (santaHolds) s.hands = [{ x: 20, y: 60 + Math.sin(time * 16) * 7 }, { x: 118, y: 130 }];

      /* --- Gift and fishing line --- */
      if (time >= BEAT.grab && time < BEAT.brawl + 0.2) {
        giftAt = { x: fightX + pullAt(time) * scale, y: ground - (68 + Math.sin(time * 33) * 1.2) * scale };
        giftTurn = pullAt(time) * 0.3 + Math.sin(time * 39) * 2;
        const side = (dx, dy) => ({ x: giftAt.x + dx * scale, y: giftAt.y + dy * scale, world: true });
        d.hands = [side(-15, 10), side(-14, -7)];
        s.hands = [side(15, 10), side(14, -7)];
      }

      const dwarfMatrix = dwarf.pose(d);
      const santaMatrix = santa.pose(s);
      dwarf.show(dwarfVisible);
      santa.show(santaVisible);
      const onScreen = (matrix, x, y) => {
        const point = matrix.transformPoint({ x, y });
        return { x: point.x, y: point.y };
      };
      if (heldLocal) {
        giftAt = onScreen(dwarfMatrix, heldLocal.x, heldLocal.y);
        giftTurn = d.lean;
      } else if (santaHolds) {
        giftAt = onScreen(santaMatrix, 108, 114 + (s.drop || 0));
        giftScale = s.scale;
        giftTurn = s.lean;
      }

      if (rodAngle !== null) {
        // The rod is held in both hands and bends under load.
        const radians = (rodAngle * Math.PI) / 180;
        const grip = { x: 94, y: 104 };
        const at = (length) => ({ x: grip.x + Math.sin(radians) * length, y: grip.y - Math.cos(radians) * length });
        const butt = at(-16);
        const middle = at(58);
        const end = at(88);
        const tip = { x: end.x + Math.cos(radians) * rodBend, y: end.y + Math.sin(radians) * rodBend + Math.abs(rodBend) * 0.5 };
        d.hands = [butt, at(4)];
        dwarf.pose(d);
        const points = [butt, middle, tip].map((p) => onScreen(dwarfMatrix, p.x, p.y + (d.drop || 0)));
        rod.setAttribute('d', `M${points[0].x} ${points[0].y}Q${points[1].x} ${points[1].y} ${points[2].x} ${points[2].y}`);
        rod.setAttribute('stroke-width', 3.5 * scale);
        rod.removeAttribute('transform');
        rod.style.opacity = 1;

        const target = onSleigh(sleighGift);
        if (time >= BEAT.cast && time < 0) {
          const fly = part(time, BEAT.cast + 0.1, -0.05);
          hook = mixPoint(points[2], target, easeOut(fly));
          hook.x += Math.sin(fly * Math.PI) * 40 * scale;
          sag = 46 * (1 - fly) + 8;
        } else if (time >= 0) {
          // Hooked: the gift jerks about on the sack until it comes loose.
          hook = {
            x: target.x - Math.abs(Math.sin(time * 26)) * 5 * scale,
            y: target.y + (4 + Math.abs(Math.sin(time * 26)) * 9) * scale
          };
          giftAt = hook;
          giftScale = sleighScale;
          giftTurn = -10 + Math.sin(time * 31) * 12;
          loose = hook;
        }
        if (hook) {
          line.setAttribute('d', `M${points[2].x} ${points[2].y}Q${(points[2].x + hook.x) / 2 - sag} ${(points[2].y + hook.y) / 2 + sag} ${hook.x} ${hook.y}`);
        }
      } else {
        // He drops the rod when the gift comes loose.
        const dropped = time - BEAT.snap;
        rod.style.opacity = Math.max(0, 1 - dropped / 0.6);
        rod.setAttribute('transform', `translate(${-26 * dropped * scale} ${150 * dropped * dropped * scale})`);
      }
      line.style.display = hook ? '' : 'none';

      if (time >= BEAT.snap && time < BEAT.caught) {
        if (!loose) loose = onSleigh(sleighGift);
        const fall = part(time, BEAT.snap, BEAT.caught);
        const target = onScreen(dwarfMatrix, 104, 84);
        giftAt = {
          x: mix(loose.x, target.x, fall) + Math.sin(fall * Math.PI) * 16 * scale,
          y: mix(loose.y, target.y, fall * fall) - arc(fall) * 14 * scale
        };
        giftScale = mix(sleighScale, scale, fall);
        giftTurn = -10 + fall * 370;
      }
      drawGift(giftAt, giftScale, giftTurn);

      if (time >= BEAT.grab && time < BEAT.brawl) {
        // Snow scuffed up on each pull, and beads of sweat.
        PULLS.slice(1, 6).forEach(([at], i) => {
          const heels = i % 2 ? s.x : d.x;
          fx += kickUp(time, at - 0.25, heels, ground, scale, 5);
        });
        [[d.x - 8 * scale, 138], [s.x + 8 * scale, 172]].forEach(([x, height], i) => {
          const life = (time * 1.6 + i * 0.5) % 1;
          fx += `<circle cx="${x + (i ? 1 : -1) * (16 + life * 26) * scale}" cy="${ground - (height + arc(life) * 14 - life * 12) * scale}"
            r="${2.8 * scale}" fill="#7FC4E8" opacity="${1 - life}"/>`;
        });
      }
      effects.innerHTML = fx + drawCloud(time, fightX, ground, scale);

      const stolen = time >= 0 && !(santaWins && time >= BEAT.resume);
      sleighGift.style.visibility = stolen ? 'hidden' : '';
      sleighSanta.style.visibility = time >= BEAT.leap && time < BEAT.resume ? 'hidden' : '';
    }

    function remove() {
      stage.remove();
      sleighGift.style.visibility = '';
      sleighSanta.style.visibility = '';
    }

    return { update, remove };
  }

  // A still dwarf with the gift, for visitors who prefer reduced motion.
  function createParkedDwarf() {
    const holder = document.createElement('div');
    holder.className = 'xmas-dwarf-parked';
    holder.innerHTML = `<svg viewBox="0 0 120 160"><g></g>
      <g transform="translate(104 98)">${GIFT_MARKUP}</g><g></g></svg>`;
    const [bodies, , arms] = holder.firstElementChild.children;
    createCharacter(DWARF, bodies, arms).pose({
      x: 60, y: 158, scale: 1, dir: 1, feet: STAND,
      hands: [{ x: 92, y: 116 }, { x: 116, y: 106 }]
    });
    return holder;
  }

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
    let santaWins = true; // they take turns: Santa wins the first fight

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
      // The sack sits about 9% along the sleigh; the dwarf waits mid-screen.
      const theftX = sky.clientWidth * 0.5;
      const theftProgress = (theftX - sleigh.offsetWidth * 0.09 - start) / (end - start);
      const theftTime = theftProgress * FLIGHT_SECONDS;
      const fight = createFight(sleigh, theftX, santaWins);

      let clock = 0;
      let progress = 0;
      let lastFrame = null;

      function frame(now) {
        // Capped, so the scene waits while the tab is in the background.
        const seconds = lastFrame === null ? 0 : Math.min((now - lastFrame) / 1000, 0.05);
        lastFrame = now;
        clock += seconds;
        const time = clock - theftTime;

        // The hooked sleigh is dragged to a stop and hovers until Santa is back.
        const speed = time < BEAT.resume
          ? 1 - smooth(part(time, 0, 1.1))
          : 1.4 * smooth(part(time, BEAT.resume, BEAT.resume + 1.2));
        progress += (seconds / FLIGHT_SECONDS) * speed;

        const tug = time > 0 && time < BEAT.snap ? Math.sin(time * 26) * 2.5 : 0;
        const hover = (1 - speed) * Math.sin(clock * 2.4) * 5;
        const y = 70 - 90 * progress + Math.sin(progress * Math.PI * 3) * 12 + hover;
        const tilt = Math.cos(progress * Math.PI * 3) * -2 + tug;
        sleigh.style.transform = `translate(${mix(start, end, progress)}px, ${y}px) rotate(${tilt}deg)`;
        fight.update(time);

        if (progress < 1) {
          requestAnimationFrame(frame);
          return;
        }
        fight.remove();
        land();
        santaWins = !santaWins;
        setTimeout(fly, FLIGHT_GAP_MS);
      }
      requestAnimationFrame(frame);
    }

    if (reducedMotion.matches) {
      // No flight: park the sleigh in the opening section, with the dwarf below.
      if (!place()) return;
      sleigh.style.transform = `translateX(${sky.clientWidth - sleigh.offsetWidth - 100}px)`;
      sleigh.querySelector('.xmas-sleigh-gift').style.visibility = 'hidden';
      sky.appendChild(createParkedDwarf());
      return;
    }
    setTimeout(fly, FIRST_FLIGHT_MS);
  }

  initSanta();
})();
