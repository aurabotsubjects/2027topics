/* ==========================================================
   INTERACTIVES — teacher-run animations (The Unbroken Thread · Week 1 set)
   Each: BM.IX[name](host, cfg, api) → { step?, steps?, destroy? }
   host = absolutely positioned div inside the 1920×1080 stage
   (the .ix-area is 1760 × 690).
   ========================================================== */
(function(BM){
  "use strict";
  const h = BM.h, s = BM.s, svg = BM.svg, A = BM.art, M = BM.map;
  const IX = BM.IX = {};

  /* ---------- helpers ---------- */
  const btn = (label, onclick, cls) => h("button", { class:"ixbtn " + (cls||""), onclick:(e) => { e.stopPropagation(); BM.sfx("tok"); onclick(e); } }, label);
  const toLocal = (el, e) => { const r = el.getBoundingClientRect(); const vb = el.viewBox && el.viewBox.baseVal; const base = el.offsetWidth || (vb && vb.width) || el.clientWidth || r.width; const k = r.width / base || 1; return [(e.clientX - r.left)/k, (e.clientY - r.top)/k]; };
  BM.toLocal = toLocal;
  BM.ixbtn = btn;
  function typeInto(el, text, speed){
    el.textContent = "";
    if (!BM.motionOK()){ el.textContent = text; return () => {}; }
    let i = 0; const t = setInterval(() => { el.textContent = text.slice(0, ++i); if (i >= text.length) clearInterval(t); }, speed || 22);
    return () => clearInterval(t);
  }
  const controls = (host, kids) => { const c = h("div", { class:"ix-controls", style:{ position:"absolute", right:"0", top:"-118px" } }, kids); host.appendChild(c); return c; };
  const panel = (style, kids) => h("div", { class:"ix-panel", style }, kids);
  const setMD = (el, t) => { el.innerHTML = BM.md(t).replace(/\n/g, "<br>"); return el; };
  /* make an element draggable inside host; onDrop(x, y) returns true to keep, false to snap home */
  function draggable(el, host, home, onDrop){
    let d = null;
    el.classList.add("dragcard");
    el.style.left = home.x + "px"; el.style.top = home.y + "px";
    el.addEventListener("pointerdown", e => { e.stopPropagation(); el.setPointerCapture(e.pointerId); const [x,y] = toLocal(host, e); d = { dx:x - el.offsetLeft, dy:y - el.offsetTop }; el.classList.add("dragging"); });
    el.addEventListener("pointermove", e => { if (!d) return; const [x,y] = toLocal(host, e); el.style.left = (x - d.dx) + "px"; el.style.top = (y - d.dy) + "px"; });
    el.addEventListener("pointerup", () => { if (!d) return; d = null; el.classList.remove("dragging"); el.style.transition = "left .45s var(--ease-lift), top .45s var(--ease-lift), transform .3s, box-shadow .3s";
      const cx = el.offsetLeft + el.offsetWidth/2, cy = el.offsetTop + el.offsetHeight/2;
      if (!onDrop(cx, cy)){ el.style.left = home.x + "px"; el.style.top = home.y + "px"; } });
    return { home(){ el.style.left = home.x + "px"; el.style.top = home.y + "px"; }, move(x, y){ el.style.transition = "left .6s var(--ease-lift), top .6s var(--ease-lift)"; el.style.left = x + "px"; el.style.top = y + "px"; } };
  }

  /* a bin/label colour that stays readable: lighter on dark slides, deeper on paper slides */
  function readableInk(hex, host){
    const m = /^#?([0-9a-f]{6})$/i.exec(hex || ""); if (!m) return hex;
    const n = parseInt(m[1], 16), r = n >> 16, g = (n >> 8) & 255, b = n & 255;
    const onPaper = !!(host && host.closest && host.closest(".paperbg"));
    const mix = (v, to, k) => Math.round(v + (to - v)*k);
    const k = onPaper ? .35 : .62, to = onPaper ? 0 : 255;
    return `rgb(${mix(r,to,k)},${mix(g,to,k)},${mix(b,to,k)})`;
  }
  /* generic two- or three-bin sorter with emoji / artefact cards
     cfg: { bins:[{id,t,d,c}], cards:[{t, bin, why, icon?, art?}], tip, cardW, cardH } */
  function sorter(host, cfg){
    const BW = (1760 - (cfg.bins.length - 1)*20)/cfg.bins.length;
    cfg.bins.forEach((b, i) => { b.x = i*(BW + 20); b.w = BW; host.appendChild(h("div", { style:{ position:"absolute", left:b.x+"px", top:"0", width:b.w+"px", height:(cfg.binH || 300)+"px", borderRadius:"16px", border:`4px dashed ${b.c}`, background:"rgba(0,0,0,.25)", padding:"14px 20px" } },
      h("div", { style:{ fontFamily:"var(--f-label)", fontWeight:"900", fontSize:"40px", letterSpacing:".14em", color:readableInk(b.c, host), lineHeight:"1" } }, b.t), h("div", { style:{ fontSize:"22px", opacity:".85" } }, b.d))); });
    const binH = cfg.binH || 300;
    const tip = h("div", { class:"pcard ix-tip", style:{ left:"0", right:"0", top:(binH + 14)+"px", minHeight:"64px" } }, cfg.tip || "Drag each card into a box. Ask the class first, then drop it!");
    host.appendChild(tip);
    const placed = {}, n = cfg.cards.length, W = cfg.cardW || Math.min(280, (1760 - (n-1)*14)/n), CH = cfg.cardH || 250;
    const sc = cfg.scale || .58, per = b => Math.max(1, Math.floor(b.w/(W*sc + 12)));
    const slotPos = (b, slot) => ({ x: b.x + 14 + (slot % per(b))*(W*sc + 12), y: 64 + Math.floor(slot/per(b))*(CH*sc + 10) });
    cfg.cards.forEach((c, i) => {
      c.id = c.id || "c" + i;
      const home = { x: i*(W + 14) + 2, y: binH + 100 + (cfg.homeDy || 0) };
      const inner = c.art ? A.artefactBox(c.art, `width:100%;height:${CH - 100}px;pointer-events:none`) : h("div", { style:{ fontSize:(CH*.42)+"px", lineHeight:"1", textAlign:"center", marginTop:"6px" } }, c.icon || "•");
      const card = h("div", { class:"pcard hov", style:{ width:W+"px", height:CH+"px", padding:"10px 12px", zIndex:"2" } }, inner, h("div", { style:{ fontSize:(c.art ? 21 : W < 200 ? 21 : 26)+"px", fontWeight:"700", lineHeight:"1.12", textAlign:"center", marginTop:"6px" } }, c.t));
      host.appendChild(card);
      const dr = draggable(card, host, home, (x, y) => {
        const b = cfg.bins.find(bb => x > bb.x && x < bb.x + bb.w && y < binH + 30);
        if (!b){ delete placed[c.id]; card.style.transform = ""; return false; }
        placed[c.id] = b.id; const slot = Object.keys(placed).filter(k => placed[k] === b.id).indexOf(c.id); const p = slotPos(b, slot);
        card.style.transform = `scale(${sc})`; card.style.transformOrigin = "top left"; card.style.left = p.x + "px"; card.style.top = p.y + "px";
        const ok = b.id === c.bin || c.bin === "*";
        card.style.boxShadow = `0 0 0 6px ${ok ? "#3FBF86" : "#E0566F"}, var(--sh-2)`;
        tip.innerHTML = (ok ? '<b style="color:#0B7A55">✓ </b>' : '<b style="color:#B0213B">✗ Not quite. </b>') + BM.md(c.why);
        BM.sfx(ok ? "ok" : "no"); return true;
      });
      c.el = card; c.dr = dr;
    });
    controls(host, [
      btn("Reset", () => { Object.keys(placed).forEach(k => delete placed[k]); cfg.cards.forEach(c => { c.dr.home(); c.el.style.transform = ""; c.el.style.boxShadow = ""; }); tip.textContent = cfg.tip || "Drag each card into a box."; }, "dark"),
      btn("Show answers", () => { Object.keys(placed).forEach(k => delete placed[k]); cfg.cards.forEach(c => { const b = cfg.bins.find(bb => bb.id === (c.bin === "*" ? cfg.bins[0].id : c.bin)); placed[c.id] = b.id; const slot = Object.keys(placed).filter(k => placed[k] === b.id).indexOf(c.id); const p = slotPos(b, slot); c.el.style.transform = `scale(${sc})`; c.el.style.transformOrigin = "top left"; c.dr.move(p.x, p.y); c.el.style.boxShadow = "0 0 0 6px #3FBF86, var(--sh-2)"; });
        tip.innerHTML = BM.md(cfg.done || "All sorted!"); }, "on")
    ]);
    return {};
  }
  IX._sorter = sorter;
  IX._h = { btn, controls, panel, setMD, draggable, typeInto, sorter };

  /* =======================================================
     1. THE LACQUER BOX — opening cinematic (Mon W1) · 5 steps
     ======================================================= */
  IX.opening = function(host){
    host.style.cssText += ";position:absolute;inset:0;overflow:hidden;background:#10161d;";
    const W = 1920, H = 1080;
    const scene = svg(W, H, { style:"position:absolute;inset:0;width:100%;height:100%" });
    scene.innerHTML = `<defs><linearGradient id="op-bg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#10161d"/><stop offset="1" stop-color="#2a1d14"/></linearGradient><radialGradient id="op-glow"><stop offset="0" stop-color="#E8C77A" stop-opacity=".55"/><stop offset="1" stop-color="#E8C77A" stop-opacity="0"/></radialGradient></defs><rect width="${W}" height="${H}" fill="url(#op-bg)"/>`;
    scene.appendChild(A.mountains(W, H, 11, ["#1c2a36","#162029"], { top:700, bottom:760, amp:180, snowLayers:0, peaks:6 }));
    host.appendChild(scene);
    const stage = h("div", { style:{ position:"absolute", left:"0", right:"0", top:"0", height:"780px" } });
    host.appendChild(stage);
    const mk = (kids, st) => h("div", { style:Object.assign({ position:"absolute", opacity:"0", transition:"opacity 1.1s, transform 1.1s" }, st || {}) }, kids);
    // 0: the parcel (brown paper, string, no address)
    const parcel = svg(560, 400); parcel.appendChild(s("rect", { x:40, y:70, width:480, height:280, rx:8, fill:"#a98e66", stroke:"#6e5a3c", "stroke-width":4 }));
    parcel.appendChild(s("path", { d:"M280 70 V350 M40 210 H520", stroke:"#6e5a3c", "stroke-width":7 }));
    parcel.appendChild(s("rect", { x:300, y:250, width:150, height:70, fill:"#d9c9a0", stroke:"#6e5a3c", "stroke-width":3 }));
    parcel.appendChild(s("text", { x:375, y:292, "text-anchor":"middle", "font-family":"Fraunces, serif", "font-style":"italic", "font-size":22, fill:"#6e5a3c" }, "no return address"));
    const pEl = mk(parcel, { left:"680px", top:"170px", width:"560px", transform:"scale(.9)" });
    // 1: the lacquer box
    const box = svg(560, 420); box.appendChild(s("rect", { x:40, y:150, width:480, height:220, rx:16, fill:"#7a1f19", stroke:"#C99A3E", "stroke-width":6 }));
    box.appendChild(s("path", { d:"M40 210 H520", stroke:"#C99A3E", "stroke-width":4 })); box.appendChild(s("circle", { cx:280, cy:210, r:16, fill:"#C99A3E" }));
    const lid = s("path", { d:"M30 150 Q280 70 530 150 L520 175 Q280 105 40 175Z", fill:"#B3342B", stroke:"#C99A3E", "stroke-width":5 });
    box.appendChild(lid); box.appendChild(s("path", { d:"M120 280 q40 -50 80 0 t80 0 t80 0", fill:"none", stroke:"#C99A3E", "stroke-width":4 }));
    const bEl = mk(box, { left:"680px", top:"150px", width:"560px", transform:"scale(.9)" });
    // 2: the spool of thread with ten knots
    const sp = svg(520, 460); sp.appendChild(s("rect", { x:150, y:60, width:220, height:30, rx:8, fill:"#a78f6a" })); sp.appendChild(s("rect", { x:150, y:370, width:220, height:30, rx:8, fill:"#a78f6a" })); sp.appendChild(s("rect", { x:170, y:90, width:180, height:280, fill:"#B3342B" }));
    for (let i=0;i<14;i++) sp.appendChild(s("path", { d:`M170 ${100 + i*19} Q260 ${112 + i*19} 350 ${100 + i*19}`, stroke:"#d65a50", "stroke-width":3, fill:"none" }));
    const tail = s("path", { d:"M350 300 C 420 320, 430 400, 500 420", stroke:"#B3342B", "stroke-width":6, fill:"none" }); sp.appendChild(tail);
    for (let k=0;k<10;k++) sp.appendChild(s("circle", { cx:[370,390,405,420,440,455,468,482,494,505][k], cy:[304,318,334,356,378,392,404,412,418,421][k], r:6, fill:"#E8C77A" }));
    const sEl = mk(sp, { left:"700px", top:"150px", width:"520px", transform:"scale(.9)" });
    // 3: the cloth map with ten stations
    const mp = M.china({ theme:"paper", labels:false, road:true, places:[] }); mp.setAttribute("style", "width:100%;height:auto;border-radius:6px;filter:sepia(.55) saturate(.7)");
    const mEl = mk(h("div", { style:{ boxShadow:"0 24px 60px rgba(0,0,0,.6)", border:"14px solid #e6d9b8", borderRadius:"10px", background:"#e6d9b8" } }, mp), { left:"380px", top:"60px", width:"1160px", transform:"scale(.94)" });
    const dots = svg(1160, 650, { style:"position:absolute;inset:0;width:100%;height:100%;pointer-events:none" });
    BM.TERM.weeks.forEach((wk, i) => { const [x, y] = M.proj(wk.route[0], wk.route[1]); const sx = x/M.W*1160, sy = y/M.H*650; const c = s("circle", { cx:sx + (wk.off ? wk.off[0]*.5 : 0), cy:sy + (wk.off ? wk.off[1]*.5 : 0), r:11, fill:"#B3342B", stroke:"#F4ECDD", "stroke-width":3, opacity:0, style:`transition:opacity .4s ${i*.18}s` }); c.classList.add("opdot"); dots.appendChild(c); });
    mEl.firstChild.style.position = "relative"; mEl.firstChild.appendChild(dots);
    // 4: title
    const tEl = h("div", { style:{ position:"absolute", inset:"0", display:"flex", flexDirection:"column", alignItems:"center", justifyContent:"center", opacity:"0", transition:"opacity 1.4s", textAlign:"center" } },
      h("div", { class:"s-kicker", style:{ justifyContent:"center", color:"var(--gold-hi)" } }, "Ancient China & the Silk Road"),
      h("div", { class:"s-title", style:{ fontSize:"170px", margin:"0", color:"#F4ECDD", textShadow:"0 10px 60px rgba(0,0,0,.7)" } }, "The Unbroken Thread"),
      h("div", { style:{ fontSize:"38px", opacity:".92", marginTop:"14px", color:"#F4ECDD" } }, "Ten knots · ten weeks · one big question: what happens when people share what they know?"));
    const glow = h("div", { style:{ position:"absolute", left:"560px", top:"90px", width:"800px", height:"800px", background:"radial-gradient(circle,rgba(232,199,122,.55),transparent 65%)", opacity:"0", transition:"opacity 1.2s" } });
    host.insertBefore(glow, stage);
    stage.append(pEl, bEl, sEl, mEl); host.appendChild(tEl);
    const cap = h("div", { style:{ position:"absolute", left:"160px", right:"160px", bottom:"120px", fontFamily:"var(--f-display)", fontWeight:"600", fontSize:"46px", lineHeight:"1.22", color:"#F4ECDD", textShadow:"0 3px 18px rgba(0,0,0,.8)", minHeight:"170px", textAlign:"center" } });
    const kick = h("div", { class:"s-kicker", style:{ position:"absolute", left:"0", right:"0", top:"110px", justifyContent:"center", color:"var(--gold-hi)" } }, "A parcel for the museum");
    host.append(cap, kick);
    const lines = [
      "The parcel came to the museum with no return address.",
      "Inside was a lacquer box, and a note: “For whoever follows the thread.”",
      "In the box lay a spool of silk thread with ten knots, each one tied differently.",
      "And a folded cloth map so old that the colours had gone soft, with ten small stations along a long road. Dr Mei-Lin Chen, the museum's curator, needs a team who can think like historians, geographers, scientists, inventors and artists. She has chosen you. But someone else wants that thread…",
      ""
    ];
    const els = [pEl, bEl, sEl, mEl];
    let cancel;
    function go(i){
      if (cancel) cancel();
      cancel = typeInto(cap, lines[i] || "", 22);
      kick.textContent = ["A parcel for the museum","The lacquer box","Ten knots","The cloth map",""][i] || "";
      els.forEach((e, k) => { e.style.opacity = k === i ? "1" : "0"; e.style.transform = k === i ? "scale(1)" : "scale(.9)"; });
      glow.style.opacity = (i === 1 || i === 2) ? "1" : "0";
      dots.querySelectorAll(".opdot").forEach(c => c.setAttribute("opacity", i === 3 ? 1 : 0));
      cap.style.opacity = i >= 4 ? "0" : "1"; kick.style.opacity = i >= 4 ? "0" : "1";
      tEl.style.opacity = i >= 4 ? "1" : "0";
      if (i === 1) { lid.style.transition = "transform 1s"; lid.style.transformOrigin = "280px 150px"; lid.style.transform = "translateY(-30px) rotate(-6deg)"; BM.sfx("paper"); } else lid.style.transform = "none";
      if (i >= 4) BM.sfx("chime");
    }
    go(0);
    return { steps:4, step:go, destroy(){ if (cancel) cancel(); } };
  };

  /* =======================================================
     2. TIMELINE RIBBON — BCE counts down (Mon W1)
     ======================================================= */
  IX.timeline = function(host){
    const EV = [
      { y:"c. 1600 BCE", t:"The Shang dynasty begins", c:"#B3342B" },
      { y:"1046 BCE", t:"The Shang dynasty ends", c:"#B3342B" },
      { y:"221 BCE", t:"Qin unites China (Week 3)", c:"#27476B" },
      { y:"206 BCE", t:"The Han dynasty begins (Week 4)", c:"#3E7A68" },
      { y:"BCE | CE", t:"Jesus is born", c:"#C99A3E" },
      { y:"2027 CE", t:"Today: us!", c:"#1C1B19" }
    ];
    const RY = 120, L = 40, R = 1720, N = EV.length;
    const slotX = i => L + (R - L)*(i + .5)/N;
    const rib = svg(1760, 300, { style:"position:absolute;left:0;top:-30px;width:1760px;height:300px;overflow:visible" });
    rib.appendChild(s("rect", { x:L, y:RY - 26, width:R - L, height:52, rx:26, fill:"#F4ECDD", opacity:.95 }));
    const zero = slotX(3) + (R - L)/N/2;
    rib.appendChild(s("rect", { x:L, y:RY - 26, width:zero - L, height:52, rx:26, fill:"#B3342B", opacity:.3 }));
    rib.appendChild(s("line", { x1:zero, x2:zero, y1:RY - 60, y2:RY + 60, stroke:"#C99A3E", "stroke-width":6 }));
    const lab = (x, t, col) => rib.appendChild(s("text", { x, y:RY + 92, "text-anchor":"middle", "font-family":"Big Shoulders Display", "font-weight":900, "font-size":32, "letter-spacing":"3", fill:col }, t));
    lab((L + zero)/2, "BCE · years count DOWN  →  1600 comes before 1046", "#E8C77A"); lab((zero + R)/2 + 40, "CE · count UP →", "#7FC8B8");
    for (let i=0;i<N;i++){ rib.appendChild(s("circle", { cx:slotX(i), cy:RY, r:13, fill:"#fff", stroke:"#1C1B19", "stroke-width":3 })); rib.appendChild(s("text", { x:slotX(i), y:RY + 8, "text-anchor":"middle", "font-family":"Big Shoulders Display", "font-weight":900, "font-size":18, fill:"#1C1B19" }, String(i+1))); }
    host.appendChild(rib);
    const order = [4,1,5,0,3,2];
    const CW = 262, slots = new Array(N).fill(null);
    const tip = h("div", { class:"pcard ix-tip", style:{ left:"0", right:"0", top:"590px" } }, "Drag each card to a dot on the ribbon. Earliest on the left!");
    host.appendChild(tip);
    const cards = order.map((ei, k) => {
      const e = EV[ei];
      const c = h("div", { class:"pcard hov", style:{ width:CW+"px", height:"200px", padding:"14px 16px", zIndex:"2", boxShadow:`inset 0 8px 0 ${e.c}, var(--sh-3)` } },
        h("div", { style:{ fontFamily:"var(--f-label)", fontWeight:"900", fontSize:"36px", color:e.c, lineHeight:"1" } }, e.y),
        h("div", { style:{ fontSize:"25px", fontWeight:"700", lineHeight:"1.15", marginTop:"10px" } }, e.t));
      const home = { x:k*(CW + 22) + 20, y:360 };
      c.ei = ei;
      c.dr = draggable(c, host, home, (x, y) => {
        if (y > 330){ const was = slots.indexOf(c); if (was >= 0) slots[was] = null; c.style.boxShadow = `inset 0 8px 0 ${e.c}, var(--sh-3)`; return false; }
        let best = 0; for (let i=1;i<N;i++) if (Math.abs(slotX(i) - x) < Math.abs(slotX(best) - x)) best = i;
        const was = slots.indexOf(c); if (was >= 0) slots[was] = null;
        if (slots[best]){ const other = slots[best]; other.dr.home(); other.style.boxShadow = `inset 0 8px 0 ${EV[other.ei].c}, var(--sh-3)`; }
        slots[best] = c; c.dr.move(slotX(best) - CW/2, RY + 90); BM.sfx("tok"); return true;
      });
      host.appendChild(c); return c;
    });
    const check = () => { let right = 0; slots.forEach((c, i) => { if (!c) return; const ok = c.ei === i; if (ok) right++; c.style.boxShadow = `0 0 0 6px ${ok ? "#3FBF86" : "#E0566F"}, var(--sh-2)`; }); tip.innerHTML = BM.md(right === N ? "**✓ All in order!** BCE dates count *down* to the line, then CE dates count *up*." : `**${right} of ${N}** in the right place. Remember: a *bigger* BCE number is *earlier*.`); BM.sfx(right === N ? "ok" : "no"); };
    controls(host, [
      btn("Check order", check, "dark"),
      btn("Show answers", () => { cards.forEach(c => { const i = c.ei; slots[i] = c; c.dr.move(slotX(i) - CW/2, RY + 90); }); setTimeout(check, 650); }, "on"),
      btn("Reset", () => { slots.fill(null); cards.forEach(c => { c.dr.home(); c.style.boxShadow = `inset 0 8px 0 ${EV[c.ei].c}, var(--sh-3)`; }); tip.textContent = "Drag each card to a dot on the ribbon. Earliest on the left!"; }, "dark")
    ]);
    return {};
  };

  /* =======================================================
     3. SOURCE SORTER — primary or secondary? (Mon W1)
     ======================================================= */
  IX.sourcesorter = function(host){
    return sorter(host, {
      bins:[{ id:"P", t:"PRIMARY", d:"made at the time, by people who were there", c:"#7FC8B8" }, { id:"S", t:"SECONDARY", d:"made later, about the past, using other sources", c:"#8FB0D6" }],
      cards:[
        { icon:"🦴", t:"An oracle bone from Anyang", bin:"P", why:"**Primary.** Made in the Shang period: cracks and carved signs on a shoulder blade or turtle shell. We can ask what it was used for, and who it was for." },
        { icon:"🏺", t:"Objects from the tomb of Fu Hao", bin:"P", why:"**Primary.** An archaeological find from Shang times. Objects are evidence even when nobody wrote them down, as long as we ask careful questions." },
        { icon:"📜", t:"A Han historian's account, written long after the Shang", bin:"S", why:"**Secondary.** Written centuries later, using older sources. Useful, but he was not there. 🔎 (we add the historian's name and source before this goes to students)" },
        { icon:"🏛️", t:"A museum label today", bin:"S", why:"**Secondary.** Written recently by experts, using other sources." },
        { icon:"💻", t:"This app!", bin:"S", why:"**Secondary!** We made it recently using other sources. That is why every fact has a source link." }
      ],
      cardW:300, cardH:260, scale:.6,
      tip:"Hold up each card. Class votes: PRIMARY or SECONDARY? Then drag it.",
      done:"**A historian's two questions:** *Who made this, and why?* and *How can I check it against another source?*"
    });
  };

  /* =======================================================
     4. RIVER FLYOVER — the Yellow River's three courses (Tue W1) · 3 steps
     ======================================================= */
  IX.riverflyover = function(host){
    const map = M.china({ theme:"paper", labels:true, road:false, places:["anyang","xian","lanzhou","beijing"], mountains:true });
    map.setAttribute("style", `position:absolute;left:0;top:0;width:1100px;height:${Math.round(1100*M.H/M.W)}px;border-radius:14px;box-shadow:var(--sh-3)`);
    host.appendChild(map);
    const Y = M.YELLOW, segs = [ { n:"Upper course", c:"#3E7A68", a:0, b:8 }, { n:"Middle course", c:"#C99A3E", a:8, b:12 }, { n:"Lower course", c:"#B3342B", a:12, b:Y.length-1 } ];
    const g = s("g"); map.appendChild(g);
    const paths = segs.map(sg => { const p = s("path", { d:(()=>{ const pts = Y.slice(sg.a, sg.b+1).map(([lo,la]) => M.proj(lo,la)); return "M" + pts.map(q => q[0].toFixed(1)+" "+q[1].toFixed(1)).join(" L"); })(), fill:"none", stroke:sg.c, "stroke-width":11, "stroke-linecap":"round", opacity:0, style:"transition:opacity .6s" }); g.appendChild(p); return p; });
    const info = [
      { h:"Start: the Yellow River's three courses", t:"The Yellow River (Huang He) is about **5,464 km** long and is often called the **cradle of Chinese civilisation**. Geographers split it into **three courses**. Follow it from the mountains to the sea.", n:"" },
      { h:"1 · Upper course: mountains", t:"It starts high in the mountains and runs through steep country. The water is still fairly clear.", n:"Ask: what do you think makes a river run fast here?" },
      { h:"2 · Middle course: the Loess Plateau", t:"It crosses the **Loess Plateau**, picking up huge amounts of fine, windblown yellow silt called **loess**. That silt is why the river is yellow.", n:"Ask: what would happen to that silt when the river slows down?" },
      { h:"3 · Lower course: the plain", t:"On the flat plain the river slows and drops its silt, building up its own bed. It has flooded often and changed course many times, so it is nicknamed **“China's Sorrow”**. About 1,600 floods and 26 course changes in around 3,300 years.", n:"Settlers still chose this plain. Why? (flat, rich soil, water)" }
    ];
    const hd = h("h2", { style:{ margin:"0 0 8px", fontFamily:"var(--f-display)", fontSize:"40px" } }), tx = h("div", { style:{ fontSize:"28px", lineHeight:"1.3" } }), nt = h("div", { style:{ marginTop:"14px", fontSize:"24px", opacity:".85", fontStyle:"italic" } });
    host.appendChild(h("div", { class:"pcard", style:{ position:"absolute", left:"1130px", top:"0", width:"630px", padding:"22px 26px", minHeight:"460px" } }, hd, tx, nt));
    function go(i){ paths.forEach((p, k) => p.setAttribute("opacity", i >= k+1 ? 1 : 0)); const f = info[i]; hd.textContent = f.h; setMD(tx, f.t); nt.textContent = f.n; BM.sfx("tok"); }
    go(0);
    return { steps:3, step:go };
  };

  /* =======================================================
     5. SILT IN THE JAR — why the lower river builds up (Tue W1)
     ======================================================= */
  IX.siltjar = function(host){
    const CW = 520, CH = 640;
    const cv = h("canvas", { width:CW, height:CH, style:{ position:"absolute", left:"60px", top:"0", width:CW+"px", height:CH+"px", background:"#e9f1ef", borderRadius:"18px", border:"6px solid #fff", boxShadow:"var(--sh-3)" } });
    host.appendChild(cv); const c = cv.getContext("2d");
    const mk = (n, r, col, settle) => Array.from({ length:n }, () => ({ x:20 + Math.random()*(CW-40), y:30 + Math.random()*(CH-140), r:r*(.7 + Math.random()*.6), col, settle, vx:0, vy:0, done:false }));
    let P = [].concat(mk(70, 7, "#a98e66", 3.2), mk(130, 4, "#c9ae7a", 1.1), mk(260, 2.2, "#d6bf8e", .35));
    let shaking = 0, raf, t0 = 0;
    function reset(){ P = [].concat(mk(70, 7, "#a98e66", 3.2), mk(130, 4, "#c9ae7a", 1.1), mk(260, 2.2, "#d6bf8e", .35)); P.forEach(p => { p.y = CH - 12 - Math.random()*40; p.done = true; }); }
    reset();
    function frame(now){
      c.clearRect(0,0,CW,CH);
      c.fillStyle = "rgba(120,170,160,.18)"; c.fillRect(0,0,CW,CH);
      P.forEach(p => {
        if (shaking > 0){ p.done = false; p.vx = (Math.random()-.5)*14; p.vy = (Math.random()-.5)*14; p.x += p.vx; p.y += p.vy; }
        else if (!p.done){ p.y += p.settle; p.x += Math.sin((now + p.x)/300)*.25*(1/(p.settle+.5)); if (p.y > CH - 10 - p.r){ p.y = CH - 10 - p.r - Math.random()*(p.r*1.5); p.done = true; } }
        p.x = Math.max(p.r, Math.min(CW - p.r, p.x)); p.y = Math.max(p.r, Math.min(CH - p.r, p.y));
        c.fillStyle = p.col; c.beginPath(); c.arc(p.x, p.y, p.r, 0, 6.283); c.fill();
      });
      if (shaking > 0) shaking--;
      raf = requestAnimationFrame(frame);
    }
    raf = requestAnimationFrame(frame);
    const msg = h("div", { class:"pcard", style:{ position:"absolute", left:"640px", top:"0", width:"1100px", padding:"24px 30px", fontSize:"30px", lineHeight:"1.32" } });
    setMD(msg, "**Silt in the Jar.** A jar of muddy water is the Yellow River in the middle course: fast and full of silt.\n\n1. Press **Shake** and watch the mud swirl.\n2. Press **Settle** and watch. Which bits fall first, and which stay up longest?\n3. Think: when the river reaches the flat **lower course**, it slows down. Where does the silt go? What happens to the river bed over hundreds of years?\n\n🟢 Heavy sand drops first, fine silt later, clay last. 🔬 Do it for real with a clear jar, soil and water!");
    host.appendChild(msg);
    controls(host, [ btn("Shake!", () => { shaking = 60; BM.sfx("zap"); }, "dark"), btn("Settle", () => { shaking = 0; P.forEach(p => p.done = false); }, "on"), btn("Reset", () => { shaking = 0; reset(); }, "dark") ]);
    return { destroy(){ cancelAnimationFrame(raf); } };
  };

  /* =======================================================
     6. POLE PUSHERS — attract and repel (Wed W1)
     ======================================================= */
  IX.polepush = function(host){
    const BW = 340, BH = 110, FW = 1760, FH = 420;
    const floor = h("div", { style:{ position:"absolute", left:"0", top:"110px", width:FW+"px", height:FH+"px", background:"linear-gradient(#e9e2d0,#d6ccb2)", borderRadius:"18px", boxShadow:"inset 0 4px 14px rgba(0,0,0,.25)" } });
    host.appendChild(floor);
    const magnet = (flip) => { const v = svg(BW, BH, { style:`position:absolute;width:${BW}px;height:${BH}px` }); const l = flip ? "S" : "N", r = flip ? "N" : "S";
      v.appendChild(s("rect", { x:2, y:2, width:BW/2, height:BH-4, rx:10, fill: l === "N" ? "#B3342B" : "#27476B" })); v.appendChild(s("rect", { x:BW/2, y:2, width:BW/2-2, height:BH-4, rx:10, fill: r === "N" ? "#B3342B" : "#27476B" }));
      [[BW*.25,l],[BW*.75,r]].forEach(([x, t]) => v.appendChild(s("text", { x, y:BH/2 + 22, "text-anchor":"middle", "font-family":"Big Shoulders Display", "font-weight":900, "font-size":70, fill:"#fff" }, t))); return v; };
    let flipB = false;
    const A1 = h("div", { style:{ position:"absolute", left:"120px", top:"240px", zIndex:"2" } }, magnet(false));
    const B1 = h("div", { style:{ position:"absolute", left:"1100px", top:"240px", zIndex:"2", cursor:"grab", transition:"left .7s var(--ease-lift)" } }, magnet(false));
    host.append(A1, B1);
    const say = h("div", { class:"pcard", style:{ position:"absolute", left:"0", right:"0", top:"560px", padding:"14px 22px", fontSize:"28px" } }, "Predict first! Will they attract or repel? Then drag the right-hand magnet toward the left one, and let go.");
    host.appendChild(say);
    let d = null;
    B1.addEventListener("pointerdown", e => { e.stopPropagation(); B1.setPointerCapture(e.pointerId); const [x] = toLocal(host, e); d = x - B1.offsetLeft; B1.style.transition = "none"; });
    B1.addEventListener("pointermove", e => { if (d == null) return; const [x] = toLocal(host, e); B1.style.left = Math.max(120 + BW + 6, Math.min(FW - BW - 10, x - d)) + "px"; });
    B1.addEventListener("pointerup", () => { if (d == null) return; d = null; const gap = B1.offsetLeft - (120 + BW);
      B1.style.transition = "left .7s var(--ease-lift)";
      const attract = !flipB;   // A's right pole is S; B's left pole is N when not flipped → opposite → attract
      if (gap < 500){ if (attract){ B1.style.left = (120 + BW + 2) + "px"; setMD(say, "**Attract!** Facing poles are **different** (S and N): opposite poles pull together, and they didn't even touch until the end. That is a **non-contact force**."); BM.sfx("ok"); }
        else { B1.style.left = "1300px"; setMD(say, "**Repel!** Facing poles are the **same** (S and S): like poles push apart. The magnet was pushed away without being touched."); BM.sfx("no"); } }
      else setMD(say, "Too far away for a strong pull: magnetic force gets weaker with distance. Bring it closer!"); });
    controls(host, [ btn("Flip the right magnet", () => { flipB = !flipB; BM.clear(B1); B1.appendChild(magnet(flipB)); B1.style.left = "1100px"; setMD(say, "Flipped! Predict again: attract or repel?"); }, "dark"), btn("Reset", () => { B1.style.left = "1100px"; setMD(say, "Predict first!"); }, "on") ]);
    return {};
  };

  /* =======================================================
     7. MAGNETIC OR NOT? — sorter (Wed W1)
     ======================================================= */
  IX.magneticornot = function(host){
    return sorter(host, {
      bins:[{ id:"M", t:"MAGNETIC", d:"a magnet attracts it", c:"#B3342B" }, { id:"N", t:"NOT MAGNETIC", d:"a magnet does not attract it", c:"#27476B" }],
      cards:[
        { icon:"🔩", t:"Iron nail", bin:"M", why:"**Magnetic.** Iron is attracted by a magnet." },
        { icon:"📎", t:"Steel paper clip", bin:"M", why:"**Magnetic.** Steel is mostly iron, so a magnet attracts it." },
        { icon:"🥫", t:"Steel food can", bin:"M", why:"**Magnetic.** Food cans are steel (with a thin coating)." },
        { icon:"⬜", t:"Aluminium foil", bin:"N", why:"**Not magnetic.** Aluminium is a metal, but magnets do not attract it. Not all metals are magnetic!" },
        { icon:"📏", t:"Plastic ruler", bin:"N", why:"**Not magnetic.** Plastic is not attracted." },
        { icon:"✏️", t:"Wooden pencil", bin:"N", why:"**Not magnetic.** Wood is not attracted." },
        { icon:"🔌", t:"Copper wire", bin:"N", why:"**Not magnetic.** Copper is a metal but is not attracted by a magnet." }
      ],
      cardW:230, cardH:230, scale:.6,
      tip:"Predict first, then TEST each one with a real magnet from the tray!",
      done:"**Magnets attract some metals (like iron and steel), not all metals, and not plastic or wood.** Test, don't assume."
    });
  };

  /* =======================================================
     8. PAPER BEAM — record the test (Thu W1)
     ======================================================= */
  IX.paperbeam = function(host){
    const BEAMS = [ { n:"Flat sheet", c:"#C99A3E", sh:"flat" }, { n:"Folded (zig-zag)", c:"#27476B", sh:"fold" }, { n:"Rolled tube", c:"#3E7A68", sh:"tube" } ];
    const counts = [0,0,0], sagMax = 5;
    const cols = BEAMS.map((b, i) => {
      const sv = svg(520, 260, { style:"width:100%;height:260px" });
      const g = s("g"); sv.appendChild(g);
      const draw = () => { BM.clear(g);
        g.appendChild(s("rect", { x:20, y:150, width:90, height:90, fill:"#7a5a3a" })); g.appendChild(s("rect", { x:410, y:150, width:90, height:90, fill:"#7a5a3a" }));
        const sag = Math.min(counts[i]*(i === 0 ? 18 : i === 1 ? 3 : 1.6), 90);
        if (b.sh === "flat") g.appendChild(s("path", { d:`M20 148 Q260 ${148 + sag*1.8} 500 148`, stroke:"#e8dcc0", "stroke-width":8, fill:"none", "stroke-linecap":"round" }));
        if (b.sh === "fold") { let d = "M20 148"; for (let k=0;k<12;k++) d += ` L${20 + (k+1)*40} ${148 + (k%2 ? -14 : 0) + sag*1.2 * Math.sin(Math.PI*(k+1)/12)}`; g.appendChild(s("path", { d, stroke:"#e8dcc0", "stroke-width":7, fill:"none", "stroke-linejoin":"round" })); }
        if (b.sh === "tube") { g.appendChild(s("path", { d:`M20 140 Q260 ${140 + sag*1.4} 500 140`, stroke:"#e8dcc0", "stroke-width":24, fill:"none", "stroke-linecap":"round" })); }
        for (let k=0;k<Math.min(counts[i], 20);k++) g.appendChild(s("circle", { cx:240 + (k%5)*20 - 40, cy:130 + sag*.95 - Math.floor(k/5)*14 - 12, r:9, fill:"#b88a3e", stroke:"#6b4f1a", "stroke-width":2 }));
      }; draw();
      const num = h("div", { style:{ fontFamily:"var(--f-label)", fontWeight:"900", fontSize:"80px", lineHeight:"1", color:b.c } }, "0");
      const set = v => { counts[i] = Math.max(0, v); num.textContent = counts[i]; draw(); };
      return h("div", { class:"pcard", style:{ padding:"14px 18px", textAlign:"center" } }, h("h3", { style:{ margin:"0 0 6px", fontSize:"32px", color:b.c } }, b.n), sv, h("div", { style:{ fontSize:"22px", opacity:".8" } }, "coins held before it sags"), num,
        h("div", { style:{ display:"flex", gap:"10px", justifyContent:"center", marginTop:"8px" } }, btn("− coin", () => set(counts[i]-1), "dark"), btn("+ coin", () => set(counts[i]+1), "on")));
    });
    host.appendChild(h("div", { style:{ display:"grid", gridTemplateColumns:"repeat(3, 1fr)", gap:"22px" } }, cols));
    host.appendChild(h("div", { class:"pcard ix-tip", style:{ left:"0", right:"0", top:"600px" } }, "Fair test: same paper, same gap between the books, add coins one at a time. Record how many each beam held. The pictures here are only a guide: your real results count."));
    return {};
  };

  /* =======================================================
     9. STROKE LAB — pressure changes the line (Fri W1)
     ======================================================= */
  IX.strokelab = function(host){
    const CW = 1100, CH = 600;
    const cv = h("canvas", { width:CW, height:CH, style:{ position:"absolute", left:"0", top:"0", width:CW+"px", height:CH+"px", background:"#F4ECDD", borderRadius:"14px", boxShadow:"var(--sh-3)", touchAction:"none", cursor:"crosshair" } });
    host.appendChild(cv); const c = cv.getContext("2d");
    let pres = 2, down = false, last = null, t = 0;
    const W = [4, 12, 26]; const names = ["Light", "Medium", "Heavy"];
    const lab = h("div", { class:"pcard", style:{ position:"absolute", left:"1130px", top:"0", width:"630px", padding:"22px 26px", fontSize:"28px", lineHeight:"1.3" } });
    const setLab = () => setMD(lab, `**Pressure: ${names[pres-1]}** (${W[pres-1]} px).\n\nDraw lines and curves. A brush stroke can start thin, press **thicker** in the middle and lift to a **tapered tail**. Try: **one stroke, then breathe.**\n\n🟢 In Chinese ink painting, the brush pressure, the amount of ink and the speed make the line. 🔎 sources before this goes to students.`);
    setLab();
    const pos = e => { const r = cv.getBoundingClientRect(); const k = CW/r.width; return [(e.clientX - r.left)*k, (e.clientY - r.top)*k]; };
    cv.addEventListener("pointerdown", e => { e.stopPropagation(); cv.setPointerCapture(e.pointerId); down = true; last = pos(e); t = 0; });
    cv.addEventListener("pointermove", e => { if (!down) return; const p = pos(e); t++; const w = W[pres-1]*(.35 + .65*Math.min(1, t/12)); c.strokeStyle = `rgba(20,18,16,${.55 + pres*.15})`; c.lineCap = "round"; c.lineWidth = w; c.beginPath(); c.moveTo(last[0], last[1]); c.lineTo(p[0], p[1]); c.stroke(); last = p; });
    cv.addEventListener("pointerup", () => { down = false; });
    controls(host, [ ...[1,2,3].map(n => btn(names[n-1], () => { pres = n; setLab(); }, n === 2 ? "on" : "dark")), btn("Clear paper", () => c.clearRect(0,0,CW,CH), "dark") ]);
    host.appendChild(lab);
    return {};
  };

  /* =======================================================
     10. MOUNTAIN MIST — layers of ink wash (Fri W1) · 4 steps
     ======================================================= */
  IX.mountainmist = function(host){
    const Wd = 1760, Hd = 690;
    const v = svg(Wd, Hd, { style:"position:absolute;inset:0;width:100%;height:100%;border-radius:14px;box-shadow:var(--sh-3)" });
    v.appendChild(s("rect", { width:Wd, height:Hd, fill:"#F4ECDD", rx:14 }));
    const layers = [ ["#c9ccc4", 260, .45], ["#9ca29b", 360, .6], ["#666c68", 470, .8], ["#2d302e", 600, 1] ].map(([col, base, op], i) => {
      const g = s("g", { opacity:0, style:"transition:opacity 1s" });
      const rnd = BM.rng(40 + i*7), pts = []; for (let k=0;k<=8;k++) pts.push([k*Wd/8, base - (60 + rnd()*(150 - i*20))]);
      let d = `M0 ${Hd} L0 ${pts[0][1]}`; pts.forEach((p, k) => { if (k) { const q = pts[k-1]; d += ` Q${(q[0]+p[0])/2} ${Math.min(q[1], p[1]) - 50 - rnd()*40} ${p[0]} ${p[1]}`; } }); d += ` L${Wd} ${Hd}Z`;
      g.appendChild(s("path", { d, fill:col, opacity:op })); v.appendChild(g);
      const mist = s("rect", { x:0, y:base - 40, width:Wd, height:120, fill:"url(#mm-mist)", opacity:0, style:"transition:opacity 1.2s" }); g.mist = mist; v.appendChild(mist); g.base = base; return g; });
    v.insertBefore(s("defs", null, s("linearGradient", { id:"mm-mist", x1:"0", y1:"0", x2:"0", y2:"1" }, s("stop", { offset:"0", "stop-color":"#F4ECDD", "stop-opacity":"0" }), s("stop", { offset:".5", "stop-color":"#F4ECDD", "stop-opacity":".85" }), s("stop", { offset:"1", "stop-color":"#F4ECDD", "stop-opacity":"0" }))), v.firstChild);
    host.appendChild(v);
    const cap = h("div", { class:"pcard", style:{ position:"absolute", left:"40px", top:"30px", padding:"14px 22px", fontSize:"28px", maxWidth:"760px" } });
    host.appendChild(cap);
    const msgs = ["**Far mountains:** pale, wet, soft. Start with the lightest wash.", "**Middle mountains:** a little darker. Leave the paper white between them: that is the **mist**.", "**Near mountains:** darker still, with more ink and a clearer edge.", "**Foreground:** the darkest ink and the sharpest strokes. Pale far, dark near: that is how an ink painting makes **distance**."];
    function go(i){ layers.forEach((g, k) => { g.setAttribute("opacity", k <= i ? 1 : 0); g.mist.setAttribute("opacity", k <= i && k < 3 ? .9 : 0); }); setMD(cap, msgs[i]); BM.sfx("paper"); }
    go(0);
    return { steps:3, step:go };
  };
})(window.BM);
