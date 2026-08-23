const query = new URLSearchParams(window.location.search);
const type = query.get("type") || "master";
const artifactRoot = "/artifacts/phase10a-creative-reset";
const territoryNames = [
  "The Resort Reveals Itself",
  "A Day at Dalisara",
  "Land / Architecture / Water",
  "The Living Plan"
];
const surfaces = ["arrival", "discovery", "shore"];

const head = (title, note) => `<header class="board-head"><div><p>Dalisara / Phase 10A</p><h1>${title}</h1></div><small>${note}</small></header>`;
const raw = (territory, mode, surface) => `${artifactRoot}/raw/t${territory}-${mode}-${surface}.png`;
const cell = (src, mode = "desktop") => `<div class="frame-cell ${mode}"><img src="${src}" alt="" /></div>`;

function master() {
  const rows = [
    ["Desktop / Arrival", "desktop", "arrival"],
    ["Desktop / Discovery", "desktop", "discovery"],
    ["Desktop / Shore", "desktop", "shore"],
    ["Mobile / Arrival", "mobile", "arrival"],
    ["Mobile / Discovery", "mobile", "discovery"],
    ["Mobile / Shore", "mobile", "shore"]
  ];
  return `${head("Master raw styleframe comparison", "Four columns are creative worlds; six rows are the same interface moments. Raw frames contain no presentation annotations.")}
    <section class="master-grid">
      <div></div>${territoryNames.map((name,index)=>`<div class="column-head t${index+1}">T${index+1} · ${name}</div>`).join("")}
      ${rows.map(([label,mode,surface])=>`<div class="row-head">${label}</div>${[1,2,3,4].map(t=>cell(raw(t,mode,surface),mode)).join("")}`).join("")}
    </section>`;
}

function comparison(mode) {
  return `${head(`${mode === "mobile" ? "Mobile" : "Desktop"} styleframe comparison`, mode === "mobile" ? "All four territories were composed independently at 390 × 844." : "All four territories shown at 1440 × 900.")}
    <section class="comparison-grid ${mode === "mobile" ? "mobile-grid" : ""}">
      <div></div>${territoryNames.map((name,index)=>`<div class="column-head t${index+1}">T${index+1} · ${name}</div>`).join("")}
      ${surfaces.map(surface=>`<div class="row-head">${surface}</div>${[1,2,3,4].map(t=>cell(raw(t,mode,surface),mode)).join("")}`).join("")}
    </section>`;
}

function robustness() {
  const variants = ["full", "mute", "neutral", "structure"];
  return `${head("Art-direction robustness comparison", "Arrival frames tested at full direction, muted copy, neutral media, and structure only. Full frames are duplicates of the raw evidence for direct comparison.")}
    <section class="robust-grid">
      <div></div>${variants.map(label=>`<div class="column-head">${label}</div>`).join("")}
      ${[1,2,3,4].map(t=>`<div class="row-head">T${t} · ${territoryNames[t-1]}</div>${variants.map(v=>cell(`${artifactRoot}/tests/robustness/t${t}-${v}.png`)).join("")}`).join("")}
    </section>`;
}

function motion(territory) {
  return `${head(`T${territory} motion-off states`, "The transition is shown as four intentional static compositions. Motion may connect them later but is not required to make any state legible.")}
    <section class="state-grid">${[1,2,3,4].map(state=>`<article class="state-card"><img src="${artifactRoot}/tests/motion-off/t${territory}-state-${state}.png" alt="" /><footer>Static state ${String(state).padStart(2,"0")}</footer></article>`).join("")}</section>`;
}

function visualComputing() {
  const labels = ["Compressed canopy", "Architecture legible", "Foreground separates", "Coast enters", "Horizon dominates"];
  return `${head("Visual-computing opportunity · The Resort Reveals Itself", "Five-state transformation study. This is art-direction evidence, not a runtime commitment.")}
    <section class="story-intro"><div><h2>What the guest experiences</h2><p>A normal scroll gradually separates foliage, shelter, weather, and coast. The view is not delivered instantly: spatial depth opens until the horizon becomes dominant.</p></div><div><h2>What could produce it later</h2><p>Start with CSS/DOM masks and matched image plates. A Phase 10B proof may compare that baseline with texture planes, depth approximation, luma masks, restrained displacement, and a DOM/WebGL handoff—only if the spatial gain is visible.</p></div></section>
    <section class="state-grid five">${labels.map((label,index)=>`<article class="state-card"><img src="${artifactRoot}/advanced/visual-computing/state-${index+1}.png" alt="" /><footer>${String(index+1).padStart(2,"0")} · ${label}</footer></article>`).join("")}</section>`;
}

function film() {
  const labels = ["First light / static water", "Shaded morning / slow walk", "Threshold / fixed camera", "Bright coast / reflected movement", "Shared table / human gesture", "Late coast / widening frame", "Blue hour / still ending"];
  const comparisons = [
    ["Visual impact", "Highest if the camera, weather, and movement are commissioned as one sequence.", "Strong but less embodied; relies on exact still continuity."],
    ["Performance", "Deferred responsive source and poster required; materially higher payload.", "Lower payload; image requests can be tightly controlled."],
    ["Mobile art direction", "Needs a separate vertical edit, not a crop.", "Portrait-specific stills are easier to control."],
    ["Reduced motion / fallback", "Static poster and complete non-playing narrative required.", "Complete by default; transitions can be removed."],
    ["Maintenance / production", "Requires a coherent 5–8 second commission and compression pipeline.", "Simpler runtime, but weak continuity exposes itself quickly."]
  ];
  return `${head("Film versus image sequence · A Day at Dalisara", "Seven-frame, 5–8 second narrative study. Film is evaluated rather than presumed superior.")}
    <section class="state-grid seven">${labels.map((label,index)=>`<article class="state-card"><img src="${artifactRoot}/advanced/film/state-${index+1}.png" alt="" /><footer>${String(index+1).padStart(2,"0")} · ${label}</footer></article>`).join("")}</section>
    <table class="comparison-table"><thead><tr><th>Criterion</th><th>Art-directed film</th><th>Code / image sequence</th></tr></thead><tbody>${comparisons.map(row=>`<tr>${row.map(cell=>`<td>${cell}</td>`).join("")}</tr>`).join("")}</tbody></table>`;
}

function distance() {
  const dimensions = ["Spatial model","Image behavior","Typography role","Color / light","Navigation","Information density","Interaction","Motion / transition"];
  const choices = [
    ["Continuous depth field","Temporal five-act score","Three simultaneous fields","Topological atlas"],
    ["Multi-plane conceal / reveal","Sequential cinematic stills","Environmental boundary transforms","Place-bound image portals"],
    ["Quiet edge notation","Timecodes and journal captions","Bold categorical sans","Cartographic place labels"],
    ["Canopy black to salt light","Dawn amber to blue hour","Earth / stone / water coexist","Shell grey / sea glass / clay route"],
    ["Depth-state rail","Day-phase timeline","Three-condition selector","Place path and nodes"],
    ["Sparse and decompressing","Pulsed immersive / quiet","Medium-high comparison","Sparse overview / dense node"],
    ["Normal-scroll environmental reveal","Select or continue narrative time","Direct condition selection","Choose node and follow path"],
    ["Mask / perspective / separation","Cuts / dissolves / light shift","Geometric boundary shifts","Route tracing / diagram-to-photo"]
  ];
  const pairs = [["T1 / T2",8],["T1 / T3",8],["T1 / T4",7],["T2 / T3",8],["T2 / T4",8],["T3 / T4",7]];
  return `${head("Formal visual-distance matrix", "Generation constraint applied before framing. Every pair differs materially in at least six of eight dimensions.")}
    <table class="distance-table"><thead><tr><th>Dimension</th>${territoryNames.map((n,i)=>`<th>T${i+1} · ${n}</th>`).join("")}</tr></thead><tbody>${dimensions.map((d,i)=>`<tr><th>${d}</th>${choices[i].map(v=>`<td>${v}</td>`).join("")}</tr>`).join("")}</tbody></table>
    <table class="distance-table"><thead><tr><th>Pair</th><th>Material differences</th><th>Gate</th></tr></thead><tbody>${pairs.map(([p,n])=>`<tr><td>${p}</td><td class="${n >= 6 ? "pass" : "shared"}">${n} / 8</td><td>${n >= 6 ? "PASS" : "REVISE"}</td></tr>`).join("")}</tbody></table>
    <p class="distance-legend"><span><b>Minimum:</b> 6 / 8</span><span><b>Observed range:</b> 7–8 / 8</span></p>`;
}

let markup = master();
if (type === "desktop") markup = comparison("desktop");
if (type === "mobile") markup = comparison("mobile");
if (type === "robustness") markup = robustness();
if (type.startsWith("motion-")) markup = motion(Number(type.split("-")[1]));
if (type === "visual-computing") markup = visualComputing();
if (type === "film") markup = film();
if (type === "distance") markup = distance();
document.getElementById("board").innerHTML = markup;
document.documentElement.dataset.ready = "true";
