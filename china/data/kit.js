/* ==========================================================
   LESSON KIT (Weeks 2+) — builds the full lesson object from a compact spec,
   so every week keeps exactly the Week 1 shape (slides, plan, rubric, paths).
   BM.kit.lesson(spec) → lesson     BM.kit.week(spec) → BM.WEEKS[n]
   Notes: [KEY, text]  KEY = SAY ASK LISTEN IF CLICK TALK DEEPER PACE SAFETY WAIT NOTE CARE SIDE
   ========================================================== */
(function(BM){
  "use strict";
  const A = BM.__w1a;           // shared Week 1 pieces (lisc, paths, lens, decode, exit…)
  const K = BM.kit = {};
  const KC = { history:["Thinking","Using language, symbols & texts"], geography:["Thinking","Participating & contributing"], science:["Thinking","Using language, symbols & texts"], technology:["Managing self","Participating & contributing"], art:["Thinking","Relating to others"] };

  /* R: one rubric criterion.  d/a/f = [description, example]; i = three “I can…” statements */
  K.R = (c, code, d, a, f, i) => ({ c, code, d, a, f, i });

  /* the “knot clue” answer for a lesson, for the Friday Abacus note */
  const stdDiff = (o) => ({
    supported:o.supportedShort + " Copy key numbers or names from the slides; partner with a confident reader.",
    esol:"Visual glossary on screen (hover the dotted words); interactives are visual; rehearse orally with a partner; home-language words for key ideas welcome.",
    learning:"Chunked 3-step path cards; choice of response mode (draw / say / write); movement during the interactive; calm screen available.",
    flying:"Flying challenge on every path: " + (o.flyingQ || "see the path card.")
  });

  K.lesson = function(o){
    const fri = o.day === "fri", wk = o.week;
    const guide = o.guide;
    const L = {
      id:"w" + String(wk).padStart(2, "0") + "-" + o.day, week:wk, day:o.day, subject:o.subject, duration:50,
      title:o.title, guide, codes:o.codes, coverage:o.coverage, li:o.li, sc:o.sc, vocab:o.vocab,
      prep:o.prep || { min:0, items:["Nothing to prepare: it's all on screen"] }, safety:o.safety || [], care:o.care || [], hononga:o.hononga,
      paths:o.paths, supportedShort:o.supportedShort, lens:o.lens,
      clue:fri ? { prompt:"Add this week's four Knot Clues, then set the total on the abacus.", answer:o.seal, explain:o.sealExplain } : o.clue,
      next:o.next, rubric:o.rubric
    };
    const clueAns = fri ? o.seal : o.clue.answer;
    L.plan = {
      prior:o.prior, kc:o.kc || KC[o.subject],
      sequence:[
        ["0–6","Knot Note", (o.recall ? "Recall Check, " : "") + "message from " + (BM.art.GUIDES[guide] && BM.art.GUIDES[guide].name ? BM.art.GUIDES[guide].name : "the guide") + "; Team Code; LI/SC.", "Recall; share what they know."],
        ["6–18","Survey", o.survey, o.surveyDo || "Turn & talk; use the interactives; discuss."],
        [fri ? "18–40" : "18–38","Choose Your Path","Introduce A/B/C (2 min). Roam with the rubric. Prompt: " + o.prompt, "Choose a path; create their product."],
        [fri ? "40–45" : "38–45","Through the Lens", o.lens.ref + ": four moves.", "Discuss; write a journal sentence."],
        [fri ? "45–50" : "45–50", fri ? "Abacus Lock & exit" : "Knot Clue & Exit", fri ? "Add the week's four clues (" + o.seal + "); set it on the abacus; the Smuggler's note; self-assessment; cowries." : "Knot Clue " + ["","1","2","3","4"][["mon","tue","wed","thu"].indexOf(o.day) + 1] + " (answer " + clueAns + "); self-assessment; cowries.", fri ? "Set the abacus; self-assess." : "Work out the clue; self-assess."]
      ],
      diff:stdDiff(o),
      assess:{ lookFor:o.look, evidence:["Path products (photograph)", o.evidence || "The interactive and class discussion", "Exit self-assessment"] },
      inquiry:o.inquiry || ["Which students were confident today? Which need a revisit in tomorrow's recall?","Which path did most students choose? Was it the right stretch for them?","What did students say that surprised you?"]
    };
    const M = o.guideMsg;
    const transmission = { type:"transmission", phase:"transmission", fs:"story", guide, meta:M.meta, msg:M.msg, notes:[["SAY","Read the message aloud (it types itself; click the text to show it all)."],["NOTE","🟡 " + M.who + " is fictional. Point out the yellow ‘Thread Story’ badge and the green ‘Real evidence’ badge."]].concat(M.notes || []) };
    const recall = o.recall ? { type:"glyphcheck", phase:"transmission", fs:null, kicker:o.recall.kicker, title:"What do you remember?", qs:o.recall.qs, notes:[["ASK","Read each question; take a few answers; then click to flip."],["LISTEN","Accept every answer; don't correct yet."]] } : null;
    const slides = [transmission];
    if (recall) slides.push(recall);
    slides.push(A.lisc());
    o.mid.forEach(sl => slides.push(sl));
    if (fri){
      slides.push({ type:"paths", phase:"paths", fs:null, minutes:22, notes:[["SAY","“Three paths, same learning.”"],["CLICK","Start the 22-minute timer."],["ASK","While roaming: " + o.prompt],["SAFETY",o.safetyNote || "Ink-room rules."]] });
      slides.push({ type:"lens", phase:"lens", fs:null, notes:[["CLICK","Reveal each move. This is a 5-minute gallery reflection first: students walk the room and look at each other's work."],["SAY","Read " + o.lens.ref + " from the class Bible (the screen shows a paraphrase)."],["ASK",o.lens.talk[0].q]] });
      slides.push({ type:"abacus", phase:"decode", fs:"story", instruction:"Add the **four Knot Clues**. Then set the total on the abacus: **two beads above the bar are worth 5 each; five beads below are worth 1 each.** Use the fewest beads, and carry to the next rod when you reach 10.",
        notes:[["SAY","“Four Knot Clues this week. Add them up, then set the total on the abacus.”"],["CLICK","Tap each ‘?’ tile (already shown if solved this week). " + o.sealSum],["NOTE","Answer: " + o.seal + ". " + (o.abacusNote || "")]] });
      slides.push({ type:"intercept", phase:"decode", fs:"story", msg:o.smuggler.msg, ask:o.smuggler.ask, notes:[["SAY","Read it in a low, confident voice. 🟡 The Smuggler is fictional."],["ASK","Take a few answers; don't resolve it. The mystery runs all term."]].concat(o.smuggler.notes || []) });
      slides.push(A.exit());
    } else {
      slides.push(A.paths());
      slides.push(A.lens(o.lensNotes || [["ASK",o.lens.talk[0].q + " ⏳"],["LISTEN",o.lens.talk[0].listen]]));
      slides.push(A.decode(clueAns + (o.clue && o.clue.working ? " (" + o.clue.working + ")" : "")));
      slides.push(A.exit());
    }
    L.slides = slides;
    return L;
  };

  /* week record */
  K.week = function(o){
    BM.WEEKS[o.n] = { n:o.n, story:o.story, hononga:o.hononga, seal:{ answer:o.answer, instruction:"Add the four **Knot Clues**. Then set the total on the **abacus**: the two beads above the bar are worth **5** each and the five beads below are worth **1** each. Use the fewest beads.", reveal:o.reveal }, lessons:o.lessons };
    return BM.WEEKS[o.n];
  };

  /* common helpers for slides */
  K.content = (kicker, title, body, notes, extra) => Object.assign({ type:"content", phase:"excavate", fs:"real", kicker, title, body, notes }, extra || {});
  K.ix = (kicker, title, ix, notes, cfg) => ({ type:"interactive", phase:"excavate", fs:"real", kicker, title, ix, cfg, notes });
  K.cards = (kicker, title, cards, notes, h) => ({ type:"cards", phase:"excavate", fs:"real", kicker, title, cards, h:h || "560px", notes });
  K.say = (kicker, words, note, notes) => ({ type:"sayitright", phase:"excavate", fs:"real", kicker, title:"Say the names well", words, note:note || "Practise together slowly, then at normal speed. Saying a name well shows respect for the people it belongs to.", notes:notes || [["CLICK","Tap a card to show what it names."],["NOTE","Pronunciations are common English forms. If a student speaks Mandarin or another Chinese language, invite them to teach the class (never require)."]] });
  K.side = (kicker, title, main, refs, side, notes) => ({ type:"sidenote", phase:"excavate", fs:"real", kicker, title, main, refs, side, notes });
  K.disc = (q, sub, notes) => ({ type:"discussion", phase:"excavate", fs:null, kicker:"Turn & Talk", q, sub, talk:45, notes });
  K.hononga = (kicker, title, body, notes) => ({ type:"hononga", phase:"excavate", fs:"real", kicker:"Hononga Aotearoa · connecting to our place", title, body, notes });
  K.safety = (title, items, note) => ({ type:"safety", phase:"excavate", fs:null, title, items, notes:[["SAFETY", note || "Say these before any making or painting."]] });
  K.brief = (title, stakeholder, need, specs, notes) => ({ type:"brief", phase:"excavate", fs:null, title, stakeholder, need, specs, notes });
})(window.BM);
