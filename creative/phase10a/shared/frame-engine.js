const query = new URLSearchParams(window.location.search);
const territory = Number(query.get("territory") || "1");
const surface = query.get("surface") || "arrival";
const mode = query.get("mode") === "mobile" ? "mobile" : "desktop";
const variant = query.get("variant") || "full";
const state = Math.max(1, Math.min(7, Number(query.get("state") || "1")));
const story = query.get("story") || "interface";

const image = (name, alt = "") =>
  `<img class="media-image" src="/public/images/${name}" alt="${alt}" />`;

const navLinks = `
  <a href="#">Stays</a>
  <a href="#">Our place</a>
  <a href="#">Journey</a>
`;

function t1Nav() {
  return `
    <header class="t1-nav">
      <a class="t1-wordmark" href="#">Dalisara</a>
      <nav class="t1-links desktop-only" aria-label="Primary">${navLinks}</nav>
      <a class="book-action" href="#">Check dates</a>
    </header>
    <nav class="t1-depth" aria-label="Spatial chapters">
      ${["Shade", "Filter", "Threshold", "Open", "Horizon"].map((label, index) => `
        <a class="${index + 1 <= state ? "passed" : ""} ${index + 1 === state ? "current" : ""}" href="#">
          <span>${String(index + 1).padStart(2, "0")}</span><b>${label}</b>
        </a>`).join("")}
    </nav>`;
}

function t1Arrival() {
  return `
    <main class="frame t1 arrival ${mode} variant-${variant} state-${state}">
      <div class="t1-world">
        <div class="media t1-horizon">${image("dalisara-horizon.png", "A shaded coastal pavilion opens toward a broad horizon.")}</div>
        <div class="media t1-threshold">${image("arrival-threshold.png", "A sheltered threshold opens from grove to coast.")}</div>
        <div class="t1-canopy decorative-fill"></div>
        <div class="t1-weather decorative-fill"></div>
      </div>
      ${t1Nav()}
      <section class="t1-arrival-copy marketing-copy">
        <p class="ui-mark">The slower measure</p>
        <h1>Not a view.<br />A gradual release.</h1>
        <p class="desktop-only">Thirty-two stays move from the held quiet of the grove toward the western coast.</p>
      </section>
      <p class="t1-scroll ui-mark">Scroll into open light <span>↓</span></p>
    </main>`;
}

function t1Discovery() {
  return `
    <main class="frame t1 discovery ${mode} variant-${variant} state-${state}">
      <div class="media t1-discovery-world">${image("grove-walk.png", "Two guests walk through the grove toward the coast.")}</div>
      <div class="media t1-discovery-shore">${image("shore-pavilion-interior.png", "A Shore Pavilion opens through its terrace to the coast.")}</div>
      <div class="t1-canopy t1-canopy-discovery decorative-fill"></div>
      ${t1Nav()}
      <section class="t1-discovery-title marketing-copy">
        <p class="ui-mark">Stay 02 / 05</p>
        <h1>Shore<br />Pavilion</h1>
      </section>
      <section class="t1-stay-facts">
        <p><span>Setting</span><strong>Shore Line</strong></p>
        <p><span>Interior</span><strong>64 m²</strong></p>
        <p><span>Sleeps</span><strong>2 adults + 1 child</strong></p>
        <p><span>Green season</span><strong>₱32,000 / night</strong></p>
        <a href="#">Enter this stay ↗</a>
      </section>
      <nav class="t1-stay-index" aria-label="Accommodation types">
        <a href="#">01 <span>Grove</span></a>
        <a class="selected" href="#">02 <span>Shore</span></a>
        <a href="#">03 <span>Pool</span></a>
        <a href="#">04 <span>Family</span></a>
        <a href="#">05 <span>House</span></a>
      </nav>
    </main>`;
}

function t1Shore() {
  return `
    <main class="frame t1 shore ${mode} variant-${variant} state-${state}">
      <div class="media t1-shore-interior">${image("shore-pavilion-interior.png", "The Shore Pavilion interior and sheltered terrace.")}</div>
      <div class="media t1-shore-horizon">${image("dalisara-horizon.png", "A quiet grey-blue western horizon.")}</div>
      <div class="t1-shore-shadow decorative-fill"></div>
      ${t1Nav()}
      <section class="t1-shore-name marketing-copy">
        <p class="ui-mark">Shelter / weather / coast</p>
        <h1>Shore<br />Pavilion</h1>
      </section>
      <section class="t1-shore-decision">
        <p><span>64 m²</span><span>Deep covered terrace</span><span>Sea-facing or coast-filtered</span></p>
        <strong>From ₱32,000 / night</strong>
        <a class="book-action" href="#">See availability</a>
      </section>
    </main>`;
}

const filmFrames = [
  ["first-light-paddle.png", "05:42", "First light"],
  ["grove-walk.png", "07:18", "Shaded morning"],
  ["arrival-threshold.png", "09:06", "Threshold"],
  ["pool-villa.png", "12:24", "Bright water"],
  ["shore-kitchen-table.png", "14:37", "The long table"],
  ["dalisara-horizon.png", "17:41", "Late coast"],
  ["rain-coast.png", "18:56", "Blue hour"]
];

function t2Nav(active = 1) {
  return `
    <header class="t2-nav">
      <a class="t2-wordmark" href="#">Dalisara</a>
      <nav class="desktop-only" aria-label="Primary">${navLinks}</nav>
      <a class="t2-book" href="#">Plan a stay ↗</a>
    </header>
    <nav class="t2-timebar" aria-label="A day at Dalisara">
      ${[["05:42","First light"],["08:10","Morning"],["12:24","Coast"],["17:41","Late sun"],["18:56","Blue hour"]].map((item, index) => `
        <a class="${index + 1 === active ? "active" : ""}" href="#"><time>${item[0]}</time><span>${item[1]}</span></a>`).join("")}
    </nav>`;
}

function t2Arrival() {
  const frame = filmFrames[state - 1] || filmFrames[0];
  return `
    <main class="frame t2 arrival ${mode} variant-${variant} state-${state} story-${story}">
      <div class="media t2-film">${image(frame[0], "A Dalisara day begins beside the coast.")}</div>
      <div class="t2-lightwash decorative-fill"></div>
      <div class="t2-sun decorative-fill"></div>
      ${t2Nav(Math.min(5, Math.ceil(state * 5 / 7)))}
      <time class="t2-time">${frame[1]}</time>
      <section class="t2-arrival-copy marketing-copy">
        <p class="ui-mark">${frame[2]}</p>
        <h1>The coast keeps<br class="desktop-only" /> a different time.</h1>
        <p>Move through a day measured in shade, water, food, weather, and open hours.</p>
      </section>
      <a class="t2-start" href="#">Begin with first light <span>→</span></a>
    </main>`;
}

function t2Discovery() {
  return `
    <main class="frame t2 discovery ${mode} variant-${variant} state-${state}">
      <div class="t2-day-strip">
        <div class="media dawn">${image("grove-walk.png", "A shaded morning walk.")}</div>
        <div class="media day">${image("pool-villa.png", "A private pool in bright coastal light.")}</div>
        <div class="media dusk">${image("dalisara-horizon.png", "Late light reaches the coast.")}</div>
      </div>
      <div class="t2-lightwash decorative-fill"></div>
      ${t2Nav(3)}
      <section class="t2-discovery-copy marketing-copy">
        <p class="ui-mark">Choose your daily rhythm</p>
        <h1>Where will the<br class="desktop-only" /> day find you?</h1>
      </section>
      <section class="t2-ledger">
        <a href="#"><time>07:10</time><span>Grove Pavilion</span><small>56 m² · from ₱25,000</small></a>
        <a class="selected" href="#"><time>12:24</time><span>Shore Pavilion</span><small>64 m² · from ₱32,000</small></a>
        <a href="#"><time>16:32</time><span>Pool Villa</span><small>86 m² · from ₱43,000</small></a>
      </section>
    </main>`;
}

function t2Shore() {
  return `
    <main class="frame t2 shore ${mode} variant-${variant} state-${state}">
      <div class="media t2-shore-main">${image("shore-pavilion-interior.png", "Morning light enters a Shore Pavilion.")}</div>
      <div class="t2-shore-reel desktop-only">
        <div class="media">${image("arrival-threshold.png", "A shaded threshold.")}</div>
        <div class="media">${image("shore-pavilion-interior.png", "The Shore Pavilion interior.")}</div>
        <div class="media">${image("dalisara-horizon.png", "The western horizon.")}</div>
      </div>
      <div class="t2-shore-tone decorative-fill"></div>
      ${t2Nav(4)}
      <time class="t2-shore-time">17:41</time>
      <section class="t2-shore-copy marketing-copy">
        <p class="ui-mark">Morning shelter / evening horizon</p>
        <h1>Shore Pavilion</h1>
      </section>
      <section class="t2-shore-facts">
        <p><span>64 m²</span><span>2 adults + 1 child</span><span>Deep covered terrace</span></p>
        <strong>From ₱32,000 / night</strong>
        <a href="#">See dates ↗</a>
      </section>
    </main>`;
}

function t3Nav(active = "all") {
  return `
    <header class="t3-nav">
      <a class="t3-wordmark" href="#">DALISARA</a>
      <nav aria-label="Environmental conditions">
        <a class="${active === "land" ? "active" : ""}" href="#">LAND</a>
        <a class="${active === "architecture" ? "active" : ""}" href="#">ARCHITECTURE</a>
        <a class="${active === "water" ? "active" : ""}" href="#">WATER</a>
      </nav>
      <a class="t3-book" href="#">CHECK DATES ↗</a>
    </header>`;
}

function t3Arrival() {
  return `
    <main class="frame t3 arrival ${mode} variant-${variant} state-${state}">
      <div class="t3-field land media">${image("grove-walk.png", "Dense wet vegetation around a grove path.")}</div>
      <div class="t3-field architecture media">${image("arrival-threshold.png", "A low architectural threshold.")}</div>
      <div class="t3-field water media">${image("dalisara-horizon.png", "Coast and horizon beyond the grove.")}</div>
      <div class="t3-color-field decorative-fill"></div>
      ${t3Nav("all")}
      <section class="t3-arrival-title marketing-copy">
        <p>One resort. Three conditions.</p>
        <h1><span>LAND</span><span>ARCHITECTURE</span><span>WATER</span></h1>
      </section>
      <p class="t3-intro marketing-copy">Dalisara lives in the tension between planted shade, protective shelter, and an open coast.</p>
      <a class="t3-enter" href="#">Enter the conditions <span>↓</span></a>
    </main>`;
}

function t3Discovery() {
  return `
    <main class="frame t3 discovery ${mode} variant-${variant} state-${state}">
      <div class="t3-discovery-field land media">${image("grove-walk.png", "Grove Pavilion landscape.")}</div>
      <div class="t3-discovery-field architecture media">${image("shore-pavilion-interior.png", "Shore Pavilion architecture.")}</div>
      <div class="t3-discovery-field water media">${image("pool-villa.png", "Pool and garden water.")}</div>
      ${t3Nav("architecture")}
      <section class="t3-discovery-head marketing-copy">
        <p class="ui-mark">Five accommodation types</p>
        <h1>Choose your<br />relationship<br />to place.</h1>
      </section>
      <nav class="t3-stay-matrix" aria-label="Accommodation types">
        <a href="#"><b>01</b><span>Grove Pavilion</span><small>LAND 80 · ARCH 20 · WATER 00</small></a>
        <a class="active" href="#"><b>02</b><span>Shore Pavilion</span><small>LAND 20 · ARCH 40 · WATER 40</small></a>
        <a href="#"><b>03</b><span>Pool Villa</span><small>LAND 45 · ARCH 25 · WATER 30</small></a>
        <a href="#"><b>04</b><span>Family Pool Villa</span><small>LAND 50 · ARCH 30 · WATER 20</small></a>
        <a href="#"><b>05</b><span>Dalisara House</span><small>LAND 20 · ARCH 35 · WATER 45</small></a>
      </nav>
      <section class="t3-selected-facts">
        <strong>SHORE PAVILION</strong><span>64 m²</span><span>2 adults + 1 child</span><span>from ₱32,000</span><a href="#">Explore ↗</a>
      </section>
    </main>`;
}

function t3Shore() {
  return `
    <main class="frame t3 shore ${mode} variant-${variant} state-${state}">
      <div class="t3-shore-land media">${image("grove-walk.png", "Rain-washed grove planting.")}</div>
      <div class="t3-shore-architecture media">${image("shore-pavilion-interior.png", "Shore Pavilion shelter and terrace.")}</div>
      <div class="t3-shore-water media">${image("dalisara-horizon.png", "The coast beyond the pavilion.")}</div>
      ${t3Nav("architecture")}
      <section class="t3-shore-title marketing-copy">
        <p>LAND / <strong>ARCHITECTURE</strong> / WATER</p>
        <h1>SHORE<br />PAVILION</h1>
      </section>
      <section class="t3-shore-data">
        <p><b>64</b><span>m² interior</span></p>
        <p><b>03</b><span>spatial thresholds</span></p>
        <p><b>2+1</b><span>maximum party</span></p>
        <p><b>₱32k</b><span>green season / night</span></p>
        <a href="#">Check availability ↗</a>
      </section>
    </main>`;
}

const nodes = ["Arrival Grove", "Grove Quarter", "Family Garden", "Social Heart", "Shore Line", "Pool Villa Garden", "Quiet North", "Dalisara Houses"];

function mapSvg(active = 1) {
  return `<svg class="t4-map" viewBox="0 0 1440 900" aria-hidden="true">
    <path class="t4-landmass" d="M-40 76C202 16 310 162 498 130C707 95 853 17 1098 95C1264 148 1423 226 1490 366V965H-40Z" />
    <path class="t4-coast" d="M-30 655C156 566 309 627 473 574C647 518 770 383 947 405C1116 426 1260 517 1498 454" />
    <path class="t4-route" d="M176 276C315 284 322 421 467 430C603 439 622 542 777 528C930 514 962 631 1120 596C1237 570 1286 481 1400 472" />
    <path class="t4-secondary" d="M474 430C543 328 675 300 774 348M777 528C828 648 921 737 1048 759M951 405C1002 311 1108 275 1219 310" />
    ${[[176,276],[467,430],[777,528],[951,405],[1120,596],[774,348],[1048,759],[1219,310]].map((point,index)=>`<g class="t4-node ${index + 1 === active ? "active" : ""}"><circle cx="${point[0]}" cy="${point[1]}" r="${index + 1 === active ? 13 : 7}"/><text x="${point[0]+18}" y="${point[1]-12}">${nodes[index]}</text></g>`).join("")}
  </svg>`;
}

function t4Nav(active = 1) {
  return `
    <header class="t4-nav">
      <a class="t4-wordmark" href="#">Dalisara</a>
      <span class="desktop-only">An inhabitable coastline</span>
      <a class="t4-book" href="#">Plan a stay ↗</a>
    </header>
    <nav class="t4-place-list" aria-label="Property places">
      ${nodes.slice(0, mode === "mobile" ? 5 : 8).map((node,index)=>`<a class="${index + 1 === active ? "active" : ""}" href="#"><b>${String(index + 1).padStart(2,"0")}</b><span>${node}</span></a>`).join("")}
    </nav>`;
}

function t4Arrival() {
  const active = Math.min(5, state);
  return `
    <main class="frame t4 arrival ${mode} variant-${variant} state-${state}">
      ${mapSvg(active)}
      <div class="media t4-arrival-window">${image("arrival-threshold.png", "Arrival Grove opens toward the coast.")}</div>
      <div class="media t4-horizon-window">${image("dalisara-horizon.png", "The horizon at the end of the route.")}</div>
      ${t4Nav(active)}
      <section class="t4-arrival-copy marketing-copy">
        <p class="ui-mark">Begin at Arrival Grove</p>
        <h1>Follow the resort<br class="desktop-only" /> as it finds the coast.</h1>
        <p>Eight places. One walkable sequence. Every stay is understood by where it sits in the landscape.</p>
      </section>
      <a class="t4-route-cta" href="#">Follow the path <span>→</span></a>
    </main>`;
}

function t4Discovery() {
  return `
    <main class="frame t4 discovery ${mode} variant-${variant} state-${state}">
      ${mapSvg(5)}
      <div class="media t4-discovery-window">${image("shore-pavilion-interior.png", "Shore Pavilion at the Shore Line.")}</div>
      <div class="media t4-grove-window">${image("grove-walk.png", "The route through Grove Quarter.")}</div>
      ${t4Nav(5)}
      <section class="t4-discovery-copy marketing-copy">
        <p class="ui-mark">Stay where the path opens</p>
        <h1>Shore Line</h1>
        <p>Closest to the coast, still held behind planted shelter.</p>
      </section>
      <section class="t4-stay-list">
        <a href="#"><b>Grove Pavilion</b><span>Grove Quarter</span><small>56 m² · from ₱25,000</small></a>
        <a class="active" href="#"><b>Shore Pavilion</b><span>Shore Line</span><small>64 m² · from ₱32,000</small></a>
        <a href="#"><b>Pool Villa</b><span>Quiet North</span><small>86 m² · from ₱43,000</small></a>
      </section>
    </main>`;
}

function t4Shore() {
  return `
    <main class="frame t4 shore ${mode} variant-${variant} state-${state}">
      ${mapSvg(5)}
      <div class="media t4-shore-window">${image("shore-pavilion-interior.png", "Shore Pavilion interior at the coast.")}</div>
      <div class="media t4-shore-horizon">${image("dalisara-horizon.png", "A broad western horizon.")}</div>
      ${t4Nav(5)}
      <section class="t4-shore-copy marketing-copy">
        <p class="ui-mark">Place 05 / Shore Line</p>
        <h1>Shore Pavilion</h1>
        <p>Shelter remains present even where the property meets open water.</p>
      </section>
      <section class="t4-shore-facts">
        <p><b>64 m²</b><span>interior</span></p><p><b>2 + 1</b><span>party</span></p><p><b>₱32,000</b><span>from / night</span></p>
        <a href="#">See availability ↗</a>
      </section>
    </main>`;
}

const renderers = {
  1: { arrival: t1Arrival, discovery: t1Discovery, shore: t1Shore },
  2: { arrival: t2Arrival, discovery: t2Discovery, shore: t2Shore },
  3: { arrival: t3Arrival, discovery: t3Discovery, shore: t3Shore },
  4: { arrival: t4Arrival, discovery: t4Discovery, shore: t4Shore }
};

const renderer = renderers[territory]?.[surface] || t1Arrival;
document.getElementById("app").innerHTML = renderer();
document.documentElement.dataset.ready = "true";
