/* ==========================================================
   INTERACTIVES · set 2 (Weeks 2–5): generic builders + Science/Geography/History
   Generic: stepcards · matcher · sort · sequencer
   Custom:  foodweb · spooncompass · northquiz · strokeorder · standardise · faces · plates
   BM.IX[name](host, cfg, api) → { steps?, step?, destroy? }   (host is 1760 × 690)
   ========================================================== */
(function(BM){
  "use strict";
  const h = BM.h, s = BM.s, svg = BM.svg, M = BM.map, IX = BM.IX;
  const { btn, controls, setMD, sorter } = IX._h;
  const hasRAF = typeof requestAnimationFrame === "function";
  const NS = "http://www.w3.org/2000/svg";
  const tip = (host, top, text, h2) => { const t = h("div", { class:"pcard ix-tip", style:{ left:"0", right:"0", top:top+"px", minHeight:(h2||64)+"px", padding:"12px 22px", fontSize:"27px", lineHeight:"1.3" } }); setMD(t, text); host.appendChild(t); return t; };
  const shuffled = (arr, seed) => { const r = BM.rng(seed || 11), a = arr.map((x, i) => [x, r(), i]); a.sort((p, q) => p[1] - q[1]); return a.map(p => p[0]); };

  /* ---------------- generic: step-through with a map or big icon ----------------
     cfg: { map:{ opt, pins:[{at,t}], routes:[{pts,c,dash,w}], size }, frames:[{ h, t, n, icon, routes:[i..], pins:[i..] }] } */
  IX.stepcards = function(host, cfg){
    const frames = cfg.frames;
    const hd = h("h2", { style:{ margin:"0 0 8px", fontFamily:"var(--f-display)", fontSize:"40px", lineHeight:"1.05" } }), tx = h("div", { style:{ fontSize:"28px", lineHeight:"1.3" } }), nt = h("div", { style:{ marginTop:"14px", fontSize:"24px", opacity:".85", fontStyle:"italic" } });
    let paint = () => {};
    if (cfg.map){
      const size = cfg.map.size || 1100;
      const map = M.china(Object.assign({ theme:"paper", labels:true, road:false, places:[], mountains:true }, cfg.map.opt || {}));
      map.setAttribute("style", `position:absolute;left:0;top:0;width:${size}px;height:${Math.round(size*M.H/M.W)}px;border-radius:14px;box-shadow:var(--sh-3)`);
      host.appendChild(map);
      const g = s("g"); map.appendChild(g);
      const routes = (cfg.map.routes || []).map(r => { const p = M.proj, pts = r.pts.map(([lo, la]) => p(lo, la)); const el = s("path", { d:"M" + pts.map(q => q[0].toFixed(1) + " " + q[1].toFixed(1)).join(" L"), fill:"none", stroke:r.c || "#B3342B", "stroke-width":r.w || 7, "stroke-linecap":"round", "stroke-linejoin":"round", opacity:0, style:"transition:opacity .6s" }); if (r.dash) el.setAttribute("stroke-dasharray", r.dash); g.appendChild(el); return el; });
      const pins = (cfg.map.pins || []).map(pn => { const [x, y] = M.proj(pn.at[0], pn.at[1]); const gg = s("g", { opacity:0, style:"transition:opacity .5s" }); gg.appendChild(s("circle", { cx:x, cy:y, r:11, fill:pn.c || "#B3342B", stroke:"#F4ECDD", "stroke-width":3 })); gg.appendChild(s("text", { x:x + 16, y:y - 10, "font-family":"Atkinson Hyperlegible, sans-serif", "font-size":22, "font-weight":800, fill:"#1C1B19", "paint-order":"stroke", stroke:"#F4ECDD", "stroke-width":5 }, pn.t)); g.appendChild(gg); return gg; });
      host.appendChild(h("div", { class:"pcard", style:{ position:"absolute", left:(size + 30) + "px", top:"0", width:(1760 - size - 30) + "px", padding:"22px 26px", minHeight:"470px" } }, hd, tx, nt));
      paint = (f) => { routes.forEach((r, i) => r.setAttribute("opacity", (f.routes || []).includes(i) ? 1 : 0)); pins.forEach((p, i) => p.setAttribute("opacity", (f.pins || []).includes(i) ? 1 : 0)); };
    } else {
      const art = h("div", { class:"pcard", style:{ position:"absolute", left:"0", top:"0", width:"560px", height:"520px", display:"flex", alignItems:"center", justifyContent:"center", fontSize:"230px", lineHeight:"1" } });
      host.appendChild(art);
      host.appendChild(h("div", { class:"pcard", style:{ position:"absolute", left:"600px", top:"0", width:"1160px", padding:"26px 32px", minHeight:"520px" } }, hd, tx, nt));
      paint = (f) => { art.textContent = f.icon || cfg.icon || "•"; };
    }
    function go(i){ const f = frames[i]; paint(f); hd.textContent = f.h; setMD(tx, f.t); nt.textContent = f.n || ""; BM.sfx("tok"); }
    go(0);
    return { steps:frames.length - 1, step:go };
  };

  /* ---------------- generic: match left to right ----------------
     cfg: { pairs:[{ l, r, lic?, ric?, why }], tip, done } */
  IX.matcher = function(host, cfg){
    const n = cfg.pairs.length, ih = Math.min(96, Math.floor((560 - (n - 1)*10)/n)), L = cfg.pairs.map((p, i) => ({ i, p })), R = shuffled(L, cfg.seed || 5);
    const done = new Set(); let sel = null;
    const msg = tip(host, 584, cfg.tip || "Click one on the left, then its match on the right.", 90);
    const mk = (x, label, icon) => { const e = h("div", { class:"pcard hov", style:{ position:"absolute", left:x + "px", width:"820px", height:ih + "px", padding:"6px 22px", display:"flex", alignItems:"center", gap:"18px", fontSize:"30px", fontWeight:"700", lineHeight:"1.12", cursor:"pointer" } }, icon ? h("div", { style:{ fontSize:(ih*.56) + "px", lineHeight:"1" } }, icon) : null, h("div", null, label)); host.appendChild(e); return e; };
    const lEl = L.map((o, k) => { const e = mk(0, o.p.l, o.p.lic); e.style.top = (k*(ih + 10)) + "px"; e.addEventListener("click", ev => { ev.stopPropagation(); if (done.has(o.i)) return; sel = o.i; lEl.forEach(x => x.style.boxShadow = ""); e.style.boxShadow = "0 0 0 6px #C99A3E, var(--sh-2)"; BM.sfx("tok"); }); return e; });
    const rEl = R.map((o, k) => { const e = mk(940, o.p.r, o.p.ric); e.style.top = (k*(ih + 10)) + "px"; e.addEventListener("click", ev => { ev.stopPropagation(); if (done.has(o.i) || sel == null) return;
      if (sel === o.i){ done.add(o.i); e.style.boxShadow = lEl[o.i].style.boxShadow = "0 0 0 6px #3E7A68, var(--sh-2)"; e.style.opacity = lEl[o.i].style.opacity = ".78"; setMD(msg, "**✓ " + o.p.l + "** → " + o.p.why); BM.sfx("ok"); sel = null; if (done.size === n) setMD(msg, cfg.done || "**All matched!**"); }
      else { e.style.boxShadow = "0 0 0 6px #B3342B, var(--sh-2)"; setTimeout(() => { if (!done.has(o.i)) e.style.boxShadow = ""; }, 700); setMD(msg, "**Not quite.** Think again, then try another."); BM.sfx("no"); } }); return e; });
    controls(host, [ btn("Reset", () => { done.clear(); sel = null; lEl.concat(rEl).forEach(e => { e.style.boxShadow = ""; e.style.opacity = ""; }); setMD(msg, cfg.tip || "Click one on the left, then its match on the right."); }, "dark") ]);
    return {};
  };

  /* generic sorter exposed to slide data: ix:"sort", cfg:{ bins, cards, ... } */
  IX.sort = function(host, cfg){ return sorter(host, cfg); };

  /* ---------------- generic: put in order ----------------
     cfg: { items:[{ t, d?, icon? }] (in correct order), tip, done } */
  IX.sequencer = function(host, cfg){
    const n = cfg.items.length, W = Math.floor((1760 - (n - 1)*16)/n), SH = 230;
    const order = shuffled(cfg.items.map((it, i) => i), cfg.seed || 3), slots = new Array(n).fill(null);
    const msg = tip(host, 600, cfg.tip || "Click the cards in the right order, from first to last.", 80);
    const slotEls = cfg.items.map((_, k) => { const e = h("div", { style:{ position:"absolute", left:(k*(W + 16)) + "px", top:"0", width:W + "px", height:SH + "px", borderRadius:"16px", border:"4px dashed #C99A3E", background:"rgba(0,0,0,.05)", display:"flex", alignItems:"flex-start", justifyContent:"flex-start" } }, h("div", { style:{ fontFamily:"var(--f-label)", fontWeight:"900", fontSize:"44px", color:"#C99A3E", padding:"6px 14px", lineHeight:"1" } }, String(k + 1))); host.appendChild(e); return e; });
    const card = i => { const it = cfg.items[i]; return h("div", { class:"pcard hov", style:{ position:"absolute", width:W + "px", height:SH + "px", padding:"10px 12px", cursor:"pointer", textAlign:"center", transition:"left .4s var(--ease-lift), top .4s var(--ease-lift)", zIndex:"2" } }, it.icon ? h("div", { style:{ fontSize:"72px", lineHeight:"1" } }, it.icon) : null, h("div", { style:{ fontWeight:"800", fontSize:"27px", lineHeight:"1.1" } }, it.t), it.d ? h("div", { style:{ fontSize:"21px", lineHeight:"1.18", marginTop:"4px" } }, it.d) : null); };
    const els = {};
    const home = i => ({ x: order.indexOf(i)*(W + 16), y: SH + 90 });
    const place = () => { cfg.items.forEach((_, i) => { const k = slots.indexOf(i); const p = k >= 0 ? { x:k*(W + 16), y:0 } : home(i); els[i].style.left = p.x + "px"; els[i].style.top = p.y + "px"; els[i].style.boxShadow = ""; }); };
    cfg.items.forEach((_, i) => { const e = card(i); els[i] = e; host.appendChild(e); e.addEventListener("click", ev => { ev.stopPropagation(); const k = slots.indexOf(i); if (k >= 0){ slots[k] = null; } else { const f = slots.indexOf(null); if (f < 0) return; slots[f] = i; } BM.sfx("tok"); place(); setMD(msg, cfg.tip || "Click the cards in the right order."); }); });
    place();
    const check = () => { if (slots.includes(null)){ setMD(msg, "Fill every box first."); return; } let ok = true; slots.forEach((i, k) => { const good = i === k; if (!good) ok = false; els[i].style.boxShadow = `0 0 0 6px ${good ? "#3E7A68" : "#B3342B"}, var(--sh-2)`; }); BM.sfx(ok ? "ok" : "no"); setMD(msg, ok ? (cfg.done || "**In order!**") : "**Not quite.** The red cards are in the wrong place. Click them to move them."); };
    controls(host, [ btn("Check order", check, "on"), btn("Reset", () => { slots.fill(null); place(); setMD(msg, cfg.tip || "Click the cards in the right order."); }, "dark") ]);
    return {};
  };

  /* ---------------- Forest Food Web (Tue W2) ---------------- */
  IX.foodweb = function(host){
    const NODES = {
      bamboo:{ t:"Bamboo", i:"🎋", role:"PRODUCER", x:120, y:20, food:[] },
      plants:{ t:"Other plants & trees", i:"🌿", role:"PRODUCER", x:660, y:20, food:[] },
      fungi:{ t:"Fungi & bacteria", i:"🍄", role:"DECOMPOSER", x:1200, y:20, food:null },
      panda:{ t:"Giant panda", i:"🐼", role:"CONSUMER", x:120, y:300, food:["bamboo"] },
      insects:{ t:"Insects", i:"🐛", role:"CONSUMER", x:660, y:300, food:["bamboo","plants"] },
      birds:{ t:"Birds", i:"🐦", role:"CONSUMER", x:1200, y:300, food:["insects"] }
    };
    const EDGES = [["bamboo","panda"],["bamboo","insects"],["plants","insects"],["insects","birds"]];
    const CW = 400, CH = 200, removed = new Set();
    const ov = svg(1760, 560, { style:"position:absolute;left:0;top:0;width:1760px;height:560px;pointer-events:none" }); host.appendChild(ov);
    const ctr = k => [NODES[k].x + CW/2, NODES[k].y + CH/2];
    const lines = EDGES.map(([a, b]) => { const [x1, y1] = ctr(a), [x2, y2] = ctr(b); const ang = Math.atan2(y2 - y1, x2 - x1); const sx = x1 + Math.cos(ang)*(CW/2 - 10)*(Math.abs(Math.cos(ang)) > .6 ? 1 : 0.0), ex = x2 - Math.cos(ang)*(Math.abs(Math.cos(ang)) > .6 ? CW/2 : 0); void sx; void ex;
      const p = s("line", { x1:x1, y1:y1 + (y2 > y1 ? CH/2 - 6 : 0), x2:x2, y2:y2 - (y2 > y1 ? CH/2 - 4 : 0), stroke:"#1C1B19", "stroke-width":5, "stroke-linecap":"round", opacity:.7 });
      if (Math.abs(y2 - y1) < 5){ p.setAttribute("x1", x1 + CW/2 - 4); p.setAttribute("x2", x2 - CW/2 + 4); p.setAttribute("y1", y1); p.setAttribute("y2", y2); }
      ov.appendChild(p); return p; });
    ov.appendChild(s("text", { x:1400, y:268, "text-anchor":"middle", "font-family":"Atkinson Hyperlegible, sans-serif", "font-size":22, "font-weight":700, fill:"#3E7A68" }, "…when they die, decomposers return nutrients to the soil"));
    const els = {};
    const alive = k => { if (removed.has(k)) return false; const f = NODES[k].food; if (f === null || f.length === 0) return true; return f.some(x => alive(x)); };
    const say = tip(host, 575, "**Click any living thing to take it away.** Watch what happens to the animals that depend on it. Try the bamboo first.", 100);
    Object.keys(NODES).forEach(k => { const n = NODES[k]; const e = h("div", { class:"pcard hov", style:{ position:"absolute", left:n.x + "px", top:n.y + "px", width:CW + "px", height:CH + "px", padding:"14px 18px", textAlign:"center", cursor:"pointer", transition:"opacity .5s, filter .5s" } }, h("div", { style:{ fontSize:"84px", lineHeight:"1" } }, n.i), h("div", { style:{ fontFamily:"var(--f-display)", fontWeight:"900", fontSize:"34px", lineHeight:"1.05" } }, n.t), h("div", { style:{ fontFamily:"var(--f-label)", fontWeight:"900", letterSpacing:".14em", fontSize:"20px", color:n.role === "PRODUCER" ? "#3E7A68" : n.role === "DECOMPOSER" ? "#8a5a2b" : "#B3342B", marginTop:"4px" } }, n.role)); els[k] = e; host.appendChild(e);
      e.addEventListener("click", ev => { ev.stopPropagation(); if (removed.has(k)) removed.delete(k); else removed.add(k); BM.sfx("tok"); paint(k); }); });
    function paint(last){ Object.keys(NODES).forEach(k => { const a = alive(k), r = removed.has(k); els[k].style.opacity = a ? 1 : .32; els[k].style.filter = a ? "" : "grayscale(1)"; els[k].style.outline = r ? "6px solid #B3342B" : ""; });
      lines.forEach((l, i) => { const [a, b] = EDGES[i]; l.setAttribute("opacity", alive(a) && alive(b) ? .7 : .12); });
      const lost = Object.keys(NODES).filter(k => !alive(k) && !removed.has(k));
      if (!removed.size) setMD(say, "**Click any living thing to take it away.** Watch what happens to the animals that depend on it. Try the bamboo first.");
      else if (lost.length) setMD(say, "**" + lost.map(k => NODES[k].t).join(" and ") + " lost " + (lost.length > 1 ? "their" : "its") + " food supply.** Everything in a food web is connected. " + (lost.includes("panda") ? "A giant panda gets almost all of its food from bamboo, so it has nowhere else to turn." : ""));
      else setMD(say, "**Still going, but weaker.** Some animals can switch to other food. Which ones cannot?"); }
    controls(host, [ btn("Remove the bamboo", () => { removed.add("bamboo"); paint(); BM.sfx("no"); }, "on"), btn("Reset", () => { removed.clear(); paint(); }, "dark") ]);
    paint();
    return {};
  };

  /* ---------------- Spoon Compass (Wed W2) ---------------- */
  IX.spooncompass = function(host){
    const V = svg(900, 620, { style:"position:absolute;left:0;top:0;width:900px;height:620px" }); host.appendChild(V);
    const plate = s("g", { transform:"translate(450 310)" }), spoon = s("g", { transform:"translate(450 310) rotate(0)" });
    plate.appendChild(s("circle", { r:270, fill:"#9a7a3c", stroke:"#6b4f1f", "stroke-width":8 })); plate.appendChild(s("circle", { r:236, fill:"#b8964f", stroke:"#6b4f1f", "stroke-width":3 }));
    [["N",0,-252],["E",252,12],["S",0,276],["W",-252,12]].forEach(([t, x, y]) => plate.appendChild(s("text", { x, y, "text-anchor":"middle", "font-family":"Big Shoulders Display, sans-serif", "font-size":46, "font-weight":900, fill:"#2a1a05" }, t)));
    spoon.appendChild(s("ellipse", { cx:0, cy:0, rx:62, ry:62, fill:"#1c1b19" })); spoon.appendChild(s("ellipse", { cx:-10, cy:-10, rx:34, ry:34, fill:"#3a3a38" }));
    spoon.appendChild(s("rect", { x:-14, y:50, width:28, height:170, rx:8, fill:"#1c1b19" })); spoon.appendChild(s("circle", { cx:0, cy:214, r:7, fill:"#B3342B" }));
    V.append(plate, spoon);
    let ang = 0, raf = 0, plateRot = 0;
    const setA = a => { ang = a; spoon.setAttribute("transform", `translate(450 310) rotate(${a})`); };
    const say = h("div", { class:"pcard", style:{ position:"absolute", left:"940px", top:"0", width:"820px", padding:"24px 28px", minHeight:"420px", fontSize:"29px", lineHeight:"1.32" } }); setMD(say, "**The south-pointer.** A lodestone is a natural magnet. Carved into a spoon and set on a smooth plate, its handle swings round and settles pointing **south**.\n\nPress **Spin the spoon**."); host.appendChild(say);
    const spin = () => { cancelAnimationFrame && raf && cancelAnimationFrame(raf); const A0 = 360*(2 + Math.random()*2), start = ang; BM.sfx("tok");
      if (!hasRAF || !BM.motionOK()){ setA(0); setMD(say, "**It settled!** The handle points south, whichever way we start. It lines up with Earth's magnetic field.\n\nNow **turn the plate**: the spoon does not turn with it."); return; }
      const t0 = performance.now(); const tick = (t) => { const dt = (t - t0)/1000; const a = A0*Math.exp(-dt/1.7)*Math.cos(dt*3.1); setA(a); if (dt < 7 && Math.abs(a) > .4) raf = requestAnimationFrame(tick); else { setA(0); setMD(say, "**It settled!** The handle points south, whichever way we start. It lines up with Earth's magnetic field.\n\nNow **turn the plate**: the spoon does not turn with it."); } }; void start; raf = requestAnimationFrame(tick); };
    const turn = () => { plateRot += 90; plate.setAttribute("transform", `translate(450 310) rotate(${plateRot})`); BM.sfx("tok"); setMD(say, "The plate turned, but the **spoon still points the same way** in the room. That is how a compass finds direction: the plate tells us which way we are facing."); };
    controls(host, [ btn("Spin the spoon", spin, "on"), btn("Turn the plate 90°", turn, "dark") ]);
    return { destroy(){ raf && cancelAnimationFrame && cancelAnimationFrame(raf); } };
  };

  /* ---------------- Which Way is North? (Wed W2) ---------------- */
  IX.northquiz = function(host){
    const V = svg(700, 600, { style:"position:absolute;left:0;top:0;width:700px;height:600px" }); host.appendChild(V);
    V.appendChild(s("circle", { cx:350, cy:300, r:270, fill:"#F4ECDD", stroke:"#1C1B19", "stroke-width":8 }));
    const needle = s("g", { transform:"translate(350 300)" }); needle.appendChild(s("path", { d:"M0 -220 L26 0 L-26 0Z", fill:"#B3342B" })); needle.appendChild(s("path", { d:"M0 220 L26 0 L-26 0Z", fill:"#27476B" })); needle.appendChild(s("circle", { r:12, fill:"#1C1B19" })); V.appendChild(needle);
    let ans = 0, score = 0, round = 0, total = 6; const D = ["N","E","S","W"];
    const sayEl = h("div", { class:"pcard", style:{ position:"absolute", left:"760px", top:"0", width:"1000px", padding:"22px 28px", fontSize:"30px", lineHeight:"1.3", minHeight:"150px" } }); host.appendChild(sayEl);
    const row = h("div", { style:{ position:"absolute", left:"760px", top:"190px", display:"flex", gap:"22px" } }); host.appendChild(row);
    const next = () => { ans = Math.floor(Math.random()*4); needle.setAttribute("transform", `translate(350 300) rotate(${ans*90})`); round++; setMD(sayEl, `**Round ${round} of ${total}.** The **red** end of the needle always points to **north**. Which direction is the **top of the dial** facing?`); };
    D.forEach((d, i) => row.appendChild(btn(d === "N" ? "North" : d === "E" ? "East" : d === "S" ? "South" : "West", () => { const want = (4 - ans) % 4; if (i === want){ score++; BM.sfx("ok"); } else BM.sfx("no"); if (round >= total){ setMD(sayEl, `**You scored ${score} out of ${total}.** Remember: the red end of the needle points to magnetic north, and we read the other directions from there.`); } else next(); }, "on")));
    controls(host, [ btn("Start again", () => { score = 0; round = 0; next(); }, "dark") ]);
    next();
    return {};
  };

  /* ---------------- Stroke Order (Fri W2) ---------------- */
  IX.strokeorder = function(host){
    const CH = {
      "人":{ n:"rén · person", st:["M50 12 Q46 56 16 90","M45 42 Q62 72 88 90"], nm:["left-falling stroke","right-falling stroke"] },
      "山":{ n:"shān · mountain", st:["M50 14 L50 80","M22 38 L22 82 L80 82","M80 38 L80 82"], nm:["middle vertical","left vertical, turn along the base","right vertical"] },
      "水":{ n:"shuǐ · water", st:["M50 10 L50 78 Q50 90 40 88","M14 36 L40 38 Q38 62 12 84","M72 28 Q66 52 54 66","M60 42 Q74 70 90 86"], nm:["vertical with a hook","horizontal turning to a left-falling","short left-falling","right-falling"] }
    };
    let cur = "人", shown = 0;
    const V = svg(100, 100, { viewBox:"0 0 100 100", style:"position:absolute;left:0;top:0;width:620px;height:620px;background:#F4ECDD;border-radius:16px;box-shadow:var(--sh-3)" }); host.appendChild(V);
    V.appendChild(s("path", { d:"M50 4 V96 M4 50 H96", stroke:"#C99A3E", "stroke-width":.5, "stroke-dasharray":"2 2", opacity:.6 }));
    const gGhost = s("g"), gInk = s("g"); V.append(gGhost, gInk);
    const say = h("div", { class:"pcard", style:{ position:"absolute", left:"660px", top:"0", width:"1100px", padding:"22px 28px", fontSize:"30px", lineHeight:"1.3", minHeight:"250px" } }); host.appendChild(say);
    const render = () => { BM.clear(gGhost); BM.clear(gInk); const c = CH[cur];
      c.st.forEach((d, i) => { gGhost.appendChild(s("path", { d, fill:"none", stroke:"#1C1B19", "stroke-width":7, "stroke-linecap":"round", "stroke-linejoin":"round", opacity:.1 }));
        const p = s("path", { d, fill:"none", stroke:"#1C1B19", "stroke-width":7, "stroke-linecap":"round", "stroke-linejoin":"round", pathLength:1, "stroke-dasharray":1, "stroke-dashoffset":i < shown ? 0 : 1, style:"transition:stroke-dashoffset .9s ease" }); gInk.appendChild(p); });
      c.st.forEach((d, i) => { if (i >= shown) return; const m = /M([\d.]+) ([\d.]+)/.exec(d); gInk.appendChild(s("circle", { cx:+m[1] + 6, cy:+m[2] - 4, r:5.2, fill:"#B3342B" })); gInk.appendChild(s("text", { x:+m[1] + 6, y:+m[2] - 0.8, "text-anchor":"middle", "font-size":6.5, "font-weight":900, fill:"#F4ECDD", "font-family":"Atkinson Hyperlegible, sans-serif" }, String(i + 1))); });
      setMD(say, `**${cur}** · ${c.n}\n\n` + (shown === 0 ? `It has **${c.st.length} stroke${c.st.length > 1 ? "s" : ""}**. Press **Next stroke** and say each name together. 🔎 *Stroke order: check against a museum or dictionary source before ERO.*` : `**Stroke ${shown}:** ${c.nm[shown - 1]}.` + (shown === c.st.length ? "\n\n**Done!** Now write it on your paper: one stroke, then breathe." : ""))); };
    const next = () => { const c = CH[cur]; if (shown < c.st.length){ shown++; render(); BM.sfx("tok"); } };
    const play = () => { shown = 0; render(); let k = 0; const c = CH[cur]; const t = setInterval(() => { shown = ++k; render(); if (k >= c.st.length) clearInterval(t); }, 1100); BM.sfx("tok"); };
    controls(host, Object.keys(CH).map(k => btn(k, () => { cur = k; shown = 0; render(); }, "dark")).concat([ btn("Next stroke", next, "on"), btn("Play all", play, "on"), btn("Clear", () => { shown = 0; render(); }, "dark") ]));
    render();
    return {};
  };

  /* ---------------- Standardise It (Mon W3) · 2 steps ---------------- */
  IX.standardise = function(host){
    const COLS = 7, CW = 232, GAP = 22;
    const shapes = ["50%","6px","50% 50% 6px 6px","50% 6px","18px 50%","50% 18px","4px 40px"];
    const marks = ["≋","∿","≈","⌇","⌁","∾","≀"], rulers = [120, 150, 100, 170, 130, 90, 160];
    const cols = [];
    for (let i = 0; i < COLS; i++){
      const coin = h("div", { style:{ width:"74px", height:"74px", background:"#C99A3E", border:"6px solid #8a5a2b", margin:"0 auto", transition:"all .8s", borderRadius:shapes[i] } });
      const ruler = h("div", { style:{ height:"26px", width:rulers[i] + "px", background:"#B3342B", margin:"0 auto", borderRadius:"4px", transition:"all .8s" } });
      const write = h("div", { style:{ fontSize:"56px", fontWeight:"900", lineHeight:"1.1", transition:"all .8s" } }, marks[i]);
      const c = h("div", { class:"pcard", style:{ position:"absolute", left:(i*(CW + GAP)) + "px", top:"0", width:CW + "px", height:"420px", padding:"16px 10px", textAlign:"center" } }, h("div", { style:{ fontFamily:"var(--f-label)", fontWeight:"900", fontSize:"24px", letterSpacing:".1em", marginBottom:"10px" } }, "STATE " + (i + 1)), h("div", { style:{ fontSize:"20px", opacity:".8" } }, "coin"), coin, h("div", { style:{ fontSize:"20px", opacity:".8", margin:"16px 0 8px" } }, "measure"), ruler, h("div", { style:{ fontSize:"20px", opacity:".8", margin:"16px 0 4px" } }, "writing"), write);
      host.appendChild(c); cols.push({ c, coin, ruler, write }); }
    const say = tip(host, 450, "**Before Qin:** seven rival states, and each one has its own coins, its own measures and its own way of writing. A merchant crossing the land has to learn them all.", 150);
    function go(i){ if (i === 0){ cols.forEach((k, j) => { k.coin.style.borderRadius = shapes[j]; k.ruler.style.width = rulers[j] + "px"; k.write.textContent = marks[j]; }); setMD(say, "**Before Qin:** seven rival states, and each one has its own coins, its own measures and its own way of writing. A merchant crossing the land has to learn them all."); }
      else { cols.forEach(k => { k.coin.style.borderRadius = "50%"; k.ruler.style.width = "130px"; k.write.textContent = "≋"; }); setMD(say, "**After 221 BCE:** one set of coins, one set of weights and measures, one writing. Trade and government became easier. But a **ruler who controls everything** can also make hard demands on ordinary people. Who paid the price?"); }
      BM.sfx("tok"); }
    go(0);
    return { steps:1, step:go };
  };

  /* ---------------- Terracotta Face Maker (Mon W3) ---------------- */
  IX.faces = function(host){
    const OPT = {
      hair:[ "M120 70 Q190 10 260 70 L262 100 L118 100Z", "M110 80 Q190 -10 270 80 L262 108 L118 108Z M170 20 Q190 -20 210 20Z", "M118 84 Q190 30 262 84 L262 100 L118 100Z" ],
      eyes:[ [0, 6], [0, 3], [0, 9] ],
      brows:[ "straight","slant","arched" ],
      mouth:[ "M160 232 Q190 240 220 232", "M162 236 Q190 228 218 236", "M164 234 L216 234" ],
      beard:[ "", "M150 220 Q190 205 230 220 Q190 232 150 220Z", "M165 250 Q190 290 215 250 Q190 262 165 250Z" ]
    };
    const idx = { hair:0, eyes:0, brows:0, mouth:0, beard:0 }, names = { hair:"Hair", eyes:"Eyes", brows:"Eyebrows", mouth:"Mouth", beard:"Moustache / beard" };
    const V = svg(380, 460, { viewBox:"0 0 380 460", style:"position:absolute;left:0;top:0;width:560px;height:670px;background:#D9C9A3;border-radius:16px;box-shadow:var(--sh-3)" }); host.appendChild(V);
    const g = s("g"); V.appendChild(g);
    const say = h("div", { class:"pcard", style:{ position:"absolute", left:"600px", top:"0", width:"1160px", padding:"22px 28px", fontSize:"29px", lineHeight:"1.3" } }); host.appendChild(say);
    const draw = () => { BM.clear(g);
      g.appendChild(s("ellipse", { cx:190, cy:200, rx:92, ry:128, fill:"#B79B6C", stroke:"#6b5a3a", "stroke-width":4 }));
      g.appendChild(s("path", { d:OPT.hair[idx.hair], fill:"#4b3b2a" }));
      const ey = OPT.eyes[idx.eyes]; [-1, 1].forEach(sd => { g.appendChild(s("ellipse", { cx:190 + sd*38, cy:176, rx:20 - ey[1]*.4, ry:5 + ey[1]*.5, fill:"#2a2118" })); });
      const bt = OPT.brows[idx.brows]; [-1, 1].forEach(sd => { const y0 = 150, d = bt === "straight" ? `M${190 + sd*20} ${y0} L${190 + sd*58} ${y0}` : bt === "slant" ? `M${190 + sd*20} ${y0 + 2} L${190 + sd*58} ${y0 - 10}` : `M${190 + sd*20} ${y0} Q${190 + sd*40} ${y0 - 16} ${190 + sd*58} ${y0}`; g.appendChild(s("path", { d, stroke:"#2a2118", "stroke-width":7, "stroke-linecap":"round", fill:"none" })); });
      g.appendChild(s("path", { d:"M190 180 L180 224 L200 224", stroke:"#6b5a3a", "stroke-width":4, fill:"none", "stroke-linecap":"round" }));
      if (OPT.beard[idx.beard]) g.appendChild(s("path", { d:OPT.beard[idx.beard], fill:"#4b3b2a" }));
      g.appendChild(s("path", { d:OPT.mouth[idx.mouth], stroke:"#2a2118", "stroke-width":5, fill:"none", "stroke-linecap":"round" }));
      const n = Object.keys(OPT).reduce((a, k) => a*OPT[k].length, 1);
      setMD(say, `**Each of the thousands of clay soldiers at Qin Shi Huang's tomb has its own face.** Make yours: change one feature at a time.\n\nWith only these five features we already have **${n} different faces**. 🔎 *Check “each one different” against a museum source before ERO.*`); };
    controls(host, Object.keys(OPT).map(k => btn(names[k] + " ▸", () => { idx[k] = (idx[k] + 1) % OPT[k].length; draw(); BM.sfx("tok"); }, "dark")).concat([ btn("Surprise me", () => { Object.keys(OPT).forEach(k => idx[k] = Math.floor(Math.random()*OPT[k].length)); draw(); BM.sfx("ok"); }, "on") ]));
    draw();
    return {};
  };

  /* ---------------- Plate Push (Tue W3) ---------------- */
  IX.plates = function(host){
    const W = 1100, Hh = 560;
    const V = svg(W, Hh, { style:`position:absolute;left:0;top:0;width:${W}px;height:${Hh}px;background:#e9e2d0;border-radius:16px;box-shadow:var(--sh-3)` }); host.appendChild(V);
    V.appendChild(s("rect", { x:0, y:300, width:W, height:260, fill:"#c0623d" }));
    V.appendChild(s("text", { x:W/2, y:470, "text-anchor":"middle", "font-family":"Atkinson Hyperlegible, sans-serif", "font-size":28, "font-weight":800, fill:"#f4ecdd" }, "hot, slowly-flowing rock below"));
    const L = s("polygon", { points:"0,200 540,200 540,320 0,320", fill:"#6f8f6a", stroke:"#2e4a2e", "stroke-width":4 }), R = s("polygon", { points:"560,200 1100,200 1100,320 560,320", fill:"#7a9bb0", stroke:"#2e3f4a", "stroke-width":4 });
    const mt = s("polygon", { points:"550,200 550,200 550,200", fill:"#8a7a5a", stroke:"#3a2f1f", "stroke-width":4 });
    V.append(mt, L, R);
    let mode = "push", stress = 0, offL = 0, offR = 0, lift = 0, dyL = 0, dyR = 0, timer = 0;
    const bar = h("div", { style:{ position:"absolute", left:"0", top:"590px", width:"1100px", height:"34px", background:"rgba(0,0,0,.12)", borderRadius:"17px", overflow:"hidden" } }, h("div", { style:{ height:"100%", width:"0", background:"#B3342B", transition:"width .3s" } })); host.appendChild(bar);
    const say = h("div", { class:"pcard", style:{ position:"absolute", left:"1130px", top:"0", width:"630px", padding:"22px 26px", fontSize:"27px", lineHeight:"1.32", minHeight:"560px" } }); host.appendChild(say);
    const draw = () => { L.setAttribute("transform", `translate(${offL} ${dyL})`); R.setAttribute("transform", `translate(${offR} ${dyR})`); const base = 550 + (offL + offR)/2, w = Math.min(120, lift*2);
      if (mode === "push") mt.setAttribute("points", `${base - w},200 ${base},${200 - lift} ${base + w},200`); else mt.setAttribute("points", `${base},200 ${base},200 ${base},200`);
      bar.firstChild.style.width = Math.min(100, stress) + "%"; };
    const text = { push:"**Pushed together.** Two plates press on each other and the edges are stuck. The stress builds up and up…", pull:"**Pulling apart.** The plates move away from each other and the ground between them can drop.", slide:"**Sliding past.** The plates grind sideways along a crack called a **fault**. They stick, then slip." };
    const reset = () => { clearInterval(timer); stress = 0; offL = 0; offR = 0; lift = 0; dyL = 0; dyR = 0; draw(); setMD(say, "**Pick a way for the plates to move,** then press **Move the plates**. A **fault** is a crack in the Earth's crust where the rock can slip.\n\nOn **12 May 2008** the earthquake in Sichuan happened on a **thrust fault**: one block of rock was pushed up and over another."); };
    const go = () => { clearInterval(timer); stress = 0; setMD(say, text[mode]); timer = setInterval(() => { stress += 4; if (mode === "push"){ offL += 1.2; offR -= 1.2; } else if (mode === "pull"){ offL -= 1.2; offR += 1.2; } else { dyL -= .5; dyR += .5; } draw();
      if (stress >= 100){ clearInterval(timer); BM.sfx("no"); host.animate && BM.motionOK() && host.animate([{ transform:"translate(0,0)" }, { transform:"translate(-14px,6px)" }, { transform:"translate(12px,-8px)" }, { transform:"translate(-8px,4px)" }, { transform:"translate(0,0)" }], { duration:600 });
        if (mode === "push"){ lift += 26; } if (mode === "slide"){ dyL -= 14; dyR += 14; } draw();
        setMD(say, "**SNAP!** The stuck rock suddenly slips and the stored-up energy is released as **shaking waves**: an **earthquake**." + (mode === "push" ? " Over a very long time, pushing plates can also raise mountains." : "") + "\n\nPress **Move the plates** again to build up the stress again."); } }, 90); };
    controls(host, [ btn("Push together", () => { mode = "push"; reset(); go(); }, "dark"), btn("Pull apart", () => { mode = "pull"; reset(); go(); }, "dark"), btn("Slide past", () => { mode = "slide"; reset(); go(); }, "dark"), btn("Reset", reset, "dark") ]);
    reset();
    return { destroy(){ clearInterval(timer); } };
  };
})(window.BM);
