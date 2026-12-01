/* ==========================================================
   INTERACTIVES · set 3 (Weeks 3–5): forces, simple machines and art
   topple · dragons · leverlab · pulleylab · bamboosteps · mirrorcut
   ========================================================== */
(function(BM){
  "use strict";
  const h = BM.h, s = BM.s, svg = BM.svg, IX = BM.IX;
  const { btn, controls, setMD } = IX._h;
  const panel = (left, top, w, minH) => h("div", { class:"pcard", style:{ position:"absolute", left:left + "px", top:top + "px", width:w + "px", padding:"22px 28px", fontSize:"28px", lineHeight:"1.32", minHeight:(minH||300) + "px" } });
  const clamp = (v, a, b) => Math.max(a, Math.min(b, v));

  /* ---------------- Toppling Tower (Wed W3) ---------------- */
  IX.topple = function(host){
    const TW = [ { n:"Wide and short", w:220, h:130 }, { n:"Tall and thin", w:90, h:320 }, { n:"Wide and tall", w:220, h:320 } ];
    let cur = 1, ang = 0, fallen = false;
    const V = svg(900, 620, { style:"position:absolute;left:0;top:0;width:900px;height:620px;background:#EFE6D0;border-radius:16px;box-shadow:var(--sh-3)" }); host.appendChild(V);
    const say = panel(940, 0, 820, 520); host.appendChild(say);
    const G = 540, X0 = 300;
    const draw = () => { BM.clear(V); const t = TW[cur], px = X0 + t.w, py = G, crit = Math.atan(t.w/t.h)*180/Math.PI;
      V.appendChild(s("rect", { x:0, y:G, width:900, height:90, fill:"#b8a27a" }));
      const a = fallen ? 90 : ang;
      const g = s("g", { transform:`rotate(${a} ${px} ${py})`, style:"transition:transform .8s ease-in" });
      g.appendChild(s("rect", { x:X0, y:G - t.h, width:t.w, height:t.h, rx:6, fill:"#B3342B", stroke:"#6e1e18", "stroke-width":4 }));
      g.appendChild(s("circle", { cx:X0 + t.w/2, cy:G - t.h/2, r:11, fill:"#F4ECDD", stroke:"#1C1B19", "stroke-width":4 })); V.appendChild(g);
      const r = a*Math.PI/180, dx = -t.w/2, dy = -t.h/2, cx = px + dx*Math.cos(r) - dy*Math.sin(r), cy = py + dx*Math.sin(r) + dy*Math.cos(r);
      if (!fallen){ V.appendChild(s("line", { x1:cx, y1:cy, x2:cx, y2:G, stroke:"#27476B", "stroke-width":5, "stroke-dasharray":"10 8" })); V.appendChild(s("text", { x:cx + 14, y:G - 8, "font-family":"Atkinson Hyperlegible, sans-serif", "font-size":24, "font-weight":800, fill:"#27476B" }, "weight pulls straight down")); }
      V.appendChild(s("line", { x1:X0, y1:G + 6, x2:px, y2:G + 6, stroke:"#1C1B19", "stroke-width":8, "stroke-linecap":"round" })); V.appendChild(s("text", { x:(X0 + px)/2, y:G + 44, "text-anchor":"middle", "font-family":"Atkinson Hyperlegible, sans-serif", "font-size":24, "font-weight":800 }, "base"));
      const over = cx > px + .5;
      if (over && !fallen){ fallen = true; BM.sfx("no"); setTimeout(draw, 20); return; }
      setMD(say, `**${t.n}.** Gravity pulls the whole tower down through its **centre** (the white dot).\n\n` + (fallen ? "**It falls!** The line of the tower's weight has moved past the edge of its base. Press **Reset** and try a different shape." : ang === 0 ? "Press **Tilt 5°** a few times. It stays up as long as the weight line lands **inside the base**." : `Tilted **${ang}°**. The weight line is still **inside the base**, so the tower rocks back upright.`) + `\n\n*It tips over at about **${Math.round(crit)}°** for this shape.*`); };
    controls(host, TW.map((t, i) => btn(t.n, () => { cur = i; ang = 0; fallen = false; draw(); }, "dark")).concat([ btn("Tilt 5°", () => { if (!fallen){ ang += 5; BM.sfx("tok"); draw(); } }, "on"), btn("Reset", () => { ang = 0; fallen = false; draw(); }, "dark") ]));
    draw();
    return {};
  };

  /* ---------------- Eight Dragons (Wed W3) ---------------- */
  IX.dragons = function(host){
    const DIRS = ["North","North-east","East","South-east","South","South-west","West","North-west"];
    const V = svg(760, 640, { style:"position:absolute;left:0;top:0;width:760px;height:640px;background:#EFE6D0;border-radius:16px;box-shadow:var(--sh-3)" }); host.appendChild(V);
    const cx = 380, cy = 320, R1 = 170, R2 = 262;
    V.appendChild(s("circle", { cx, cy, r:120, fill:"#8a6a32", stroke:"#4a3513", "stroke-width":8 })); V.appendChild(s("text", { x:cx, y:cy + 10, "text-anchor":"middle", "font-family":"Fraunces, serif", "font-size":28, "font-weight":900, fill:"#2a1a05" }, "bronze jar"));
    const balls = [], heads = [];
    DIRS.forEach((d, i) => { const a = (i*45 - 90)*Math.PI/180, hx = cx + R1*Math.cos(a), hy = cy + R1*Math.sin(a), tx = cx + R2*Math.cos(a), ty = cy + R2*Math.sin(a);
      V.appendChild(s("circle", { cx:hx, cy:hy, r:34, fill:"#b8964f", stroke:"#4a3513", "stroke-width":5 })); V.appendChild(s("circle", { cx:hx + 10*Math.cos(a), cy:hy + 10*Math.sin(a), r:8, fill:"#1C1B19" }));
      V.appendChild(s("text", { x:tx, y:ty + 16, "text-anchor":"middle", "font-size":46 }, "🐸"));
      const b = s("circle", { cx:hx, cy:hy, r:13, fill:"#B3342B", stroke:"#6e1e18", "stroke-width":3, style:"transition:cx .7s ease-in, cy .7s ease-in" }); V.appendChild(b); balls.push({ b, hx, hy, tx, ty }); heads.push(i); });
    const say = panel(800, 0, 960, 560); host.appendChild(say);
    const reset = () => { balls.forEach(o => { o.b.setAttribute("cx", o.hx); o.b.setAttribute("cy", o.hy); }); setMD(say, "**Zhang Heng's seismoscope (132 CE).** The old records say a bronze jar had **eight dragons** around it, each holding a ball above a toad. When the ground shook, **one** ball dropped, and its dragon showed the direction of the quake.\n\nPick a direction for the quake. 🔎 *Nobody knows exactly how it worked inside; no original survives.*"); };
    controls(host, [ btn("Reset", reset, "dark") ].concat(DIRS.map((d, i) => btn(d, () => { reset(); const o = balls[i]; setTimeout(() => { o.b.setAttribute("cx", o.tx); o.b.setAttribute("cy", o.ty - 20); BM.sfx("ok"); setMD(say, `**A quake from the ${d.toLowerCase()}!** Only the ${d.toLowerCase()} dragon dropped its ball. The people at the court could tell **which way** to send help, even though they felt nothing themselves.\n\nHow is this like a **seismograph** today? How is it different?`); }, 30); }, "on"))));
    reset();
    return {};
  };

  /* ---------------- Lever Lab (Wed W4) ---------------- */
  IX.leverlab = function(host){
    const LEN = 30; let loadM = 2, effM = 1, f = 10;
    const V = svg(1100, 560, { style:"position:absolute;left:0;top:0;width:1100px;height:560px;background:#EFE6D0;border-radius:16px;box-shadow:var(--sh-3)" }); host.appendChild(V);
    const say = panel(1130, 0, 630, 560); host.appendChild(say);
    const X0 = 60, K = 980/LEN, BY = 300;
    const draw = () => { BM.clear(V); const fx = X0 + f*K, tl = loadM*f, tr = effM*(LEN - f), bal = tl === tr, ang = clamp((tr - tl)*1.6, -12, 12);
      V.appendChild(s("polygon", { points:`${fx - 36},${BY + 150} ${fx + 36},${BY + 150} ${fx},${BY + 8}`, fill:"#6b4a2a", stroke:"#2a1a05", "stroke-width":4 }));
      const g = s("g", { transform:`rotate(${ang} ${fx} ${BY})`, style:"transition:transform .6s ease" });
      g.appendChild(s("rect", { x:X0 - 10, y:BY - 12, width:980 + 20, height:24, rx:8, fill:"#C99A3E", stroke:"#6b4f1f", "stroke-width":4 }));
      for (let c = 0; c <= LEN; c += 5){ g.appendChild(s("line", { x1:X0 + c*K, y1:BY + 12, x2:X0 + c*K, y2:BY + 26, stroke:"#2a1a05", "stroke-width":3 })); g.appendChild(s("text", { x:X0 + c*K, y:BY + 52, "text-anchor":"middle", "font-size":20, "font-weight":700, "font-family":"Atkinson Hyperlegible, sans-serif" }, c + "")); }
      const box = (x, m, col, lab) => { const sz = 56 + m*14; g.appendChild(s("rect", { x:x - sz/2, y:BY - 12 - sz, width:sz, height:sz, rx:6, fill:col, stroke:"#1C1B19", "stroke-width":4 })); g.appendChild(s("text", { x, y:BY - 12 - sz/2 + 12, "text-anchor":"middle", "font-size":30, "font-weight":900, fill:"#fff", "font-family":"Atkinson Hyperlegible, sans-serif" }, m + " kg")); g.appendChild(s("text", { x, y:BY - 26 - sz, "text-anchor":"middle", "font-size":24, "font-weight":800, "font-family":"Atkinson Hyperlegible, sans-serif", fill:"#1C1B19" }, lab)); };
      box(X0 + 18, loadM, "#27476B", "LOAD"); box(X0 + 980 - 18, effM, "#B3342B", "EFFORT");
      V.appendChild(g); V.appendChild(s("text", { x:fx, y:BY + 190, "text-anchor":"middle", "font-size":26, "font-weight":900, "font-family":"Big Shoulders Display, sans-serif", fill:"#6b4a2a", "letter-spacing":2 }, "FULCRUM (pivot)"));
      setMD(say, `**The pivot is ${f} cm from the load** and **${LEN - f} cm from the effort**.\n\nTurning effect on the load side: **${loadM} kg × ${f} cm = ${tl}**\nTurning effect on the effort side: **${effM} kg × ${LEN - f} cm = ${tr}**\n\n` + (bal ? "### ✓ Balanced!\nA small effort a long way from the pivot can balance a big load close to it." : tr > tl ? "The effort side is **stronger**: it goes down. Move the pivot toward the effort." : "The load side is **stronger**: it goes down. Move the pivot toward the load.")); if (bal) BM.sfx("ok"); };
    controls(host, [ btn("Load ▸ kg", () => { loadM = loadM % 4 + 1; draw(); }, "dark"), btn("Effort ▸ kg", () => { effM = effM % 3 + 1; draw(); }, "dark"), btn("◀ Pivot", () => { f = Math.max(3, f - 1); draw(); BM.sfx("tok"); }, "on"), btn("Pivot ▶", () => { f = Math.min(LEN - 3, f + 1); draw(); BM.sfx("tok"); }, "on") ]);
    draw();
    return {};
  };

  /* ---------------- Pulley Lab (Wed W5) ---------------- */
  IX.pulleylab = function(host){
    const MODES = [
      { n:"Fixed pulley", ropes:1, t:"A **fixed pulley** is fixed in place. It only **changes the direction** of the force: pull down, the load goes up. The effort is the same as the load (in an ideal world)." },
      { n:"Movable pulley", ropes:2, t:"A **movable pulley** moves with the load. **Two** ropes share its weight, so each rope carries half. You need about **half the effort**, but you pull **twice as far**." },
      { n:"Fixed + movable", ropes:2, t:"Use **both**: the movable pulley halves the effort and the fixed pulley lets you **pull down**, which is easier. Still two supporting ropes, so about half the effort." }
    ];
    let mode = 0, lift = 0, timer = 0; const LOAD = 10;
    const V = svg(700, 640, { style:"position:absolute;left:0;top:0;width:700px;height:640px;background:#EFE6D0;border-radius:16px;box-shadow:var(--sh-3)" }); host.appendChild(V);
    const say = panel(740, 0, 1020, 560); host.appendChild(say);
    const draw = () => { BM.clear(V); V.appendChild(s("rect", { x:0, y:0, width:700, height:34, fill:"#8a7a5a" }));
      const rope = (d) => V.appendChild(s("path", { d, fill:"none", stroke:"#6b4a2a", "stroke-width":6, "stroke-linecap":"round", "stroke-linejoin":"round" }));
      const wheel = (x, y, r) => { V.appendChild(s("circle", { cx:x, cy:y, r, fill:"#C99A3E", stroke:"#6b4f1f", "stroke-width":6 })); V.appendChild(s("circle", { cx:x, cy:y, r:7, fill:"#1C1B19" })); };
      const loadBox = (x, y) => { V.appendChild(s("rect", { x:x - 52, y, width:104, height:84, rx:8, fill:"#27476B", stroke:"#1C1B19", "stroke-width":4 })); V.appendChild(s("text", { x, y:y + 54, "text-anchor":"middle", "font-size":34, "font-weight":900, fill:"#fff", "font-family":"Atkinson Hyperlegible, sans-serif" }, LOAD + " kg")); };
      const hand = (x, y) => V.appendChild(s("text", { x, y, "text-anchor":"middle", "font-size":52 }, "✊"));
      const d = lift;
      if (mode === 0){ V.appendChild(s("line", { x1:350, y1:34, x2:350, y2:100, stroke:"#1C1B19", "stroke-width":6 })); wheel(350, 120, 46); const ly = 420 - d, ey = 300 + d; rope(`M304 120 L304 ${ly}`); rope(`M396 120 L396 ${ey}`); loadBox(304, ly); hand(396, ey + 40); }
      if (mode === 1){ rope(`M296 34 L296 ${300 - d}`); const py = 300 - d; wheel(350, py, 46); rope(`M296 ${py} Q296 ${py + 46} 350 ${py + 46} Q404 ${py + 46} 404 ${py}`); rope(`M404 ${py} L404 ${150 - 2*d}`); loadBox(350, py + 56); hand(404, 140 - 2*d); }
      if (mode === 2){ wheel(470, 120, 46); V.appendChild(s("line", { x1:470, y1:34, x2:470, y2:100, stroke:"#1C1B19", "stroke-width":6 })); const py = 360 - d; rope(`M296 34 L296 ${py}`); wheel(350, py + 0, 46); rope(`M296 ${py} Q296 ${py + 46} 350 ${py + 46} Q404 ${py + 46} 404 ${py}`); rope(`M404 ${py} L404 130 Q404 74 450 74 Q516 74 516 120`); rope(`M516 120 L516 ${300 + 2*d}`); loadBox(350, py + 56); hand(516, 340 + 2*d); }
    };
    const info = () => { const m = MODES[mode], eff = LOAD/m.ropes; setMD(say, `### ${m.n}\n${m.t}\n\n**Ropes sharing the load:** ${m.ropes}\n**Effort needed (ideal):** ${LOAD} ÷ ${m.ropes} = **${eff} kg**\n**Rope pulled for a 10 cm lift:** ${m.ropes} × 10 = **${m.ropes*10} cm**\n\n*In real life friction means a bit more effort.*`); };
    const play = () => { clearInterval(timer); lift = 0; draw(); timer = setInterval(() => { lift += 2; draw(); if (lift >= 60){ clearInterval(timer); BM.sfx("ok"); } }, 28); };
    controls(host, MODES.map((m, i) => btn(m.n, () => { clearInterval(timer); mode = i; lift = 0; draw(); info(); BM.sfx("tok"); }, "dark")).concat([ btn("Lift the load", play, "on") ]));
    draw(); info();
    return { destroy(){ clearInterval(timer); } };
  };

  /* ---------------- Bamboo in four strokes (Fri W4) · 3 steps ---------------- */
  IX.bamboosteps = function(host){
    const V = svg(700, 640, { style:"position:absolute;left:0;top:0;width:700px;height:640px;background:#F4ECDD;border-radius:16px;box-shadow:var(--sh-3)" }); host.appendChild(V);
    const gs = [0,1,2,3].map(() => { const g = s("g", { opacity:0, style:"transition:opacity .8s" }); V.appendChild(g); return g; });
    const stem = (x, y0, y1) => { const seg = (y, ya) => `M${x} ${y} L${x + 1} ${ya}`; void seg; const parts = []; for (let y = y0; y > y1; y -= 150) parts.push([y, Math.max(y - 130, y1)]); return parts; };
    stem(330, 620, 20).forEach(([ya, yb]) => gs[0].appendChild(s("path", { d:`M330 ${ya} Q336 ${(ya + yb)/2} 330 ${yb}`, stroke:"#1C1B19", "stroke-width":22, "stroke-linecap":"round", fill:"none", opacity:.85 })));
    [470, 320, 170].forEach(y => gs[1].appendChild(s("path", { d:`M312 ${y} Q330 ${y - 12} 350 ${y}`, stroke:"#F4ECDD", "stroke-width":9, fill:"none", "stroke-linecap":"round" })));
    [[330,470,520,420],[334,320,170,270],[330,170,470,110]].forEach(([x, y, x2, y2]) => gs[2].appendChild(s("path", { d:`M${x} ${y} Q${(x + x2)/2} ${y - 10} ${x2} ${y2}`, stroke:"#1C1B19", "stroke-width":8, fill:"none", "stroke-linecap":"round" })));
    const leaf = (x, y, a, dark) => s("path", { d:"M0 0 Q40 -10 150 0 Q40 12 0 0Z", transform:`translate(${x} ${y}) rotate(${a})`, fill:"#1C1B19", opacity:dark ? .85 : .45 });
    [[520,420,-20,1],[520,420,15,1],[520,420,40,0],[336,270,-165,1],[336,270,-200,0],[336,270,-140,1],[470,110,-30,1],[470,110,-5,1],[470,110,20,0],[330,480,170,0],[330,480,200,1]].forEach(l => gs[3].appendChild(leaf(...l)));
    const say = panel(740, 0, 1020, 360); host.appendChild(say);
    const F = [ ["1 · The stem", "Start at the bottom. Use **firm pressure** and pull the brush up in **one smooth stroke** for each section. Leave a small gap between sections: that gap becomes the joint."], ["2 · The joints", "The joints are the **gaps** between the stem sections. Do not paint them: **leave the paper showing**. A little curve on each joint makes it feel alive."], ["3 · The branches", "Branches grow from the joints. Use a **thinner line**, light pressure, and let them **spring out** at an angle."], ["4 · The leaves", "Leaves are **quick pointed strokes**, pressed down and lifted off at the end. Use **darker ink** for leaves in front and **paler ink** for leaves behind."] ];
    const go = i => { gs.forEach((g, k) => g.setAttribute("opacity", k <= i ? 1 : 0)); setMD(say, `### ${F[i][0]}\n${F[i][1]}\n\n*One stroke, then breathe.*`); BM.sfx("tok"); };
    go(0);
    return { steps:3, step:go };
  };

  /* ---------------- Fold and cut: symmetry (Fri W5) ---------------- */
  IX.mirrorcut = function(host){
    const V = svg(900, 620, { viewBox:"0 0 900 620", style:"position:absolute;left:0;top:0;width:900px;height:620px;background:#6b4a2a;border-radius:16px;box-shadow:var(--sh-3);touch-action:none;cursor:crosshair" }); host.appendChild(V);
    V.appendChild(s("rect", { x:20, y:20, width:860, height:580, rx:6, fill:"#B3342B" }));
    const cuts = s("g"); V.appendChild(cuts);
    V.appendChild(s("line", { x1:450, y1:20, x2:450, y2:600, stroke:"#F4ECDD", "stroke-width":3, "stroke-dasharray":"12 10" }));
    V.appendChild(s("text", { x:450, y:616, "text-anchor":"middle", "font-size":20, "font-weight":800, fill:"#F4ECDD", "font-family":"Atkinson Hyperlegible, sans-serif" }, "fold line"));
    let down = false, cur = null, strokes = [];
    const pt = e => { const r = V.getBoundingClientRect(), k = 900/r.width; return [ (e.clientX - r.left)*k, (e.clientY - r.top)*k ]; };
    const addSeg = (a, b) => { [[a, b], [[900 - a[0], a[1]], [900 - b[0], b[1]]]].forEach(([p, q]) => cur.push(cuts.appendChild(s("line", { x1:p[0], y1:p[1], x2:q[0], y2:q[1], stroke:"#F4ECDD", "stroke-width":18, "stroke-linecap":"round" })))); };
    let last = null;
    V.addEventListener("pointerdown", e => { e.stopPropagation(); let p = pt(e); if (p[0] > 450) p = [900 - p[0], p[1]]; down = true; cur = []; strokes.push(cur); last = p; addSeg(p, [p[0] + .1, p[1]]); try { V.setPointerCapture(e.pointerId); } catch(x){} });
    V.addEventListener("pointermove", e => { if (!down) return; let p = pt(e); if (p[0] > 450) p = [900 - p[0], p[1]]; addSeg(last, p); last = p; });
    V.addEventListener("pointerup", () => { down = false; });
    const say = panel(940, 0, 820, 420); setMD(say, "**Paper-cutting uses symmetry.** The paper is folded, so whatever you cut on one side appears **mirrored** on the other.\n\nDraw on **either side** with your finger or pen: you are making the cut-away shapes. Try a **flower, a leaf, an animal or a pattern**: no religious symbols.\n\n🕊️ Real paper-cutting: **scissors only with care, and sit down**."); host.appendChild(say);
    controls(host, [ btn("Undo", () => { const l = strokes.pop(); if (l) l.forEach(el => el.remove()); }, "dark"), btn("Clear", () => { strokes = []; BM.clear(cuts); }, "dark") ]);
    return {};
  };
})(window.BM);
