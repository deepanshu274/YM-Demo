/**
 * YoungMark Global Advisory - Christmas Decorations
 *
 * Santa's sleigh and reindeer fly behind the page content. On each flight a
 * dwarf hooks a gift off the sleigh, and Santa jumps down to fight him for it.
 * Every fight is dealt different moves, and some bring in the dwarf's buddies or
 * a giant snow worm. Visitors can throw snowballs at everyone by clicking; links,
 * buttons and form fields under the fight keep working as usual.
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

  // The dwarf's friends: the same build in other clothes.
  const BUDDIES = [
    { hat: '#C8553D', coat: '#3F8F7A', sleeves: ['#327563', '#285E50'], beard: '#8A5A36', light: '#A9744A', dark: '#6B4327' },
    { hat: '#7A59B5', coat: '#C98A2B', sleeves: ['#AD7421', '#8F5F1A'], beard: '#E3C565', light: '#F0D98A', dark: '#C2A244' },
    { hat: '#3E8FB8', coat: '#A8486B', sleeves: ['#8D3A58', '#752F49'], beard: '#B9BEC4', light: '#D5D9DD', dark: '#8F969D' }
  ].map((look) => Object.assign({}, DWARF, {
    sleeve: look.sleeves,
    torso: DWARF.torso.replace('#5468B4', look.coat),
    head: DWARF.head.replace('#2F9455', look.hat).replace('#DB7A2E', look.beard)
      .replace('#EE9345', look.light).replace(/#B75E1E/g, look.dark)
  }));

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
  const easeIn = (t) => t * t;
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
      return end;
    }

    /* p: x, y (feet, px), scale, dir (1 right, -1 left), lean and spin (deg),
       squash (1 = none), wide (width, 1 = normal), drop (how far the body sinks), head (deg), dizzy,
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
        .scale((p.dir * p.scale * (p.wide || 1)) / Math.sqrt(squash), p.scale * squash)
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
      const nearEnd = drawLimb(nearArm, nearHand, lower(rig.shoulders[0]), place(p.hands[0]), rig.arm, 1);
      drawLimb(farArm, farHand, lower(rig.shoulders[1]), place(p.hands[1]), rig.arm, 1);
      return { matrix, nearHand: nearEnd };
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
    split: 5.6,       // they lose their grip and square up
    rounds: 6.1       // the first round starts
  };

  // Works out when the rest happens once the rounds of a fight are known.
  function timeFight(rounds) {
    const total = rounds.reduce((sum, round) => sum + round.seconds, 0);
    const brawl = BEAT.rounds + total + 0.4;  // they vanish into a cloud of snow
    const burst = brawl + 1.7;                // it bursts: one of them has the gift
    return Object.assign({}, BEAT, {
      charge: BEAT.rounds + total,            // they run at each other
      brawl,
      burst,
      climb: burst + 2,                       // Santa jumps back up
      resume: burst + 3,                      // sleigh sets off again
      end: burst + 4.5                        // everyone has left the ground
    });
  }

  // Tug-of-war: [time, sideways pull]. Negative is towards the dwarf.
  const PULLS = [[3.45, 0], [3.9, -20], [4.3, 16], [4.75, -30], [5.2, 30], [5.6, 0]];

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

  /* ---------- Props ----------
     Held props lie along +x from the hand. Everything else is drawn around its
     own origin. */
  const PROPS = {
    cane: `<path d="M-12 0H56C76 0 76 -28 59 -28C50 -28 47 -21 48 -15" fill="none" stroke="${RED}" stroke-width="11" stroke-linecap="round"/>
      <path d="M-8 0H56C76 0 76 -28 59 -28C50 -28 47 -21 48 -15" fill="none" stroke="#FFFDF8" stroke-width="8" stroke-dasharray="8 9"/>`,
    sack: `<path d="M0 0H34" stroke="#A97A1B" stroke-width="5"/><path d="M30 0C40 -44 100 -40 104 0C100 40 40 44 30 0Z" fill="#8A6640"/>
      <path d="M40 -10C60 -26 84 -20 92 -4" stroke="#A98357" stroke-width="4" fill="none" stroke-linecap="round"/><circle cx="33" cy="0" r="7" fill="${GOLD}"/>`,
    fish: `<path d="M-4 0L-20 -13L-15 0L-20 13Z" fill="#5E93AB"/><path d="M-6 0C10 -22 46 -20 62 0C46 20 10 22 -6 0Z" fill="#7FB3C9"/>
      <path d="M6 5C22 14 40 13 54 4" stroke="#DDEFF6" stroke-width="5" fill="none" stroke-linecap="round"/><circle cx="48" cy="-4" r="3.4" fill="#22150B"/><path d="M34 -9C30 -3 30 4 34 9" stroke="#5E93AB" stroke-width="2.5" fill="none"/>`,
    mallet: `<path d="M-8 0H52" stroke="#A9743F" stroke-width="7" stroke-linecap="round"/><rect x="44" y="-27" width="34" height="54" rx="7" fill="#D9A05B"/>
      <path d="M44 -14H78M44 14H78" stroke="${RED}" stroke-width="6"/>`,
    tree: `<path d="M-14 0H16" stroke="#7A4A22" stroke-width="11"/><path d="M12 -36L62 0L12 36ZM42 -29L86 0L42 29ZM68 -21L110 0L68 21Z" fill="#2F8A4E"/>
      <circle cx="26" cy="-16" r="5" fill="${RED}"/><circle cx="34" cy="13" r="5" fill="${GOLD}"/><circle cx="58" cy="-9" r="5" fill="#56A9D1"/><circle cx="80" cy="6" r="5" fill="${RED}"/><circle cx="111" cy="0" r="7" fill="${GOLD}"/>`,
    blower: `<path d="M-18 -16H22L40 -9V9L22 16H-18Z" fill="${RED}"/><path d="M38 -10L66 -23V23L38 10Z" fill="#4A5A63"/>
      <path d="M-14 -16C-14 -34 14 -34 14 -16" stroke="#23190F" stroke-width="6" fill="none"/><circle cx="0" cy="0" r="8" fill="${GOLD}"/>`,
    ornament: `<circle r="21" fill="${RED}"/><path d="M-20 -5C-8 3 8 3 20 -5M-20 6C-8 14 8 14 20 6" stroke="${GOLD}" stroke-width="4" fill="none"/>
      <rect x="-6" y="-28" width="12" height="9" rx="2" fill="${GOLD}"/><circle cx="-8" cy="-10" r="4" fill="#fff" opacity="0.6"/>`,
    bell: `<path d="M-62 0C-48 -18 -52 -60 -46 -92C-40 -132 -20 -150 0 -150C20 -150 40 -132 46 -92C52 -60 48 -18 62 0Z" fill="${GOLD}"/>
      <path d="M-62 0C-48 -18 -52 -60 -46 -92C-42 -118 -32 -134 -20 -143C-30 -100 -28 -40 -34 0Z" fill="#F3CB66"/>
      <path d="M-55 -14C-20 -6 20 -6 55 -14" stroke="#A97A1B" stroke-width="5" fill="none"/>
      <path d="M0 -150C-26 -176 -44 -158 -30 -146C-18 -140 -8 -146 0 -150C8 -146 18 -140 30 -146C44 -158 26 -176 0 -150Z" fill="${RED}"/>`,
    snowman: `<g class="xmas-cloud"><circle cy="-32" r="38"/><circle cy="-88" r="27"/></g><circle cx="4" cy="-92" r="3" fill="#22150B"/><circle cx="18" cy="-92" r="3" fill="#22150B"/>
      <path d="M12 -86L36 -81L12 -79Z" fill="#EE8A2E"/><path d="M-24 -104C-20 -128 -26 -138 -44 -142C-16 -156 18 -138 25 -106Z" fill="#2F9455"/><circle cx="-44" cy="-141" r="7" fill="${GOLD}"/>`
  };

  const snowball = (x, y, r, turn) => `<g transform="translate(${x} ${y}) rotate(${turn || 0})"><circle r="${r}" class="xmas-cloud"/>
    <path d="M${-r * 0.5} ${-r * 0.2}C${-r * 0.2} ${-r * 0.7} ${r * 0.4} ${-r * 0.6} ${r * 0.5} 0" class="xmas-swirl"/></g>`;
  const prop = (name, x, y, turn, size) =>
    `<g transform="translate(${x} ${y}) rotate(${turn || 0}) scale(${size || 1})">${PROPS[name]}</g>`;

  // A comic-book "BONK!" that pops up for half a second after an impact.
  function impact(age, x, y, word) {
    if (age < 0 || age > 0.55) return '';
    const size = easeOut(clamp01(age / 0.12)) * (1 + age * 0.3);
    return `<g transform="translate(${x} ${y}) rotate(-8) scale(${size})" opacity="${1 - part(age, 0.4, 0.55)}">
      <path d="M0 -44L12 -27L34 -36L32 -17L58 -14L42 1L60 17L33 18L34 38L12 28L0 46L-12 28L-34 38L-33 18L-60 17L-42 1L-58 -14L-32 -17L-34 -36L-12 -27Z"
        fill="#FFD75E" stroke="${RED}" stroke-width="3.5" stroke-linejoin="round"/>
      <text y="7" class="xmas-word">${word}</text></g>`;
  }

  function bubble(x, y, text, opacity) {
    const width = text.length * 9.4 + 26;
    return `<g transform="translate(${x} ${y})" opacity="${opacity === undefined ? 1 : opacity}">
      <path d="M-7 13L0 26L9 13Z" class="xmas-bubble"/><rect x="${-width / 2}" y="-16" width="${width}" height="31" rx="15" class="xmas-bubble"/>
      <path d="M-6 12H8V16H-6Z" fill="#FFFFFF"/><text y="5.5" class="xmas-speech">${text}</text></g>`;
  }

  /* ---------- Fight moves ----------
     A move is a function of the seconds since it began. It gets a scene whose
     distances are in artwork units from the middle of the fight, with y negative
     upwards. scene.d is the dwarf (on the left), scene.s is Santa. Every move
     starts and ends with both in their fighting stance, so any two can follow
     each other. */

  const STANCE_X = 98;

  // A hand held out at an angle (0 = forwards, 90 = up); reach 1 = straight arm.
  function hold(rig, side, degrees, reach) {
    const from = rig.shoulders[side];
    const length = rig.arm * 2 * reach;
    const radians = (degrees * Math.PI) / 180;
    return { x: from.x + Math.cos(radians) * length, y: from.y - Math.sin(radians) * length };
  }

  function fightingStance(rig, side, time) {
    const beat = Math.sin(time * 9 + side);
    return {
      px: side * STANCE_X, lift: 0, dir: -side, lean: 4, head: 0, drop: 3 + beat * 2, spin: 0,
      feet: [{ x: -9, y: 0 }, { x: 9, y: 0 }],
      hands: [hold(rig, 0, 2 + beat * 6, 0.72), hold(rig, 1, 22 - beat * 6, 0.62)]
    };
  }

  // Follows [time, position] marks, running whenever the position changes.
  function moveAlong(person, t, marks) {
    const at = (time) => {
      for (let i = 1; i < marks.length; i++) {
        if (time < marks[i][0]) return mix(marks[i - 1][1], marks[i][1], smooth(part(time, marks[i - 1][0], marks[i][0])));
      }
      return marks[marks.length - 1][1];
    };
    person.px = at(t);
    const speed = (at(t + 0.02) - at(t)) / 0.02;
    if (Math.abs(speed) > 25) {
      const cycle = runCycle(person.px, 1);
      person.feet = cycle.feet;
      person.lift += cycle.hop;
      person.lean += Math.max(-10, Math.min(10, speed * person.dir * 0.03));
    }
  }

  // Sent flying by a blow, sees stars, then trots back.
  function knock(scene, person, age, options) {
    if (age < 0) return;
    const { back, height = 50, spins = 0, stun = 0.6 } = options;
    const fly = part(age, 0, 0.5);
    const away = Math.sign(back);
    const returned = smooth(part(age, 0.5 + stun, 1.05 + stun));
    person.px += back * easeOut(fly) * (1 - returned);
    person.lift += arc(fly) * height;
    person.spin = away * 360 * spins * easeOut(fly);
    person.dizzy = age < 0.45 + stun;
    if (person.dizzy) {
      person.head = Math.sin(age * 14) * 11;
      person.lean = -10 * (1 - fly) - 4;
      person.hands = [{ x: 14, y: 80 + Math.sin(age * 30) * 12 }, { x: 104, y: 76 - Math.sin(age * 30) * 12 }];
      if (fly >= 1) scene.front += dizzyUnits(age, person.px, -(person.tall + 4));
    } else if (returned < 1) {
      person.feet = runCycle(person.px, 1).feet;
    }
  }

  const dizzyUnits = (time, x, y) => [0, 1, 2].map((i) => {
    const angle = time * 6 + (i * Math.PI * 2) / 3;
    return star(x + Math.cos(angle) * 26, y + Math.sin(angle) * 7, 0.6, time * 120);
  }).join('');

  // Angle of an arm that winds up, strikes at a moment and relaxes again.
  function strike(t, at, rest, up, down) {
    const wind = smooth(part(t, at - 0.45, at - 0.13));
    const hit = part(t, at - 0.13, at);
    const relax = smooth(part(t, at + 0.2, at + 0.5));
    return mix(mix(mix(rest, up, wind), down, hit * hit), rest, relax);
  }

  function arm(scene, person, rig, degrees, reach, name, turn, size) {
    person.hands[0] = hold(rig, 0, degrees, reach);
    if (name) scene.held.push({ person, markup: PROPS[name], turn: -(degrees + (turn || 0)), size: size || 1 });
  }

  // Snow flying off in all directions.
  function splat(age, x, y, amount) {
    if (age < 0 || age > 0.5) return '';
    let flakes = '';
    for (let i = 0; i < (amount || 9); i++) {
      const angle = i * 2.4;
      const reach = (18 + ((i * 29) % 34)) * easeOut(age / 0.5);
      flakes += `<circle cx="${x + Math.cos(angle) * reach}" cy="${y + Math.sin(angle) * reach + age * age * 90}"
        r="${(3 + (i % 3) * 2) * (1 - age)}" class="xmas-puff" opacity="${1 - age / 0.5}"/>`;
    }
    return flakes;
  }

  const SANTA_MOVES = {
    snowballs(t, scene) {
      const { d, s } = scene;
      const throws = [0.55, 1.15, 1.75];
      const next = throws.find((at) => t < at + 0.3) || 1.75;
      arm(scene, s, SANTA, strike(t, next, 0, 150, 10), 0.95);
      d.drop += arc(part(t, 1.05, 1.6)) * 30; // ducks under the second one
      throws.forEach((at, i) => {
        const fly = part(t, at, at + 0.28);
        if (t > at - 0.4 && t < at) return;
        const passes = i === 1;
        if (fly > 0 && (fly < 1 || passes) && t < at + 0.6) {
          const travel = passes ? part(t, at, at + 0.6) : fly;
          scene.front += snowball(mix(48, passes ? -330 : -88, travel), -112 - arc(travel) * 24, 11, t * 700);
        }
        if (!passes) scene.front += splat(t - at - 0.28, -92, -104);
      });
      if (t > 0.83 && t < 1.1) d.lean = -14;
      knock(scene, d, t - 2.03, { back: -60, height: 30, stun: 0.1 });
      scene.front += impact(t - 2.03, -100, -120, 'SPLAT!');
    },

    caneSword(t, scene) {
      const { d, s } = scene;
      moveAlong(s, t, [[0.2, 98], [0.6, -8], [2.1, -8], [2.8, 98]]);
      const low = t < 1.05;
      arm(scene, s, SANTA, low ? strike(t, 0.8, 20, 70, -48) : strike(t, 1.55, 20, 150, 8), 0.95, 'cane', 12);
      d.lift += arc(part(t, 0.62, 1.05)) * 62; // hops over the low swing
      const flat = arc(part(t, 1.55, 1.85));
      d.squash = 1 - flat * 0.45;
      knock(scene, d, t - 1.55, { back: -28, height: 0, stun: 0.3 });
      scene.front += impact(t - 1.55, -92, -160, 'BONK!');
    },

    sackSwing(t, scene) {
      const { d, s } = scene;
      moveAlong(s, t, [[0.7, 98], [1.3, 14], [1.9, 14], [2.6, 98]]);
      const whirl = t < 1.4 ? 90 - 1080 * easeIn(part(t, 0.1, 1.4)) : -90 * part(t, 1.4, 1.7);
      arm(scene, s, SANTA, t < 1.4 ? 70 : 10, 0.9, 'sack', whirl);
      s.lean += Math.sin(t * 16) * 6 * (1 - part(t, 1.3, 1.6));
      knock(scene, d, t - 1.4, { back: -175, height: 105, spins: 2, stun: 0.25 });
      scene.front += impact(t - 1.4, -90, -95, 'WHAM!');
    },

    boomerang(t, scene) {
      const { d, s } = scene;
      const out = part(t, 0.55, 1.1);
      const back = part(t, 1.1, 2);
      const flying = t > 0.55 && t < 2;
      arm(scene, s, SANTA, t < 0.9 ? strike(t, 0.55, 20, 150, 5) : 25, 0.95, flying ? null : 'cane', 40);
      if (flying) {
        const x = back > 0 ? mix(-320, 60, smooth(back)) : mix(48, -320, easeOut(out));
        const y = back > 0 ? -118 : -118 - arc(out) * 60;
        scene.front += prop('cane', x, y, -t * 1100, 0.9);
      }
      d.drop += arc(part(t, 0.55, 1)) * 34;
      if (t > 1 && t < 1.6) { // laughs too soon
        d.lift += Math.abs(Math.sin(t * 18)) * 6;
        d.head = -14;
        scene.front += bubble(d.px, -190, 'Missed!');
      }
      knock(scene, d, t - 1.62, { back: 44, height: 26, stun: 0.25 });
      scene.front += impact(t - 1.62, -108, -130, 'BOINK!');
    },

    bellDrop(t, scene) {
      const { d, s } = scene;
      const drop = part(t, 0.55, 0.9);
      const lift = smooth(part(t, 2.1, 2.5));
      const rings = [1.35, 1.75];
      moveAlong(s, t, [[0.8, 98], [1.1, 10], [2, 10], [2.7, 98]]);
      arm(scene, s, SANTA, t < 0.9 ? 95 : strike(t, t < 1.5 ? 1.35 : 1.75, 20, 120, 12), 0.95, 'cane', 10);
      if (t < 0.6) scene.front += bubble(s.px, -222, 'Ding dong!');
      let shake = 0;
      rings.forEach((at) => {
        const age = t - at;
        if (age < 0 || age > 0.5) return;
        shake += Math.sin(age * 70) * 7 * (1 - age / 0.5);
        for (let i = 0; i < 3; i++) {
          scene.front += `<circle cx="-98" cy="-76" r="${70 + age * 170 + i * 16}" fill="none" stroke="${GOLD}" stroke-width="4" opacity="${0.8 * (1 - age / 0.5)}"/>`;
        }
        scene.front += impact(age, -20, -150, 'DONG!');
      });
      if (drop > 0 && lift < 1) {
        scene.front = prop('bell', -98 + shake, -mix(620, 0, drop * drop) - lift * 620, shake * 0.8) + scene.front;
      }
      scene.front += splat(t - 0.9, -98, -8, 14);
      if (t > 0.9) {
        d.px += Math.sin(t * 60) * 5 * (1 - part(t, 2.2, 2.9));
        d.dizzy = t < 2.8;
        if (t > 2.4 && t < 2.8) scene.front += dizzyUnits(t, d.px, -166);
      }
    },

    snowBlower(t, scene) {
      const { d, s } = scene;
      const on = part(t, 0.45, 0.6) * (1 - part(t, 1.75, 1.9));
      const pushed = smooth(part(t, 0.6, 1.7));
      const popped = part(t, 2.35, 2.55);
      arm(scene, s, SANTA, -14 + Math.sin(t * 60) * on * 2, 0.75, 'blower', 14);
      s.hands[1] = hold(SANTA, 1, -20, 0.6);
      s.lean = 10 * on;
      d.px -= pushed * 85 * (1 - smooth(part(t, 2.6, 3)));
      d.lean = 24 * on;
      if (on) d.hands = [{ x: 96, y: 60 }, { x: 108, y: 74 }];
      if (t > 0.45 && t < 2.1) {
        for (let i = 0; i < 26; i++) {
          const life = (t * 2.1 + i / 26) % 1;
          const born = t - life / 2.1;
          if (born < 0.5 || born > 1.8) continue;
          scene.front += `<circle cx="${mix(16, d.px - 10, life)}" cy="${-88 + (((i * 47) % 60) - 30) * life + Math.sin(i + t * 9) * 5}"
            r="${4 + life * 9}" class="xmas-puff" opacity="${0.95 - life * 0.4}"/>`;
        }
      }
      const frozen = part(t, 1.2, 1.75);
      if (frozen > 0 && t < 2.35) {
        d.hidden = frozen > 0.8;
        scene.front += prop('snowman', d.px + (t > 2 ? Math.sin(t * 70) * 4 : 0), 0, 0, frozen);
      }
      if (popped > 0) {
        scene.front += splat(t - 2.35, d.px, -60, 18);
        d.lift += arc(popped) * 26;
      }
    },

    bellyBounce(t, scene) {
      const { d, s } = scene;
      moveAlong(s, t, [[0.2, 125], [0.95, -20], [1.4, 30], [2.4, 98]]);
      const leap = part(t, 0.55, 1.35);
      s.lift += arc(leap) * 72;
      s.lean = -14 * arc(leap);
      s.squash = 1 - 0.18 * arc(part(t, 0.92, 1.15));
      if (leap > 0 && leap < 1) s.hands = [{ x: 20, y: 70 }, { x: 104, y: 66 }];
      if (t < 0.55) scene.front += bubble(s.px, -222, 'Ho ho ho!');
      knock(scene, d, t - 0.97, { back: -190, height: 85, spins: 1, stun: 0.5 });
      scene.front += impact(t - 0.97, -70, -100, 'BOING!');
    },

    lightsLasso(t, scene) {
      const { d, s } = scene;
      const thrown = smooth(part(t, 0.85, 1.15));
      const spin = part(t, 1.35, 2.2);
      const tied = t > 1.15 && t < 2.25;
      arm(scene, s, SANTA, t < 0.85 ? 80 + Math.sin(t * 20) * 8 : mix(60, 20, thrown), 0.95);
      const bulbs = (cx, cy, rx, ry, turn) => {
        let loop = `<ellipse cx="${cx}" cy="${cy}" rx="${rx}" ry="${ry}" fill="none" stroke="#3E7A4C" stroke-width="3"/>`;
        for (let i = 0; i < 8; i++) {
          const angle = turn + (i * Math.PI) / 4;
          loop += `<circle cx="${cx + Math.cos(angle) * rx}" cy="${cy + Math.sin(angle) * ry}" r="4.6" fill="${[RED, GOLD, '#4F9F56', '#56A9D1'][i % 4]}"/>`;
        }
        return loop;
      };
      const hand = { x: s.px - 34, y: -150 };
      if (t < 1.15) {
        const cx = mix(s.px - 20, d.px, thrown);
        const cy = mix(-206, -70, thrown);
        scene.front += `<path d="M${hand.x} ${hand.y}Q${(hand.x + cx) / 2} ${cy - 20} ${cx + 30} ${cy}" stroke="#3E7A4C" stroke-width="3" fill="none"/>` +
          bulbs(cx, cy, mix(48, 38, thrown), 13, t * 14);
      }
      if (tied) {
        d.wide = Math.cos(easeOut(spin) * Math.PI * 10) || 0.1;
        d.hands = [{ x: 46, y: 118 }, { x: 78, y: 118 }];
        d.lift += arc(spin) * 14;
        [-52, -68, -84].forEach((y, i) => {
          scene.front += bulbs(d.px, y - d.lift, 36, 8, t * (spin > 0 && spin < 1 ? 22 : 2) + i);
        });
        scene.front += `<path d="M${hand.x + 14} -112Q${(s.px + d.px) / 2} ${-60 - (1 - spin) * 30} ${d.px + 36} -68" stroke="#3E7A4C" stroke-width="3" fill="none"/>`;
      }
      if (t > 2.2) {
        d.dizzy = t < 2.85;
        d.px += Math.sin(t * 9) * 12 * (1 - part(t, 2.6, 3));
        if (d.dizzy) scene.front += dizzyUnits(t, d.px, -166);
      }
    },

    giantSnowball(t, scene) {
      const { d, s } = scene;
      const roll = easeIn(part(t, 0.3, 2));
      const x = mix(38, -270, roll);
      const radius = mix(16, 58, part(t, 0.2, 1.3));
      const caught = x - radius < -86;
      moveAlong(s, t, [[0.3, 98], [0.95, 78], [1.3, 78], [2.2, 98]]);
      if (t < 1.2) s.hands = [hold(SANTA, 0, -20, 0.9), hold(SANTA, 1, -5, 0.8)];
      if (t < 2) scene.front += snowball(x, -radius, radius, -(38 - x) * 1.1);
      scene.front += splat(t - 2, -270, -50, 20) + impact(t - 2, -262, -70, 'CRASH!');
      if (caught && t < 2) {
        // Stuck to the ball and rolled along with it.
        const turn = (-86 - (x - radius)) / radius;
        d.px = x - Math.cos(turn) * radius * 0.95;
        d.lift = Math.max(-28, radius - Math.sin(turn) * radius * 0.95 - 70);
        d.spin = -turn * 57;
        d.dizzy = true;
        d.hands = [{ x: 20, y: 60 }, { x: 104, y: 60 }];
      } else if (t >= 2) {
        const back = part(t, 2.35, 3);
        d.dizzy = back === 0;
        moveAlong(d, t, [[2.35, -270], [3, -98]]);
        if (d.dizzy) scene.front += dizzyUnits(t, d.px, -166);
      }
    },

    treeLance(t, scene) {
      const { d, s } = scene;
      const jabs = [0.7, 1.15, 1.7];
      const jab = jabs.reduce((sum, at) => sum + arc(part(t, at - 0.15, at + 0.2)), 0);
      moveAlong(s, t, [[0.1, 98], [0.5, 70], [2, 50], [2.6, 98]]);
      s.lean += jab * 9;
      arm(scene, s, SANTA, -8, 0.55 + jab * 0.42, 'tree', 14);
      s.hands[1] = hold(SANTA, 1, -14, 0.6 + jab * 0.3);
      if (t < 1.6) {
        d.px -= jab * 16;
        d.lean = -jab * 12;
        d.lift += jab * 14;
      }
      if (t > 0.7 && t < 1.5) scene.front += bubble(d.px, -190, 'That tickles!');
      knock(scene, d, t - 1.7, { back: -130, height: 60, spins: 1, stun: 0.15 });
      scene.front += impact(t - 1.7, -98, -90, 'POKE!');
    },

    surpriseBox(t, scene) {
      const { d, s } = scene;
      const lid = part(t, 1.45, 1.55);
      const punch = easeOut(lid) * (1 - smooth(part(t, 1.9, 2.3)));
      const boxX = 6;
      moveAlong(s, t, [[0.1, 98], [0.45, 50], [0.7, 50], [1.1, 104], [2.4, 98]]);
      if (t < 0.5) s.hands = [hold(SANTA, 0, -25, 0.8), hold(SANTA, 1, -10, 0.7)];
      if (t > 0.8 && t < 1.45) {
        moveAlong(d, t, [[0.8, -98], [1.2, -58]]);
        d.lean = 12;
        d.head = 8;
        scene.front += bubble(d.px, -190, 'For me?');
      } else if (t >= 1.45) {
        d.px = mix(-58, -98, part(t, 1.45, 1.6));
      }
      const x = t < 0.5 ? s.px - 48 : boxX;
      const y = t < 0.5 ? -mix(80, 22, part(t, 0.35, 0.5)) : -22;
      const size = 1.25 * (1 - part(t, 2.5, 2.8));
      if (punch > 0) {
        let spring = `M${x} -40`;
        for (let i = 1; i <= 8; i++) spring += `L${x - (i / 8) * 88 * punch} ${-44 - i * 5 + (i % 2 ? 9 : -9)}`;
        scene.front += `<path d="${spring}" fill="none" stroke="#7C8A92" stroke-width="4"/>
          <g transform="translate(${x - 96 * punch} -88)"><rect x="8" y="-11" width="15" height="22" rx="4" fill="#FFFDF8" stroke="#D5CFC0"/>
          <path d="M10 -15C-12 -28 -34 -20 -32 2C-31 20 -8 24 10 15Z" fill="${RED}"/><path d="M-14 12C-22 4 -12 -6 -2 0" stroke="#8E1F1A" stroke-width="3.5" fill="none"/></g>`;
      }
      if (size > 0) scene.front += `<g transform="translate(${x} ${y}) rotate(${t > 1 && t < 1.45 ? Math.sin(t * 60) * 5 : 0}) scale(${size})">${GIFT_MARKUP}</g>`;
      knock(scene, d, t - 1.52, { back: -185, height: 95, spins: 2, stun: 0.2 });
      scene.front += impact(t - 1.52, -96, -110, 'POW!');
    },

    ornamentBowling(t, scene) {
      const { d, s } = scene;
      const rolls = [0.55, 1.35];
      const next = t < 0.95 ? rolls[0] : rolls[1];
      arm(scene, s, SANTA, strike(t, next, -50, -150, -40), 0.95);
      s.lean += arc(part(t, next - 0.3, next + 0.3)) * 14;
      rolls.forEach((at, i) => {
        if (t < at || t > at + 0.75) return;
        const x = mix(52, i ? -108 : -340, i ? part(t, at, at + 0.35) : part(t, at, at + 0.75));
        if (i && t > at + 0.35) return;
        scene.front += prop('ornament', x, -21, (x - 52) * 2.6);
      });
      d.lift += arc(part(t, 0.72, 1.12)) * 62;
      knock(scene, d, t - 1.7, { back: 26, height: 88, spins: -1, stun: 0.2 });
      scene.front += impact(t - 1.7, -100, -40, 'STRIKE!');
    }
  };

  const DWARF_MOVES = {
    fishSlap(t, scene) {
      const { d, s } = scene;
      moveAlong(d, t, [[0.2, -98], [0.55, 14], [1.8, 14], [2.4, -98]]);
      const slaps = [0.85, 1.25, 1.65];
      const at = slaps.find((time) => t < time + 0.2) || 1.65;
      const low = slaps.indexOf(at) === 1;
      d.lift += arc(part(t, at - 0.25, at + 0.12)) * 34;
      arm(scene, d, DWARF, low ? strike(t, at, 20, -40, 95) : strike(t, at, 20, 150, 15), 0.95, 'fish');
      slaps.forEach((time, i) => {
        const age = t - time;
        if (age > 0 && age < 0.35) s.head = (i === 1 ? -24 : 20) * (1 - age / 0.35);
        scene.front += impact(age, 74, -150, i === 2 ? 'SMACK!' : 'SLAP!');
      });
      knock(scene, s, t - 1.65, { back: 26, height: 0, stun: 0.05 });
    },

    headbutt(t, scene) {
      const { d, s } = scene;
      moveAlong(d, t, [[0, -98], [0.45, -128], [0.95, 38], [1.3, 0], [2.1, -98]]);
      d.lean = 30 * part(t, 0.4, 0.6) * (1 - part(t, 0.95, 1.2));
      d.head = 18 * part(t, 0.4, 0.6) * (1 - part(t, 0.95, 1.2));
      if (t < 0.45) {
        d.feet[0] = { x: -9 + Math.sin(t * 34) * 8, y: 2 };
        scene.front += splat(t % 0.22, d.px - 14, -4, 4);
      }
      knock(scene, s, t - 0.95, { back: 90, height: 34, stun: 0.35 });
      scene.front += impact(t - 0.95, 74, -96, 'OOF!');
    },

    toeStomp(t, scene) {
      const { d, s } = scene;
      moveAlong(d, t, [[0.1, -98], [0.5, 34], [1.3, 34], [2, -98]]);
      d.lift += arc(part(t, 0.45, 0.95)) * 92;
      if (t > 1 && t < 1.5) scene.front += bubble(d.px, -190, 'Hee hee!');
      const sore = t - 0.95;
      if (sore > 0 && sore < 1.4) { // hops about holding his foot
        s.lift += Math.abs(Math.sin(sore * 9)) * 20;
        s.px += Math.sin(sore * 4.5) * 16;
        s.feet = [{ x: -4, y: 0 }, { x: 26, y: 26, turn: -30 }];
        s.hands = [{ x: 104, y: 142 }, { x: 112, y: 138 }];
        s.head = Math.sin(sore * 18) * 8;
      }
      scene.front += impact(sore, 78, -34, 'STOMP!');
    },

    toyMallet(t, scene) {
      const { d, s } = scene;
      moveAlong(d, t, [[0.15, -98], [0.6, 6], [1.6, 6], [2.3, -98]]);
      d.lift += arc(part(t, 0.7, 1.25)) * 78;
      arm(scene, d, DWARF, strike(t, 1.1, 40, 155, 2), 0.95, 'mallet');
      s.squash = 1 - 0.42 * arc(part(t, 1.1, 1.5));
      knock(scene, s, t - 1.1, { back: 10, height: 0, stun: 0.35 });
      scene.front += impact(t - 1.1, 90, -200, 'BOP!');
    }
  };

  // Three friends climb all over Santa.
  function clingToSanta(t, scene) {
    const { s, buddies } = scene;
    s.lean = Math.sin(t * 7) * 9;
    s.px += Math.sin(t * 3.5) * 12;
    s.hands = [{ x: 30 + Math.sin(t * 13) * 12, y: 70 }, { x: 112, y: 64 + Math.sin(t * 15) * 14 }];
    s.head = Math.sin(t * 11) * 9;
    const spots = [
      { px: s.px - 50, lift: 0, dir: 1, lean: 20 + Math.sin(t * 12) * 5 },
      { px: s.px + 6, lift: 118 + Math.sin(t * 14) * 4, dir: -1, lean: Math.sin(t * 9) * 10 },
      { px: s.px + 56, lift: Math.abs(Math.sin(t * 8)) * 14, dir: -1, lean: 18 }
    ];
    buddies.forEach((b, i) => Object.assign(b, spots[i], {
      visible: true, feet: [{ x: -8, y: 0 }, { x: 6, y: 0 }],
      hands: [{ x: 98, y: 88 + Math.sin(t * 16 + i) * 9 }, { x: 102, y: 74 - Math.sin(t * 16 + i) * 9 }]
    }));
  }

  function callBuddies(t, scene) {
    const { d, s, buddies } = scene;
    d.hands = [hold(DWARF, 0, t < 0.7 ? 60 : 70 + Math.sin(t * 16) * 20, 0.8), hold(DWARF, 1, t < 0.7 ? 60 : 95 - Math.sin(t * 16) * 20, 0.8)];
    if (t < 0.9) {
      d.dir = -1;
      scene.front += bubble(d.px, -190, 'Boys! Help!');
    } else {
      d.lift += Math.abs(Math.sin(t * 9)) * 12;
    }
    if (t > 1.5) clingToSanta(t, scene);
    if (t >= 1.9) return;
    const spots = [s.px - 50, s.px + 6, s.px + 56];
    const heights = [0, 118, 0];
    buddies.forEach((b, i) => {
      const run = part(t, 0.35 + i * 0.12, 1.45 + i * 0.12);
      const jump = part(t, 1.45 + i * 0.12, 1.78 + i * 0.06);
      const edge = -(scene.halfWidth + 90 + i * 70);
      const cycle = runCycle(mix(edge, 10 - i * 18, run), 1);
      if (jump >= 1) return;
      Object.assign(b, {
        visible: true, dir: 1, dizzy: false, spin: 0, lean: 12, head: -5,
        px: mix(mix(edge, 10 - i * 18, run), spots[i], jump),
        lift: cycle.hop + mix(0, heights[i], jump) + arc(jump) * 80, feet: cycle.feet,
        hands: [hold(DWARF, 0, 50, 0.9), hold(DWARF, 1, 60, 0.9)]
      });
    });
  }

  /* A giant snow worm in a knitted scarf. The back of its mouth goes behind the
     dwarf and the rest in front, so that he can be swallowed. */
  function drawWorm(scene, x, height, open, bulge, sway) {
    if (height <= 0) return;
    const top = { x: x + Math.sin(sway) * 16, y: -height };
    const across = 44 + bulge * 10;
    const lip = 3 + open * 17;
    scene.rear += `<ellipse cx="${top.x}" cy="${top.y - 26}" rx="${across - 2}" ry="${lip}" fill="#7A2E3E"/>`;
    let markup = '';
    for (let y = -10, i = 0; y < height - 24; y += 15, i++) {
      const along = y / height;
      markup += `<ellipse cx="${x + Math.sin(sway * along) * 16}" cy="${-y}" rx="${39 + Math.sin(i * 1.3) * 1.5}" ry="17"
        fill="${i % 2 ? '#E8F3F8' : '#A9D0E1'}" stroke="#6FA3BC" stroke-width="2"/>`;
    }
    const look = scene.lookFrom(top.x, top.y);
    const eye = (side) => `<circle cx="${side * 17}" cy="-3" r="10.5" fill="#fff" stroke="#6FA3BC" stroke-width="2"/>
      <circle cx="${side * 17 + look.x * 4.5}" cy="${-3 + look.y * 4.5}" r="5" fill="#22150B"/>`;
    markup += `<g transform="translate(${top.x} ${top.y})">
      <path d="M${-across} -26C-50 12 -38 38 0 38C38 38 50 12 ${across} -26C${across * 0.7} ${-26 + lip * 1.35} ${-across * 0.7} ${-26 + lip * 1.35} ${-across} -26Z"
        fill="#C4E0EC" stroke="#6FA3BC" stroke-width="2.5"/>
      <path d="M-11 ${-25 + lip}V${-13 + lip}H-1V${-25 + lip}M1 ${-25 + lip}V${-13 + lip}H11V${-25 + lip}" fill="#fff" stroke="#6FA3BC" stroke-width="1.5"/>
      <circle cx="-34" cy="10" r="7" fill="#F2A7B5" opacity="0.7"/><circle cx="34" cy="10" r="7" fill="#F2A7B5" opacity="0.7"/>${eye(-1)}${eye(1)}
      <path d="M-40 36C-20 48 20 48 40 36" stroke="${RED}" stroke-width="15" fill="none" stroke-linecap="round"/>
      <path d="M24 44L32 82" stroke="${RED}" stroke-width="14"/><path d="M27 58L31 76" stroke="#FFFDF8" stroke-width="14" stroke-dasharray="4 6"/></g>`;
    for (let i = 0; i < 7; i++) markup += `<circle cx="${x - 54 + i * 18}" cy="${-3 - (i % 2) * 5}" r="${13 + (i % 3) * 2}" class="xmas-cloud"/>`;
    scene.worm = { x: top.x, y: top.y + 30 };
    scene.front += markup;
  }

  function summonWorm(t, scene) {
    const { d, s, buddies } = scene;
    const wormX = -98;
    if (scene.hasBuddies) {
      // The buddies feel the rumble, let go and run for it.
      if (t < 0.75) clingToSanta(t, scene);
      else {
        buddies.forEach((b, i) => {
          const flee = part(t, 0.75 + i * 0.08, 2 + i * 0.12);
          const from = [48, 104, 154][i];
          const x = mix(from, -(scene.halfWidth + 120), flee);
          const cycle = runCycle(x, 1);
          Object.assign(b, {
            visible: flee < 1, px: x, dir: -1, lean: 14, spin: 0, head: 0, feet: cycle.feet,
            lift: cycle.hop + (i === 1 ? 118 * (1 - part(flee, 0, 0.2)) : 0),
            hands: [hold(DWARF, 0, 100 + Math.sin(t * 20) * 20, 0.9), hold(DWARF, 1, 80, 0.9)]
          });
        });
      }
    }
    if (t < 1 && !(scene.hasBuddies && t < 0.3)) {
      s.hands[1] = { x: 104, y: 78 };
      scene.front += bubble(s.px, scene.hasBuddies && t < 0.75 ? -330 : -222, 'Oh, Wormy!');
    }

    // A bump in the snow races towards the dwarf.
    const dig = part(t, 0.5, 1.4);
    if (dig > 0 && dig < 1) {
      const x = mix(Math.min(scene.halfWidth, 420), wormX, smooth(dig));
      for (let i = 0; i < 6; i++) scene.front += `<circle cx="${x + i * 20 - 20}" cy="${2 - Math.sin(t * 30 + i) * 3}" r="${22 - i * 3}" class="xmas-cloud"/>`;
    }
    scene.shake = t > 0.5 && t < 1.7 ? Math.sin(t * 75) * 2.5 : 0;
    if (t > 0.8 && t < 1.45) {
      d.lift += Math.abs(Math.sin(t * 40)) * 4;
      d.head = 20;
      scene.front += bubble(d.px, -190, 'Uh-oh...');
    }

    const rise = easeOut(part(t, 1.42, 1.8));
    const sink = smooth(part(t, 3.75, 4.4));
    const swallow = smooth(part(t, 1.95, 2.35));
    const chew = part(t, 2.35, 2.95);
    const spit = part(t, 2.98, 3.55);
    const height = 205 * rise * (1 - sink);
    if (rise > 0) {
      const open = t < 2.3 ? 1 - swallow * 0.8 : t > 2.95 && t < 3.25 ? 1 : 0;
      const bulge = chew > 0 && chew < 1 ? Math.abs(Math.sin(t * 13)) : 0;
      drawWorm(scene, wormX, height, open, bulge, Math.sin(t * 5) * 1.2);
      scene.front += splat(t - 1.45, wormX, -20, 22);
      if (t > 3.45 && t < 3.95) scene.front += bubble(wormX + 76, -height - 58, 'Burp!');
    }
    if (rise > 0 && spit === 0) {
      // Head first into the mouth, boots waving.
      d.px = wormX + Math.sin(Math.sin(t * 5) * 1.2) * 16;
      d.lift = height - 70 + mix(38, -46, swallow) + 26;
      d.spin = 180 * Math.min(1, rise * 1.2);
      d.lean = 0;
      d.drop = 0;
      d.feet = [{ x: Math.sin(t * 26) * 13, y: 4 }, { x: -Math.sin(t * 26) * 13, y: 4 }];
      d.hidden = swallow >= 1;
    } else if (spit > 0) {
      const landing = -250;
      const back = part(t, 3.95, 4.55);
      d.px = back > 0 ? mix(landing, -98, smooth(back)) : mix(wormX, landing, spit);
      d.lift = spit < 1 ? mix(230, 0, spit * spit) + arc(spit) * 40 : 0;
      d.spin = -720 * spit;
      d.dizzy = back === 0;
      if (back > 0) d.feet = runCycle(d.px, 1).feet;
      if (spit >= 1 && d.dizzy) scene.front += dizzyUnits(t, d.px, -166);
      scene.front += impact(t - 2.98, wormX, -292, 'PTOO!');
    }
    if (t > 1.5 && t < 3.9) {
      s.lift += Math.abs(Math.sin(t * 8)) * 12;
      s.hands = [hold(SANTA, 0, 110, 0.95), hold(SANTA, 1, 70, 0.95)];
    }
  }

  const ROUND_SECONDS = { santa: 3.05, dwarf: 2.6, buddies: 3.4, worm: 4.6 };

  // Deals names in random order, using each one before any comes round again.
  function createDeck(names) {
    let pile = [];
    let last = null;
    return function deal() {
      if (!pile.length) {
        pile = names.slice();
        for (let i = pile.length - 1; i > 0; i--) {
          const j = Math.floor(Math.random() * (i + 1));
          [pile[i], pile[j]] = [pile[j], pile[i]];
        }
        if (pile[pile.length - 1] === last && pile.length > 1) pile.unshift(pile.pop());
      }
      last = pile.pop();
      return last;
    };
  }

  const dealSantaMove = createDeck(Object.keys(SANTA_MOVES));
  const dealDwarfMove = createDeck(Object.keys(DWARF_MOVES));

  /* Chooses the rounds of a fight. The odd fights bring in the worm and go to
     Santa, the even ones bring in the buddies and go to the dwarf; every fourth
     fight has both, starting with the first. Visitors can tip the result. */
  function planFight(number) {
    const santaRound = () => ({ seconds: ROUND_SECONDS.santa, play: SANTA_MOVES[dealSantaMove()] });
    const dwarfRound = () => ({ seconds: ROUND_SECONDS.dwarf, play: DWARF_MOVES[dealDwarfMove()] });
    const buddies = { seconds: ROUND_SECONDS.buddies, play: callBuddies };
    const worm = { seconds: ROUND_SECONDS.worm, play: summonWorm };
    const santaWins = number % 2 === 0;
    const hasBuddies = number % 4 === 0 || !santaWins;
    const rounds = number % 4 === 0
      ? [santaRound(), santaRound(), buddies, worm]
      : [santaRound(), dwarfRound(), santaRound(), santaWins ? worm : buddies];
    // With the worm about, the buddies have run off before the cloud.
    return { rounds, santaWins, hasBuddies, buddiesLeft: rounds.includes(worm), decided: false };
  }

  // Creates the front layer. update() draws the scene for one moment in time.
  function createFight(sleigh, theftX, plan, showHint) {
    const beat = timeFight(plan.rounds);
    let santaWins = plan.santaWins;
    const stage = document.createElement('div');
    stage.className = 'xmas-stage';
    stage.setAttribute('aria-hidden', 'true');
    stage.innerHTML = `<svg width="100%" height="100%">
      <g></g><g></g><g><path class="xmas-line" fill="none"/><g>${GIFT_MARKUP}</g></g><g></g>
      <path stroke="#A9743F" fill="none" stroke-linecap="round"/><g></g></svg>`;
    document.body.appendChild(stage);

    const [rear, bodies, giftLayer, arms, rod, effects] = stage.firstElementChild.children;
    const [line, gift] = giftLayer.children;
    const santa = createCharacter(SANTA, bodies, arms);
    const dwarf = createCharacter(DWARF, bodies, arms);
    const buddies = plan.hasBuddies ? BUDDIES.map((rig) => createCharacter(rig, bodies, arms)) : [];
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
      const size = 1.25 * smooth(part(time, beat.brawl - 0.1, beat.brawl + 0.2)) *
        (1 + 0.7 * part(time, beat.burst, beat.burst + 0.3));
      const fade = 1 - part(time, beat.burst, beat.burst + 0.3);
      if (size <= 0 || fade <= 0) return '';
      const s = scale * size;
      const cx = x + Math.sin(time * 23) * 5 * s;
      const cy = ground - 66 * s + Math.sin(time * 31) * 4 * s;
      let markup = '';

      // Fists and boots that shoot out of the cloud.
      for (let i = 0; i < 6; i++) {
        const pulse = time * 2.6 + i * 0.37;
        const punch = Math.max(0, Math.sin(pulse * Math.PI * 2));
        const angle = -160 + ((i * 67 + Math.floor(pulse) * 83) % 140);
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

    /* ----- Snowballs and the cursor ----- */

    const LANDS_AFTER = 0.18; // seconds a visitor's snowball is in the air
    const SHOUTS = {
      dwarf: ['Ouch!', 'Hey!', 'Not fair!'], santa: ['Oh my!', 'My beard!', 'Ho ho ow!'],
      buddy: ['Ack!', 'Eek!'], worm: ['Achoo!'], gift: ['Boing!']
    };
    const hits = {};          // last hit on each target
    const score = { dwarf: 0, santa: 0 };
    let thrown = [];          // snowballs thrown by the visitor
    let targets = [];         // what can be hit in this frame, in pixels
    let zone = null;          // where a miss still leaves a splat
    let now = -Infinity;
    let pointer = null;
    let pressed = null;
    let checkedControls = -Infinity;

    const isControl = (element) => Boolean(element && element.closest &&
      element.closest('a, button, input, select, textarea, label, summary, [role="button"], [role="tab"], [onclick], [tabindex="0"]'));

    function targetAt(x, y) {
      return targets.filter((t) => Math.hypot(x - t.x, y - t.y) < t.r)
        .sort((a, b) => Math.hypot(x - a.x, y - a.y) / a.r - Math.hypot(x - b.x, y - b.y) / b.r)[0];
    }

    function onPointerMove(event) {
      if (event.pointerType === 'touch') return;
      pointer = { x: event.clientX, y: event.clientY };
      const aiming = targetAt(pointer.x, pointer.y) && !isControl(event.target);
      document.documentElement.classList.toggle('xmas-aiming', Boolean(aiming));
    }

    function onPointerDown(event) {
      pressed = { x: event.clientX, y: event.clientY };
    }

    // The page always comes first: presses on its controls, and drags, are ignored.
    function onPointerUp(event) {
      const isTap = pressed && Math.hypot(event.clientX - pressed.x, event.clientY - pressed.y) < 10;
      pressed = null;
      if (!isTap || event.button > 0 || isControl(event.target)) return;
      const x = event.clientX;
      const y = event.clientY;
      const target = targetAt(x, y);
      const inZone = zone && Math.abs(x - zone.x) < zone.width && y > zone.top;
      if (target || inZone) thrown.push({ x, y, at: now, key: target && target.key });
    }

    function drawThrown(time, scale) {
      thrown = thrown.filter((ball) => time - ball.at < 0.8);
      return thrown.map((ball) => {
        const age = time - ball.at;
        if (age < LANDS_AFTER) {
          const fly = age / LANDS_AFTER;
          return snowball(mix(ball.x + 70, ball.x, fly), mix(window.innerHeight + 30, ball.y, easeOut(fly)), mix(24, 11, fly), age * 900);
        }
        if (!ball.landed) {
          ball.landed = true;
          if (ball.key) {
            const kind = ball.key.replace(/\d/, '');
            hits[ball.key] = { at: time, shout: SHOUTS[kind][Math.floor(Math.random() * SHOUTS[kind].length)] };
            if (kind === 'santa') score.santa++;
            if (kind === 'dwarf' || kind === 'buddy') score.dwarf++;
          }
        }
        return `<g transform="translate(${ball.x} ${ball.y}) scale(${scale * 1.2})">${splat(age - LANDS_AFTER, 0, 0, 12)}</g>`;
      }).join('');
    }

    // Lets a character look at the cursor, shy away from it and take hits.
    // Returns the markup of whatever it says about that.
    function react(key, rig, p, time) {
      const middle = { x: p.x, y: p.y - rig.middle * p.scale };
      if (pointer && !p.dizzy && !p.spin) {
        const dx = pointer.x - middle.x;
        const dy = pointer.y - (middle.y - 40 * p.scale);
        const distance = Math.hypot(dx, dy);
        const interest = 1 - part(distance, 120, 340);
        const facing = Math.sign(dx) === p.dir ? 1 : 0.4;
        p.head = (p.head || 0) + Math.max(-24, Math.min(20, (dy / (Math.abs(dx) + 60)) * 24)) * interest * facing;
        const shy = 1 - part(distance, 30, 100);
        p.lean = (p.lean || 0) - Math.sign(dx) * shy * 11;
        p.drop = (p.drop || 0) + shy * 6;
      }
      const target = { key, x: middle.x, y: middle.y, r: rig.middle * 0.85 * p.scale };
      targets.push(target);

      const age = hits[key] ? time - hits[key].at : Infinity;
      if (age > 0.9) return '';
      p.y -= arc(part(age, 0, 0.4)) * 26 * scaleOf(p);
      p.squash = (p.squash || 1) * (1 - 0.2 * arc(part(age, 0, 0.18)));
      p.lean = (p.lean || 0) + Math.sin(age * 22) * 9 * (1 - part(age, 0, 0.9));
      p.dizzy = p.dizzy || age < 0.65;
      return `<g transform="translate(${middle.x} ${middle.y - rig.middle * 1.75 * p.scale}) scale(${Math.max(0.75, p.scale)})">
        ${bubble(0, 0, hits[key].shout, 1 - part(age, 0.7, 0.9))}</g>`;
    }
    const scaleOf = (p) => p.scale;

    window.addEventListener('pointermove', onPointerMove, { passive: true });
    window.addEventListener('pointerdown', onPointerDown, { passive: true });
    window.addEventListener('pointerup', onPointerUp, { passive: true });

    /* ----- Rounds ----- */

    // Everyone's place in the fight at a moment between the split and the cloud.
    function playRounds(time, fightX, ground, scale) {
      const scene = {
        front: '', rear: '', held: [], shake: 0, worm: null,
        halfWidth: Math.max(fightX, window.innerWidth - fightX) / scale,
        hasBuddies: plan.hasBuddies,
        d: Object.assign(fightingStance(DWARF, -1, time), { tall: 160 }),
        s: Object.assign(fightingStance(SANTA, 1, time), { tall: 190 }),
        buddies: buddies.map(() => ({ visible: false })),
        lookFrom(x, y) {
          if (!pointer) return { x: Math.sin(time * 2), y: 0.2 };
          const dx = pointer.x - (fightX + x * scale);
          const dy = pointer.y - (ground + y * scale);
          const length = Math.hypot(dx, dy) || 1;
          return { x: dx / length, y: dy / length };
        }
      };
      const { d, s } = scene;
      let giftHeight = 20;

      if (time < beat.rounds) {
        // The gift pops out of their hands and they square up.
        const back = part(time, beat.split, beat.rounds);
        d.px = mix(-35, -STANCE_X, easeOut(back));
        s.px = mix(42, STANCE_X, easeOut(back));
        d.lift = s.lift = arc(back) * 26;
        giftHeight = mix(68, 20, back) + arc(back) * 90;
      } else if (time < beat.charge) {
        let begins = beat.rounds;
        const round = plan.rounds.find((r) => {
          if (time < begins + r.seconds) return true;
          begins += r.seconds;
          return false;
        });
        const t = time - begins;
        const guard = [d.hands.slice(), s.hands.slice()];
        round.play(t, scene);
        // Ease arms into and out of each move.
        const engaged = smooth(part(t, 0, 0.18)) * (1 - smooth(part(t, round.seconds - 0.18, round.seconds)));
        [d, s].forEach((person, i) => {
          person.hands = person.hands.map((hand, side) => mixPoint(guard[i][side], hand, engaged));
        });
        scene.held.forEach((item) => { item.size *= engaged; });
      } else {
        const charge = part(time, beat.charge, beat.brawl);
        d.px = mix(-STANCE_X, -35, charge);
        s.px = mix(STANCE_X, 42, charge);
        d.feet = runCycle(d.px, 1).feet;
        s.feet = runCycle(s.px, 1).feet;
        d.lean = s.lean = 14;
      }

      const bounce = hits.gift ? part(time, hits.gift.at, hits.gift.at + 0.5) : 1;
      scene.gift = { y: -giftHeight - arc(bounce) * 70, turn: bounce < 1 ? bounce * 360 : 0 };
      return scene;
    }

    // Turns a place in the fight into a pose on the screen.
    function onStage(person, fightX, ground, scale, size) {
      return Object.assign({}, person, {
        x: fightX + person.px * scale, y: ground - person.lift * scale,
        scale: scale * (size || 1), lean: (person.lean || 0) * person.dir
      });
    }

    // The buddies share the dwarf's luck once the cloud bursts.
    function endBuddies(time, scene) {
      const age = time - beat.burst;
      return buddies.map((_, i) => {
        if (age < 0 || plan.buddiesLeft) return { visible: false };
        const edge = scene.halfWidth + 120;
        if (!santaWins) {
          const x = mix(-30 - i * 42, edge, part(age, 0.15 + i * 0.12, 2.3 + i * 0.12));
          const cycle = runCycle(x, 1);
          return { visible: x < edge, px: x, lift: cycle.hop, dir: 1, lean: 12, feet: cycle.feet,
            hands: [hold(DWARF, 0, 80 + Math.sin(time * 18 + i) * 25, 0.9), hold(DWARF, 1, 90, 0.9)] };
        }
        const fly = part(age, 0, 0.7);
        const landing = -90 - i * 85;
        const flee = part(age, 1.1 + i * 0.15, 3);
        const x = flee > 0 ? mix(landing, -edge, flee) : mix(0, landing, fly);
        const cycle = runCycle(x, 1);
        return { visible: flee < 1, px: x, lift: flee > 0 ? cycle.hop : arc(fly) * (90 + i * 40), dir: flee > 0 ? -1 : 1,
          lean: flee > 0 ? 14 : 0, spin: -360 * easeOut(fly), dizzy: flee === 0, feet: flee > 0 ? cycle.feet : STAND,
          hands: [{ x: 20, y: 70 }, { x: 104, y: 66 }] };
      });
    }

    function update(time) {
      now = time;
      targets = [];
      zone = null;
      const active = time >= beat.enter && time < beat.end;
      stage.style.visibility = active ? 'visible' : 'hidden';
      if (!active) return;
      if (time >= beat.burst && !plan.decided) {
        // A visitor who clearly took sides decides who wins.
        plan.decided = true;
        if (score.dwarf - score.santa >= 2) santaWins = true;
        if (score.santa - score.dwarf >= 2) santaWins = false;
      }

      const scale = Math.min(0.92, Math.max(0.56, window.innerWidth / 1450));
      const ground = window.innerHeight - 2;
      const post = theftX - 78 * scale;             // where the dwarf fishes
      const stopX = post + 42 * scale;              // where Santa cuts him off
      const fightX = stopX + 34 * scale;            // middle of the tug-of-war
      const outside = 90 * scale;
      const sleighScale = sleigh.offsetWidth / 640;
      const inRounds = time >= beat.split && time < beat.brawl + 0.15;
      const scene = playRounds(time, fightX, ground, scale);
      if (time > beat.land) zone = { x: fightX, width: 380 * scale, top: ground - 260 * scale };

      // Let a link, button or field that the fight is covering show through.
      if (Math.abs(time - checkedControls) > 0.4) {
        checkedControls = time;
        const covered = [-110, 0, 110].some((dx) => [35, 100].some((dy) =>
          isControl(document.elementFromPoint(fightX + dx * scale, ground - dy * scale))));
        stage.style.opacity = covered && time > beat.enter + 1 ? 0.55 : 1;
      }
      let fx = '';
      let giftAt = null;
      let giftScale = scale;
      let giftTurn = 0;
      let hook = null;
      let sag = 0;

      /* --- Dwarf --- */
      let d = {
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

      if (time < beat.skid) {
        // Runs in, easing off slightly before the skid.
        d.x = mix(-outside, post - 26 * scale, part(time, beat.enter, beat.skid));
        const cycle = run(d.x + outside, 1, 12);
        rodAngle = 38 + cycle.swing * 5;
      } else if (time < beat.snap) {
        const skid = easeOut(part(time, beat.skid, beat.skid + 0.4));
        const settle = smooth(part(time, beat.skid + 0.35, beat.skid + 0.65));
        const windUp = smooth(part(time, beat.windUp, beat.cast));
        const cast = easeOut(part(time, beat.cast, beat.cast + 0.25));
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
        fx += kickUp(time, beat.skid, post, ground, scale, 8);
        if (tug) fx += kickUp(time, 0.05, post + 14 * scale, ground, scale, 5);
      } else if (time < beat.dash) {
        // Stumbles back as the line goes slack, then watches the gift fall.
        const stumble = part(time, beat.snap, beat.snap + 0.45);
        const reachUp = smooth(part(time, beat.snap + 0.3, beat.caught - 0.1));
        const impact = part(time, beat.caught, beat.caught + 0.3);
        const giggle = time > beat.caught + 0.2 ? Math.abs(Math.sin(time * 19)) : 0;
        d.x = post - Math.sin(stumble * Math.PI) * 9 * scale;
        d.lean = mix(-28, 0, smooth(stumble)) - reachUp * 5 * (1 - impact);
        d.head = mix(-10, -24, reachUp) * (1 - impact) - giggle * 6;
        d.drop = Math.sin(impact * Math.PI) * 13;
        d.y = ground - giggle * 4 * scale;
        d.feet = [{ x: -9, y: arc(stumble) * 9 }, { x: 8, y: 0 }];
        if (time < beat.caught) {
          d.hands = [mixPoint({ x: 86, y: 108 }, { x: 88, y: 74 }, reachUp),
            mixPoint({ x: 98, y: 98 }, { x: 118, y: 66 }, reachUp)];
        } else {
          heldLocal = holdGift(-Math.sin(impact * Math.PI) * 4);
        }
      } else if (time < beat.grab) {
        // Dashes off, then Santa drops in front of him.
        const dash = part(time, beat.dash, beat.land);
        d.x = mix(post, stopX, dash);
        if (dash < 1) {
          run((d.x - post) * 2.6, 1, 14);
        } else {
          const shock = part(time, beat.land, beat.land + 0.35);
          d.y = ground - arc(shock) * 20 * scale;
          d.lean = -14 * smooth(shock);
          d.head = -8;
          d.feet = [{ x: 4, y: arc(shock) * 6, turn: -10 }, { x: 16, y: arc(shock) * 6, turn: -10 }];
        }
        heldLocal = holdGift(Math.sin(time * 24) * 1.5);
      } else if (time < beat.split) {
        const pull = pullAt(time);
        const strain = Math.sin(time * 41) * 1.1;
        d.x = fightX + (pull - 35) * scale;
        d.lean = -17 + pull * 0.42 + strain;
        d.head = 8 + pull * 0.25 + strain * 2;
        d.drop = 5 + strain;
        // He skids forward when Santa pulls and digs back in on his own turn.
        const slip = Math.max(0, pull) * 0.35;
        d.feet = [{ x: -2 + slip, y: 0, turn: -12 - slip }, { x: 11 + slip, y: 0, turn: -16 - slip }];
      } else if (inRounds) {
        d = onStage(scene.d, fightX, ground, scale);
        dwarfVisible = !scene.d.hidden;
      } else if (time < beat.burst) {
        dwarfVisible = false;
      } else if (santaWins) {
        // Thrown clear, sits there seeing stars, then runs away.
        const thrown = part(time, beat.burst, beat.burst + 0.75);
        const bounce = part(time, beat.burst + 0.75, beat.burst + 1.05);
        const landing = fightX - 150 * scale;
        const upAt = beat.burst + 2.1;
        if (time < upAt) {
          const sit = smooth(part(time, beat.burst + 0.6, beat.burst + 0.9)) *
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
          fx += kickUp(time, beat.burst + 0.75, landing, ground, scale, 10);
        } else {
          const start = landing - 14 * scale;
          const flee = part(time, upAt, beat.end - 0.3);
          d.x = mix(start, -outside, flee * flee * 0.4 + flee * 0.6);
          const cycle = run(start - d.x, -1, 15);
          // Holds on to his hat as he runs.
          d.hands = [{ x: 44, y: 46 }, { x: 88 + cycle.swing * 16, y: 104 }];
        }
      } else {
        // Slips out of the cloud with the gift and is gone.
        const flee = part(time, beat.burst + 0.1, beat.climb + 0.2);
        d.x = mix(fightX, window.innerWidth + outside, flee);
        run(d.x - fightX, 1, 16);
        heldLocal = holdGift(Math.sin(time * 30) * 2);
      }

      /* --- Santa --- */
      let s = {
        x: fightX + 84 * scale, y: ground, scale, dir: -1, lean: 0, head: 0, feet: STAND,
        hands: [{ x: 84, y: 138 }, { x: 116, y: 130 }]
      };
      let santaVisible = time >= beat.leap;
      let santaHolds = false;
      const seat = onSleigh(sleighSanta);
      const seatFeet = { x: seat.x, y: seat.y + 95 * sleighScale };

      if (time < beat.leap) {
        jumpFrom = null;
      } else if (time < beat.land) {
        // Up and over the side, then down.
        if (!jumpFrom) jumpFrom = seatFeet;
        const fall = part(time, beat.leap, beat.land);
        s.x = mix(jumpFrom.x, s.x, smooth(fall));
        s.y = mix(jumpFrom.y, ground, fall * fall) - arc(fall) * 46 * scale;
        s.scale = mix(sleighScale, scale, smooth(clamp01(fall * 1.6)));
        s.lean = mix(18, 0, fall);
        s.squash = 1 + 0.1 * arc(fall);
        const flap = Math.sin(time * 22) * 8;
        s.hands = [{ x: 14, y: 72 + flap }, { x: 124, y: 70 - flap }];
        s.feet = [{ x: -10, y: 14 * (1 - fall), turn: 20 }, { x: 12, y: 8 * (1 - fall), turn: 10 }];
      } else if (time < beat.grab) {
        const impact = part(time, beat.land, beat.land + 0.4);
        const step = smooth(part(time, beat.land + 0.3, beat.grab));
        s.squash = 1 - 0.24 * Math.sin(impact * Math.PI) * (1 - impact * 0.4);
        s.x = mix(s.x, fightX + 42 * scale, step);
        s.feet = [{ x: -8, y: arc(step) * 8 }, { x: 10, y: 0 }];
        s.hands = [mixPoint({ x: 84, y: 134 }, { x: 102, y: 118 }, step),
          mixPoint({ x: 118, y: 128 }, { x: 126, y: 104 }, step)];
        s.head = 6;
        fx += kickUp(time, beat.land, fightX + 84 * scale, ground, scale, 14);
      } else if (time < beat.split) {
        const pull = pullAt(time);
        const strain = Math.sin(time * 37 + 1) * 0.9;
        s.x = fightX + (pull + 42) * scale;
        s.lean = 13 + pull * 0.36 + strain;
        s.head = 6 - pull * 0.2 + strain * 2;
        s.drop = 4 + strain;
        const slip = Math.max(0, -pull) * 0.35;
        s.feet = [{ x: -3 + slip, y: 0, turn: -10 - slip }, { x: 9 + slip, y: 0, turn: -14 - slip }];
      } else if (inRounds) {
        s = onStage(scene.s, fightX, ground, scale);
      } else if (time < beat.burst) {
        santaVisible = false;
      } else if (time < beat.climb) {
        const wait = time - beat.burst;
        const crouch = smooth(part(time, beat.climb - 0.25, beat.climb));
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
      } else if (time < beat.resume) {
        // Springs back up into his seat.
        const rise = part(time, beat.climb, beat.resume);
        const from = santaWins ? fightX + 20 * scale : fightX - 24 * scale;
        s.dir = 1;
        s.x = mix(from, seatFeet.x, smooth(rise));
        s.y = mix(ground, seatFeet.y, easeOut(rise)) - arc(rise) * 30 * scale;
        s.scale = mix(scale, sleighScale, smooth(rise));
        s.squash = 1 + 0.16 * (1 - rise) * Math.min(1, rise * 6);
        s.feet = [{ x: -8, y: 0, turn: 34 }, { x: 4, y: 7, turn: 26 }];
        s.hands = [{ x: 22, y: 78 }, { x: 126, y: 66 }];
        santaHolds = santaWins;
        fx += kickUp(time, beat.climb, from, ground, scale, 10);
      } else {
        santaVisible = false;
      }
      if (santaHolds) s.hands = [{ x: 20, y: 60 + Math.sin(time * 16) * 7 }, { x: 118, y: 130 }];

      /* --- Gift and fishing line --- */
      if (time >= beat.grab && time < beat.split) {
        giftAt = { x: fightX + pullAt(time) * scale, y: ground - (68 + Math.sin(time * 33) * 1.2) * scale };
        giftTurn = pullAt(time) * 0.3 + Math.sin(time * 39) * 2;
        const side = (dx, dy) => ({ x: giftAt.x + dx * scale, y: giftAt.y + dy * scale, world: true });
        d.hands = [side(-15, 10), side(-14, -7)];
        s.hands = [side(15, 10), side(14, -7)];
      }

      if (dwarfVisible && d.x > -outside && d.x < window.innerWidth + outside) fx += react('dwarf', DWARF, d, time);
      if (santaVisible) fx += react('santa', SANTA, s, time);
      const dwarfPose = dwarf.pose(d);
      const santaPose = santa.pose(s);
      const dwarfMatrix = dwarfPose.matrix;
      const santaMatrix = santaPose.matrix;

      const places = inRounds ? scene.buddies : endBuddies(time, scene);
      buddies.forEach((buddy, i) => {
        const place = places[i];
        buddy.show(place.visible);
        if (!place.visible) return;
        const pose = onStage(place, fightX, ground, scale, 0.78);
        fx += react(`buddy${i}`, BUDDIES[i], pose, time);
        buddy.pose(pose);
      });

      let front = '';
      let behind = '';
      if (inRounds) {
        const place = `transform="translate(${fightX} ${ground}) scale(${scale})"`;
        behind = `<g ${place}>${scene.rear}<g transform="translate(0 ${scene.gift.y}) rotate(${scene.gift.turn})">${GIFT_MARKUP}</g></g>`;
        front = scene.held.map(({ person, markup, turn, size }) => {
          const pose = person === scene.s ? santaPose : dwarfPose;
          const matrix = pose.matrix.translate(pose.nearHand.x, pose.nearHand.y).rotate(turn).scale(size);
          return `<g transform="${matrix}">${markup}</g>`;
        }).join('') + `<g ${place}>${scene.front}</g>`;
        targets.push({ key: 'gift', x: fightX, y: ground + scene.gift.y * scale, r: 26 * scale });
        if (scene.worm) {
          const worm = { x: fightX + scene.worm.x * scale, y: ground + scene.worm.y * scale };
          targets.push({ key: 'worm', x: worm.x, y: worm.y, r: 70 * scale });
          const age = hits.worm ? time - hits.worm.at : Infinity;
          if (age < 0.9) {
            front += `<g transform="translate(${worm.x} ${worm.y - 60 * scale}) scale(${scale * 1.6})">${splat(age, 0, 0, 16)}${splat(age - 0.12, 0, -14, 12)}</g>
              <g transform="translate(${worm.x + 92 * scale} ${worm.y - 70 * scale})">${bubble(0, 0, hits.worm.shout)}</g>`;
          }
        }
      }
      rear.innerHTML = behind;
      stage.firstElementChild.style.transform = scene.shake && inRounds ? `translateY(${scene.shake}px)` : '';

      const hint = part(time, beat.split, beat.split + 0.3) * (1 - part(time, beat.split + 3, beat.split + 3.4));
      if (showHint && hint > 0) {
        const verb = window.matchMedia('(pointer: coarse)').matches ? 'Tap' : 'Click';
        // Beside the fight where there is room, otherwise above it.
        const beside = fightX + 300 * scale + 110 < window.innerWidth;
        const spot = beside ? { x: fightX + 300 * scale, y: ground - 105 * scale } : { x: fightX, y: ground - 236 * scale };
        fx += `<g transform="translate(${spot.x} ${spot.y})">${bubble(0, 0, `${verb} to throw snowballs!`, hint)}</g>`;
      }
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
        if (time >= beat.cast && time < 0) {
          const fly = part(time, beat.cast + 0.1, -0.05);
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
        const dropped = time - beat.snap;
        rod.style.opacity = Math.max(0, 1 - dropped / 0.6);
        rod.setAttribute('transform', `translate(${-26 * dropped * scale} ${150 * dropped * dropped * scale})`);
      }
      line.style.display = hook ? '' : 'none';

      if (time >= beat.snap && time < beat.caught) {
        if (!loose) loose = onSleigh(sleighGift);
        const fall = part(time, beat.snap, beat.caught);
        const target = onScreen(dwarfMatrix, 104, 84);
        giftAt = {
          x: mix(loose.x, target.x, fall) + Math.sin(fall * Math.PI) * 16 * scale,
          y: mix(loose.y, target.y, fall * fall) - arc(fall) * 14 * scale
        };
        giftScale = mix(sleighScale, scale, fall);
        giftTurn = -10 + fall * 370;
      }
      drawGift(giftAt, giftScale, giftTurn);

      if (time >= beat.grab && time < beat.split) {
        // Snow scuffed up on each pull, and beads of sweat.
        PULLS.slice(1, 5).forEach(([at], i) => {
          const heels = i % 2 ? s.x : d.x;
          fx += kickUp(time, at - 0.25, heels, ground, scale, 5);
        });
        [[d.x - 8 * scale, 138], [s.x + 8 * scale, 172]].forEach(([x, height], i) => {
          const life = (time * 1.6 + i * 0.5) % 1;
          fx += `<circle cx="${x + (i ? 1 : -1) * (16 + life * 26) * scale}" cy="${ground - (height + arc(life) * 14 - life * 12) * scale}"
            r="${2.8 * scale}" fill="#7FC4E8" opacity="${1 - life}"/>`;
        });
      }
      const cloudSize = plan.hasBuddies && !plan.buddiesLeft ? 1.2 : 1;
      effects.innerHTML = front + drawCloud(time, fightX, ground, scale * cloudSize) + fx + drawThrown(time, scale);

      const stolen = time >= 0 && !(santaWins && time >= beat.resume);
      sleighGift.style.visibility = stolen ? 'hidden' : '';
      sleighSanta.style.visibility = time >= beat.leap && time < beat.resume ? 'hidden' : '';
    }

    function remove() {
      stage.remove();
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('pointerdown', onPointerDown);
      window.removeEventListener('pointerup', onPointerUp);
      document.documentElement.classList.remove('xmas-aiming');
      sleighGift.style.visibility = '';
      sleighSanta.style.visibility = '';
    }

    return { update, remove, beat };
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
    let fightNumber = 0;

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
      const fight = createFight(sleigh, theftX, planFight(fightNumber), fightNumber === 0);
      const beat = fight.beat;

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
        const speed = time < beat.resume
          ? 1 - smooth(part(time, 0, 1.1))
          : 1.4 * smooth(part(time, beat.resume, beat.resume + 1.2));
        progress += (seconds / FLIGHT_SECONDS) * speed;

        const tug = time > 0 && time < beat.snap ? Math.sin(time * 26) * 2.5 : 0;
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
        fightNumber++;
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
