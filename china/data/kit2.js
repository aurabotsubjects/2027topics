/* KIT 2 — compact lesson spec for Weeks 6–10. BM.kit.CL(spec) expands to BM.kit.lesson(...). */
(function(BM){
  "use strict";
  const K = BM.kit, R = K.R;
  const NAMES = { meilin:"Dr Mei-Lin", tariq:"Tariq", aroha:"Dr Aroha", yu:"Old Yu", wenhui:"Wen Hui" };
  /* vocab: "word|definition" or "word~say|definition" */
  K.V = (arr) => arr.map(s => { const [a, d] = s.split("|"); const [w, say] = a.split("~"); return say ? { w, say, def:d } : { w, def:d }; });
  /* rubric row: rub(criterion, code, [verb phrase, example] x3) */
  const cap = s => s.charAt(0).toUpperCase() + s.slice(1);
  K.rub = (c, code, d, a, f) => R(c, code, ["Can " + d[0] + ".", d[1]], ["Can " + a[0] + ".", a[1]], ["Can " + f[0] + ".", f[1]], ["I can " + d[0] + ".", "I can " + a[0] + ".", "I can " + f[0] + "."]);
  K.CL = function(s){
    const p = s.paths.map((x, i) => ({ id:"ABC"[i], name:x[0], product:x[1], steps:x[2], flying:x[3] }));
    const l = s.lens;
    const o = {
      week:s.w, day:s.d, subject:s.subj, guide:s.guide, title:s.title, codes:s.codes, coverage:s.cov, li:s.li, sc:s.sc,
      vocab:K.V(s.v), prep:{ min:s.prep ? s.prep[0] : 0, items:s.prep ? s.prep[1] : ["Nothing to prepare: it's all on screen"] },
      safety:s.safety || [], safetyNote:s.safetyNote, care:s.care || [], hononga:s.hon, prior:s.prior,
      guideMsg:{ who:NAMES[s.guide], meta:s.gm[0], msg:s.gm[1] },
      recall:s.rc ? { kicker:s.rc[0], qs:[ { q:s.rc[1], a:s.rc[2] }, { q:s.rc[3], a:s.rc[4] }, { q:s.rc[5], a:s.rc[6] } ] } : null,
      survey:s.survey, surveyDo:s.surveyDo, prompt:s.prompt, mid:s.mid, paths:p, supportedShort:s.sup, flyingQ:s.fly,
      lens:{ pillar:l[0], title:l[1], look:l[2], ref:l[3], paraphrase:l[4], talk:[ { q:l[5], listen:l[6] }, { q:l[7], listen:l[8] } ], live:l[9] },
      next:s.next, look:s.look, rubric:s.rub
    };
    if (s.clue) o.clue = { prompt:s.clue[0], answer:s.clue[1], explain:s.clue[2], working:s.clue[3] };
    if (s.seal){ o.seal = s.seal[0]; o.sealSum = s.seal[1]; o.sealExplain = s.seal[1]; o.abacusNote = s.seal[2]; o.smuggler = { msg:s.seal[3], ask:s.seal[4], notes:[["LISTEN",s.seal[5]]] }; }
    return K.lesson(o);
  };
})(window.BM);
