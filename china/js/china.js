/* ==========================================================
   CHINA OVERRIDES — theme, teams, backdrops, thread art and the
   Abacus Lock. Loaded after the shared engine (slides.js) so these
   replace the Persia-era defaults.
   ========================================================== */
(function(BM){
  "use strict";
  const h = BM.h, s = BM.s, svg = BM.svg, A = BM.art, T = BM.SLIDE;

  /* ---- subjects, phases ---- */
  BM.SUBJECTS = {
    history:   { name:"History", day:"Monday", short:"Mon", color:"#B3342B", hi:"#E8847A", icon:"📜" },
    geography: { name:"Geography & Social Science", day:"Tuesday", short:"Tue", color:"#27476B", hi:"#8FB0D6", icon:"🗺️" },
    science:   { name:"Science", day:"Wednesday", short:"Wed", color:"#3E7A68", hi:"#7FC8B8", icon:"🧲" },
    technology:{ name:"Technology", day:"Thursday", short:"Thu", color:"#C99A3E", hi:"#E8C77A", icon:"⚙️" },
    art:       { name:"Visual Art", day:"Friday", short:"Fri", color:"#1C1B19", hi:"#DCD6C8", icon:"🖌️" }
  };
  BM.PHASES = [
    { id:"transmission", name:"Knot Note", icon:"🧵", min:"0–6" },
    { id:"excavate", name:"Survey", icon:"🧭", min:"6–18" },
    { id:"paths", name:"Paths", icon:"🥾", min:"18–38" },
    { id:"lens", name:"Lens", icon:"🔍", min:"38–45" },
    { id:"decode", name:"Knot Clue", icon:"🧮", min:"45–50" }
  ];

  /* ---- teams (D10) ---- */
  BM.DEFAULT_TEAMS = [
    { id:"panda", name:"Giant Panda", img:"team-panda", color:"#1C1B19", fact:"🟢 Giant pandas live in bamboo forests in the mountains of Sichuan, Shaanxi and Gansu, and bamboo is nearly all they eat. 🔎 source before use." },
    { id:"camel", name:"Bactrian Camel", img:"team-camel", color:"#C99A3E", fact:"🟢 Bactrian camels have two humps and crossed the deserts of the Silk Road. 🔎 source before use." },
    { id:"crane", name:"Red-crowned Crane", img:"team-crane", color:"#B3342B", fact:"🟢 Red-crowned cranes breed in wetlands in north-east Asia. 🔎 source before use." },
    { id:"leopard", name:"Snow Leopard", img:"team-snow-leopard", color:"#27476B", fact:"🟢 Snow leopards live in the high mountains of Central Asia, including western China. 🔎 source before use." },
    { id:"monkey", name:"Golden Snub-nosed Monkey", img:"team-monkey", color:"#E0A23A", fact:"🟢 Golden snub-nosed monkeys live in mountain forests in central China. 🔎 source before use." },
    { id:"porpoise", name:"Yangtze Finless Porpoise", img:"team-porpoise", color:"#3E7A68", fact:"🟢 The Yangtze finless porpoise is a freshwater porpoise of the Yangtze River and its lakes. 🔎 source before use." }
  ];
  BM.teams = function(){
    const st = BM.settings(), names = BM.store.get("teamNames", {});
    return BM.DEFAULT_TEAMS.slice(0, BM.clamp(st.teamCount|0, 2, 6)).map(t => Object.assign({}, t, { name: names[t.id] || t.name }));
  };

  /* ---- brand mark: a knot on a thread ---- */
  A.brandMark = function(){
    const v = svg(64, 64, { class:"brandmark" });
    v.appendChild(s("rect", { width:64, height:64, rx:14, fill:"#10161d" }));
    v.appendChild(s("path", { d:"M6 44 C 20 44, 22 22, 32 22 S 46 44, 58 40", fill:"none", stroke:"#B3342B", "stroke-width":4, "stroke-linecap":"round" }));
    v.appendChild(s("circle", { cx:32, cy:30, r:9, fill:"#C99A3E", stroke:"#F4ECDD", "stroke-width":2.5 }));
    return v;
  };

  /* ---- the hub emblem: the spool with ten knots (lit = loosened) ---- */
  A.sealArt = function(collected){
    const have = new Set((collected || []).map(Number));
    const v = svg(600, 600, { class:"sealart" });
    v.appendChild(s("circle", { cx:300, cy:300, r:270, fill:"#1b2630", stroke:"#C99A3E", "stroke-width":6 }));
    v.appendChild(s("circle", { cx:300, cy:300, r:210, fill:"none", stroke:"#3a4a58", "stroke-width":3 }));
    let d = "M300 300";
    const pts = [];
    for (let i=0;i<=200;i++){ const a = i*0.19, r = 8 + i*1.02; pts.push([300 + Math.cos(a)*r, 300 + Math.sin(a)*r*.98]); }
    v.appendChild(s("path", { d:"M" + pts.map(p => p[0].toFixed(1) + " " + p[1].toFixed(1)).join(" L"), fill:"none", stroke:"#B3342B", "stroke-width":7, "stroke-linecap":"round", opacity:.85 }));
    for (let k=0;k<10;k++){ const p = pts[Math.min(199, 28 + k*19)]; const on = have.has(k+1);
      v.appendChild(s("circle", { cx:p[0], cy:p[1], r:on ? 17 : 13, fill: on ? "#E8C77A" : "#5a4a36", stroke: on ? "#F4ECDD" : "#2a2218", "stroke-width":3, class: on ? "thread-glow" : "" }));
      v.appendChild(s("text", { x:p[0], y:p[1] + 6, "text-anchor":"middle", "font-family":"Fraunces, serif", "font-weight":800, "font-size":on ? 17 : 14, fill: on ? "#1C1B19" : "#c9bfa8" }, String(k+1))); }
    v.light = () => {}; v.fragPath = () => "M0 0"; v.centre = 300;
    return v;
  };
  A.teamCrest = function(team){
    const box = h("div", { class:"crest" });
    const v = svg(200, 200); v.appendChild(s("circle", { cx:100, cy:100, r:100, fill:team.color }));
    v.appendChild(s("circle", { cx:100, cy:100, r:64, fill:"none", stroke:"#F4ECDD", "stroke-width":6, opacity:.85 }));
    v.appendChild(s("path", { d:"M60 118 C 80 70, 120 70, 140 118", fill:"none", stroke:"#F4ECDD", "stroke-width":8, "stroke-linecap":"round" }));
    box.appendChild(v); box.appendChild(BM.imgSlot(team.img, "crest-img")); return box;
  };

  /* ---- backdrops: layered paper-cut ink-wash mountains, one colourway per subject ---- */
  const CW = {
    history:["#2a1613","#4a211c","#7a2f27"], geography:["#0f1c2e","#1d3550","#2c4f73"], science:["#0e211b","#1b3a31","#2b5b4d"],
    technology:["#241b0c","#42310f","#6b4f1a"], art:["#201f1c","#3a3833","#5a574f"], story:["#10161d","#1b2630","#2c3b49"],
    storm:["#10161d","#1b2630","#2c3b49"], shadow:["#150a0e","#24101a","#3a1a26"], land:["#10211b","#1d3a31","#2b5b4d"]
  };
  A.backdrop = function(subject, variant, seed){
    const root = h("div", { class:"backdrop" });
    seed = seed || 7;
    const C = CW[subject] || CW.story, W = 2000, H = 1160;
    if (subject === "art"){
      /* Friday slides use dark ink text on paper, so the backdrop must be light paper too. */
      root.style.background = "linear-gradient(170deg, #FBF6EA 0%, #F4ECDD 55%, #E6DAC0 100%)";
      const L = (node) => { const g = h("div", { class:"layer", style:{ position:"absolute", inset:"0" } }); const sv = svg(W, H, { preserveAspectRatio:"xMidYMid slice", style:"width:100%;height:100%" }); sv.appendChild(node); g.appendChild(sv); return g; };
      root.appendChild(L(A.contours(W, H, seed + 3, "rgba(28,27,25,.05)", 5)));
      root.appendChild(L(A.mountains(W, H, seed, ["#DDD3BC"], { top:830, amp:240, snowLayers:0, peaks:6 })));
      root.appendChild(L(A.mountains(W, H, seed + 5, ["#CFC6AE"], { top:950, amp:170, snowLayers:0, peaks:5 })));
      return root;
    }
    root.style.background = `linear-gradient(180deg, ${C[0]} 0%, ${C[1]} 70%, ${C[0]} 100%)`;
    const layer = (par, node) => { const g = h("div", { class:"layer", style:{ position:"absolute", inset:"0" } }); const sv = svg(W, H, { preserveAspectRatio:"xMidYMid slice", style:"width:100%;height:100%" }); sv.appendChild(node); g.appendChild(sv); return g; };
    root.appendChild(layer(.2, A.contours(W, H, seed + 3, "rgba(244,236,221,.06)", 5)));
    root.appendChild(layer(.3, A.mountains(W, H, seed, [C[2]], { top:760, amp:300, snowLayers:0, peaks:6 })));
    root.appendChild(layer(.5, A.mountains(W, H, seed + 5, [C[1]], { top:900, amp:220, snowLayers:0, peaks:5 })));
    return root;
  };

  /* ---- the Abacus Lock (Friday) ----
     Each rod is a digit. Above the bar: one bead = 5. Below: four beads = 1 each.
     The class adds the week's four Knot Clues, sets the total, and the knot loosens. */
  T.abacus = function(slide, ctx){
    const wk = ctx.lesson.week, W = BM.WEEKS[wk], TW = BM.TERM.weeks[wk-1];
    const f = BM.SLIDE._frame(slide, ctx, { backdrop:"story", dark:true });
    f.el.classList.remove("paperbg");
    f.content.style.top = "120px";
    const kick = t => h("div", { class:"s-kicker" }, t);
    f.content.append(kick(`Knot ${TW.folio} · the Abacus Lock`), (() => { const e = h("h1", { class:"s-title sm" }); e.textContent = "Set the total on the abacus"; return e; })());
    const solved = BM.store.get("clues", {});
    const clueLessons = W.lessons.filter(l => l.subject !== "art");
    const opened = BM.store.get("folios", {});
    const target = W.seal.answer;
    const tiles = clueLessons.map(l => {
      const win = h("div", { class:"sf-tile" });
      win.dataset.on = solved[l.id] ? "1" : "0";
      win.paint = () => { win.textContent = win.dataset.on === "1" ? String(l.clue.answer) : "?"; win.classList.toggle("on", win.dataset.on === "1"); showSum(); };
      win.addEventListener("click", e => { e.stopPropagation(); win.dataset.on = "1"; win.paint(); BM.sfx("tok"); });
      return h("div", { class:"pcard", style:{ padding:"8px 10px", textAlign:"center", width:"140px" } }, h("div", { style:{ fontFamily:"var(--f-label)", fontWeight:"900", letterSpacing:".14em", fontSize:"19px", color:({history:"#9A2A22",geography:"#27476B",science:"#2D6252",technology:"#7A5800",art:"#1C1B19"})[l.subject], marginBottom:"4px" } }, BM.SUBJECTS[l.subject].short), win);
    });
    const sum = h("div", { class:"sf-sum" });
    function showSum(){ const wins = tiles.map(t => t.querySelector(".sf-tile")); const all = wins.every(w => w.dataset.on === "1"); sum.textContent = all ? clueLessons.map(l => l.clue.answer).join(" + ") + " = " + target : "Tap each tile to bring in the week's clues."; }
    const row = h("div", { class:"sf-tiles" }, tiles);
    tiles.forEach(t => t.querySelector(".sf-tile").paint());
    const instr = h("div", { class:"s-body", style:{ fontSize:"25px", marginTop:"6px", maxWidth:"900px" } }); instr.innerHTML = BM.md(slide.instruction || W.seal.instruction);

    // suanpan (Chinese abacus): 2 beads above the bar (5 each), 5 below (1 each). 3 rods: hundreds, tens, ones.
    const state = [ { top:0, bottom:0 }, { top:0, bottom:0 }, { top:0, bottom:0 } ];
    const rods = h("div", { class:"abacus-rods" });
    const digitEls = [], beadEls = [];
    const rodNames = ["Hundreds", "Tens", "Ones"];
    const rodVal = r => r.top*5 + r.bottom;
    const value = () => state.reduce((acc, r) => acc*10 + rodVal(r), 0);   // fine while each rod is 0–9; carries are checked below
    const total = () => state[0].top*5*100 + state[0].bottom*100 + (state[1].top*5 + state[1].bottom)*10 + (state[2].top*5 + state[2].bottom);
    const readout = h("div", { class:"abacus-total" }, "0");
    const verdict = h("div", { class:"sf-verdict" });
    const cap = h("div", { class:"sf-cap" }); cap.innerHTML = BM.md(W.seal.reveal);
    function layout(){
      state.forEach((r, i) => {
        const b = beadEls[i];
        b.top.forEach((el, k) => { const counted = k >= 2 - r.top; el.style.top = (counted ? 32 + k*46 : 6 + k*46) + "px"; el.classList.toggle("on", counted); });
        b.bot.forEach((el, j) => { const counted = j < r.bottom; el.style.top = (counted ? 148 + j*46 : 192 + j*46) + "px"; el.classList.toggle("on", counted); });
        digitEls[i].textContent = rodVal(r);
      });
      readout.textContent = String(total());
    }
    state.forEach((r, i) => {
      const rod = h("div", { class:"abacus-rod" });
      rod.appendChild(h("div", { class:"abacus-bar" }));
      const top = [0,1].map(k => { const el = h("button", { class:"bead", "aria-label":`${rodNames[i]}: five bead ${k+1}` }); el.addEventListener("click", e => { e.stopPropagation(); const counted = k >= 2 - r.top; r.top = counted ? 2 - k - 1 : 2 - k; BM.sfx("tok"); layout(); verdict.textContent = ""; }); rod.appendChild(el); return el; });
      const bot = [0,1,2,3,4].map(j => { const el = h("button", { class:"bead", "aria-label":`${rodNames[i]}: one bead ${j+1}` }); el.addEventListener("click", e => { e.stopPropagation(); r.bottom = (j < r.bottom) ? j : j + 1; BM.sfx("tok"); layout(); verdict.textContent = ""; }); rod.appendChild(el); return el; });
      beadEls.push({ top, bot });
      const dg = h("div", { class:"abacus-digit" }, "0"); digitEls.push(dg);
      const col = h("div", null, rod, dg, h("div", { style:{ textAlign:"center", color:"#d9c9a0", fontSize:"18px", letterSpacing:".12em", fontFamily:"var(--f-label)", fontWeight:"800" } }, rodNames[i].toUpperCase()));
      rods.appendChild(col);
    });
    const frame = h("div", { class:"abacus-frame" }, rods);
    function open(instant){
      const o = BM.store.get("folios", {}); o[wk] = true; BM.store.set("folios", o);
      cap.classList.add("on"); frame.classList.add("thread-glow");
      if (!instant){ BM.sfx("ok"); }
    }
    const check = h("button", { class:"ixbtn on", onclick:(e) => { e.stopPropagation(); const v = total(); const carry = state.some(r => rodVal(r) > 9);
      if (v === target && !carry){ verdict.textContent = "✓ The knot loosens!"; verdict.className = "sf-verdict ok"; open(false); }
      else if (v === target){ verdict.textContent = "Right total! Now use the fewest beads: when a rod reaches 10 or more, carry to the next rod."; verdict.className = "sf-verdict no"; BM.sfx("no"); }
      else { verdict.textContent = `✗ The abacus says ${v}. Check the sum and the beads.`; verdict.className = "sf-verdict no"; BM.sfx("no"); } } }, "Loosen the knot");
    const reset = h("button", { class:"ixbtn dark", onclick:(e) => { e.stopPropagation(); state.forEach(r => { r.top = 0; r.bottom = 0; }); layout(); verdict.textContent = ""; } }, "Clear the beads");
    const show = h("button", { class:"ixbtn ghost", style:{ fontSize:"18px" }, onclick:(e) => { e.stopPropagation(); tiles.forEach(t => { const w = t.querySelector(".sf-tile"); w.dataset.on = "1"; w.paint(); }); const ds = String(target).padStart(3, "0").split("").map(Number); ds.forEach((d, i) => { state[i].top = d >= 5 ? 1 : 0; state[i].bottom = d % 5; }); layout(); } }, "Teacher: show answer");
    const how = h("div", { class:"pcard", style:{ padding:"16px 20px", fontSize:"22px", marginTop:"14px" } }, h("b", null, "How to read it: "), "a Chinese abacus (suanpan) has two beads above the bar, worth ", h("b", null, "5"), " each, and five below, worth ", h("b", null, "1"), " each. Click a bead to move it to the bar. Use the fewest beads. (e.g. 7 = one top bead + two bottom beads)");
    layout();
    const left = h("div", null, row, sum, instr, how);
    const right = h("div", null, frame, h("div", { style:{ display:"flex", gap:"18px", alignItems:"center", margin:"14px 0 6px" } }, h("div", { style:{ fontSize:"26px", opacity:.8 } }, "Total on the abacus:"), readout), h("div", { style:{ display:"flex", gap:"12px", flexWrap:"wrap", alignItems:"center" } }, reset, check, show), verdict, cap);
    f.content.appendChild(h("div", { class:"abacus-wrap" }, left, right));
    if (opened[wk]) open(true);
    if (BM.SLIDE._enter) BM.SLIDE._enter(f.content);
    return { el:f.el };
  };
  T.abacuslock = T.abacus; T.knotclue = T.decode; T.recall = T.glyphcheck; T.mapwall = T.glyphwall; T.smuggler = T.intercept;

  /* ---- level badges: sprout / cowrie / brush-stroke (replaces Persia icons) ---- */
  A.levelIcon = function(lvl, size){
    const v = svg(200, 200, { width:size||200, height:size||200 });
    const g = s("g", {});
    if (lvl === "d"){
      g.appendChild(s("circle", { cx:100, cy:100, r:92, fill:"#DCD6C8" }));
      g.appendChild(s("path", { d:"M100 156 C 100 128, 96 106, 100 82", stroke:"#3E7A68", "stroke-width":9, fill:"none", "stroke-linecap":"round" }));
      g.appendChild(s("path", { d:"M100 100 C 76 74, 52 78, 46 94 C 66 104, 86 104, 100 100Z", fill:"#6FA896" }));
      g.appendChild(s("path", { d:"M100 88 C 120 58, 148 60, 156 76 C 138 90, 116 94, 100 88Z", fill:"#6FA896" }));
    } else if (lvl === "a"){
      g.appendChild(s("circle", { cx:100, cy:100, r:92, fill:"#C99A3E" }));
      g.appendChild(s("ellipse", { cx:100, cy:100, rx:48, ry:62, fill:"#F4ECDD", transform:"rotate(-20 100 100)" }));
      g.appendChild(s("path", { d:"M100 50 C 94 80, 106 120, 100 150", stroke:"#B3342B", "stroke-width":6, fill:"none", "stroke-linecap":"round", transform:"rotate(-20 100 100)" }));
    } else {
      g.appendChild(s("circle", { cx:100, cy:100, r:92, fill:"#27476B" }));
      g.appendChild(s("path", { d:"M44 140 C 70 60, 130 50, 160 62 C 128 70, 96 96, 76 150 C 64 156, 52 150, 44 140Z", fill:"#F4ECDD" }));
      g.appendChild(s("circle", { cx:150, cy:148, r:12, fill:"#B3342B" }));
    }
    v.appendChild(g);
    return v;
  };
  A.LEVELS = { d:{ name:"Developing", color:"#3E7A68" }, a:{ name:"Achieved", color:"#C99A3E" }, f:{ name:"Flying", color:"#27476B" } };
})(window.BM);
