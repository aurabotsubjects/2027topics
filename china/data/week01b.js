/* WEEK 1 (part 2) — Wednesday Science, Thursday Technology, Friday Art, and the week record. */
(function(BM){
  "use strict";
  const { mon, tue, lisc, prot, paths, lens, decode, exit } = BM.__w1a;

  /* ======================= WEDNESDAY · SCIENCE ======================= */
  const wed = {
    id:"w01-wed", week:1, day:"wed", subject:"science", duration:50,
    title:"Magnets: The Invisible Force", guide:"aroha",
    codes:["SC-MF","SC-P","EN"],
    coverage:"Y5 Science: non-contact forces (magnetism, gravity); investigating which materials a magnet attracts (🔎 confirm wording on Tāhūrangi).",
    li:"We are learning to investigate how magnets push and pull without touching.",
    sc:["I can name the poles of a magnet.","I can predict whether two magnets will attract or repel.","I can sort materials into magnetic and non-magnetic."],
    vocab:[
      { w:"magnet", def:"an object that attracts iron and some other metals, and pulls or pushes other magnets" },
      { w:"magnetic force", def:"the push or pull a magnet makes; it can act without touching" },
      { w:"non-contact force", def:"a force that works without the objects touching, like magnetism and gravity" },
      { w:"pole", def:"one of the two ends of a magnet where the magnetic force is strongest: north (N) and south (S)" },
      { w:"attract", def:"to pull toward" },
      { w:"repel", def:"to push away" },
      { w:"lodestone", say:"LOHD-stohn", def:"a naturally magnetic rock, used in the first compasses" },
      { w:"prediction", def:"a careful guess about what will happen, made before you test it" }
    ],
    prep:{ min:5, items:["Bar magnets (6–8)","A tray of mixed small objects: iron nails, steel paper clips, aluminium foil, plastic, wood, copper wire, a steel can","Keep magnets away from phones, tablets, watches and cards"] },
    safety:["Keep magnets away from phones, tablets, watches and bank cards.","Don't let strong magnets snap together near fingers."],
    care:["Treat the predict-then-test routine as success either way: a wrong prediction is how scientists learn."],
    hononga:"**Magnets at home:** where do we use magnets every day? (fridge magnets, the school whiteboard, some cupboard doors). Later in the term the same invisible force helps us build a compass, a tool China is famous for.",
    paths:[
      { id:"A", name:"The Recorder", product:"Prediction Chart", steps:["Make a table: **object · my prediction · test result · was I right?**","Predict and then **test** at least **six** objects with a magnet.","Write a **one-sentence rule**: which things does a magnet attract?"], flying:"Is every metal magnetic? Give evidence from your table." },
      { id:"B", name:"The Maker", product:"Magnet Maze", steps:["Draw a **maze** on card.","Put a **paper-clip walker** on top; move it with a magnet **under** the card.","Test: does it still work through **thicker card**? Record when it stops."], flying:"Predict how many layers of card the magnet can work through, then test it." },
      { id:"C", name:"The Storyteller", product:"Teach-back", steps:["Plan how to explain **poles** to a younger student: attract and repel.","Use **two magnets** and a drawing.","Say a **3-sentence explanation** to a partner and ask them to repeat it."], flying:"Explain why the force still works through your hand or a table." }
    ],
    supportedShort:"a printed prediction chart; test the objects in pairs; sentence starters (“I predict… because…”).",
    lens:{
      pillar:"mohio", title:"Held together",
      look:"Look again at the magnets: you can't see the force, but you can see what it does.",
      ref:"Colossians 1:17",
      paraphrase:"Christ was before everything, and in him everything holds together.",
      talk:[
        { q:"A force you can't see still does work. What other things hold the world together that we can't see?", listen:"Gravity, love, trust, God's care." },
        { q:"What does it say about God that He holds everything together?", listen:"He is powerful, faithful, and cares for all of creation." }
      ],
      live:"In your Field Journal, finish: **“Something I can't see but I know is real is…”**"
    },
    clue:{ prompt:"How many poles does a magnet have?", answer:2, explain:"North and south = 2 poles. Knot Clue 3 is saved for Friday!" },
    next:"Thursday — Old Yu: inventors' eyes",
    rubric:[
      { c:"Poles & forces", code:"SC-MF",
        d:["Says magnets stick to things.","“It sticks.”"],
        a:["Names the poles and says like poles repel and opposite poles attract.","“N and S attract; N and N push apart.”"],
        f:["Explains that magnetic force works without touching and weakens with distance.","“The magnet pulled the clip across the gap, and it was weaker when it was farther away.”"],
        i:["I can say what a magnet does.","I can explain attract and repel with poles.","I can explain that magnetic force acts without touching and gets weaker with distance."] },
      { c:"Predict & test", code:"SC-P",
        d:["Tests with help.","Tests one object."],
        a:["Predicts, tests and records.","“I predicted the foil would stick, but it didn't.”"],
        f:["Explains an unexpected result and improves the test.","“Foil is a metal but not magnetic, so I changed my rule.”"],
        i:["I can test with help.","I can predict, test and record.","I can explain an unexpected result."] },
      { c:"Sorting materials", code:"SC-MF",
        d:["Sorts some objects.","Puts the paper clip in the right box."],
        a:["Sorts into magnetic and non-magnetic using tests.","“Iron and steel are magnetic; plastic and wood are not.”"],
        f:["Explains that not all metals are magnetic.","“Aluminium and copper are metals but aren't attracted by a magnet.”"],
        i:["I can sort some objects.","I can sort objects using tests.","I can explain that not all metals are magnetic."] }
    ],
    plan:{
      prior:"Students have played with magnets. Many think all metals are magnetic. Some may confuse magnetic with electric.",
      kc:["Thinking","Managing self"],
      sequence:[
        ["0–6","Knot Note","Dr Aroha's message. **Recall Check** on Tuesday's rivers. LI/SC.","Recall, answer, share."],
        ["6–18","Survey","Non-contact forces; **Pole Pushers** (predict first); **Magnetic or Not?** (predict, then test with real magnets); lodestone.","Predict, test, discuss."],
        ["18–38","Choose Your Path","Introduce A/B/C. Roam with the rubric. Prompt: “What did you predict? What happened?”","Choose a path; investigate."],
        ["38–45","Through the Lens","Colossians 1:17: four moves.","Discuss; write a journal sentence."],
        ["45–50","Knot Clue & Exit","Knot Clue 3 (answer 2); self-assessment.","Work out the clue; self-assess."]
      ],
      diff:{
        supported:"Printed prediction chart; test objects in pairs; sentence starters.",
        esol:"Gestures and real objects; hover glossary; rehearse “attract/repel” orally with magnets in hand.",
        learning:"Hands-on tasks; short chunks; calm screen available; magnets kept on trays.",
        flying:"Flying challenge on every path; “Is every metal magnetic?”"
      },
      assess:{
        lookFor:["Uses attract and repel correctly with poles","Predicts before testing","Says not all metals are magnetic"],
        evidence:["Path products (photograph)","Observation during tests","Exit self-assessment"]
      },
      inquiry:["Who still thinks all metals are magnetic?","Who made a prediction and changed it?","Which students need more hands-on time?"]
    },
    slides:[
      { type:"transmission", phase:"transmission", fs:"story", guide:"aroha", meta:"A lab bench · humming",
        msg:"Kia ora, team! I'm Dr Aroha Wilson, a physicist from Aotearoa. Knot III isn't here yet, but the **box itself is strange**: a tiny piece of dark stone sits in its lid, and when I held a paper clip near it, it jumped. **Don't tell me. Show me, then test it.**",
        notes:[["SAY","Read the message aloud."],["NOTE","🟡 Dr Aroha is fictional."],["NOTE","The box with the stone is story; the force is real."]] },
      { type:"glyphcheck", phase:"transmission", fs:null, kicker:"Recall Check · yesterday's rivers", title:"What do you remember?",
        qs:[ { q:"Which river is longer, the Yellow or the Yangtze?", a:"The Yangtze (about 6,397 km to 5,464 km)." }, { q:"Why is the Yellow River yellow?", a:"It picks up loess, fine yellow silt, crossing the Loess Plateau." }, { q:"How many courses does the Yellow River have?", a:"Three: upper, middle, lower." } ],
        notes:[["ASK","Read each question; take a few answers; then click to flip."]] },
      lisc(),
      { type:"content", phase:"excavate", fs:"real", kicker:"Forces without touching", title:"Non-contact forces",
        body:"Most forces need touching: **push**, **pull**, **friction**. But some forces work **without touching**. **Magnetism** and **gravity** are **non-contact forces**.\n\nA magnet has two **poles**: **north (N)** and **south (S)**. A magnet attracts some metals, like **iron**.",
        notes:[["SAY","Read the slide. Hold up a magnet and a paper clip: “Watch. I'm not touching it.”"],["ASK","“What other non-contact force have we met?” (gravity)"],["NOTE","Source: Ministry of Education, Science in Year 5 (parent guide, under review)."]] },
      { type:"interactive", phase:"excavate", fs:"real", kicker:"Predict first!", title:"Pole Pushers", ix:"polepush",
        notes:[["ASK","Before each go: “Will they attract or repel?” ⏳ Everyone predicts with thumbs."],["CLICK","Drag the right magnet toward the left and let go. Press ‘Flip’ to change the pole."],["SAY","“Opposite poles attract, like poles repel.”"],["NOTE","Check with two real magnets while the class watches."]] },
      { type:"interactive", phase:"excavate", fs:"real", kicker:"Predict, then test", title:"Magnetic or Not?", ix:"magneticornot",
        notes:[["ASK","“Is every metal magnetic?” Take predictions."],["CLICK","Drag each card; then test the real object with a magnet."],["SAY","“Magnets attract iron and steel. Aluminium and copper are metals but are not attracted.”"],["SAFETY","Magnets away from devices and cards."]] },
      { type:"content", phase:"excavate", fs:"real", kicker:"Magnets in nature", title:"Lodestone: a natural magnet",
        body:"A kind of rock called **lodestone** is naturally magnetic. People noticed that a piece of lodestone allowed to turn freely would **point in a steady direction**. In **Week 2** we use a magnet to build a **compass**, a tool China is famous for.",
        notes:[["SAY","Read the slide."],["NOTE","Source: IEEE Spectrum, History lesson: the magnetic compass."],["NOTE","Don't state dates or inventors yet; Week 2 covers that with sources."]] },
      { type:"safety", phase:"excavate", fs:null, title:"Magnet rules", items:[ { icon:"📱", t:"Keep devices away", d:"Magnets can harm phones, tablets, watches and bank cards." }, { icon:"🖐️", t:"Mind your fingers", d:"Strong magnets can pinch if they snap together." }, { icon:"🧲", t:"Treat them gently", d:"Don't drop or hit magnets: they can crack and lose their strength." } ],
        notes:[["SAFETY","Say these before any hands-on work."]] },
      paths(),
      lens([["ASK","“A force you can't see still does work. What other things hold the world together that we can't see?” ⏳"]]),
      decode("2 (north and south)"), exit()
    ]
  };

  /* ======================= THURSDAY · TECHNOLOGY ======================= */
  const thu = {
    id:"w01-thu", week:1, day:"thu", subject:"technology", duration:50,
    title:"Inventors' Eyes: Materials and the Design Cycle", guide:"yu",
    codes:["TE-TP","TE-TK","TE-NT"],
    coverage:"Technology (NZC 2007, Level 3): technological practice (design cycle), technological knowledge (materials), nature of technology (technology and society).",
    li:"We are learning how inventors choose materials for a job and how the design cycle helps them improve their ideas.",
    sc:["I can name materials early Chinese makers used (bamboo, bronze, silk, paper).","I can test a material fairly.","I can use the design cycle: brief, plan, make, test, improve."],
    vocab:[
      { w:"material", def:"what something is made of, like paper, bamboo or bronze" },
      { w:"design cycle", def:"the steps makers repeat to improve something: brief, plan, make, test, improve" },
      { w:"brief", def:"a short description of what a design must do and who it is for" },
      { w:"specification", def:"a measurable requirement the design must meet" },
      { w:"fair test", def:"a test where you change one thing at a time and keep everything else the same" },
      { w:"bamboo", def:"a tall, strong grass with hollow stems, used in China for building, paper and tools" },
      { w:"bronze", def:"a hard metal made by mixing copper and tin" },
      { w:"invention", def:"a new tool or way of doing something" }
    ],
    prep:{ min:5, items:["A4 paper (lots), 6 books or blocks, coins (about 50)","Optional: a paper roll of masking tape"] },
    safety:["Scissors: carry blades down, pass handle first.","Tidy-up routine for paper offcuts."],
    care:["The Four Great Inventions are celebrated in Chinese culture. Teach them as inventions of people, with respect and without suggesting other peoples invented nothing."],
    hononga:"**Kiwi ingenuity:** Aotearoa is known for inventors who solve problems with whatever is at hand, from the jet boat to the electric fence. How is that the same as what we see in China's makers?",
    paths:[
      { id:"A", name:"The Recorder", product:"Test Report", steps:["Make a **table** of your paper beam tests: **shape · coins held**.","Write **one conclusion**: which shape was strongest, and why?","Say **one thing you would change** for next time."], flying:"Why might the same paper behave so differently when you fold or roll it?" },
      { id:"B", name:"The Maker", product:"Strongest Paper Bridge", steps:["Read the **brief**: a paper bridge across a **15 cm gap** that holds the most coins.","**Sketch** your design with labels, then **build** it.","**Test** with coins and **improve** once."], flying:"Hold the weight of at least 30 coins using only one sheet of A4." },
      { id:"C", name:"The Storyteller", product:"Pitch: “My invention helps travellers”", steps:["Think of a **traveller on a long road** and one problem they have.","Sketch an **invention** and say which **material** you'd use and why.","**Pitch** it in 1 minute to a partner."], flying:"Which of your invention's materials would be hard to get far from home?" }
    ],
    supportedShort:"a printed results table; sentence starters; test in pairs with clear jobs (builder, coin counter, recorder).",
    lens:{
      pillar:"manaaki", title:"Gifts for making",
      look:"Look again at the paper beams: the same paper becomes much stronger just by changing its shape.",
      ref:"Exodus 31:1–5",
      paraphrase:"God chose Bezalel and filled him with God's Spirit, with skill, ability and knowledge to design and make things in gold, silver, bronze, stone and wood.",
      talk:[
        { q:"What does it mean to see a gift for making as a gift from God?", listen:"Skills are given to us to use and share, not only to show off." },
        { q:"How could your gift for making help other people?", listen:"Fix things, build useful things, teach others." }
      ],
      live:"In your Field Journal, finish: **“Something I'm good at making or fixing is…”**"
    },
    clue:{ prompt:"How many Great Inventions of ancient China are on the traditional list? (paper, printing, the compass and gunpowder)", answer:4, explain:"Paper, printing, the compass and gunpowder = 4. Knot Clue 4 is saved for Friday!" },
    next:"Friday — Wen Hui: the four treasures",
    rubric:[
      { c:"Fair test", code:"TE-TP",
        d:["Tests one thing.","Folds a sheet and adds coins."],
        a:["Keeps things the same and changes one thing.","“Same paper, same gap; only the shape changed.”"],
        f:["Explains why fair testing matters and improves the test.","“Using different paper would make it unfair, so we all used A4 copy paper.”"],
        i:["I can test one thing.","I can do a fair test, changing one thing.","I can explain why fair testing matters."] },
      { c:"Design cycle", code:"TE-TP",
        d:["Has an idea.","Draws a bridge."],
        a:["Uses brief, plan, make, test, improve.","“We sketched, built, tested at 12 coins, and improved the folds.”"],
        f:["Justifies design changes with test results.","“We added a fold because the flat one sagged at 3 coins.”"],
        i:["I can have an idea.","I can use the design cycle.","I can justify changes with test results."] },
      { c:"Materials", code:"TE-TK",
        d:["Names one material.","“Paper.”"],
        a:["Names materials and says what they are good for.","“Bamboo is strong and hollow; bronze is hard.”"],
        f:["Chooses a material for a job and explains why.","“I'd use bamboo for a bridge because it's strong and light.”"],
        i:["I can name a material.","I can say what materials are good for.","I can choose and explain a material for a job."] }
    ],
    plan:{
      prior:"Students have built things in earlier years. Few know the term “design cycle” or “fair test”. Many assume bigger always means stronger.",
      kc:["Thinking","Participating & contributing"],
      sequence:[
        ["0–6","Knot Note","Old Yu's message. **Recall Check** on Wednesday's magnets. LI/SC.","Recall, answer, share."],
        ["6–18","Survey","Materials of ancient China; the design cycle; the **Paper Beam** test with real paper and coins; the Four Great Inventions.","Predict, test, record."],
        ["18–38","Choose Your Path","Introduce A/B/C. Roam with the rubric. Prompt: “What did you change, and why?”","Choose a path; test and improve."],
        ["38–45","Through the Lens","Exodus 31:1–5: four moves.","Discuss; write a journal sentence."],
        ["45–50","Knot Clue & Exit","Knot Clue 4 (answer 4); self-assessment.","Work out the clue; self-assess."]
      ],
      diff:{
        supported:"Printed results table; test in pairs with jobs; sentence starters.",
        esol:"Gestures, real objects; hover glossary; rehearse “flat, folded, rolled”.",
        learning:"Hands-on; short chunks; clear roles; calm screen available.",
        flying:"Flying challenge on every path; “Why does shape change strength?”"
      },
      assess:{
        lookFor:["Changes only one thing at a time","Uses all five steps of the design cycle","Says why a material suits a job"],
        evidence:["Test tables and photographs","Observation during tests","Exit self-assessment"]
      },
      inquiry:["Which groups changed more than one thing?","Which students need support with recording?","Who could lead the Paper Beam test next time?"]
    },
    slides:[
      { type:"transmission", phase:"transmission", fs:"story", guide:"yu", meta:"A workshop · sawdust in the air",
        msg:"Morning, team. Old Yu. I've built boats and bridges for fifty years, and I can tell you one thing: **a good maker fixes the second try, not the first**. This knot is tied with string I don't recognise. **What is it made of, and how would you test it?**",
        notes:[["SAY","Read the message aloud (gruff, kind)."],["NOTE","🟡 Old Yu is fictional."]] },
      { type:"glyphcheck", phase:"transmission", fs:null, kicker:"Recall Check · yesterday's magnets", title:"What do you remember?",
        qs:[ { q:"What do we call the two ends of a magnet?", a:"Poles: north and south." }, { q:"What happens when two like poles meet?", a:"They repel (push apart)." }, { q:"Are all metals magnetic?", a:"No: iron and steel are; aluminium and copper aren't." } ],
        notes:[["ASK","Read each question; take a few answers; then click to flip."]] },
      lisc(),
      { type:"cards", phase:"excavate", fs:"real", kicker:"Materials of early Chinese makers", title:"What did they use?", h:"560px",
        cards:[ { icon:"🎋", t:"Bamboo", d:"A strong, light, hollow grass. Used for building, tools and writing strips.", foot:"Plant" }, { icon:"🔔", t:"Bronze", d:"Copper mixed with tin. Used by Shang craftspeople for ritual vessels and tools.", foot:"Metal" }, { icon:"🧵", t:"Silk", d:"A fine, strong thread made by silkworms (we meet it again in Week 6).", foot:"Fibre" }, { icon:"📄", t:"Paper", d:"Made from plant fibres pressed flat. (Week 6: we make some!)", foot:"Plant fibre" } ],
        notes:[["SAY","“Early makers chose materials for what they were good at.”"],["ASK","“Which would you choose for a bridge? A bell? A scroll? Why?”"],["NOTE","Bronze and the Shang: Week 2. Silk and paper: Week 6."]] },
      { type:"content", phase:"excavate", fs:"real", kicker:"How inventors improve", title:"The design cycle",
        body:"Good makers don't get it right the first time. They go round a cycle:\n\n**Brief** → **Plan** → **Make** → **Test** → **Improve**\n\nThen they go round again.",
        notes:[["SAY","Read the slide. “A good maker fixes the second try, not the first.”"],["ASK","“Which step do people skip? Why is it a mistake?”"],["LISTEN","Test; improve."]] },
      { type:"brief", phase:"excavate", fs:null, title:"Design brief: the Paper Beam",
        stakeholder:"A traveller who needs to cross a small gap on the road", need:"A way to hold weight across a gap using only one sheet of A4 paper",
        specs:["Spans a **15 cm gap** between two books","Made from **one A4 sheet**, no tape","Holds as many **coins** as possible"],
        notes:[["SAY","Read the brief. “What would you change about a flat sheet to make it stronger?”"],["NOTE","Let students predict, then test."]] },
      { type:"interactive", phase:"excavate", fs:"real", kicker:"Fair test", title:"The Paper Beam test", ix:"paperbeam",
        notes:[["SAY","“Same paper, same gap. One change at a time: flat, folded, rolled.”"],["CLICK","Test each beam in real life; add one coin at a time; record the number it held with the + / − buttons."],["ASK","“Which held the most? Why do you think that is?” ⏳"],["LISTEN","Folds and tubes spread the load; a flat sheet bends."],["NOTE","The pictures on screen are a guide only. The real results are what count."]] },
      { type:"content", phase:"excavate", fs:"real", kicker:"Famous inventions", title:"The Four Great Inventions",
        body:"People often name four great inventions from ancient China: **papermaking**, **printing**, the **compass** and **gunpowder**.\n\nThis term we **build a compass** (Week 2) and **make paper** (Week 6). We won't make gunpowder.",
        notes:[["SAY","Read the slide. “They are celebrated in Chinese culture for how much they changed the world.”"],["NOTE","Sources: China Daily (news) and Wikipedia (starting point). 🔎 add Britannica or a museum before ERO."],["SAFETY","No fire and no gunpowder. We only study it."]] },
      paths(),
      lens([["ASK","“What does it mean to see a gift for making as a gift from God?” ⏳"]]),
      decode("4 (paper, printing, compass, gunpowder)"), exit()
    ]
  };

  /* ======================= FRIDAY · ART ======================= */
  const fri = {
    id:"w01-fri", week:1, day:"fri", subject:"art", duration:50,
    title:"Four Treasures: Brush, Ink, Paper, Inkstone", guide:"wenhui",
    codes:["VA-UC","VA-PK","VA-DI","VA-CI"],
    coverage:"Visual Arts (NZC 2007, Level 3): understanding the arts in context; practical knowledge (ink, brush control); developing ideas.",
    li:"We are learning to control a brush with ink: pressure, line and wash.",
    sc:["I can load a brush correctly.","I can make thick and thin lines.","I can describe how an ink painting is made."],
    vocab:[
      { w:"brush", def:"a tool with soft hairs for painting and writing" },
      { w:"ink", def:"a dark liquid used for writing and painting" },
      { w:"inkstone", def:"a smooth stone dish used to grind and hold ink" },
      { w:"four treasures", def:"in a Chinese scholar's study: the brush, ink, paper and inkstone" },
      { w:"wash", def:"a thin, watery layer of ink or paint" },
      { w:"pressure", def:"how hard you press the brush on the paper" },
      { w:"taper", def:"to get narrower toward a point, like the tail of a brush stroke" },
      { w:"gallery", def:"a place where art is shown" }
    ],
    prep:{ min:10, items:["Round brushes (a school brush will do)","Black ink or black paint (not permanent)","Newsprint or cheap paper","Water pots, paper towel, old shirts or aprons"] },
    safety:["Cover desks; black ink stains.","Wash brushes in the sink; carry water pots with two hands."],
    care:["Ink painting is a living tradition. Describe it respectfully, and don't use sacred imagery as decoration."],
    hononga:"**Our own marks:** Māori art and Pākehā art in Aotearoa use brush and line too (see the Toi Māori app). What do strong lines teach us across cultures?",
    paths:[
      { id:"A", name:"The Recorder", product:"See · Think · Wonder", steps:["Look at a **museum ink painting** (on screen).","Write what you **see**, what you **think**, and what you **wonder**.","Use at least **three art words** (line, pressure, wash, mist, brush)."], flying:"How does the artist show distance with only black ink?" },
      { id:"B", name:"The Maker", product:"Three-mountain wash", steps:["Do **brush warm-ups**: thick, thin, long, dot.","Paint **three mountains**: pale far, mid, dark near.","Leave **white paper** as mist between them."], flying:"Add a tiny bridge or a bird using only two strokes." },
      { id:"C", name:"The Storyteller", product:"Gallery guide", steps:["Choose **one of your strokes** or paintings.","Write **three sentences** explaining how you made it (pressure, ink, speed).","Present it to a partner like a **gallery guide**."], flying:"Describe a stroke you'd like to try next, and what you'd change." }
    ],
    supportedShort:"a stroke chart to copy; sentence starters; teacher-loaded brushes; laminated word bank.",
    lens:{
      pillar:"manaaki", title:"Skill to share",
      look:"Look again at your strokes: practice made them steadier, and each one is different.",
      ref:"Exodus 35:30–35",
      paraphrase:"God filled Bezalel and Oholiab with skill to do every kind of craftsmanship, and he gave them the ability to teach others.",
      talk:[
        { q:"Why does God give skills to some people and not to others?", listen:"So that we need each other, and share what we've been given." },
        { q:"How could you share a skill you are learning?", listen:"Teach someone; show them; make something for another person." }
      ],
      live:"In your Field Journal, finish: **“A skill I could teach someone is…”**"
    },
    clue:{ prompt:"Add this week's four clues, then set the total on the abacus: 554 + 3 + 2 + 4. What number opens the lock?", answer:563, explain:"554 + 3 + 2 + 4 = 563." },
    next:"Next week — Knot II: Bone and Bronze",
    rubric:[
      { c:"Brush control", code:"VA-PK",
        d:["Loads a brush with help.","Makes one line."],
        a:["Loads correctly and makes thick and thin lines.","“I pressed harder for thick, lifted for thin.”"],
        f:["Controls a stroke from start to tapered end.","“The stroke starts firm, swells in the middle and tapers to a tail.”"],
        i:["I can load a brush with help.","I can make thick and thin lines.","I can control a stroke from start to tapered end."] },
      { c:"Ink wash", code:"VA-PK · VA-DI",
        d:["Makes a dark shape.","One mountain."],
        a:["Uses pale to dark layers to show distance.","“The far mountains are pale; the near ones are dark.”"],
        f:["Uses white space and layers for mist and depth.","“I left white paper between layers so it looks misty.”"],
        i:["I can make a shape with ink.","I can use layers to show distance.","I can use white space for mist and depth."] },
      { c:"Describing & reflecting", code:"VA-UC · VA-CI",
        d:["Says what they like.","“I like it.”"],
        a:["Uses art words to describe how it was made.","“I used pressure to make a thick line.”"],
        f:["Gives reasons and suggests improvements.","“Next time I'd use less water so the edges stay sharp.”"],
        i:["I can say what I like.","I can describe how I made it.","I can say how to improve it."] }
    ],
    plan:{
      prior:"Students have used paint and pens. Few have used a round brush with ink or learned that the tool matters. Some will find ink messy; set clear routines.",
      kc:["Managing self","Using language, symbols & texts"],
      sequence:[
        ["0–6","Knot Note","Wen Hui's message. Quick recall of the week. LI/SC.","Recall, answer, share."],
        ["6–18","Survey","The **four treasures**; **Stroke Lab** (pressure changes a line); **Mountain Mist** (layered wash).","Watch, predict, try."],
        ["18–38","Choose Your Path","Introduce A/B/C (22 minutes). Roam with the rubric. Prompt: “One stroke, then breathe.”","Choose a path; paint."],
        ["38–45","Through the Lens","Exodus 35:30–35: **five-minute gallery reflection**, then four moves.","Walk the gallery; discuss; journal."],
        ["45–50","Abacus Lock & Smuggler","**Abacus Lock I** (563). The Smuggler's note.","Add the clues; set the abacus."]
      ],
      diff:{
        supported:"Stroke chart to copy; sentence starters; teacher-loaded brushes; word bank.",
        esol:"Demonstrate every step; hover glossary; art word bank with pictures.",
        learning:"Short steps; calm routine; large brushes; frequent resets of the desk.",
        flying:"Flying challenge on every path; “Show distance using only black ink.”"
      },
      assess:{
        lookFor:["Thick and thin lines","Pale to dark layers for distance","Uses art words to describe their work"],
        evidence:["Photographs of paintings","Gallery reflections","Abacus Lock completed"]
      },
      inquiry:["Which students need fatter brushes?","Which were hesitant to commit a stroke?","Who could lead the Week 2 calligraphy demo?"]
    },
    slides:[
      { type:"transmission", phase:"transmission", fs:"story", guide:"wenhui", meta:"A quiet studio · the smell of ink",
        msg:"Welcome. I'm Wen Hui. I've painted bamboo for forty years, and I'm still learning. In the old study there were four treasures: **brush, ink, paper and inkstone**. Today we use three of them. **One stroke, then breathe.**",
        notes:[["SAY","Read the message calmly. “One stroke, then breathe.”"],["NOTE","🟡 Wen Hui is fictional."]] },
      lisc(),
      { type:"content", phase:"excavate", fs:"real", kicker:"The scholar's desk", title:"The four treasures",
        body:"In the Chinese scholar's study, the four essential tools were the **brush**, the **ink**, the **paper** and the **inkstone**, called the **Four Treasures of the Study**.\n\nThe brush carries the ink; the paper absorbs it; the inkstone is where the ink stick is ground with water.",
        notes:[["SAY","Read the slide."],["ASK","“Which treasure would you miss most? Why?”"],["NOTE","Sources: Smithsonian Asia Archive; Virginia Museum of Fine Arts; University of Oxford (Cabinet)."],["NOTE","We use school brushes, black ink or paint and newsprint. We don't have inkstones; the lesson uses a water pot and a dish."]] },
      { type:"interactive", phase:"excavate", fs:"real", kicker:"Pressure makes the line", title:"Stroke Lab", ix:"strokelab",
        notes:[["CLICK","Choose Light, Medium or Heavy. Draw on the paper with the mouse or a stylus."],["SAY","“A stroke starts firm, swells and tapers: one stroke, then breathe.”"],["ASK","“How would you make a thick line? A thin line?”"],["NOTE","Demonstrate with a real brush before students start."]] },
      { type:"interactive", phase:"excavate", fs:"real", kicker:"Pale far, dark near", title:"Mountain Mist", ix:"mountainmist",
        notes:[["CLICK","Press → to add each layer of mountains."],["SAY","“Ink painters show distance with pale far mountains and darker near ones, and they leave white paper for mist.”"],["ASK","“Why leave white paper?” ⏳"],["LISTEN","It shows mist; the empty space makes the mountains look far apart."]] },
      { type:"safety", phase:"excavate", fs:null, title:"Ink-room rules", items:[ { icon:"👕", t:"Cover up", d:"Old shirts or aprons. Black ink stains." }, { icon:"💧", t:"Water pots", d:"Carry with two hands; wash brushes in the sink." }, { icon:"🎨", t:"One stroke, then breathe", d:"Don't rush. Commit to each stroke." } ],
        notes:[["SAFETY","Say these before any painting."]] },
      { type:"paths", phase:"paths", fs:null, minutes:22, notes:[["SAY","“Three paths, same learning.”"],["CLICK","Start the 22-minute timer."],["ASK","While roaming: “What did you change to make that line thinner?”"],["SAFETY","Ink-room rules."]] },
      { type:"lens", phase:"lens", fs:null, notes:[["CLICK","Reveal each move. This is a 5-minute gallery reflection first: students walk the room and look at each other's work."],["SAY","Read Exodus 35:30–35."],["ASK","“Why does God give skills to some people and not to others?”"]] },
      { type:"abacus", phase:"decode", fs:"story", instruction:"Add the **four Knot Clues**. Then set the total on the abacus: **two beads above the bar are worth 5 each; five beads below are worth 1 each.** Use the fewest beads, and carry to the next rod when you reach 10.",
        notes:[["SAY","“It's time. Four Knot Clues this week. Add them up, then set the total on the abacus.”"],["CLICK","Tap each ‘?’ tile (already shown if solved this week). 554 + 3 + 2 + 4 = 563."],["SAY","“A Chinese abacus is called a suanpan. It has two beads above the bar, worth five each, and five beads below, worth one each.”"],["NOTE","Sources: Smithsonian National Museum of American History and Computer History Museum describe the suanpan. The app uses the real 2:5 layout."],["NOTE","563: hundreds rod = one top bead (5); tens rod = one top bead and one bottom bead (6); ones rod = three bottom beads (3)."]] },
      { type:"intercept", phase:"decode", fs:"story", msg:"Name your price for the thread.", ask:"Who do you think sent the box? Why would someone want the thread for himself?",
        notes:[["SAY","Read it in a low, confident voice. 🟡 The Smuggler is fictional."],["ASK","Take a few answers; don't resolve it. This mystery runs all term."],["LISTEN","Someone greedy, someone hurt, someone who wants power… or someone who has lost something."]] },
      exit()
    ]
  };

  BM.WEEKS[1] = {
    n:1,
    story:"The parcel arrives at the museum: a lacquer box, a spool of silk thread with ten knots, and a faded cloth map. Knot I is tied beside the first station: a muddy river. This week the historians ask how we know about a world this old, the geographers follow the Yellow and Yangtze, the scientists meet an invisible force, the inventors test paper, and the artists pick up a brush.",
    hononga:"Where our families come from (Mon) · why Ashburton is where it is: the river crossing and the 1858 ferry (Tue) · magnets at home (Wed) · Kiwi ingenuity (Thu) · the marks we make: Toi Māori (Fri).",
    seal:{
      answer:563,
      instruction:"Add the four **Knot Clues**. Then set the total on the **abacus**: the two beads above the bar are worth **5** each and the five beads below are worth **1** each. Use the fewest beads.",
      reveal:"🟡 **Knot I loosens!** The thread glows along the map, from the first station toward the next. One down, nine to go. Next week: *Bone and Bronze*."
    },
    lessons:[mon, tue, wed, thu, fri]
  };
})(window.BM);
