/* Master Knot slide (Week 10 Friday). Loaded after china.js. */
(function(BM){
  "use strict";
  /* Master Knot slide (Week 10 Friday): add the ten Friday totals */
  const h = BM.h, T = BM.SLIDE;
  T.masterknot = function(slide, ctx){
    const f = T._frame(slide, ctx, { backdrop:"story", dark:true });
    f.el.classList.remove("paperbg"); f.content.style.top = "120px";
    f.content.append(h("div", { class:"s-kicker" }, "The Master Knot"), (() => { const e = h("h1", { class:"s-title sm" }); e.textContent = "Add the ten weekly totals"; return e; })());
    const tot = slide.totals;
    const grid = h("div", { class:"pcard", style:{ padding:"22px 28px", fontSize:"30px", lineHeight:"1.5" } },
      h("div", { style:{ display:"grid", gridTemplateColumns:"repeat(5, 1fr)", gap:"10px 24px" } }, tot.map((t, i) => h("div", null, h("span", { style:{ opacity:.7 } }, "Knot " + (i + 1) + ": "), h("b", null, String(t))))),
      h("div", { style:{ marginTop:"14px", opacity:.85, fontSize:"26px" } }, "Add all ten. The answer is a four-digit number: the abacus only has three rods, so we use the keypad."));
    const done = () => { reveal.style.display = "block"; };
    const reveal = h("div", { class:"pcard", style:{ marginTop:"20px", padding:"18px 26px", fontSize:"30px", display:"none" } }, slide.reveal);
    f.content.appendChild(h("div", { class:"decode" }, h("div", null, grid, reveal), h("div", { style:{ position:"relative" } }, BM.keypad(slide.answer, done, { checkLabel:"Open the Master Knot" }))));
    return { el:f.el };
  };
})(window.BM);
