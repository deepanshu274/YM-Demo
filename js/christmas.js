/**
 * YoungMark Global Advisory - Christmas Decorations
 *
 * Santa's sleigh and reindeer flying behind the page content.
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

  initSanta();
})();
