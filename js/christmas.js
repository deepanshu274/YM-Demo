/**
 * YoungMark Global Advisory - Christmas Decorations
 *
 * Santa's sleigh and reindeer fly behind the page content. On each flight a
 * dwarf sneaks in along the bottom, hooks a gift off the sleigh and runs away.
 *
 * Styles are in css/christmas.css. To remove the effect, delete the
 * christmas.css and christmas.js tags from the pages.
 */
(function () {
  const RED = '#C8322B';
  const GOLD = '#E0A526';

  const FLIGHT_MS = 15000;       // time Santa takes to cross the screen
  const FIRST_FLIGHT_MS = 1500;  // wait before the first flight
  const FLIGHT_GAP_MS = 9000;    // wait between flights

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

  // The dwarf faces right. His feet are at y = 158 and the rod tip at ROD_TIP.
  const DWARF_BOX = { width: 120, height: 160 };
  const ROD_TIP = { x: 128, y: 22 };
  const HELD_GIFT = { x: 101, y: 100 };
  const DWARF_SVG = `<svg viewBox="0 0 120 160" aria-hidden="true">
    <path class="xmas-dwarf-stowed" d="M34 126L2 46" stroke="#A9743F" stroke-width="3.5" stroke-linecap="round"/>
    <g class="xmas-dwarf-leg">
      <path d="M50 118V146" stroke="#5A4636" stroke-width="13"/>
      <path d="M43 142H56C66 144 71 150 70 158H43Z" fill="#8A4F2A"/>
    </g>
    <g class="xmas-dwarf-leg">
      <path d="M71 118V146" stroke="#6B5442" stroke-width="13"/>
      <path d="M64 142H77C87 144 92 150 91 158H64Z" fill="#A5602F"/>
    </g>
    <path d="M32 127C27 98 38 78 60 78C82 78 93 98 88 127C70 132 50 132 32 127Z" fill="#5468B4"/>
    <path d="M31 113C50 119 70 119 89 113V121C70 127 50 127 31 121Z" fill="#4A3020"/>
    <circle cx="62" cy="64" r="20" fill="#F1C3A0"/>
    <circle cx="42" cy="65" r="5" fill="#E5AE88"/>
    <path d="M42 62C36 92 48 112 66 119C82 110 90 88 84 66C80 74 74 73 68 72C58 74 48 72 42 62Z" fill="#DB7A2E"/>
    <path d="M56 90C58 100 62 106 66 110M70 88C71 97 70 103 69 108" stroke="#B75E1E" stroke-width="2" stroke-linecap="round" fill="none"/>
    <path d="M73 71C66 68 56 71 53 79C61 82 69 79 73 74C77 79 84 80 89 76C86 70 79 68 73 71Z" fill="#EE9345"/>
    <circle cx="65" cy="58" r="2.4" fill="#22150B"/>
    <circle cx="79" cy="58" r="2.4" fill="#22150B"/>
    <path d="M59 51L68 54M85 51L77 54" stroke="#B75E1E" stroke-width="3" stroke-linecap="round"/>
    <circle cx="74" cy="66" r="6" fill="#E8956F"/>
    <path d="M38 50C42 30 36 18 18 14C46 0 80 18 87 49C70 42 54 43 38 50Z" fill="#2F9455"/>
    <path d="M39 50C54 43 70 42 86 49" stroke="#FFFDF8" stroke-width="8" stroke-linecap="round" fill="none"/>
    <circle cx="18" cy="15" r="7" fill="${GOLD}"/>
    <g class="xmas-dwarf-fishing">
      <path d="M92 98L128 22" stroke="#A9743F" stroke-width="3.5" stroke-linecap="round"/>
      <path d="M50 94C64 104 80 102 94 92" stroke="#42549A" stroke-width="12" stroke-linecap="round" fill="none"/>
      <circle cx="96" cy="90" r="7" fill="#F1C3A0"/>
    </g>
    <g class="xmas-dwarf-holding">
      <g transform="translate(${HELD_GIFT.x} ${HELD_GIFT.y})">${GIFT_MARKUP}</g>
      <path d="M46 94C56 116 72 120 92 117" stroke="#42549A" stroke-width="12" stroke-linecap="round" fill="none"/>
      <circle cx="96" cy="117" r="7" fill="#F1C3A0"/>
    </g>
  </svg>`;

  function createDwarf() {
    const dwarf = document.createElement('div');
    dwarf.className = 'xmas-dwarf';
    dwarf.innerHTML = DWARF_SVG;
    return dwarf;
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

  const clamp01 = (value) => Math.min(1, Math.max(0, value));
  const easeOut = (t) => 1 - (1 - t) * (1 - t);

  /* ---------- The gift thief ---------- */

  // Seconds relative to the moment the gift leaves the sleigh.
  const THIEF = {
    enter: -4.2,    // runs in from the right
    stop: -1.9,     // waits under Santa's path
    cast: -0.9,     // throws the line up
    caught: 1.1,    // gift lands in his arms
    escape: 1.6,    // turns round and runs
    gone: 3.9
  };

  // Plays the theft in step with the sleigh's flight. theftMs is the point in
  // the flight when the sack is above theftX.
  function stealGift(flight, sleigh, theftMs, theftX) {
    const stage = document.createElement('div');
    stage.className = 'xmas-stage';
    stage.setAttribute('aria-hidden', 'true');
    stage.innerHTML = `<svg class="xmas-line" width="100%" height="100%"><path fill="none"/>
      <g class="xmas-falling-gift">${GIFT_MARKUP}</g></svg>`;
    const dwarf = createDwarf();
    stage.appendChild(dwarf);
    document.body.appendChild(stage);

    const line = stage.querySelector('.xmas-line path');
    const fallingGift = stage.querySelector('.xmas-falling-gift');
    const sleighGift = sleigh.querySelector('.xmas-sleigh-gift');
    const legs = dwarf.querySelectorAll('.xmas-dwarf-leg');
    let hookedAt = null;

    function giftOnSleigh() {
      const rect = sleighGift.getBoundingClientRect();
      const top = (header ? header.offsetHeight : 0) + 20;
      return {
        x: rect.left + rect.width / 2,
        // Keep it on screen if the page was scrolled during the flight.
        y: Math.min(window.innerHeight * 0.6, Math.max(top, rect.top + rect.height / 2))
      };
    }

    function frame() {
      if (!stage.isConnected) return;
      const time = ((flight.currentTime || 0) - theftMs) / 1000;
      const scale = dwarf.offsetWidth / DWARF_BOX.width;
      const floor = window.innerHeight - DWARF_BOX.height * scale;
      const escaping = time >= THIEF.escape;
      const offscreen = window.innerWidth + dwarf.offsetWidth * 0.3;
      // Facing left, the rod tip is mirrored; line it up with the theft point.
      const post = theftX - (DWARF_BOX.width - ROD_TIP.x) * scale;

      let x = post;
      let running = false;
      if (time < THIEF.stop) {
        x = offscreen + (post - offscreen) * clamp01((time - THIEF.enter) / (THIEF.stop - THIEF.enter));
        running = true;
      } else if (escaping) {
        x = post + (offscreen - post) * clamp01((time - THIEF.escape) / (THIEF.gone - THIEF.escape));
        running = true;
      }

      const stride = running ? Math.sin(time * 17) : 0;
      const hop = running
        ? Math.abs(Math.cos(time * 17)) * 7
        : Math.sin(clamp01((time - THIEF.caught) / 0.4) * Math.PI) * 18;
      dwarf.style.transform =
        `translate(${x}px, ${floor - hop * scale}px) scaleX(${escaping ? 1 : -1})`;
      legs[0].style.transform = `rotate(${stride * 32}deg)`;
      legs[1].style.transform = `rotate(${-stride * 32}deg)`;
      dwarf.classList.toggle('has-gift', time >= THIEF.caught);
      stage.style.visibility = time >= THIEF.enter && time < THIEF.gone ? 'visible' : 'hidden';

      // The fishing line and the gift on its way down.
      const tip = { x: post + (DWARF_BOX.width - ROD_TIP.x) * scale, y: floor + ROD_TIP.y * scale };
      const arms = {
        x: post + (DWARF_BOX.width - HELD_GIFT.x) * scale,
        y: floor + HELD_GIFT.y * scale
      };
      let hook = null;
      if (time >= THIEF.cast && time < 0) {
        const target = giftOnSleigh();
        const reach = easeOut(clamp01((time - THIEF.cast) / (0 - THIEF.cast)));
        hook = { x: tip.x + (target.x - tip.x) * reach, y: tip.y + (target.y - tip.y) * reach };
      } else if (time >= 0 && time < THIEF.caught) {
        if (!hookedAt) hookedAt = giftOnSleigh();
        const fall = clamp01(time / THIEF.caught);
        hook = {
          x: hookedAt.x + (arms.x - hookedAt.x) * fall,
          y: hookedAt.y + (arms.y - hookedAt.y) * fall * fall
        };
        const giftScale = 0.55 * scale + 0.45 * scale * fall;
        fallingGift.setAttribute('transform',
          `translate(${hook.x} ${hook.y}) rotate(${Math.sin(time * 9) * 14 * (1 - fall)}) scale(${giftScale})`);
      }
      sleighGift.style.visibility = time >= 0 ? 'hidden' : '';
      fallingGift.style.display = time >= 0 && time < THIEF.caught ? '' : 'none';
      line.setAttribute('d', hook ? `M${tip.x} ${tip.y}L${hook.x} ${hook.y}` : '');

      requestAnimationFrame(frame);
    }
    frame();

    return function cleanUp() {
      stage.remove();
      sleighGift.style.visibility = '';
    };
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

      // The sack sits about 9% along the sleigh; the thief waits mid-screen.
      const theftX = sky.clientWidth * 0.54;
      const progress = (theftX - sleigh.offsetWidth * 0.09 - start) / (end - start);
      const endTheft = stealGift(flight, sleigh, FLIGHT_MS * progress * (2 / 3) / 0.7, theftX);

      flight.onfinish = () => {
        endTheft();
        flight.cancel();
        land();
        setTimeout(fly, FLIGHT_GAP_MS);
      };
    }

    if (!sleigh.animate) return;
    if (reducedMotion.matches) {
      // No flight: park the sleigh in the opening section, with the thief below.
      if (!place()) return;
      sleigh.style.transform = `translateX(${sky.clientWidth - sleigh.offsetWidth - 100}px)`;
      sleigh.querySelector('.xmas-sleigh-gift').style.visibility = 'hidden';
      const dwarf = createDwarf();
      dwarf.classList.add('has-gift', 'is-parked');
      sky.appendChild(dwarf);
      return;
    }
    setTimeout(fly, FIRST_FLIGHT_MS);
  }

  initSanta();
})();
