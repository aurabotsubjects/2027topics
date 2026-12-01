/* WEEK 4 — KNOT IV · THE HONEST SCALE (Han, rules and laws, levers, steelyard build, bamboo painting) */
(function(BM){
  "use strict";
  const K = BM.kit, R = K.R;

  const mon = K.lesson({
    week:4, day:"mon", subject:"history", guide:"meilin",
    title:"Paper and Iron: The Han Dynasty",
    codes:["SS-H","SS-P","EN"],
    coverage:"Y5 History: dynasties; inventions and their effects; how governments organised people (🔎 confirm wording on Tāhūrangi).",
    li:"We are learning what made the Han dynasty last, and how paper changed writing.",
    sc:["I can say when the Han ruled and name two of its inventions.","I can explain how paper helped a government.","I can use a date to work out how long ago something happened."],
    vocab:[
      { w:"Han", say:"hahn", def:"the dynasty that ruled China from 202 BCE to 220 CE; many Chinese people still call themselves 'Han'" },
      { w:"census", def:"a count of all the people in a country" },
      { w:"tax", def:"money or goods people give to the government" },
      { w:"official", def:"a person with a government job" },
      { w:"Cai Lun", say:"tsai LWUN", def:"a Han court official said to have reported a way of making paper in 105 CE" },
      { w:"paper", def:"a thin sheet made from plant fibres pressed flat and dried" },
      { w:"invention", def:"something new that someone designs or makes" },
      { w:"iron", def:"a strong metal; iron tools were cheaper and tougher than bronze ones" },
      { w:"dynasty", def:"a line of rulers from one family" },
      { w:"CE / BCE", def:"CE means 'common era' (years counted up from year 1); BCE means 'before common era' (years counted down to year 1)" }
    ],
    prep:{ min:5, items:["Optional: a sheet of handmade or recycled paper to pass round","Field Journals ready"] },
    care:["The date range: some sources say 206 BCE and some 202 BCE for the start of the Han. We use 202 BCE and say 'dates vary'.","Cai Lun is 'reported' to have made paper in 105 CE; older paper fragments have been found. Don't say he 'invented' it as a flat fact."],
    hononga:"**Paper and the Treaty.** The Treaty of Waitangi was written on paper. A written agreement can be kept, checked and read again. What written record does your family or church keep?",
    prior:"Last week: Qin standards. Students may know 'Han' only as a name. The BCE/CE jump is tricky for some, so use a number line.",
    guideMsg:{ who:"Dr Mei-Lin", meta:"The museum · the fourth knot", msg:"Welcome back, team. Knot IV is tied to a **sheet of rough paper**. It's lighter than bamboo and cheaper than silk. **How could a thin sheet change a whole empire?**" },
    recall:{ kicker:"Recall Check · last week's Knot III", qs:[ { q:"What number opened the Abacus Lock for Knot III?", a:"42." }, { q:"Name two things the Qin standardised.", a:"Weights, measures, coins, writing." }, { q:"How does a seismoscope show direction?", a:"The ball drops from the dragon on the side facing the shake (as far as we know)." } ] },
    survey:"The Han timeline (202 BCE–220 CE); iron tools; paper in 105 CE; **Han Workshop** match-up; how a government counted people and land; the BCE/CE number line.",
    prompt:"“How did this invention make life easier, and for whom?”",
    mid:[
      K.content("202 BCE – 220 CE","The long Han dynasty",
        "After the Qin fell, the **Han** dynasty ruled for about **four hundred years**, from **202 BCE to 220 CE** (some sources say 206 BCE).\n\nThe Han kept many Qin ideas, such as one writing and one set of measures, but ruled with fewer harsh punishments. Han officials ran a **census** and a **land register** so the government knew who lived where and what they owned.",
        [["SAY","Read the slide."],["ASK","“Why does a government want to count its people?” ⏳"],["LISTEN","Tax, army, food supplies, help in famine."],["NOTE","Sources: Britannica (Han dynasty; census and land register); National Geographic. Dates vary: say so."]],
        { visual:{ map:{ theme:"paper", labels:true, road:false, places:["xian","luoyang","chengdu"] }, size:760 } }),
      K.ix("Han Workshop","Han Workshop","matcher",
        [["SAY","“Match each Han invention or tool to what it did.”"],["CLICK","Click one on the left, then its match on the right."],["ASK","“Which would you want most if you were a farmer? An official?” ⏳"],["NOTE","Sources: Britannica (paper, iron); EBSCO (iron tools); IEEE Spectrum (compass); Britannica (Zhang Heng)."]],
        { pairs:[
          { l:"Paper", lic:"📜", r:"Light, cheap writing material", why:"Paper was easier to carry and cheaper than silk or bamboo." },
          { l:"Iron plough", lic:"⚒️", r:"Tougher, cheaper farm tool", why:"Iron tools helped farmers work more land." },
          { l:"Lodestone spoon", lic:"🧭", r:"Pointed south: an early compass", why:"We saw this on Knot II's Wednesday." },
          { l:"Seismoscope", lic:"🐉", r:"Showed an earthquake had happened", why:"We met Zhang Heng's jar last week." }
        ], tip:"Click an item on the left, then its match on the right.", done:"**All matched!** Han workshops and farms made a lot of new things." }),
      K.content("105 CE","Cai Lun and paper",
        "Han records say that in **105 CE**, a court official named **Cai Lun** reported a way of making paper from **bark, rags and old fishing nets**. Archaeologists have found **older paper fragments** too, so paper-making may have started earlier.\n\nPaper was **lighter than bamboo** and **cheaper than silk**, so more people could write and read.",
        [["SAY","Read the slide."],["ASK","“Who would paper help most: officials, merchants or farmers?” ⏳"],["LISTEN","All of them; officials first."],["NOTE","Sources: Britannica (Cai Lun, 105 CE) (S12); older fragments (S13). 🔎 add a museum link (e.g. British Library or Met) before ERO."]]),
      K.content("Time travel","BCE and CE on a number line",
        "Years **before year 1** count **down**: 202 BCE comes before 105 BCE. Years **after year 1** count **up**: 105 CE comes before 220 CE.\n\nTo find how long between a BCE and a CE date, **add** them. Between 202 BCE and 220 CE is about **422 years**.\n\nTo find the gap between two CE years, **subtract**: 132 CE − 105 CE = **27 years**.",
        [["SAY","Draw the number line on the board."],["ASK","“How many years between Cai Lun's paper (105 CE) and Zhang Heng's seismoscope (132 CE)?” ⏳"],["LISTEN","27 years. That's Knot Clue 1."]]),
      K.disc("If you could keep one Han invention, which one and why?","Give a reason about how it helps people.",[["LISTEN","Any reasoned answer is fine."]])
    ],
    paths:[
      { id:"A", name:"The Recorder", product:"Han inventions timeline", steps:["Draw a **number line** from 202 BCE to 220 CE.","Add **four Han inventions** with dates.","Write **one sentence** about the biggest change."], flying:"Explain how to work out the number of years between a BCE date and a CE date." },
      { id:"B", name:"The Maker", product:"Make a sheet of recycled paper", steps:["Tear scrap paper into tiny bits and soak.","Blend or squash into pulp, spread on a flat tray.","Press with a sponge and leave to dry."], flying:"Explain what the steps have in common with Cai Lun's method." },
      { id:"C", name:"The Storyteller", product:"Newspaper report 🟡", steps:["Write a **news report** from a Han town: 'New paper arrives'.","Include a **headline**, **two facts**, and **one quote from a pretend official**.","Mark what is true and what is story."], flying:"Add a letter from a worried silk-seller. How does he feel?" }
    ],
    supportedShort:"A pre-drawn number line; fact cards to place; a sentence frame for the news report.",
    flyingQ:"How could the same invention be good news for one person and bad news for another?",
    lens:{ pillar:"mohio", title:"Skill that serves",
      look:"Look again at the Han workshops: **people used skill to help many others**.",
      ref:"Exodus 31:1–5",
      paraphrase:"The Lord said, 'I have filled Bezalel with the Spirit of God, with skill and understanding and knowledge in every craft, to make beautiful things.'",
      talk:[
        { q:"Where does skill to make good things come from?", listen:"God gives gifts to people to serve others and bring Him glory." },
        { q:"How can we use our skills to help others?", listen:"Make, fix, teach, give." }
      ],
      live:"In your Field Journal, finish: **“A skill I could use to help others is…”**" },
    clue:{ prompt:"Zhang Heng's seismoscope was made in 132 CE. Cai Lun reported paper in 105 CE. How many years later is the seismoscope?", answer:27, explain:"132 − 105 = 27 years. Knot Clue 1 of 4!", working:"132 − 105" },
    next:"Tuesday — Tariq: laws and rules",
    look:["Gives the Han dates and two inventions","Explains how paper helped a government","Works out a gap between two years"],
    rubric:[
      R("Chronology","SS-H",["Names the Han.","“The Han dynasty.”"],["Gives Han dates and an invention.","“202 BCE to 220 CE; paper.”"],["Works out gaps between dates.","“132 − 105 = 27 years.”"],["I can name the Han.","I can give dates and an invention.","I can work out gaps between dates."]),
      R("Causes and effects","SS-P",["Says paper is useful.","“You can write on it.”"],["Explains how paper helped a government.","“Records could be carried and kept.”"],["Compares paper with bamboo or silk.","“Lighter than bamboo, cheaper than silk.”"],["I can say paper is useful.","I can explain how it helped a government.","I can compare it with bamboo or silk."]),
      R("Careful with facts","EN",["Says Cai Lun invented paper.","“He invented it.”"],["Says 'reported' or 'said to'.","“He is said to have made it in 105 CE.”"],["Explains why we say 'reported'.","“Older paper has been found, so he may not be first.”"],["I can state a fact.","I can use 'reported' or 'said to'.","I can explain why we use it."])
    ]
  });

  const tue = K.lesson({
    week:4, day:"tue", subject:"geography", guide:"tariq",
    title:"Rules, Laws and Who Makes Them",
    codes:["SS-G","SS-P","EN"],
    coverage:"Y5 Social Sciences: how rules and laws are made and who makes them; roles and responsibilities in communities (🔎 confirm wording on Tāhūrangi).",
    li:"We are learning why communities need rules, and who makes them in New Zealand and in Han China.",
    sc:["I can say why communities need rules.","I can sort rules into class, council and national laws.","I can explain why a fair rule treats people fairly."],
    vocab:[
      { w:"rule", def:"a guide for how people in a group should behave" },
      { w:"law", def:"a rule made by a government that everyone in the country must follow" },
      { w:"bylaw", def:"a rule made by a local council for its own area" },
      { w:"council", def:"a group elected to run a local area, such as Ashburton District Council" },
      { w:"government", def:"the people who run a country and make its laws" },
      { w:"fair", def:"treating people equally and honestly" },
      { w:"punishment", def:"something unpleasant given to a person who breaks a rule" },
      { w:"justice", def:"treating people fairly, and putting right what is wrong" },
      { w:"citizen", def:"a person who belongs to a country" },
      { w:"Legalism", def:"a Chinese school of thought that said strong laws and harsh punishments keep order (🔎 check before teaching in detail)" }
    ],
    prep:{ min:0, items:["Optional: your class rules chart to compare","Nothing else to prepare"] },
    care:["Keep the focus on how rules work for us, not on political debate. No comment on China's government today.","Describe the Qin's laws as severe and harsh, as the sources do; don't exaggerate."],
    hononga:"**Three layers of rules in Ashburton.** The class has rules; the Ashburton District Council makes bylaws (like dog rules or rubbish rules); Parliament makes national laws. Each fits the size of the community.",
    prior:"Students know class rules. They may not know who makes laws. Yesterday's recall: Han dates, paper, BCE/CE.",
    guideMsg:{ who:"Tariq", meta:"A market town · the fourth knot", msg:"Morning, team. Tariq. I'm in a busy Han market town and everyone seems to be following the same rules about **weights, taxes and walking in the right lane**. **Who decided all this, and why does it matter?**" },
    recall:{ kicker:"Recall Check · yesterday's Han", qs:[ { q:"When did the Han rule?", a:"202 BCE to 220 CE." }, { q:"Who is said to have made paper in 105 CE?", a:"Cai Lun." }, { q:"How do you find the gap from 105 CE to 132 CE?", a:"Subtract: 27 years." } ] },
    survey:"Why rules? **Rule Sorter**; who makes rules in NZ; Han and Qin rules; what makes a rule fair; **Courtroom roles**.",
    prompt:"“Is that rule fair? Who does it help?”",
    mid:[
      K.content("Why rules?","Rules help us live together",
        "Every group, from a family to a country, has **rules**. Rules help people **stay safe**, **share fairly** and **know what to expect**.\n\nIn New Zealand, rules come at three levels: **your class and school**, your **local council** (bylaws), and **Parliament** (national laws).",
        [["SAY","Read the slide."],["ASK","“What rule does our class have that helps everyone?” ⏳"],["NOTE","Source: NZ Ministry of Education / parliament.nz (levels of rules). 🔎 add a parliament.nz or govt.nz link before ERO."]]),
      K.ix("Who makes the rule?","Rule Sorter","sort",
        [["SAY","“Sort each rule into the group that would make it.”"],["CLICK","Hold up a card, class guesses, then drag it into a box."],["ASK","“What was tricky to decide?” ⏳"]],
        { bins:[ { id:"C", t:"CLASS / SCHOOL", d:"our room and school", c:"#3E7A68" }, { id:"B", t:"COUNCIL BYLAW", d:"our district", c:"#27476B" }, { id:"L", t:"NATIONAL LAW", d:"all of New Zealand", c:"#B3342B" } ],
          cards:[
            { icon:"👟", t:"Walk inside the classroom", bin:"C", why:"A **class** rule: made by teacher and class." },
            { icon:"🐕", t:"Dogs on a lead in the town reserve", bin:"B", why:"A **council bylaw**: made for one district." },
            { icon:"🚗", t:"Wear a seatbelt in a car", bin:"L", why:"A **national law**: made by Parliament." },
            { icon:"🗑️", t:"Put rubbish in the right bin", bin:"B", why:"A **council** rule about kerbside collection." },
            { icon:"🙋", t:"Put your hand up to speak", bin:"C", why:"A **class** rule." },
            { icon:"🚸", t:"Speed limit on a main road", bin:"L", why:"A **national law**, with local limits set by councils." }
          ], cardW:260, cardH:230, scale:.6, tip:"Think: who would decide this rule?", done:"**Rules fit the size of the community.** Bigger group, bigger rule-makers." }),
      K.content("Qin and Han","Rules in early China",
        "The **Qin** government used **strict laws and heavy punishments**. People said its rules were **severe and harsh**. When the Qin fell, the **Han** kept many Qin laws but made them **less harsh**.\n\nThey also used officials chosen for **skill** and writing records on paper.",
        [["SAY","Read the slide."],["ASK","“Is it fair to give very harsh punishments for small rules?” ⏳"],["LISTEN","Punishment should fit the wrong."],["NOTE","Sources: National Geographic (Qin severe); Britannica (Han). 🔎 Legalism detail only after checking a museum or Britannica source; keep it to 'severe and harsh' with students."]]),
      K.content("Fair or not?","What makes a rule fair?",
        "A **fair rule** is:\n\n- **Clear**: everyone can know it.\n- **Same for everyone**: no favourites.\n- **Reasonable**: the punishment fits the wrong.\n- **Useful**: it helps the group.",
        [["SAY","Read the slide."],["ASK","“Which of these four would you test a rule against first?” ⏳"]]),
      K.ix("Courtroom roles","Courtroom Roles","stepcards",
        [["SAY","“Who has which job in a fair hearing?”"],["CLICK","Press → to step through the roles: judge, accuser, accused, witness."],["ASK","“Why does the accused person get to speak?”"],["NOTE","A model. Keep the roles general and don't re-enact real trials."]],
        { icon:"⚖️", frames:[
          { h:"The judge", t:"Listens to **everyone**, then decides **fairly** using the law.", n:"No favourites.", icon:"👩‍⚖️" },
          { h:"The accuser", t:"Says what **went wrong** and why.", n:"Must give reasons.", icon:"☝️" },
          { h:"The accused", t:"Gets to **answer** what is said.", n:"Heard before judged.", icon:"🧍" },
          { h:"The witness", t:"Tells **what they saw**, truthfully.", n:"Not guesses.", icon:"👁️" }
        ] })
    ],
    paths:[
      { id:"A", name:"The Recorder", product:"Rule chart", steps:["Make a chart with three columns: **class, council, national**.","Add **two rules** to each.","Write **why** each rule exists."], flying:"Explain which level would make a rule about school uniforms, and why." },
      { id:"B", name:"The Maker", product:"A fair rule poster", steps:["Choose **one rule** for our class or playground.","Design a poster with **the rule, the reason, and the fair consequence**.","Check it against the four 'fair' tests."], flying:"Test your rule: who might find it unfair?" },
      { id:"C", name:"The Storyteller", product:"Mock hearing 🟡", steps:["In a group, hold a **short pretend hearing** about a **made-up** playground problem.","Give roles: judge, accuser, accused, witness.","Make sure each person is **heard before the judge decides**."], flying:"Add an appeal: a second judge. Why might that be fair?" }
    ],
    supportedShort:"A three-column chart with examples; role cards for the hearing; a checklist of the four 'fair' tests.",
    flyingQ:"Why might a rule that is fair for a village be unfair for a whole country?",
    lens:{ pillar:"manaaki", title:"Do justice, love mercy",
      look:"Look again at fair rules: **they exist to protect people**, not just to punish.",
      ref:"Micah 6:8",
      paraphrase:"The Lord has told you what is good: to act fairly, to love kindness, and to walk humbly with your God.",
      talk:[
        { q:"How can a rule be both fair and kind?", listen:"It protects people and gives second chances." },
        { q:"What does it look like to walk humbly?", listen:"Listening, not boasting, being willing to be corrected." }
      ],
      live:"In your Field Journal, finish: **“A fair and kind thing I can do is…”**" },
    clue:{ prompt:"Rules come at three levels in New Zealand: class or school, council, and national. How many levels is that?", answer:3, explain:"Three levels. Knot Clue 2 of 4!", working:"class, council, national" },
    next:"Wednesday — Dr Aroha: levers and the steelyard",
    look:["Explains why communities need rules","Sorts rules into three levels","Explains what makes a rule fair"],
    rubric:[
      R("Why rules","SS-P",["Says rules stop trouble.","“So no one fights.”"],["Gives reasons for rules.","“They keep us safe and fair.”"],["Explains a rule's purpose and cost.","“The bin rule keeps the town clean but costs us effort.”"],["I can say rules stop trouble.","I can give reasons.","I can explain a rule's purpose and cost."]),
      R("Levels of rules","SS-G",["Names a rule.","“Wear a seatbelt.”"],["Sorts rules into class, council, national.","“A seatbelt law is national.”"],["Explains why a level fits.","“Dog rules fit a council because they differ by town.”"],["I can name a rule.","I can sort rules into levels.","I can explain why a level fits."]),
      R("Fairness","EN",["Says fair means the same.","“Fair is equal.”"],["Uses the four tests.","“It's clear and the same for everyone.”"],["Tests a rule and suggests a fix.","“The punishment was too big, so I'd make it smaller.”"],["I can say what fair means.","I can use the four tests.","I can test a rule and suggest a fix."])
    ]
  });

  const wed = K.lesson({
    week:4, day:"wed", subject:"science", guide:"aroha",
    title:"Levers and the Steelyard Balance",
    codes:["SC-P","TE-TK","EN"],
    coverage:"Y5 Science: forces and simple machines; levers, balance and fair measuring (🔎 confirm wording on Tāhūrangi).",
    li:"We are learning how a lever balances, and how a steelyard weighs by sliding a weight along an arm.",
    sc:["I can name the parts of a lever.","I can predict when a lever will balance.","I can explain why honest scales matter."],
    vocab:[
      { w:"lever", def:"a stiff bar that turns on a point, used to lift or balance loads" },
      { w:"fulcrum", say:"FUL-krum", def:"the point a lever turns on; the pivot" },
      { w:"load", def:"the weight a lever lifts or balances" },
      { w:"effort", def:"the push or pull you put on a lever" },
      { w:"balance", def:"when both sides of a lever are equal so it stays level" },
      { w:"steelyard", def:"a weighing scale with a long arm and a sliding weight" },
      { w:"mass", def:"how much matter something has; measured in grams and kilograms" },
      { w:"weigh", def:"to find how heavy something is" },
      { w:"honest", def:"truthful; not cheating" },
      { w:"standard weight", def:"a weight that everyone agrees is exact, used to check other weights" }
    ],
    prep:{ min:5, items:["Optional: a ruler on a pencil with coins to show balance","Field Journals ready"] },
    care:["Be careful with Proverbs 11:1 on honest scales. We read it as a lesson about fairness, not as a rule about Chinese traders."],
    hononga:"**Weighing at the farmers' market.** At Ashburton's markets, scales must be checked by trading standards so that a kilo is a kilo. Honest scales protect customers and honest sellers.",
    prior:"Students have used balance scales. They may think a lever only works if both sides are the same length. Yesterday's recall: fair rules.",
    guideMsg:{ who:"Dr Aroha", meta:"The lab · the fourth knot", msg:"Hi, team. Dr Aroha. Knot IV is tied to a **long wooden arm with a sliding weight**. A small weight far out can balance a big weight close in. **How can a little weight match a big one?**" },
    recall:{ kicker:"Recall Check · yesterday's rules", qs:[ { q:"Name the three levels of rules.", a:"Class or school, council bylaws, national laws." }, { q:"Name two tests of a fair rule.", a:"Clear, same for everyone, reasonable, useful." }, { q:"Who makes bylaws?", a:"The local council." } ] },
    survey:"Parts of a lever; **Lever Lab**; the steelyard (Han and Rome); a balance rule; why honest scales matter.",
    prompt:"“How did you know before you tried it?”",
    mid:[
      K.content("Parts of a lever","Fulcrum, load and effort",
        "A **lever** is a bar that turns on a **fulcrum**. The **load** is on one side; the **effort** is on the other.\n\nA lever **balances** when **weight × distance** from the fulcrum is **equal on both sides**.\n\nSo **1 kg at 20 cm** balances **2 kg at 10 cm**: 1 × 20 = 2 × 10.",
        [["SAY","Read the slide."],["ASK","“What happens if the 2 kg weight moves further from the fulcrum?” ⏳"],["LISTEN","It tips down: more turning effect."],["NOTE","Sources: Ministry of Education Y5 science (forces); Science Museum Group (balances and steelyards)."]]),
      K.ix("Lever Lab","Lever Lab","leverlab",
        [["CLICK","Move the pivot and the weights. Predict first, then check."],["SAY","“Write your prediction before you test it.”"],["ASK","“How could you balance a heavy load with a light weight?” ⏳"],["LISTEN","Put the light weight far from the fulcrum."]]),
      K.content("An old scale","The steelyard",
        "A **steelyard** has a **long arm** with a **hook** for the load on the short side and a **sliding weight** on the long side. Slide the weight until the arm is level, then **read the number** on the arm.\n\nSteelyards were used in **China and Rome** from about **200 BCE**, independently of each other, and let one small weight weigh many things.",
        [["SAY","Read the slide."],["ASK","“Why is one sliding weight better than a pile of weights?” ⏳"],["LISTEN","Easier to carry; weighs a wide range."],["NOTE","Sources: Science Museum Group (steelyards); Jensen (steelyards in Rome and China from about 200 BCE). 🔎 add the museum link before ERO."]]),
      K.content("Honest scales","Why fair weighing matters",
        "If a seller's scale is false, the customer pays for more than they get. That's why **fair weights** matter: a trusted scale makes trade possible.\n\nThe Qin and Han standardised weights so that **one kilo-sized weight meant the same everywhere**.",
        [["SAY","Read the slide."],["ASK","“How would you check that a scale is honest?” ⏳"],["LISTEN","Test it with a known standard weight."]]),
      K.disc("What could happen to a town if its scales were not honest?","Think about trust, trade and fairness.",[["LISTEN","People stop trusting sellers; arguments; fewer visitors."]])
    ],
    paths:[
      { id:"A", name:"The Recorder", product:"Lever diagram with a balance rule", steps:["Draw a **lever** with fulcrum, load and effort.","Show **1 kg at 20 cm** balancing **2 kg at 10 cm**.","Write the **balance rule** in words."], flying:"Explain why the rule works using turning effect." },
      { id:"B", name:"The Maker", product:"Ruler-and-pencil balance", steps:["Balance a **ruler on a pencil**.","Add coins to each side and move them until it **balances**.","Record **three balanced cases** with distances."], flying:"Predict a fourth case, then test it." },
      { id:"C", name:"The Storyteller", product:"A market scene 🟡", steps:["With a partner, role-play a **customer** and a **seller** with an **honest** scale.","Then swap with a **dishonest** seller.","Say how the customer could find out."], flying:"Explain how a trusted authority could check all the scales in a town." }
    ],
    supportedShort:"A recording sheet with a table; coins pre-weighed; a partner to hold the ruler steady.",
    flyingQ:"Why does the balance rule work even if the beam is long and light?",
    lens:{ pillar:"manaaki", title:"Honest weights",
      look:"Look again at the scale: **it only helps if it is honest**.",
      ref:"Proverbs 11:1",
      paraphrase:"The Lord hates dishonest scales, but He is pleased when weights are exact.",
      talk:[
        { q:"Why does God care about honest scales?", listen:"He cares about fairness to every person." },
        { q:"Where do we need to be honest, even when no one is checking?", listen:"Schoolwork, games, money, words." }
      ],
      live:"In your Field Journal, finish: **“A time I can be honest even when it's hard is…”**" },
    clue:{ prompt:"Weight × distance gives the turning effect. What is the turning effect of 1 kg at 20 cm?", answer:20, explain:"1 × 20 = 20. (And 2 kg at 10 cm also gives 20, so they balance.) Knot Clue 3 of 4!", working:"1 × 20" },
    next:"Thursday — Old Yu: build a steelyard",
    look:["Names the parts of a lever","Predicts balance using weight × distance","Explains why honest scales matter"],
    rubric:[
      R("Levers","SC-P",["Names fulcrum.","“The pivot.”"],["Names all parts and predicts balance.","“2 kg at 10 cm balances 1 kg at 20 cm.”"],["Explains with weight × distance.","“Both sides multiply to 20.”"],["I can name the fulcrum.","I can predict balance.","I can explain with weight × distance."]),
      R("Measuring","TE-TK",["Weighs one thing.","“It weighs 1 kg.”"],["Uses a scale accurately.","“I slid the weight until level and read 400 g.”"],["Checks a scale with a standard weight.","“I tested it with a known weight to see if it was true.”"],["I can weigh a thing.","I can use a scale accurately.","I can check a scale."]),
      R("Honesty","EN",["Says cheating is wrong.","“It's not nice.”"],["Explains why honest scales matter.","“Customers would pay for what they don't get.”"],["Links honesty to trust and trade.","“If scales aren't trusted, no one can trade fairly.”"],["I can say cheating is wrong.","I can explain why honest scales matter.","I can link honesty to trust and trade."])
    ]
  });

  const thu = K.lesson({
    week:4, day:"thu", subject:"technology", guide:"yu",
    title:"Build a Steelyard",
    codes:["TE-TP","TE-TK","SC-P"],
    coverage:"Technology (NZC L3): brief, planning, making, testing, evaluating; measurement and calibration (🔎 confirm wording on Tāhūrangi).",
    li:"We are learning to build and calibrate a steelyard that weighs small objects.",
    sc:["I can build a steelyard with a sliding weight.","I can mark a scale using a standard weight.","I can test it against an honest balance."],
    vocab:[
      { w:"steelyard", def:"a scale with a long arm and a sliding weight" },
      { w:"calibrate", def:"to mark a scale using known weights so that readings are correct" },
      { w:"standard weight", def:"a known, exact weight used to check others" },
      { w:"arm", def:"the long bar of the steelyard" },
      { w:"hook", def:"the part that holds the load" },
      { w:"counterweight", def:"a weight that balances another" },
      { w:"accurate", def:"close to the true value" },
      { w:"reading", def:"the number you take from a scale" },
      { w:"test", def:"to try something to see whether it works" },
      { w:"evaluate", def:"to judge how well something worked" }
    ],
    prep:{ min:10, items:["Per pair: a ruler or dowel (30 cm+), string, a paper cup or hook, a 100 g standard weight (a water bottle or a bag of sugar), masking tape, marker","A kitchen scale to check against","Small objects to weigh (erasers, pencils)"] },
    safety:["Weights: keep them above a table, not over feet. Don't swing.","String: don't wrap round fingers or necks.","Scissors: cut away from you."],
    safetyNote:"Weight and string rules.",
    care:["Emphasise accuracy and honesty in the work, not speed. A calibration done carefully is worth more than a quick one."],
    hononga:"**Trading standards.** Aotearoa has trading standards officers who check that scales and measures are accurate. Our steelyard is a tiny version of that check.",
    prior:"Yesterday's balance rule gives the science. Today students mark a scale. Some may rush to mark guesses: remind them to use the standard weight.",
    guideMsg:{ who:"Old Yu", meta:"A workshop · string and wood", msg:"Morning, team. Old Yu. A steelyard is a **fair scale you can carry in one hand**. **First we need a standard weight.** Then we mark where it balances each load. **A scale is only as honest as the person who marks it.**" },
    recall:{ kicker:"Recall Check · yesterday's levers", qs:[ { q:"What is a fulcrum?", a:"The point a lever turns on." }, { q:"How do you balance a heavy load with a light weight?", a:"Put the light weight further from the fulcrum." }, { q:"Why do honest scales matter?", a:"So buyers and sellers can trust each other." } ] },
    survey:"The brief; plan the arm; hang the cup; set the sliding weight; calibrate with the standard weight; test and improve.",
    surveyDo:"Watch the demo; draw the plan; collect the materials.",
    prompt:"“How do you know your marks are right?”",
    mid:[
      K.brief("Design brief: the Honest Scale","A market stall that needs a light, trusted scale","A steelyard that weighs small objects to the nearest 50 g",["Has a **100 g standard weight** as its sliding weight","Marks **at least four** measured positions","Is **checked against a kitchen scale**","Works **the same** three times"],
        [["SAY","Read the brief."],["ASK","“How can we make sure the marks are honest?” ⏳"],["LISTEN","Use known weights and check against a trusted scale."]]),
      K.content("How to build it","Five steps",
        "1. **Hang** a cup from one end of the arm; find the pivot point and **balance** the empty arm.\n2. Tie the **standard weight** on a loop so it **slides** along the long side.\n3. Put a known object in the cup (**100 g**). Slide the weight until level. **Mark it.**\n4. Repeat with **200 g, 300 g, 400 g**.\n5. Test with an **unknown** object and read the mark.",
        [["SAY","Read the steps."],["CLICK","Demonstrate with one known weight."],["ASK","“Why do we start with the empty arm balanced?” ⏳"],["LISTEN","So the empty arm doesn't add its own error."],["NOTE","Aim for 100 g to 400 g. Water bottles can stand in for standard weights (500 ml ≈ 500 g)."]]),
      K.safety("Workshop rules",[ { icon:"⬇️", t:"Weights", d:"Keep above the table. Don't swing them." }, { icon:"🧵", t:"String", d:"Never round fingers or necks." }, { icon:"✂️", t:"Scissors", d:"Cut away from you." } ],"Say these before the make."),
      K.content("Fix the second try","Test and improve",
        "Weigh the same object **three times**. Do you get the same mark?\n\nCheck one object on the **kitchen scale** too. How far off were you?\n\nChoose **one change**: a firmer pivot, clearer marks, a better loop. Test again.",
        [["SAY","Read the slide."],["ASK","“If your readings jump around, what's loose?” ⏳"],["LISTEN","The pivot, the loop, the cup."]])
    ],
    paths:[
      { id:"A", name:"The Recorder", product:"Calibration table", steps:["Make a **table**: known weight, mark position.","Record **four marks**.","Check one **unknown** object."], flying:"Explain how far off you were and why." },
      { id:"B", name:"The Maker", product:"A neat finished scale", steps:["Make a **clean, clear scale** along the arm.","Add numbers and a **'Fair Scale'** label.","Check it still works after marking."], flying:"Explain how clear marks make it more honest." },
      { id:"C", name:"The Storyteller", product:"A trader's demonstration", steps:["Prepare a **one-minute pitch**: 'Use my honest scale'.","Show **how you calibrated it** and **how a buyer can check**.","Present to a group."], flying:"Add what you'd say to a customer who thinks your scale is wrong." }
    ],
    supportedShort:"A pre-marked arm to check; a step card with pictures; a partner to hold the arm.",
    flyingQ:"How would a market inspector check that your steelyard is honest?",
    lens:{ pillar:"manaaki", title:"Accurate and true",
      look:"Look again at your scale: **its marks are only as good as your honesty**.",
      ref:"Proverbs 16:11",
      paraphrase:"Honest scales and balances belong to the Lord. All the weights in the bag are His concern.",
      talk:[
        { q:"How can you be honest when no one can check?", listen:"Remember God sees; choose to be truthful." },
        { q:"What would a town be like if every scale were honest?", listen:"Trusting and fair." }
      ],
      live:"In your Field Journal, finish: **“Something I can measure honestly is…”**" },
    clue:{ prompt:"What is the mass in grams of our standard weight?", answer:100, explain:"Our standard weight is 100 g. Knot Clue 4 of 4!", working:"standard weight" },
    next:"Friday — Wen Hui: bamboo in four strokes",
    look:["Builds a steelyard with a sliding weight","Marks it using a standard weight","Tests it against a trusted scale"],
    rubric:[
      R("Making","TE-TP",["Builds an arm with help.","A ruler and string."],["Builds a working steelyard.","“It balances level.”"],["Improves after testing.","“A tighter loop made readings steady.”"],["I can build with help.","I can build a working steelyard.","I can improve after testing."]),
      R("Calibrating","SC-P",["Marks one position.","“I marked 100 g.”"],["Marks four positions with known weights.","“100, 200, 300, 400.”"],["Checks against a trusted scale.","“My 250 g read 270 g, so I adjusted.”"],["I can mark one position.","I can mark four.","I can check against a trusted scale."]),
      R("Evaluating","TE-TK",["Says if it worked.","“It worked.”"],["Evaluates against the brief.","“It marks four weights and works three times.”"],["Explains limits and honesty.","“It's only accurate to about 50 g, so I'd say so.”"],["I can say if it worked.","I can evaluate against the brief.","I can explain its limits."])
    ]
  });

  const fri = K.lesson({
    week:4, day:"fri", subject:"art", guide:"wenhui",
    title:"Bamboo in Four Strokes",
    codes:["VA-UC","VA-PK","VA-DI"],
    coverage:"Visual Arts (NZC L3): brush techniques, observation, expressing ideas with a few marks (🔎 confirm wording on Tāhūrangi).",
    li:"We are learning to paint bamboo with four brush strokes: stem, joint, branch and leaf.",
    sc:["I can paint a stem with a steady line.","I can add joints and leaves with confidence.","I can explain why I left some things out."],
    vocab:[
      { w:"stem", def:"the main stalk of a plant; for bamboo, the jointed trunk" },
      { w:"joint", def:"the swollen ring on a bamboo stem where it is divided into sections" },
      { w:"leaf stroke", def:"a quick, tapered brush mark that looks like a bamboo leaf" },
      { w:"branch", def:"a thin side shoot from the stem" },
      { w:"confidence", def:"painting quickly and surely, without going back over a line" },
      { w:"rhythm", def:"a repeated beat, like leaf, leaf, leaf" },
      { w:"taper", def:"to get thinner towards the end" },
      { w:"gap", def:"a space between marks; it can show air or light" },
      { w:"bamboo", def:"a fast-growing grass with hollow, jointed stems" },
      { w:"simplify", def:"to make something simpler by leaving out detail" }
    ],
    prep:{ min:10, items:["Brushes, ink or dark watercolour, cream or white paper, water pots","Aprons; newspaper","Optional: a real bamboo stalk or picture"] },
    safety:[], safetyNote:"Ink-room rules.",
    care:["Paint a plant, not a copy of a famous painting. Encourage individual bamboo."],
    hononga:"**One plant, many uses.** In Aotearoa, harakeke (flax) is a plant that many weavers use. Bamboo in China and harakeke here: how each is used for baskets, mats and tools.",
    prior:"Last week: tone and mist. Today: a few confident strokes. Some students over-correct; remind them: one stroke, then breathe.",
    guideMsg:{ who:"Wen Hui", meta:"The studio · four strokes", msg:"Welcome. Wen Hui. Bamboo is painted with **just four kinds of mark**. It looks simple, and it takes **practice**. **What you do with the brush once, you can't take back.**" },
    survey:"The four marks; **Bamboo in Four Strokes**; practise a stem; add joints and leaves; paint a small grove; ink-room rules; the Abacus Lock.",
    prompt:"“Which stroke was hardest, and what helped?”",
    mid:[
      K.content("Four marks","Stem, joint, branch, leaf",
        "Chinese painters made bamboo with just four marks:\n\n1. **Stem**: one long, steady line.\n2. **Joint**: a short curved mark where the stem divides.\n3. **Branch**: a thin line off the stem.\n4. **Leaf**: a quick stroke that starts firm and tapers.\n\nBamboo is a **symbol of being strong yet bending**.",
        [["SAY","Read the slide."],["ASK","“Why might a painter like bamboo as a subject?” ⏳"],["LISTEN","It bends in the wind but doesn't break; it grows straight."],["NOTE","🔎 Confirm 'four marks' wording with a museum source (e.g. Met or Smithsonian) before ERO."]]),
      K.ix("Bamboo in four strokes","Bamboo Strokes","bamboosteps",
        [["CLICK","Press → to add each mark in turn."],["SAY","“Say the name of each stroke as it appears.”"],["ASK","“Which is the hardest to get right?”"]]),
      K.safety("Ink-room rules",[ { icon:"👕", t:"Cover up", d:"Old shirts or aprons." }, { icon:"💧", t:"Water pots", d:"Two hands; wash brushes in the sink." }, { icon:"🎍", t:"One stroke, then breathe", d:"Don't go back over." } ],"Say these before any painting.")
    ],
    paths:[
      { id:"A", name:"The Recorder", product:"Four-stroke practice sheet", steps:["Practise **each stroke** six times.","Circle your **best** of each.","Write what made it good."], flying:"Explain how pressure changes the leaf." },
      { id:"B", name:"The Maker", product:"A bamboo painting", steps:["Paint a **stem** with joints.","Add **branches** and **leaves** in a rhythm.","Leave **space** for air."], flying:"Explain how you decided where to add leaves." },
      { id:"C", name:"The Storyteller", product:"Teach-back", steps:["Teach a partner the **four strokes** in order.","Watch them try each and give one tip.","Swap."], flying:"Explain why a few marks can say more than many." }
    ],
    supportedShort:"A traced guide for the stem and joints; thicker brushes; a printed order card.",
    flyingQ:"How can leaving things out make a picture stronger?",
    lens:{ pillar:"mohio", title:"Bending, not breaking",
      look:"Look again at the bamboo: **it bends in the wind and stands straight again**.",
      ref:"Isaiah 40:31",
      paraphrase:"Those who trust in the Lord will get new strength. They will rise on wings like eagles; they will run and not get tired; they will walk and not grow weary.",
      talk:[
        { q:"What does it mean to bend without breaking?", listen:"Staying strong when things are hard; trusting God." },
        { q:"Where do we find strength when we are weary?", listen:"In prayer, in God's word, with friends." }
      ],
      live:"In your Field Journal, finish: **“When I'm tired I can find strength by…”**" },
    seal:150, sealSum:"27 + 3 + 20 + 100 = 150.",
    abacusNote:"150: hundreds rod = one bottom bead (100); tens rod = one top bead (50); ones rod empty.",
    sealExplain:"27 + 3 + 20 + 100 = 150.",
    smuggler:{ msg:"A scale only matters to those who weigh fairly. I don't.", ask:"Why does the Smuggler say he doesn't weigh fairly? What does the class think about cheating at a scale?", notes:[["LISTEN","He admits he cheats. Cheating hurts people and ruins trust. This helps us see why honest scales matter."]] },
    next:"Next week — Knot V: The Opening Road",
    look:["Paints the four marks","Adds leaves with rhythm","Explains what they left out"],
    rubric:[
      R("Brushwork","VA-PK",["Makes marks.","A line and a leaf."],["Paints the four marks.","“Stem, joint, branch, leaf.”"],["Paints with rhythm and confidence.","“The leaves fall in a steady pattern.”"],["I can make marks.","I can paint the four marks.","I can paint with rhythm."]),
      R("Composition","VA-DI",["Paints one stem.","A stem."],["Builds a small grove.","“Three stems with leaves.”"],["Uses space on purpose.","“I left a gap for light.”"],["I can paint one stem.","I can build a grove.","I can use space on purpose."]),
      R("Talking about art","VA-UC",["Says what they made.","“Bamboo.”"],["Explains a choice.","“I left out the roots.”"],["Compares two works.","“Mine is bolder; hers is lighter.”"],["I can say what I made.","I can explain a choice.","I can compare works."])
    ]
  });

  K.week({
    n:4,
    story:"Knot IV is tied to a sheet of rough paper and a long arm with a sliding weight. This week the historians meet the Han and paper; the geographers ask who makes rules and what makes them fair; the scientists find how a lever balances; the inventors build and calibrate a steelyard; and the artists paint bamboo in four strokes.",
    hononga:"Treaty on paper (Mon) · three layers of rules in Ashburton (Tue) · weighing at the market (Wed) · trading standards (Thu) · harakeke and bamboo (Fri).",
    answer:150,
    reveal:"🟡 **Knot IV loosens!** The thread tugs west again, towards a gate in a long corridor between mountains and desert. Four down, six to go. Next week: *The Opening Road*.",
    lessons:[mon, tue, wed, thu, fri]
  });
})(window.BM);
