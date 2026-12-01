/* ==========================================================
   MAP — a simple drawn map of China and the Silk Road.
   No images needed. Coordinates are [lon, lat]; outlines are
   simplified on purpose (a teaching map, not a survey).
   🔎 Borders are deliberately left as plain coastline and edge:
   we draw landforms, rivers and trade routes, not disputed lines.
   ========================================================== */
(function(BM){
  "use strict";
  const s = BM.s;
  const M = BM.map = {};
  const LON0 = 68, LON1 = 136, LAT0 = 16, LAT1 = 54, K = 17.5;
  const W = Math.round((LON1 - LON0)*K), H = Math.round((LAT1 - LAT0)*K*1.1);
  M.W = W; M.H = H;
  M.proj = (lon, lat) => [ (lon - LON0)/(LON1 - LON0)*W, (LAT1 - lat)/(LAT1 - LAT0)*H ];
  const P = a => a.map(([lo, la]) => M.proj(lo, la));
  const path = (a, close) => { const p = P(a); return "M" + p.map(q => q[0].toFixed(1) + " " + q[1].toFixed(1)).join(" L") + (close ? "Z" : ""); };
  const smooth = (a, close) => { const p = P(a); if (p.length < 3) return path(a, close); let d = "M" + p[0][0].toFixed(1) + " " + p[0][1].toFixed(1);
    for (let i=0;i<p.length-1;i++){ const p0 = p[i-1] || p[i], p1 = p[i], p2 = p[i+1], p3 = p[i+2] || p2; d += ` C${(p1[0] + (p2[0]-p0[0])/6).toFixed(1)} ${(p1[1] + (p2[1]-p0[1])/6).toFixed(1)}, ${(p2[0] - (p3[0]-p1[0])/6).toFixed(1)} ${(p2[1] - (p3[1]-p1[1])/6).toFixed(1)}, ${p2[0].toFixed(1)} ${p2[1].toFixed(1)}`; }
    return d + (close ? "Z" : ""); };

  M.CHINA = [[73.6,39.5],[75,37.5],[78.5,35.5],[79.5,32.5],[81,30.2],[84,29],[88,27.9],[92,27.8],[96,28.5],[98.5,28],[98.7,25],[100,21.6],[101.5,21.2],[104,22.8],[106.7,22],[108,21.5],[109.7,21.5],[110.5,20.3],[112,21.8],[114,22.3],[117,23.5],[119.5,25.5],[121.5,28],[122,30.5],[121,32],[120.8,34.5],[119,35],[120.5,36.5],[122.5,37],[121,38],[121.5,39],[123,39.8],[124.3,40],[126,41.5],[128,42],[130.5,42.5],[131,44.5],[133,45],[134.7,48.4],[131,47.7],[128,49.5],[126,52.7],[120.5,53.3],[120,51],[117,49.7],[115.5,47.8],[119.5,46.7],[116,45.2],[111.5,44.5],[107,42],[104,41.8],[101,42.6],[96.5,42.7],[91,45],[87.5,49],[85.5,47],[83,47.2],[80,45],[80.5,43],[76,42.2],[73.7,39.8]];
  M.HAINAN = [[108.7,19.2],[110.2,20],[111,19.6],[110,18.3],[109,18.4]];
  M.YELLOW = [[96.2,34.6],[99,35.2],[101.5,36],[103.8,36],[105.5,37.2],[106.5,38.8],[107.8,40.7],[110.3,40.7],[111.4,39.4],[110.8,37],[110.4,35.5],[112,34.8],[114.5,34.9],[116.5,36.2],[118.7,37.8]];
  M.YANGTZE = [[91.2,33.6],[94.5,33.3],[97,32.6],[99,29.5],[100.8,27],[103.5,28],[104.8,28.8],[106.5,29.6],[108.8,30.8],[111.5,30.6],[114.2,30.6],[116.2,29.8],[118.5,31.6],[120.5,31.9],[121.8,31.4]];
  M.SILK = [[108.9,34.3],[106.2,35.5],[103.8,36.1],[102.6,37.9],[98.5,39.7],[94.7,40.1],[89.2,42.9],[84,41.7],[79.9,41.2],[76,39.5],[72,38.2]];
  M.PLACES = {
    anyang:{ n:"Anyang", at:[114.35,36.1] }, xian:{ n:"Xi’an", at:[108.95,34.27] }, luoyang:{ n:"Luoyang", at:[112.45,34.65] },
    lanzhou:{ n:"Lanzhou", at:[103.8,36.06] }, dunhuang:{ n:"Dunhuang", at:[94.7,40.14] }, turpan:{ n:"Turpan", at:[89.2,42.95] },
    kashgar:{ n:"Kashgar", at:[75.99,39.47] }, chengdu:{ n:"Chengdu", at:[104.07,30.67] }, nanjing:{ n:"Nanjing", at:[118.8,32.06] },
    beijing:{ n:"Beijing", at:[116.4,39.9] }, hangzhou:{ n:"Hangzhou", at:[120.15,30.27] }, quanzhou:{ n:"Quanzhou", at:[118.6,24.9] }
  };
  M.RANGES = [ { n:"Himalaya", pts:[[78,32],[84,28.5],[90,28],[96,28.3]] }, { n:"Tian Shan", pts:[[75,42],[80,42.5],[85,43],[90,43]] }, { n:"Kunlun", pts:[[76,36.5],[84,36],[92,36],[98,35]] }, { n:"Qinling", pts:[[104,33.8],[107,33.8],[110,33.7]] } ];
  M.LABELS = [ ["Tibetan Plateau",[88,32.2]], ["Taklamakan Desert",[83,38.9]], ["Gobi",[104,44.6]], ["Loess Plateau",[108.5,37.6]], ["North China Plain",[115,35]], ["South China Sea",[113,18.6]], ["Pacific Ocean",[128,30]] ];

  /* opt: { theme:"dark"|"paper", labels, road, places:[ids], rivers:true } */
  M.china = function(opt){
    opt = Object.assign({ theme:"paper", labels:true, road:false, rivers:true, places:null, mountains:true }, opt || {});
    const dark = opt.theme === "dark";
    const C = dark ? { sea:"#0f1c2e", land:"#2b3a45", land2:"#34484f", ink:"#F4ECDD", soft:"rgba(244,236,221,.68)", mtn:"#52606a", river:"#7FC8B8", road:"#E2B65A", edge:"rgba(244,236,221,.35)" }
                   : { sea:"#cfdad6", land:"#EADFC6", land2:"#E0D2B0", ink:"#1C1B19", soft:"rgba(28,27,25,.65)", mtn:"#9a8d73", river:"#27476B", road:"#B3342B", edge:"rgba(28,27,25,.3)" };
    const v = BM.svg(W, H, { class:"china-map" });
    const G = v.groups = {};
    const grp = n => { const g = s("g", { class:"cm-" + n }); v.appendChild(g); G[n] = g; return g; };
    const base = grp("base");
    base.appendChild(s("rect", { width:W, height:H, fill:C.sea }));
    base.appendChild(s("path", { d:smooth(M.CHINA, true), fill:C.land, stroke:C.edge, "stroke-width":2.5, "stroke-linejoin":"round" }));
    base.appendChild(s("path", { d:smooth(M.HAINAN, true), fill:C.land, stroke:C.edge, "stroke-width":2 }));
    // soft inner wash (west plateau darker): gives a layered paper feel
    base.appendChild(s("ellipse", { cx:M.proj(88,33)[0], cy:M.proj(88,33)[1], rx:W*.13, ry:H*.12, fill:C.land2, opacity:.8 }));
    if (opt.mountains){
      const g = grp("mtn");
      M.RANGES.forEach(r => { const p = P(r.pts); p.forEach(([x, y], i) => { for (let k=0;k<3;k++){ const dx = (k-1)*14, dy = k === 1 ? -6 : 0; g.appendChild(s("path", { d:`M${x+dx-12} ${y+dy+8} L${x+dx} ${y+dy-12} L${x+dx+12} ${y+dy+8}Z`, fill:C.mtn, opacity:.75 })); } }); });
    }
    if (opt.rivers){
      const g = grp("rivers");
      [M.YELLOW, M.YANGTZE].forEach((r, i) => g.appendChild(s("path", { d:smooth(r), fill:"none", stroke:i ? C.river : "#d9a93a", "stroke-width":i ? 5 : 6, "stroke-linecap":"round", opacity:.95 })));
    }
    if (opt.road){
      const g = grp("road");
      g.appendChild(s("path", { d:smooth(M.SILK), fill:"none", stroke:C.road, "stroke-width":4, "stroke-dasharray":"2 12", "stroke-linecap":"round" }));
    }
    const ids = opt.places || (dark ? ["xian","anyang","dunhuang","kashgar","beijing","hangzhou","chengdu"] : ["xian","anyang","dunhuang","kashgar","chengdu","nanjing"]);
    const pl = grp("places");
    ids.forEach(id => { const q = M.PLACES[id]; if (!q) return; const [x, y] = M.proj(q.at[0], q.at[1]); pl.appendChild(s("circle", { cx:x, cy:y, r:6, fill:C.ink, stroke:dark ? "#0f1c2e" : "#F4ECDD", "stroke-width":2 }));
      if (opt.labels) pl.appendChild(s("text", { x:x + 10, y:y - 8, "font-family":"Atkinson Hyperlegible, sans-serif", "font-size":19, "font-weight":700, fill:C.ink, "paint-order":"stroke", stroke:dark ? "#0f1c2e" : "#F4ECDD", "stroke-width":4 }, q.n)); });
    if (opt.labels){
      const g = grp("labels");
      M.LABELS.forEach(([t, at]) => { const [x, y] = M.proj(at[0], at[1]); g.appendChild(s("text", { x, y, "text-anchor":"middle", "font-family":"Fraunces, serif", "font-style":"italic", "font-size":17, fill:C.soft }, t)); });
      const [rx, ry] = M.proj(111, 41.6); g.appendChild(s("text", { x:rx, y:ry, "text-anchor":"middle", "font-family":"Atkinson Hyperlegible, sans-serif", "font-size":16, "font-weight":700, fill:"#8A5F10" }, "Yellow River"));
      const [yx, yy] = M.proj(104.5, 27); g.appendChild(s("text", { x:yx, y:yy, "text-anchor":"middle", "font-family":"Atkinson Hyperlegible, sans-serif", "font-size":16, "font-weight":700, fill:C.river }, "Yangtze"));
    }
    return v;
  };
  M.persia = M.china;   /* alias so shared engine code keeps working */
})(window.BM);
