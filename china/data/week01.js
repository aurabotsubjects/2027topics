/* ==========================================================
   WEEK 1 — KNOT I · THE LACQUER BOX
   Each lesson = slides (with scripted notes) + plan + rubric.
   Notes: [KEY, text]  KEY = SAY ASK LISTEN IF CLICK TALK DEEPER PACE SAFETY WAIT NOTE CARE SIDE
   Facts are sourced in data/sources.js (tags match blueprint §18).
   ========================================================== */
(function(BM){
  "use strict";

  /* ---- shared slide notes ---- */
  const N_PROTOCOL = [["SAY","“Every team has rules so everyone stays safe and the work is good. Here are ours for the whole term.”"],["ASK","“Why is ‘Respect every person and people’ first, when we're learning about people from long ago and far away?”"],["PACE","1 minute."]];
  const N_LISC = [["SAY","Read the learning intention, then each success criterion. “By the end of today you'll be able to say ‘I can…’ to these.”"],["NOTE","Developing · Achieved · Flying (🌱 · 🐚 · ✨) are how we check our learning all term."]];
  const N_PATHS = [["SAY","“Three paths, same learning. Choose the one that lets you show your best thinking.”"],["CLICK","Start the 20-minute timer. Roam with the rubric (Quick-Mark on a device, or the printed rubric)."],["NOTE","Print Path Cards with the 🖨 button. Supported versions are on the lesson plan."]];
  const N_LENS = [["CLICK","Press → to reveal each move: Look closer → Open the Word → Talk it through → Live it out."],["SAY","Read the Bible passage from the class Bible (the screen shows a paraphrase)."],["NOTE","Seven minutes. Never press students to agree: invite, don't require."]];
  const N_CLUE = [["SAY","“Every day this week ends with a Knot Clue. On Friday the four clues unlock the first knot on the abacus.”"],["CLICK","Teams work it out; type the answer and press ‘Check the clue’."]];
  const N_EXIT = [["SAY","“Show me with your hand: Developing, Achieved or Flying?”"],["CLICK","C = cowries 🐚. Award for thinking, teamwork, kindness and perseverance, never for rubric levels."]];
  const lisc = () => ({ type:"lisc", phase:"transmission", fs:null, notes:N_LISC });
  const prot = () => ({ type:"protocol", phase:"transmission", fs:null, notes:N_PROTOCOL });
  const paths = () => ({ type:"paths", phase:"paths", fs:null, notes:N_PATHS });
  const lens = (extra) => ({ type:"lens", phase:"lens", fs:null, notes:N_LENS.concat(extra || []) });
  const decode = (ans) => ({ type:"decode", phase:"decode", fs:"story", notes:N_CLUE.concat([["NOTE","Answer: " + ans]]) });
  const exit = () => ({ type:"exit", phase:"decode", fs:null, notes:N_EXIT });

  /* ======================= MONDAY · HISTORY ======================= */
  const mon = {
    id:"w01-mon", week:1, day:"mon", subject:"history", duration:50,
    title:"Where Does China's Story Begin?", guide:"meilin",
    codes:["SS-H","SS-P","MA","RE"],
    coverage:"Y5 History: dynasties (the Shang); primary sources and artefacts; links to earlier learning (🔎 confirm wording on Tāhūrangi). Y5–6 History practices: sources and chronology.",
    li:"We are learning how historians tell a legend from evidence, and what we know about the Shang, China's earliest dynasty with written records.",
    sc:["I can explain the difference between a legend and evidence.","I can place the Shang on a timeline and count its years.","I can name one kind of evidence that tells us about the Shang."],
    vocab:[
      { w:"dynasty", say:"DIN-uh-stee", def:"a family of rulers who rule one after another, usually parent to child" },
      { w:"legend", def:"a story from long ago that people tell and retell, but that has little or no evidence to back it up" },
      { w:"evidence", def:"things we can check that help show what is true: writing, objects, buildings, remains" },
      { w:"archaeology", say:"ar-kee-OL-uh-jee", def:"studying the past by digging up and examining what people left behind" },
      { w:"oracle bone", def:"a cow shoulder blade or turtle shell with cracks and carved signs, used in Shang times to ask questions of the spirits; the earliest known Chinese writing" },
      { w:"primary source", def:"made at the time, by people who were there or lived then" },
      { w:"secondary source", def:"made later, about the past, using other sources" },
      { w:"BCE / CE", def:"BCE = Before the Common Era (counts down); CE = Common Era (counts up). Same dates as BC and AD" },
      { w:"Shang", say:"shahng", def:"China's earliest dynasty with both writing and archaeological evidence, about 1600–1046 BCE" },
      { w:"Anyang", say:"ahn-YAHNG", def:"a city in northern China near the Shang's last capital, where oracle bones were found" }
    ],
    prep:{ min:0, items:["Nothing to prepare: it's all on screen","Optional: a globe or world map","Field Journals (one exercise book or sketchbook per student) ready to hand out"] },
    safety:[],
    care:["Some students may have family links to China or Chinese-heritage whānau. Invite them (never require them) to share; they may become this term's experts. Never ask a child to speak for “Chinese people”.","Some Shang royal tombs held human sacrifices. Say this once, plainly and briefly, without detail, and move on: “Every person was made in God's image, which is why we remember them honestly.”","We do not use oracle-bone divination as an activity; it is history, not a game."],
    hononga:"**Where do our families come from?** Many Aotearoa families came from far away, and Chinese people have lived in Aotearoa since the 1800s (we meet them in Week 9). Just as every nation has a beginning story, every family does too. Invite (never require) students to share. Compare: how do we know when our own local story began? (Week 1 of the Hakatere topic.)",
    paths:[
      { id:"A", name:"The Recorder", product:"Evidence Detective report", steps:["Choose **two sources**: an oracle bone and the tomb of Fu Hao.","For each one write **what it is**, **what it tells us**, and **one question it leaves unanswered**.","Say whether each is **primary or secondary**, and why."], flying:"Why is it harder to write the history of a people with no surviving writing?" },
      { id:"B", name:"The Maker", product:"Timeline Strip", steps:["Tape paper into a long strip. Draw a line with **BCE on the left** and **CE on the right**.","Mark **2000 BCE to 1000 BCE** to scale: **1 cm = 50 years**. Mark the Shang (1600–1046 BCE).","Add **one event from another 2027 topic** and a small picture for each."], flying:"How many years apart are the start of the Shang and the start of Persia's Cyrus (559 BCE)? Show your working." },
      { id:"C", name:"The Storyteller", product:"The Farmer's Find (a short scene)", steps:["Plan **three roles**: a farmer who finds a bone, a scholar who recognises the writing, and a reporter asking questions.","Write or rehearse **a one-minute scene**. Keep it clearly story: no made-up quotes for real people.","Say after: **which parts are story and which parts are evidence?**"], flying:"Add a fourth voice: a Shang family member. What might they want us to remember?" }
    ],
    supportedShort:"pre-cut event cards; a printed strip; sentence starters (“This source is primary because…”); partner with a confident reader.",
    lens:{
      pillar:"mohio", title:"Every nation in God's story",
      look:"Look again at the oracle bone: **cracks and carved signs** made by real people thousands of years ago.",
      ref:"Acts 17:26–27",
      paraphrase:"God made every nation from one man and decided when and where each people would live, so that they would look for him and perhaps reach out and find him, though he is not far from any of us.",
      talk:[
        { q:"What does it mean that every people, near or far, comes from one family?", listen:"We share an origin and worth; no group is less." },
        { q:"Why might God place people in different lands and times?", listen:"So that they would seek Him." }
      ],
      live:"In your Field Journal, finish: **“One thing I'd like to know about the people of ancient China is…”**"
    },
    clue:{ prompt:"The Shang ran from about 1600 BCE to 1046 BCE. How many years is that?", answer:554, explain:"1600 − 1046 = 554 years. Knot Clue 1 is saved for Friday's Abacus Lock!" },
    next:"Tuesday — Tariq: two great rivers",
    rubric:[
      { c:"Legend vs evidence", code:"SS-P",
        d:["Knows a legend is a story.","“A legend is a story from long ago.”"],
        a:["Explains that evidence supports the Shang while the Xia is legend.","“We have oracle bones for the Shang but nothing like that for the Xia.”"],
        f:["Explains how historians treat claims with little evidence.","“Historians can tell the story but say ‘according to legend’ and keep looking for evidence.”"],
        i:["I can say what a legend is.","I can explain the difference between a legend and evidence.","I can explain how historians treat a story with little evidence."] },
      { c:"Timeline", code:"SS-H · MA",
        d:["Places the Shang with help.","Puts the Shang before today."],
        a:["Places the Shang and counts the years.","“1600 − 1046 = 554 years. BCE counts down.”"],
        f:["Links to events in other topics and explains change over time.","“The Shang ended before Cyrus began to rule in Persia.”"],
        i:["I can place the Shang with help.","I can place the Shang on a timeline and count its years.","I can link the Shang to events from other topics."] },
      { c:"Sources", code:"SS-P",
        d:["Names a source.","“An oracle bone.”"],
        a:["Says what a source tells us and what type it is.","“An oracle bone is primary: it was made in Shang times, and it shows writing.”"],
        f:["Compares two sources and says which is better for a question.","“The tomb shows how rich the king was; the oracle bone shows what questions he asked.”"],
        i:["I can name a source.","I can say what a source tells us and its type.","I can compare two sources."] }
    ],
    plan:{
      prior:"Most students will not yet know where China's story begins. Some will know the word “dynasty” or the Great Wall. BCE dates are often new. Some may have family links to China: future experts.",
      kc:["Thinking","Using language, symbols & texts"],
      sequence:[
        ["0–6","Knot Note","Opening cinematic (5 moments). Read Dr Mei-Lin's note. **Recall Check** (prior knowledge) then the **Map Wall** (kept until Week 10). Team Code; LI/SC.","Watch, predict, share what they already know."],
        ["6–18","Survey","Legend or evidence? The Shang on a **Timeline Ribbon**; the farmers and the “dragon bones”; **Source Sorter** with class voting; 🕊️ care note.","Turn & talk; drag cards; vote on each source."],
        ["18–38","Choose Your Path","Introduce A/B/C (2 min). Roam with the rubric. Prompt: “Who made this, and why?”","Choose a path; create their product."],
        ["38–45","Through the Lens","Acts 17:26–27: four moves.","Discuss; write a journal sentence."],
        ["45–50","Knot Clue & Exit","Knot Clue 1 (answer 554); self-assessment; cowries.","Work out the clue; self-assess."]
      ],
      diff:{
        supported:"Pre-cut event cards and a printed strip; sentence starters; copy the Shang dates from the timeline slide; partner with a confident reader.",
        esol:"Visual glossary on screen (hover the dotted words); timeline and sorter are visual; rehearse orally with a partner; home-language words for ‘history’ or ‘old’ welcome.",
        learning:"Chunked 3-step path cards; choice of response mode (draw / say / write); movement during source voting; calm screen available.",
        flying:"Flying challenge on every path; “Why is it harder to write the history of a people with no surviving writing?”"
      },
      assess:{
        lookFor:["Explains legend vs evidence with the Xia and the Shang","Counts BCE years correctly (554)","Says what type of source an oracle bone is"],
        evidence:["Path products (photograph)","Timeline Ribbon and Source Sorter votes","Map Wall (baseline for Week 10)","Exit self-assessment"]
      },
      inquiry:["Who has family links to China (a possible expert, if they'd like to share)?","Who struggled with BCE dates? Revisit in Tuesday's recall.","What did the Map Wall show about what students already know?"]
    },
    slides:[
      { type:"cinematic", phase:"transmission", fs:"story", ix:"opening", title:"Opening: the Lacquer Box",
        notes:[["NOTE","Dim the lights if you can. This is the start of the whole term, so make it feel like an event."],["CLICK","Press → to move through 5 moments: the parcel · the box · the spool with ten knots · the cloth map · the title."],["SAY","Read each caption slowly (it types itself), or let a confident reader read it."],["ASK","After the map: “What do you think the ten knots are for? Who might have sent it?”"],["NOTE","🟡 Everything in the opening is fiction. The real history starts next slide."]] },
      { type:"transmission", phase:"transmission", fs:"story", guide:"meilin", meta:"The museum · late afternoon",
        msg:"Hello, team! I'm Dr Mei-Lin Chen, the curator here. Look at the first knot. It's tied around a piece of bone. **Before we untie anything, we need to ask: how do we know anything about a world this old?** I need historians.",
        notes:[["SAY","Read the message aloud (it types itself; click the text to show it all)."],["NOTE","🟡 Dr Mei-Lin is fictional. Point out the yellow ‘Thread Story’ badge (bottom right) and the green ‘Real evidence’ badge on later slides: “All term, watch these badges. Part of being a good historian is knowing what's story and what's evidence.”"]] },
      { type:"glyphcheck", phase:"transmission", fs:null, kicker:"Recall Check · what do we know already?", title:"Thumbs up if you can…",
        qs:[ { q:"…name one Chinese invention?", a:"Paper, silk, the compass, fireworks… we'll test some this term!" }, { q:"…find China on a world map?", a:"It's in East Asia, a very big country. We'll zoom in soon." }, { q:"…name one thing that travelled along the Silk Road?", a:"Silk, spices, paper, ideas… and people. Week 5 onwards." } ],
        notes:[["ASK","Read each question. Thumbs up / sideways / down. Then click to flip."],["NOTE","This week's recall is about prior knowledge; from Tuesday it recalls the day before."],["LISTEN","Accept every answer; don't correct yet. Put interesting answers on the Map Wall next."]] },
      { type:"glyphwall", phase:"transmission", fs:null, title:"What do you know about China?",
        notes:[["ASK","“What do you already know, or think you know, about China? Anything at all.” ⏳ 10 seconds of thinking time."],["CLICK","Type each idea and press Enter. Notes can be dragged around."],["LISTEN","Pandas, the Great Wall, dragons, food, silk, New Year, family links."],["NOTE","The Map Wall is saved on this computer. We come back to it in Week 10 to see how our thinking has grown."],["CARE","If an idea is a stereotype, don't correct it in front of the class. Note it and revisit it in the lesson."]] },
      prot(), lisc(),
      { type:"content", phase:"excavate", fs:"real", kicker:"Legend or evidence?", title:"Where does the story begin?",
        body:"Traditional Chinese history starts with a dynasty called the **Xia**. But the first dynasty with **both writing and archaeological evidence** is the **Shang**. The Xia is a **legend**: we have stories about it, but historians say it might not have actually existed.\n\nA **legend** is a story people tell. **Evidence** is something we can check.",
        notes:[["SAY","“A legend is a story people tell. Evidence is something we can check. Historians use both, but they treat them differently.”"],["ASK","“If there's no evidence, can we still tell the story? What would we say when we tell it?”"],["LISTEN","“It's a legend.” “Some people say.” “According to the story.”"],["DEEPER","“Why might people in a country want a story about their very first rulers, even if we can't check it?”"],["NOTE","Sources: Britannica Kids (Shang). Say “might not have existed”; don't say “didn't exist”."]] },
      { type:"interactive", phase:"excavate", fs:"real", kicker:"Counting down", title:"The Timeline Ribbon", ix:"timeline",
        notes:[["SAY","“BCE dates count *down*, like a rocket launch. 1600 BCE came *before* 1046 BCE.”"],["CLICK","Hold up each card; the class says ‘earlier’ or ‘later’; drag it to a dot. Then ‘Check order’."],["SAY","Facts: the Shang ran about **1600 to 1046 BCE**; Qin 221 BCE and Han 202 BCE (some sources say 206) come in Weeks 3 and 4."],["DEEPER","“How many years did the Shang last?” (554: that's tonight's Knot Clue, so don't say the answer yet.)"],["NOTE","Optional link: take the dates for other topics from the Fifth Codex, Braided Map and Royal Road apps so they agree. 🔎"]] },
      { type:"content", phase:"excavate", fs:"real", kicker:"The farmers and the “dragon bones”", title:"Writing found by farmers",
        body:"For hundreds of years, farmers near **Anyang** dug up bone fragments marked with strange signs. They sold them to be ground into medicine, called **“dragon bones”**.\n\nLater, scholars recognised the marks as very old Chinese writing. These are **oracle bones**: cow shoulder blades and turtle shells, the **earliest known examples of Chinese writing**.",
        visual:{ map:{ theme:"paper", labels:true, road:false, places:["anyang","beijing","xian"] }, size:760 },
        notes:[["SAY","Read the slide. “Imagine finding writing in a farm field, and not knowing it.”"],["ASK","“What might have been lost when the bones were ground up?”"],["LISTEN","Evidence! Writing that nobody can read now."],["NOTE","Source: History.com article quoting a Smithsonian curator. 🔎 replace or add a museum source before ERO."]] },
      { type:"sayitright", phase:"excavate", fs:"real", kicker:"Say it right", title:"Say the names well",
        words:[ { w:"Shang", say:"shahng", mean:"China's earliest dynasty with writing" }, { w:"Xia", say:"shee-AH", mean:"the legendary dynasty before the Shang" }, { w:"Anyang", say:"ahn-YAHNG", mean:"where oracle bones were found" }, { w:"Fu Hao", say:"foo HOW", mean:"a Shang royal woman whose tomb was found at Anyang" } ],
        note:"Practise together slowly, then at normal speed. Saying a name well shows respect for the people it belongs to.",
        notes:[["CLICK","Tap a card to show what it names."],["SAY","“Let's practise: SHAHNG. ahn-YAHNG.”"],["NOTE","Pronunciations are common English forms. If a student speaks Mandarin or another Chinese language, invite them to teach the class (never require)."]] },
      { type:"interactive", phase:"excavate", fs:"real", kicker:"How do we know?", title:"The Source Sorter", ix:"sourcesorter",
        notes:[["SAY","“A primary source was made at the time, by people who were there. A secondary source was made later, about the past.”"],["CLICK","Hold up each card. Class votes (hands: primary / secondary), then drag it into a box."],["ASK","At the tomb: “Is a tomb a source if nobody wrote it down?” ⏳"],["LISTEN","Yes: objects are evidence, as long as we ask careful questions."],["CARE","Some Shang royal tombs held human sacrifices. Say it once, plainly and briefly, no detail, and move on: “Every person was made in God's image (Genesis 1:27), which is why we remember them honestly.”"],["NOTE","The Han historian card carries a 🔎: add the historian's name and an encyclopaedia source before students see it."]] },
      paths(),
      lens([["ASK","“What does it mean that every people, near or far, comes from one family?” ⏳"],["LISTEN","We share an origin and worth; no group is less."]]),
      decode("554 (1600 − 1046)"), exit()
    ]
  };

  /* ======================= TUESDAY · GEOGRAPHY ======================= */
  const tue = {
    id:"w01-tue", week:1, day:"tue", subject:"geography", duration:50,
    title:"Two Great Rivers: The Yellow and the Yangtze", guide:"tariq",
    codes:["SS-G","SS-P","MA"],
    coverage:"Y5 Geography: physical geography and geographic tools (🔎 confirm wording on Tāhūrangi). Maths: measuring and comparing lengths.",
    li:"We are learning to locate China's two great rivers and explain how they shaped where people settled.",
    sc:["I can find the Yellow and Yangtze rivers on a map.","I can explain why the Yellow River is yellow.","I can say why people settled near rivers."],
    vocab:[
      { w:"river course", def:"the path a river follows; the Yellow River has an upper, middle and lower course" },
      { w:"loess", say:"LUH-ess", def:"fine, windblown yellow silt that covers parts of northern China" },
      { w:"silt", def:"very fine soil carried by water that settles when the water slows down" },
      { w:"plateau", say:"pla-TOH", def:"a high, mostly flat area of land" },
      { w:"flood plain", def:"flat land beside a river that floods from time to time and gets rich soil from the silt" },
      { w:"cradle of civilisation", def:"a place where one of the first large societies began" },
      { w:"settlement", def:"a place where people make their homes" }
    ],
    prep:{ min:0, items:["Optional: a clear jar, soil and water for a real Silt in the Jar test","Map of China printed (optional)"] },
    safety:[],
    care:["The Yellow River is called “China's Sorrow” because of its floods. Teach it as a fact about a river, and don't dwell on suffering.","Some students may have family or cultural links to China. Invite, never require, sharing."],
    hononga:"**Why is Ashburton where it is?** Our town grew beside a braided river that had to be crossed, with an accommodation house beside the ferry (1858) and a town surveyed in 1863–64. Rivers shape where people settle, in China and in Canterbury. Compare: what is the Rakaia or the Hakatere (Ashburton River) like in flood?",
    paths:[
      { id:"A", name:"The Recorder", product:"River Fact File", steps:["Make **two fact cards**: Yellow River and Yangtze.","Write **three facts** on each (length, where it flows, one other fact).","Add a map sketch and say which river is **longer**, and by how much."], flying:"Why might people choose to live beside a river that floods?" },
      { id:"B", name:"The Maker", product:"River Model", steps:["Use a **sand tray** or salt dough to show **three courses** of the Yellow River.","Label **upper (mountains)**, **middle (plateau)** and **lower (plain)**.","Show with a small **jug of water** what happens to silt on the plain (if allowed)."], flying:"Add a flood: show what the silt does to the river bed over time." },
      { id:"C", name:"The Storyteller", product:"Interview with the Yellow River", steps:["Plan **five questions** for the river (🟡 story; the facts must be true).","Write the river's **answers** using facts from the lesson.","Perform it with a partner. Show which parts are **fact** and which are **story**."], flying:"Write one question the river can't answer. Why can't it?" }
    ],
    supportedShort:"a printed outline map to label; fact sentence starters; partner pairing; three-fact checklist.",
    lens:{
      pillar:"manaaki", title:"Water for life",
      look:"Look again at the river map: the water feeds the land, and the silt makes the soil rich.",
      ref:"Psalm 104:10–13",
      paraphrase:"God sends springs into the valleys, and the water runs between the mountains. Every wild animal drinks from them, and the birds nest beside them and sing. He waters the mountains from his home above, and the earth is satisfied by what he provides.",
      talk:[
        { q:"How can a river give life and also bring danger?", listen:"Water is needed for crops and drinking, but too much floods; it is a gift we use wisely." },
        { q:"How do we look after the rivers where we live?", listen:"Keep them clean, protect banks, take care at flood time, respect the water." }
      ],
      live:"In your Field Journal, finish: **“One way I can take care of water is…”**"
    },
    clue:{ prompt:"The Yellow River has an upper, a middle and a lower course. How many courses does it have?", answer:3, explain:"Upper, middle, lower = 3 courses. Knot Clue 2 is saved for Friday!" },
    next:"Wednesday — Dr Aroha: magnets and invisible forces",
    rubric:[
      { c:"Locating rivers", code:"SS-G",
        d:["Finds a river on the map with help.","Points to the Yellow River."],
        a:["Finds both rivers and says where they flow.","“The Yellow River flows east through northern China; the Yangtze flows east through the middle.”"],
        f:["Compares the two rivers using data.","“The Yangtze is longer, about 6,397 km to 5,464 km.”"],
        i:["I can find a river with help.","I can find both rivers and say where they flow.","I can compare the rivers using numbers."] },
      { c:"Why yellow?", code:"SS-G · SS-P",
        d:["Says the river has mud.","“It's muddy.”"],
        a:["Explains that loess silt makes the water yellow.","“The river crosses the Loess Plateau and picks up fine yellow silt.”"],
        f:["Explains what the silt does on the plain.","“When the river slows, it drops the silt and builds up its bed, which makes floods more likely.”"],
        i:["I can say the river is muddy.","I can explain why the Yellow River is yellow.","I can explain what the silt does on the plain."] },
      { c:"Settlement", code:"SS-G",
        d:["Gives one reason people live by a river.","“Water.”"],
        a:["Explains several reasons.","“Water to drink and grow crops; rich soil from the silt; flat land to build on.”"],
        f:["Weighs benefits and risks.","“The soil is rich, but floods are dangerous, so people built banks and watched the river.”"],
        i:["I can give one reason.","I can explain several reasons people settle near rivers.","I can weigh benefits and risks."] }
    ],
    plan:{
      prior:"Students know rivers exist and may know the Hakatere/Ashburton River. Most will not know China's rivers. Some may think “yellow” means pollution.",
      kc:["Thinking","Using language, symbols & texts"],
      sequence:[
        ["0–6","Knot Note","Tariq's message. **Recall Check** on Monday: legend vs evidence, years of the Shang, a primary source. LI/SC.","Recall, answer, share."],
        ["6–18","Survey","**River Flyover** (three courses), loess and the yellow colour, **Silt in the Jar**, turn & talk.","Watch, predict, discuss."],
        ["18–38","Choose Your Path","Introduce A/B/C. Roam with the rubric. Prompt: “Which course is that?”","Choose a path; create their product."],
        ["38–45","Through the Lens","Psalm 104:10–13: four moves.","Discuss; write a journal sentence."],
        ["45–50","Knot Clue & Exit","Knot Clue 2 (answer 3); self-assessment.","Work out the clue; self-assess."]
      ],
      diff:{
        supported:"Printed outline map; fact sentence starters; partner pairing; three-fact checklist.",
        esol:"Visual map; hover glossary; rehearse orally; picture cards for river, silt, plain.",
        learning:"Chunked 3-step path cards; choice of response mode; movement at the sorter; calm screen available.",
        flying:"Flying challenge on every path; “Why might people choose to live beside a river that floods?”"
      },
      assess:{
        lookFor:["Finds both rivers","Explains why the Yellow River is yellow","Gives several reasons people settle by rivers"],
        evidence:["Path products (photograph)","Recall Check","Exit self-assessment"]
      },
      inquiry:["Who confused the two rivers?","Did anyone think “yellow” meant pollution?","Which students linked the river to our local river?"]
    },
    slides:[
      { type:"transmission", phase:"transmission", fs:"story", guide:"tariq", meta:"A field notebook · on the road",
        msg:"G'day, team! I'm Tariq, a field geographer. The map in the box has a station beside a **muddy yellow river**. Before we follow it, we need to read the land. **Read the land before it reads you.** Where is the water, and why does everyone settle beside it?",
        notes:[["SAY","Read the message aloud."],["NOTE","🟡 Tariq is fictional."]] },
      { type:"glyphcheck", phase:"transmission", fs:null, kicker:"Recall Check · yesterday's history", title:"What do you remember?",
        qs:[ { q:"What's the difference between a legend and evidence?", a:"A legend is a story people tell; evidence is something we can check." }, { q:"About how many years did the Shang last?", a:"About 554 years (about 1600 to 1046 BCE). Don't say the answer if students haven't worked it out yet!" }, { q:"Is an oracle bone a primary or secondary source?", a:"Primary: it was made in Shang times." } ],
        notes:[["ASK","Read each question; take a few answers; then click to flip."],["LISTEN","Legend vs evidence; the Shang; primary source."]] },
      lisc(),
      { type:"content", phase:"excavate", fs:"real", kicker:"Where is the water?", title:"China's two great rivers",
        body:"The **Yellow River (Huang He)** is about **5,464 km** long and is often called the **cradle of Chinese civilisation**. The **Yangtze** is about **6,397 km** long, the **longest river in Asia**.\n\nBoth flow **east**, from high mountains to the sea.",
        visual:{ map:{ theme:"paper", labels:true, road:false, places:["anyang","xian","nanjing"] }, size:820 },
        notes:[["SAY","Read the slide. “Find the Yellow River (gold) and the Yangtze (blue) on the map.”"],["ASK","“Which river is longer? By how much?” (about 933 km)"],["NOTE","Sources: Britannica (Yellow River); a Hong Kong culture portal for the Yangtze length 🔎 confirm publisher. Use “about”."]] },
      { type:"interactive", phase:"excavate", fs:"real", kicker:"Follow the river", title:"River Flyover", ix:"riverflyover",
        notes:[["CLICK","Press → to follow the three courses: upper, middle, lower."],["ASK","At the Loess Plateau: “What do you think the river carries?” At the plain: “What happens when a fast river slows down?”"],["SAY","“The river is yellow because of **loess**, fine windblown silt it picks up crossing the Loess Plateau.”"],["NOTE","Loess layers there are more than 100 m deep (a measurement). If students ask how old it is: “We believe God made the earth and the land (Genesis 1; Psalm 104:5–9). Many scientists estimate much older ages: we'll treat that in a labelled side note when we need it.” Never mock either view (D8)."]] },
      { type:"interactive", phase:"excavate", fs:"real", kicker:"Try it", title:"Silt in the Jar", ix:"siltjar",
        notes:[["CLICK","Press Shake, then Settle. Watch which pieces settle first."],["ASK","“Why does the silt drop when the water slows down?”"],["LISTEN","Slow water can't carry the heavy bits."],["NOTE","Do it for real if you have a jar, some soil and water: you can't beat a real jar."]] },
      { type:"discussion", phase:"excavate", fs:"real", kicker:"Turn & Talk", q:"People settled beside **both** rivers for thousands of years, even though the Yellow River floods. **Why would they stay?**", sub:"Think about water, food, flat land and rich soil.", talk:45,
        notes:[["TALK","Start the 45-second talk. Bring back with “3, 2, 1… eyes on me.”"],["LISTEN","Water to drink; crops grow in rich silt; flat land; trade by boat; they built banks and watched the river."],["IF","“Because they're silly” → “What good things did they get from the river that made the risk worth it?”"],["NOTE","About 1,600 floods and 26 course shifts in around 3,300 years: said once, plainly, without dwelling on suffering."]] },
      { type:"hononga", phase:"excavate", fs:"real", title:"Why is Ashburton where it is?", kicker:"Hononga Aotearoa · connecting to our place",
        body:"Our town grew beside a **braided river** that had to be crossed. An accommodation house beside the **ferry** was built in **1858**, and the town was surveyed in **1863–64**.\n\nRivers shape where people settle, in **China** and in **Canterbury**.",
        notes:[["SAY","Read the slide."],["ASK","“What are the good things and risks of living beside a river like ours?”"],["NOTE","Source: Te Ara, Canterbury places: Mid-Canterbury."]] },
      paths(),
      lens([["ASK","“How can a river give life and also bring danger?” ⏳"],["LISTEN","A gift we use wisely."]]),
      decode("3 (upper, middle, lower)"), exit()
    ]
  };

  BM.__w1a = { mon, tue, N_PROTOCOL, N_LISC, N_PATHS, N_LENS, N_CLUE, N_EXIT, lisc, prot, paths, lens, decode, exit };
})(window.BM);
