/* WEEK 3 — KNOT III · THE WALL (Qin, plates and quakes, gravity and the seismoscope, build, ink-wash mountains) */
(function(BM){
  "use strict";
  const K = BM.kit, R = K.R;
  const RECALL2 = { kicker:"Recall Check · last week's Knot II", qs:[ { q:"What number opened the Abacus Lock for Knot II?", a:"237." }, { q:"What did a Shang oracle bone record?", a:"Questions put to the ancestors; the earliest known Chinese writing." }, { q:"Which end of a compass needle points north?", a:"The red, north-seeking end." } ] };

  /* ---------------- MONDAY · HISTORY ---------------- */
  const mon = K.lesson({
    week:3, day:"mon", subject:"history", guide:"meilin",
    title:"One Emperor, One Standard: The Qin",
    codes:["SS-H","SS-P","EN"],
    coverage:"Y5 History: dynasties and their rulers; how rulers unified and controlled a large land; cause and effect (🔎 confirm wording on Tāhūrangi).",
    li:"We are learning how the first emperor of China united a divided land, and what it cost.",
    sc:["I can say when and how the Qin united China.","I can explain why one standard for weights, measures, money and writing helps a ruler.","I can describe a cost of his rule honestly."],
    vocab:[
      { w:"Qin", say:"chin", def:"the dynasty that united China in 221 BCE; the name 'China' may come from it" },
      { w:"emperor", def:"the ruler of an empire" },
      { w:"unify", def:"to join separate parts into one" },
      { w:"standardise", def:"to make everything the same size, shape or rule so it works everywhere" },
      { w:"currency", def:"the coins or money used in a country" },
      { w:"Terracotta Army", def:"thousands of life-size clay soldiers buried near the first emperor's tomb" },
      { w:"forced labour", def:"work people are made to do, without choosing and without fair pay" },
      { w:"tomb", say:"toom", def:"a grave, often a large and grand one" },
      { w:"conscript", def:"to force someone to join the army or a work gang" },
      { w:"legacy", def:"what a person leaves behind, good or bad" }
    ],
    prep:{ min:5, items:["Optional: a ruler and a set of kitchen scales to show 'standard' measures","Field Journals ready"] },
    care:["The Qin used forced labour on big projects, and many workers died. Say it plainly and briefly: it happened, it was wrong, and every person was made in God's image.","No political commentary on China today: this is history.","Never say 'the Chinese were cruel'. We describe what one ruler and his government did."],
    hononga:"**One set of rules.** In Aotearoa a metre is a metre and a kilogram is a kilogram, whether you buy at Ashburton or Auckland. A standard makes trade fair. Ask: what would a farmers' market be like if every stall used a different 'kilo'?",
    prior:"Last week: Shang writing and bronze. Students may know the Terracotta Army and the Great Wall by name; few know the first emperor's standard weights and writing.",
    guideMsg:{ who:"Dr Mei-Lin", meta:"The museum · the third knot", msg:"Welcome back, team. Knot III is tied to a **clay soldier's hand**. Thousands of soldiers, each different, were buried to guard one man. **Who was he, and what did he want?**" },
    recall:RECALL2,
    survey:"The Warring States and the Qin in 221 BCE; **Standardise It**; the Terracotta Army and **Face Maker**; the first wall is not today's wall; a hard truth about forced labour.",
    prompt:"“What did one standard make easier, and who paid for it?”",
    mid:[
      K.content("221 BCE","A divided land becomes one",
        "Before 221 BCE, China was split into **warring kingdoms**. The king of **Qin** defeated the others and called himself **Shi Huangdi**, the 'First Emperor'. He ruled until **210 BCE**, about **11 years** as emperor of a united land.\n\nHe wanted every part of the empire to work the same way.",
        [["SAY","Read the slide."],["ASK","“Why would a ruler of a huge land want everything to be the same?” ⏳"],["LISTEN","Easier to tax, trade, send orders and move armies."],["NOTE","Sources: Britannica (Qin dynasty); National Geographic. Dates: unified 221 BCE, died 210 BCE. 🔎 add a museum source (British Museum or Met) before ERO."]],
        { visual:{ map:{ theme:"paper", labels:true, road:false, places:["xian","anyang","luoyang"] }, size:760 } }),
      K.ix("One standard","Standardise It","standardise",
        [["SAY","“The First Emperor made weights, measures, coins and writing the same across the empire.”"],["CLICK","Press → to step from 'everyone different' to 'one standard'."],["ASK","“Who gains, and who loses, when everything is made the same?” ⏳"],["LISTEN","Traders and officials gain; local customs and people who liked the old ways lose."],["NOTE","Sources: Britannica; History.com (standardised weights, measures, coinage and writing)."]]),
      K.content("Guarding the king","The Terracotta Army",
        "Near the emperor's tomb, workers buried **thousands of life-size clay soldiers**, horses and chariots. They were made by craftspeople in workshops and were found in **1974** by farmers digging a well.\n\nThe army shows how large the emperor's power was, and how many people worked for him.",
        [["SAY","Read the slide."],["ASK","“What does it say about a ruler that he plans his own tomb for years?” ⏳"],["NOTE","🔎 Confirm the 1974 discovery and the 'each face different' wording against a museum source (e.g. UNESCO) before ERO; the Face Maker model is a game, not a claim."]]),
      K.ix("Make a face","Terracotta Face Maker","faces",
        [["CLICK","Choose a head, hat and face; press 'New soldier'."],["SAY","“Every soldier was shaped by someone's hands. Which parts could differ?”"],["ASK","“How might craftspeople have made thousands without every one being the same?”"],["NOTE","This is a model for fun. It does not claim how the real figures were made."]]),
      K.content("A hard truth","What it cost",
        "The emperor built roads, canals, a huge tomb and walls. These needed **hundreds of thousands of workers**, many of them **forced** to labour. Many died.\n\nHistory is not only about great buildings. It is about **the people who built them**, who were made in God's image too.",
        [["CARE","Say this once, plainly and briefly. No graphic detail."],["SAY","Read the slide slowly."],["ASK","“How should we remember people who were made to work and never named?” ⏳"],["LISTEN","Honestly; with respect; by telling their story too."],["NOTE","Sources: Britannica; National Geographic (forced labour on Qin projects)."]]),
      K.content("Careful!","The first wall is not today's wall",
        "Qin builders **joined older walls** along the northern frontier. Most of the Great Wall that tourists visit today was built much later, mainly by the **Ming** dynasty.\n\nSo when someone says 'the Great Wall', ask: **which wall, built when?**",
        [["SAY","Read the slide."],["ASK","“Why does it matter which dynasty built it?” ⏳"],["NOTE","🔎 Add a Britannica or UNESCO Great Wall source before ERO. Keep to 'joined older walls' and 'most surviving wall is Ming'."]])
    ],
    paths:[
      { id:"A", name:"The Recorder", product:"Two-column 'gains and costs' chart", steps:["Draw two columns: **What the Qin gained** and **What it cost**.","Add **three items** to each, from today's slides.","Write **one sentence** saying whether you think the standards were worth it, and why."], flying:"Explain how the same event can look good to an official and bad to a farmer." },
      { id:"B", name:"The Maker", product:"A standard-measure poster", steps:["Design a **poster** for the emperor's market: show one standard weight, one measure and one coin.","Label each and say **why it helps trade**.","Add a **warning** for anyone who cheats."], flying:"Explain what could go wrong if two towns used different measures." },
      { id:"C", name:"The Storyteller", product:"Three-voice scene", steps:["In a group of three, perform a **short scene**: an **official**, a **trader**, a **worker** 🟡.","Each says what the new standard means to them.","Keep it clearly story, no real quotes."], flying:"Add a fourth voice that nobody asked: a child. What would they notice?" }
    ],
    supportedShort:"Sentence starters for the gains/costs chart; pictures of coins and weights to label; a partner for the scene.",
    flyingQ:"How can the same event look good to an official and bad to a farmer?",
    lens:{ pillar:"aroha", title:"Who is ruling well?",
      look:"Look again at the emperor's power: **it made some things better and some people suffer**.",
      ref:"Proverbs 29:2",
      paraphrase:"When good people are in charge, the people are glad. When the wicked rule, the people groan.",
      talk:[
        { q:"What would a good ruler do differently from the First Emperor?", listen:"Listen to people; treat workers fairly; use power to serve." },
        { q:"Why does it matter who is in charge?", listen:"Rulers affect everyone's daily life, for good or for harm." }
      ],
      live:"In your Field Journal, finish: **“A good leader is someone who…”**" },
    clue:{ prompt:"The First Emperor ruled from 221 BCE to 210 BCE. How many years is that?", answer:11, explain:"221 − 210 = 11 years. Knot Clue 1 of 4!", working:"221 − 210" },
    next:"Tuesday — Tariq: when the ground moves",
    look:["States when and how the Qin united China","Explains why one standard helps a ruler","Describes a cost of his rule honestly"],
    rubric:[
      R("Chronology and cause","SS-H",["Names the emperor.","“The First Emperor.”"],["Says when and how China was united.","“In 221 BCE Qin defeated the other kingdoms.”"],["Links the standards to the emperor's aims.","“Same weights and writing helped him tax and send orders.”"],["I can name the emperor.","I can say when and how China was united.","I can link the standards to his aims."]),
      R("Perspectives","SS-P",["Says what the emperor did.","“He built a wall.”"],["Gives a gain and a cost.","“Trade was easier but workers suffered.”"],["Compares how two people saw it.","“An official liked it; a forced worker would not.”"],["I can say what he did.","I can give a gain and a cost.","I can compare two views."]),
      R("Honest history","EN",["Notes it was hard for workers.","“They worked hard.”"],["Describes forced labour plainly.","“Many were forced to work and died.”"],["Explains why we remember them.","“They were made in God's image, so their story matters.”"],["I can say workers had it hard.","I can describe forced labour plainly.","I can explain why we remember them."])
    ]
  });

  /* ---------------- TUESDAY · GEOGRAPHY ---------------- */
  const tue = K.lesson({
    week:3, day:"tue", subject:"geography", guide:"tariq",
    title:"When the Ground Moves: Plates and the 2008 Sichuan Quake",
    codes:["SS-G","SC-ES","SS-P"],
    coverage:"Y5 Geography/Science: Earth's structure; tectonic plates, earthquakes and their effects on people; preparing for natural hazards (🔎 confirm wording on Tāhūrangi).",
    li:"We are learning how moving plates cause earthquakes, and how people prepare and care.",
    sc:["I can explain what a tectonic plate is.","I can say what happened in Sichuan in 2008.","I can describe how people prepare for earthquakes."],
    vocab:[
      { w:"tectonic plate", def:"one of the huge slabs of rock that make up Earth's outer layer; they move slowly" },
      { w:"earthquake", def:"a shaking of the ground when rock suddenly slips along a fault" },
      { w:"fault", def:"a crack in the Earth's crust where rock can slip" },
      { w:"epicentre", say:"EP-ih-sen-ter", def:"the spot on the surface directly above where an earthquake starts" },
      { w:"magnitude", def:"a number that measures how strong an earthquake is" },
      { w:"landslide", def:"a mass of rock and soil sliding down a slope" },
      { w:"crust", def:"Earth's thin, hard outer layer" },
      { w:"aftershock", def:"a smaller earthquake that follows a big one" },
      { w:"prepare", def:"to get ready before something happens" },
      { w:"Wenchuan", say:"wen-CHWAN", def:"the county in Sichuan near the epicentre of the 2008 earthquake" }
    ],
    prep:{ min:0, items:["Two thick books or foam blocks per pair for the plates demo (optional)","Check no student has a close family link to the quake before teaching"] },
    care:["⚠️ **Opt-out:** Tell the class before you start: 'Today we talk about a real earthquake in which many people died. Anyone who would like to work on something else is welcome to, and nobody needs to say why.'","Keep facts plain and brief; no images of damage or victims; end on preparing and caring.","Students in Canterbury lived through our own earthquakes. Some may have strong memories: be gentle, stay calm, and let them step out."],
    hononga:"**Our own shaky land.** Aotearoa sits on the boundary of two plates, the Pacific and Australian. Christchurch's earthquakes (2010–2011) were felt in Canterbury. Ask only for what students offer; never press for stories.",
    prior:"Yesterday's Qin. Many students will know our own earthquakes. They may not know that plates move. Check vocab: fault, crust.",
    guideMsg:{ who:"Tariq", meta:"A mountain pass · the third knot", msg:"Morning, team. Tariq. Knot III has a **crack through it** and it's trembling. I'm standing in the mountains of **Sichuan**, where the ground once shook very hard. **Why does the ground move, and how can people get ready?**" },
    recall:{ kicker:"Recall Check · yesterday's Qin", qs:[ { q:"When did the Qin unify China?", a:"221 BCE." }, { q:"Name two things the emperor standardised.", a:"Weights, measures, coins, writing." }, { q:"Is the wall tourists visit today the Qin wall?", a:"No: most of it was built much later, by the Ming." } ] },
    survey:"**Plate Push** (pull, push, slide); a map of the fault; what happened on 12 May 2008; the landslides; D8 box and side note; how people prepare; caring for others.",
    prompt:"“What would you do first if the ground started shaking?”",
    mid:[
      K.content("Moving ground","Earth's crust is in pieces",
        "Earth's hard outer layer, the **crust**, is cracked into huge slabs called **tectonic plates**. They move very slowly, a few centimetres a year.\n\nWhere plates **push together, pull apart or slide past** each other, the rock can get stuck, then suddenly **slip**. That slip is an **earthquake**.",
        [["SAY","Read the slide."],["ASK","“Where might you feel more earthquakes: in the middle of a plate or at the edge?” ⏳"],["LISTEN","At the edge: Aotearoa is at an edge."],["NOTE","Sources: GNS Science / Te Ara (plate boundaries in NZ); Ministry of Education Year 5 science guide. 🔎 confirm wording on Tāhūrangi."]]),
      K.ix("Plate Push","Plate Push","plates",
        [["CLICK","Press the buttons: push together, pull apart, slide past. Watch what builds up."],["SAY","“Which movement is Sichuan? Which is Aotearoa's Alpine Fault?”"],["ASK","“What do you notice before the slip?” ⏳"],["NOTE","This is a simple model. Real plate movement is slow and mostly unseen."]]),
      K.content("12 May 2008","The Wenchuan earthquake",
        "On **12 May 2008**, a **magnitude 7.9** earthquake struck Sichuan, about **80 km west-north-west of Chengdu**. It started about **19 km** underground, on a **thrust fault** where one block of rock was pushed up over another.\n\nMany people died. Landslides caused about **a third** of the deaths.",
        [["CARE","Brief and calm. Offer the opt-out again."],["SAY","Read the slide slowly. “This was real. Real families were hurt.”"],["NOTE","Source: USGS (S21). Figures: magnitude 7.9; ~80 km WNW of Chengdu; depth ~19 km. 🔎 verify 'about a third from landslides' against the USGS page before ERO. Do not quote the death toll; sources differ and it is not needed."]],
        { visual:{ map:{ theme:"paper", labels:true, road:false, places:["chengdu","xian"] }, size:760 } }),
      K.side("Looking at one world two ways","The ground and God's word",
        "God's word describes God setting the earth on its foundations (Psalm 104:5–9). He sets the boundaries of land and sea. He is in charge of the earth, and He cares for people when the earth shakes (Psalm 46:1–3).",
        "Psalm 104:5–9; Psalm 46:1–3 (paraphrase)",
        { text:"Many scientists say the Indian plate collided with Asia about 50 million years ago and that this pushed up the Himalayas. Our school teaches that the earth is thousands of years old, so we read those estimates as one view, and we do not mark anyone's answer by which view they hold.", src:"🔎 add USGS 'This Dynamic Earth' reference before ERO" },
        [["SAY","Read the box on the left first, then the side note. Keep the side note short."],["CARE","Never mark a student on which view they hold. Faith is not assessed."]]),
      K.content("Getting ready","How people prepare",
        "People prepare so that fewer are hurt: **drop, cover and hold on** when the shaking starts, keep **water and a torch** ready, know where to **meet** afterwards, and build **stronger buildings**.\n\nIn New Zealand, **Shake Out** drills practise this every year.",
        [["SAY","Read the slide. Practise 'drop, cover, hold' together."],["ASK","“What is one thing your family could keep ready?” ⏳"],["NOTE","🔎 Use the NZ Civil Defence (civildefence.govt.nz) wording for 'Drop, Cover, Hold' and Shake Out before ERO."]]),
      K.disc("What can we do to care for people after a disaster?","Think of people far away and people near us.",[["LISTEN","Pray; give; send help; check on neighbours; stay calm and kind."],["CARE","End on hope and action, not fear."]])
    ],
    paths:[
      { id:"A", name:"The Recorder", product:"Earthquake fact card", steps:["Draw a **cross-section** of two plates meeting.","Label **crust, fault, epicentre**.","Write **three facts** about Sichuan 2008."], flying:"Explain why the epicentre is not where the ground starts to slip." },
      { id:"B", name:"The Maker", product:"Prepare-for-a-quake poster", steps:["Design a **poster** with five ways to get ready.","Make **'Drop, Cover, Hold'** the biggest part.","Add **one thing to check** at home."], flying:"Add a rule for the first hour afterwards." },
      { id:"C", name:"The Storyteller", product:"A message of care", steps:["Write a **short, kind message** to a school in a place hit by an earthquake 🟡.","Say **what you hope** for them.","Read it to a partner."], flying:"Add a practical offer: what could a class actually send or do?" }
    ],
    supportedShort:"A labelled plate diagram to complete; a pre-drawn poster layout; sentence starters for the message.",
    flyingQ:"Why is it useful to practise 'Drop, Cover, Hold' even if an earthquake may never come?",
    lens:{ pillar:"manaaki", title:"A very present help",
      look:"Look again at the shaking ground: **people were frightened, and others came to help**.",
      ref:"Psalm 46:1–3",
      paraphrase:"God is our safe place and our strength, always ready to help in trouble. So we will not be afraid, even when the earth gives way and the mountains fall into the sea.",
      talk:[
        { q:"What does it mean that God is our refuge when things are shaking?", listen:"He is with us; He is bigger than the trouble." },
        { q:"How can we be a help to someone who is frightened?", listen:"Stay calm; listen; pray; do something kind." }
      ],
      live:"In your Field Journal, finish: **“When I'm scared, I can…”**" },
    clue:{ prompt:"The Wenchuan earthquake started about how many kilometres underground?", answer:19, explain:"About 19 km deep. Knot Clue 2 of 4!", working:"depth in km" },
    next:"Wednesday — Dr Aroha: gravity and the seismoscope",
    look:["Explains tectonic plates and faults","States key facts about 12 May 2008","Describes ways to prepare and to care"],
    rubric:[
      R("Plates and quakes","SC-ES",["Says the ground shakes.","“An earthquake shakes the ground.”"],["Explains plates and faults.","“Plates push and slip along a fault.”"],["Links movement to the kind of boundary.","“Where plates slide, rock sticks, then slips.”"],["I can say the ground shakes.","I can explain plates and faults.","I can link movement to the boundary."]),
      R("Place and facts","SS-G",["Finds Sichuan.","“It's in China.”"],["States key facts about 2008.","“12 May, magnitude 7.9, near Chengdu.”"],["Explains why landslides added to the harm.","“Mountain slopes slid and covered roads and towns.”"],["I can find Sichuan.","I can state key facts.","I can explain why landslides added harm."]),
      R("Preparing and caring","SS-P",["Says be careful.","“Stay safe.”"],["Describes Drop, Cover, Hold and a kit.","“Drop, cover, hold on; have water ready.”"],["Plans for a family or class with reasons.","“We'd meet by the gate because it's clear of buildings.”"],["I can say stay safe.","I can describe how to prepare.","I can plan for others."])
    ]
  });

  /* ---------------- WEDNESDAY · SCIENCE ---------------- */
  const wed = K.lesson({
    week:3, day:"wed", subject:"science", guide:"aroha",
    title:"Gravity and the Han Seismoscope",
    codes:["SC-P","SC-ES","TE-TK"],
    coverage:"Y5 Science: forces (gravity, balance, stability); how a tool can detect a hidden event (🔎 confirm wording on Tāhūrangi).",
    li:"We are learning how gravity makes things topple, and how an old Chinese instrument detected earthquakes.",
    sc:["I can say what gravity is.","I can explain why a wide, low object is stable.","I can describe how Zhang Heng's seismoscope worked, as far as we know."],
    vocab:[
      { w:"gravity", def:"the force that pulls everything towards the centre of the Earth" },
      { w:"force", def:"a push or a pull" },
      { w:"stable", def:"steady and hard to knock over" },
      { w:"centre of mass", def:"the point where an object's weight seems to be concentrated" },
      { w:"base", def:"the part an object stands on" },
      { w:"seismoscope", say:"SIZE-moh-skohp", def:"an instrument that shows an earthquake has happened, but does not measure it" },
      { w:"Zhang Heng", say:"jahng HUNG", def:"a Han scholar who made a famous seismoscope in 132 CE" },
      { w:"pendulum", def:"a weight hanging from a string that swings back and forth" },
      { w:"vibration", def:"a quick back-and-forth shaking" },
      { w:"detect", def:"to notice or find something" }
    ],
    prep:{ min:5, items:["Optional: blocks to build a tall narrow tower and a wide low one","Field Journals ready"] },
    care:["Keep the tone about wonder and design, not the disaster. Students who were upset yesterday may be quieter today.","Be honest: nobody today knows exactly how the 132 CE device worked."],
    hononga:"**GeoNet.** Aotearoa has a network of sensors across the country, run by GeoNet, that detect earthquakes and share the news quickly. Zhang Heng's seismoscope and GeoNet answer the same question: did the ground just move?",
    prior:"Students know gravity as 'things fall'. Few link gravity with stability. Yesterday's recall: plates, faults, epicentre.",
    guideMsg:{ who:"Dr Aroha", meta:"The lab · the third knot", msg:"Hi, team. Dr Aroha. Knot III is tied to a **bronze jar with eight dragons round it**, each holding a ball above a toad. **When the ground shakes far away, one ball drops.** **How could a jar feel something it can't see?**" },
    recall:{ kicker:"Recall Check · yesterday's quake", qs:[ { q:"What is a tectonic plate?", a:"A huge slab of Earth's crust." }, { q:"What does 'Drop, Cover, Hold' mean?", a:"Get down, shelter under something solid, and hold on." }, { q:"How deep was the 2008 quake?", a:"About 19 km." } ] },
    survey:"Gravity and balance; **Toppling Tower**; Zhang Heng's seismoscope in 132 CE; **Eight Dragons**; what we don't know; how GeoNet does it today.",
    prompt:"“What would you change to make it harder to knock over?”",
    mid:[
      K.content("A pull you can't see","Gravity",
        "**Gravity** is a force that pulls everything **towards the centre of the Earth**. It is why dropped things fall and why we stay on the ground.\n\nFor any object, gravity acts as if all its weight pulls from one point, the **centre of mass**. If that point is **over the base**, the object stays up. If it moves **past the edge**, the object topples.",
        [["SAY","Read the slide."],["ASK","“Why is a wide, low cup harder to knock over than a tall, thin one?” ⏳"],["LISTEN","Its centre of mass is low and over a wide base."],["NOTE","Sources: Ministry of Education Y5 science (forces); Science Museum Group. 🔎 confirm wording on Tāhūrangi."]]),
      K.ix("Build and topple","Toppling Tower","topple",
        [["CLICK","Choose a tower shape and press 'Tilt'. See which one topples first."],["SAY","“Predict first, then test.”"],["ASK","“Which shape stayed up longest? Why?” ⏳"],["LISTEN","Low and wide base; centre of mass over the base."]]),
      K.content("132 CE","Zhang Heng's seismoscope",
        "In **132 CE**, the Han scholar **Zhang Heng** presented a bronze **seismoscope**: a large jar with **eight dragon heads** around it, each holding a ball above an open-mouthed **toad** (or frog).\n\nWhen an earthquake shook the ground far away, a ball dropped from **one** dragon into a toad's mouth. The direction told the court **which way to look**.",
        [["SAY","Read the slide."],["ASK","“What useful message does a falling ball give an emperor?” ⏳"],["LISTEN","An earthquake happened; where it came from; send help."],["NOTE","Sources: Britannica (Zhang Heng); Science Museum Group (seismoscope). Say 'toads' or 'frogs'; sources differ."]]),
      K.ix("Eight dragons","Eight Dragons","dragons",
        [["CLICK","Press 'Shake'. One ball drops. Which direction did the shake come from?"],["SAY","“A shake from the east pushes the swinging weight towards the west. Which ball drops?”"],["ASK","“Why eight dragons instead of four?”"],["NOTE","A model, not the real mechanism."]]),
      K.content("Honest science","What we don't know",
        "Nobody today knows **exactly** how the 132 CE device worked inside. Scientists have built **models** using a **pendulum** (a heavy weight on a string) that swings when the ground shakes and knocks a lever.\n\nA good scientist says: **here is what we know; here is a good idea; here is what we can't be sure of.**",
        [["SAY","Read the slide."],["ASK","“Why is 'we're not sure' an honest and useful thing to say?” ⏳"],["LISTEN","It shows what is evidence and what is a guess."],["NOTE","Sources: Britannica; Science Museum Group (mechanism unknown)."]])
    ],
    paths:[
      { id:"A", name:"The Recorder", product:"Annotated seismoscope diagram", steps:["Draw the **jar with eight dragons**.","Label **dragon, ball, toad, jar**.","Write what we **know** and what we **don't know**."], flying:"Explain why the device could show direction but not strength." },
      { id:"B", name:"The Maker", product:"Stable-tower challenge", steps:["Build the **tallest tower** you can from cards or blocks that **survives a table tap**.","Draw your tower and mark its **centre of mass**.","Say what you changed after each test."], flying:"Explain how a wider base changed your result." },
      { id:"C", name:"The Storyteller", product:"Court announcement 🟡", steps:["With a partner, perform a **Han court scene**: Zhang Heng shows the emperor his invention.","Include **what it does** and **why it helps**.","Keep it clearly story."], flying:"Add a sceptical official who doubts it. How does Zhang Heng answer?" }
    ],
    supportedShort:"A labelled diagram to complete; a shorter tower challenge with a card-stack; sentence starters for the court scene.",
    flyingQ:"Why could the seismoscope show which direction, but not how strong?",
    lens:{ pillar:"mohio", title:"The foundations",
      look:"Look again at the seismoscope: **it works because everything is set in the right place**.",
      ref:"Job 38:4–6",
      paraphrase:"God asked Job: 'Where were you when I laid the earth's foundations? Who set its measurements? What holds up its base?'",
      talk:[
        { q:"What does it say about God that He set the earth's foundations?", listen:"He is the maker; He is wise; He holds all things steady." },
        { q:"How is a scientist's careful testing a way of respecting God's world?", listen:"We study what He made, honestly, and say what we don't know." }
      ],
      live:"In your Field Journal, finish: **“Something about God's world I'd like to understand is…”**" },
    clue:{ prompt:"How many dragons are on Zhang Heng's seismoscope?", answer:8, explain:"8 dragon heads. Knot Clue 3 of 4!", working:"dragon heads" },
    next:"Thursday — Old Yu: build a seismoscope model",
    look:["States what gravity is","Explains stability using base and centre of mass","Describes the seismoscope and what we don't know"],
    rubric:[
      R("Gravity and stability","SC-P",["Says gravity pulls things down.","“Things fall.”"],["Explains a stable shape.","“A wide, low base is harder to topple.”"],["Uses centre of mass.","“It topples when the centre of mass is past the edge.”"],["I can say gravity pulls things down.","I can explain a stable shape.","I can use centre of mass."]),
      R("Detecting hidden events","SC-ES",["Says it showed an earthquake.","“It shows earthquakes.”"],["Describes how it worked.","“A ball dropped from the dragon facing the shake.”"],["Says what we know and don't.","“We know what it did; we're not sure how it worked inside.”"],["I can say what it did.","I can describe how it worked.","I can say what we know and don't."]),
      R("Testing","TE-TK",["Tries a tower.","“I built one.”"],["Tests and records.","“Wide towers lasted longer.”"],["Improves after tests.","“I added a base and it survived more taps.”"],["I can try a tower.","I can test and record.","I can improve after testing."])
    ]
  });

  /* ---------------- THURSDAY · TECHNOLOGY ---------------- */
  const thu = K.lesson({
    week:3, day:"thu", subject:"technology", guide:"yu",
    title:"Build a Seismoscope Model",
    codes:["TE-TP","TE-TK","SC-P"],
    coverage:"Technology (NZC L3): brief, planning, developing an outcome, testing and evaluating; Science: forces and stability (🔎 confirm wording on Tāhūrangi).",
    li:"We are learning to build and test a model that shows which direction a shake came from.",
    sc:["I can build a model with four catchers.","I can test it by tapping from different sides.","I can improve it and explain why."],
    vocab:[
      { w:"model", def:"a smaller or simpler version of something that shows how it works" },
      { w:"catcher", def:"a cup or tray set to catch a falling ball" },
      { w:"pendulum", def:"a weight hanging from a string that swings back and forth" },
      { w:"tap", def:"to hit lightly" },
      { w:"direction", def:"the way something points or moves" },
      { w:"test", def:"to try something to see whether it works" },
      { w:"evaluate", def:"to judge how well something worked" },
      { w:"sensitive", def:"quick to react to a small change" },
      { w:"frame", def:"a stiff outline that holds a model up" },
      { w:"improve", def:"to make something better after testing" }
    ],
    prep:{ min:10, items:["Per pair: a cardboard box or tube, string, a small ball or bead, four small cups, tape, a base board","Scissors for cutting cardboard (adult-supervised); tape and glue","Optional: a compass to mark N, E, S, W"] },
    safety:["Scissors: cut away from your body; carry closed, point down.","Keep tapping gentle: tap the table, not the model.","Small balls and beads on the floor are a slip risk: pick them up straight away."],
    safetyNote:"Scissor and floor rules.",
    care:["This is a model of an old idea, not the real mechanism, and not a way to predict earthquakes. Say so.","Students who were upset by Tuesday may enjoy a calm, building lesson. Don't mention the quake again unless they do."],
    hononga:"**A sensor for our place.** GeoNet has sensors across Aotearoa. Our class model is a tiny version of the same idea: something that shows the ground has moved.",
    prior:"Students know the idea from yesterday: a swinging weight knocks something one way. Today they build and test it.",
    guideMsg:{ who:"Old Yu", meta:"A workshop · cardboard and string", msg:"Morning, team. Old Yu. We're building **a little seismoscope**: a hanging ball in a frame with **four catchers** around it. **Tap the table from one side and the ball should swing to a catcher.** First go won't be right. **That's what the second go is for.**" },
    recall:{ kicker:"Recall Check · yesterday's seismoscope", qs:[ { q:"What is gravity?", a:"A force pulling things towards the centre of the Earth." }, { q:"Why is a wide base stable?", a:"The centre of mass stays over it." }, { q:"How many dragons on Zhang Heng's jar?", a:"Eight." } ] },
    survey:"The brief; plan the frame; hang the pendulum; place four catchers; test by tapping from each side; improve once.",
    surveyDo:"Watch the demo; draw the plan; collect the materials.",
    prompt:"“What did you change after the first test, and why?”",
    mid:[
      K.brief("Design brief: the Table Seismoscope","A class that wants to know which way the table was shaken","A small model with a hanging weight and four catchers",["Made from **recycled materials**","Has **four catchers**: N, E, S, W","Ball lands in the catcher **on the side opposite the tap** (or the same side: test and record)","Works **three times in a row**"],
        [["SAY","Read the brief. “Which would you say should be on the side of the tap: the ball or the catcher? Test it.”"],["NOTE","Either direction is fine; students must record what they find."]]),
      K.content("How to build it","Four steps",
        "1. **Make a frame**: a box or tube standing on a base.\n2. **Hang the pendulum**: a small ball on string from the top, hanging in the middle.\n3. **Set four catchers** (cups) round it, marked **N, E, S, W**.\n4. **Test**: tap the table gently from one side and watch.",
        [["SAY","Read the steps."],["CLICK","Demonstrate the pendulum swing once."],["ASK","“What will you change if the ball doesn't move?” ⏳"],["LISTEN","A lighter ball; a longer string; closer catchers."],["SAFETY","Scissors and small balls: see the rules."]]),
      K.safety("Workshop rules",[ { icon:"✂️", t:"Scissors", d:"Cut away from you. Carry closed, point down." }, { icon:"🔵", t:"Small balls", d:"Pick them up straight away: they roll." }, { icon:"👋", t:"Gentle taps", d:"Tap the table, not the model." } ],"Say these before the make."),
      K.content("Fix the second try","Test and improve",
        "Test it **three times from each side** and record where the ball goes.\n\nThen choose **one change**: a longer string, a lighter ball, a closer catcher. Test again.\n\nA good maker keeps notes: **what I changed, what happened.**",
        [["SAY","Read the slide."],["ASK","“Why change only one thing at a time?” ⏳"],["LISTEN","So you know which change made the difference: a fair test."]])
    ],
    paths:[
      { id:"A", name:"The Recorder", product:"Test log", steps:["Make a **table**: tap side, ball lands in.","Record **three taps** from each side.","Write what you notice."], flying:"Explain any result that surprised you." },
      { id:"B", name:"The Maker", product:"Decorated frame", steps:["Decorate your frame with **eight carefully drawn dragons** or a pattern of your own.","Check it still works after decorating.","Label N, E, S, W clearly."], flying:"Explain how decoration could change how your model works." },
      { id:"C", name:"The Storyteller", product:"Demonstration", steps:["Prepare a **one-minute demonstration**.","Explain **what the model shows** and **what it cannot do**.","Present to a group."], flying:"Explain how a real network of sensors is better than one model." }
    ],
    supportedShort:"Pre-cut frame and catchers; a step card with pictures; a partner to tap.",
    flyingQ:"Why is one model not enough to find the centre of a real earthquake?",
    lens:{ pillar:"manaaki", title:"Wise building",
      look:"Look again at your model: **a good design takes planning and patience**.",
      ref:"Proverbs 24:3–4",
      paraphrase:"By wisdom a house is built, and by understanding it is made secure. By knowledge its rooms are filled with good and precious things.",
      talk:[
        { q:"What does it mean to build with wisdom?", listen:"Plan, test, fix mistakes, think of others." },
        { q:"How can our building keep people safe?", listen:"Strong foundations, tested designs, listening to experts." }
      ],
      live:"In your Field Journal, finish: **“Something I'd build to help people is…”**" },
    clue:{ prompt:"How many catchers does our model have (N, E, S and W)?", answer:4, explain:"Four catchers. Knot Clue 4 of 4!", working:"N, E, S, W" },
    next:"Friday — Wen Hui: ink-wash mountains",
    look:["Builds a model with four catchers","Tests from each side and records","Improves one thing and explains why"],
    rubric:[
      R("Making","TE-TP",["Builds a frame with help.","A box with string."],["Builds a working model.","“The ball swings to a catcher.”"],["Improves after testing.","“A longer string made it swing further.”"],["I can build with help.","I can build a working model.","I can improve after testing."]),
      R("Testing","SC-P",["Tests once.","“I tapped it.”"],["Tests from each side and records.","“Three taps each side.”"],["Explains results using forces.","“The ball keeps moving one way because of its inertia.”"],["I can test once.","I can test each side and record.","I can explain results."]),
      R("Evaluating","TE-TK",["Says if it worked.","“It worked.”"],["Evaluates against the brief.","“It has four catchers and works three times.”"],["Explains the limits of the model.","“It can't tell strength, only side.”"],["I can say if it worked.","I can evaluate against the brief.","I can explain its limits."])
    ]
  });

  /* ---------------- FRIDAY · ART ---------------- */
  const fri = K.lesson({
    week:3, day:"fri", subject:"art", guide:"wenhui",
    title:"Ink-Wash Mountains: Shan Shui",
    codes:["VA-UC","VA-PK","VA-DI"],
    coverage:"Visual Arts (NZC L3): practical knowledge (ink, wash, tone), developing ideas, understanding art in context (🔎 confirm wording on Tāhūrangi).",
    li:"We are learning to paint misty mountains with ink and water, using light and dark.",
    sc:["I can make pale, medium and dark ink tones.","I can show distance by making far mountains paler.","I can explain what I left empty, and why."],
    vocab:[
      { w:"ink wash", def:"ink thinned with water to make soft pale tones" },
      { w:"shan shui 山水", say:"shahn shway", def:"'mountain-water': Chinese landscape painting of mountains, rivers and mist" },
      { w:"tone", def:"how light or dark a colour is" },
      { w:"mist", def:"thin cloud low to the ground" },
      { w:"layer", def:"one level of a picture, front to back" },
      { w:"foreground", def:"the part of a picture nearest to you" },
      { w:"distance", def:"how far away something looks" },
      { w:"empty space", def:"parts of the paper left blank on purpose" },
      { w:"brush", def:"a tool for painting; soft Chinese brushes hold lots of ink and water" },
      { w:"balance", def:"arranging parts so a picture feels steady" }
    ],
    prep:{ min:10, items:["Brushes, black ink or watered paint, white or cream paper, water pots, paper towels","Aprons; newspaper on tables","Optional: tissue to dab the mist"] },
    safety:[],
    safetyNote:"Ink-room rules.",
    care:["Paint your own mountains. Don't copy a famous painting.","These landscapes are not religious icons; if a student asks about temples in the pictures, keep it to history and architecture."],
    hononga:"**Landscape as story.** In Aotearoa, mountains and rivers are named in stories and whakapapa; many are tūpuna (ancestors) to iwi. A landscape holds meaning, and different peoples paint what is dear to them. Ashburton has the Southern Alps in view on a clear day.",
    prior:"Last week students made strokes; today they use water and tone. Some may find ink hard to control: reassure that accidents become mist.",
    guideMsg:{ who:"Wen Hui", meta:"The studio · mist and ink", msg:"Welcome. Wen Hui. This week's thread runs through **mountains and mist**. Chinese painters painted them not by showing every rock, but by **leaving space for the mist**. **What you leave out is part of the picture.**" },
    survey:"Look at the layers; mix three tones (**Mountain Mist** or Stroke Lab); paint far to near; leave empty space; ink-room rules; the Abacus Lock.",
    prompt:"“What did you leave empty, and why?”",
    mid:[
      K.content("What is shan shui?","Mountain-water paintings",
        "**Shan shui** means **'mountain-water'**. Painters showed mountains rising out of mist, with rivers and tiny people beneath them.\n\nThey used **ink and water**: dark ink for what is **near**, pale grey for what is **far**. The **empty paper** becomes mist and sky.",
        [["SAY","Read the slide."],["ASK","“How can pale grey make a mountain look far away?” ⏳"],["LISTEN","Far things look paler and softer in real life too."],["NOTE","🔎 Add a museum source on shan shui (e.g. Metropolitan Museum 'Landscape Painting in Chinese Art') before ERO."]]),
      K.ix("Layers of mist","Mountain Mist","mountainmist",
        [["CLICK","Press the layer buttons to add or remove mountain layers."],["SAY","“Each layer is paler than the one in front.”"],["ASK","“What happens to depth when you take a layer away?” ⏳"]]),
      K.ix("Light to dark","Stroke Lab","strokelab",
        [["CLICK","Try Light, Medium and Heavy pressure. Make three tones."],["SAY","“A mountain needs three tones: far, middle, near.”"],["ASK","“Which brush load makes mist?”"]]),
      K.safety("Ink-room rules",[ { icon:"👕", t:"Cover up", d:"Old shirts or aprons." }, { icon:"💧", t:"Water pots", d:"Two hands; wash brushes in the sink." }, { icon:"🌫️", t:"Leave space", d:"Blank paper is part of the picture." } ],"Say these before any painting.")
    ],
    paths:[
      { id:"A", name:"The Recorder", product:"Tone strip and sketch", steps:["Make a **tone strip** from palest to darkest.","Sketch **three mountain layers**.","Label **far, middle, near**."], flying:"Explain how tone makes distance." },
      { id:"B", name:"The Maker", product:"Ink-wash landscape", steps:["Paint the **far mountains** palest first.","Add **middle** then **near** in darker tones.","Leave **empty space** for mist and add one tiny bridge or boat."], flying:"Explain what you left empty and what that does." },
      { id:"C", name:"The Storyteller", product:"Artist's statement", steps:["Look at your finished or part-finished picture.","Write **four sentences**: what, how, one problem, one surprise.","Share with a partner."], flying:"Compare your picture to a partner's and say what each did differently." }
    ],
    supportedShort:"A printed tone strip to follow; pre-drawn mountain outlines; a partner to dab the mist.",
    flyingQ:"Why can empty space make a landscape more powerful, not less?",
    lens:{ pillar:"aroha", title:"The mountains declare",
      look:"Look again at your mountains: **someone made the real ones, and they are beautiful**.",
      ref:"Psalm 121:1–2",
      paraphrase:"I lift my eyes to the mountains. Where does my help come from? My help comes from the Lord, who made heaven and earth.",
      talk:[
        { q:"What does it mean that the Lord made the mountains?", listen:"He is bigger than the biggest mountain; He cares for us." },
        { q:"How can painting a mountain help us notice it?", listen:"We slow down and really look." }
      ],
      live:"In your Field Journal, finish: **“Something beautiful I notice around here is…”**" },
    seal:42, sealSum:"11 + 19 + 8 + 4 = 42.",
    abacusNote:"42: tens rod = four bottom beads (40); ones rod = two bottom beads (2).",
    sealExplain:"11 + 19 + 8 + 4 = 42.",
    smuggler:{ msg:"Great emperors take what they want. Be like him.", ask:"Why does the Smuggler admire the First Emperor? What does the class think about taking what you want?", notes:[["LISTEN","He wants to take the silk. Taking what isn't yours isn't greatness. Good rulers serve."]] },
    next:"Next week — Knot IV: The Honest Scale",
    look:["Mixes three ink tones","Uses paler tone for distance","Explains what they left empty"],
    rubric:[
      R("Tone and wash","VA-PK",["Makes dark and light marks.","Some dark, some light."],["Makes three clear tones.","“Pale, medium, dark.”"],["Controls tone to build depth.","“Far mountains are palest, near are darkest.”"],["I can make dark and light.","I can make three tones.","I can build depth with tone."]),
      R("Composition","VA-DI",["Paints a mountain.","One mountain."],["Layers mountains with empty space.","“Three layers and a misty gap.”"],["Balances layers and empty space on purpose.","“I left a blank river so the eye travels.”"],["I can paint a mountain.","I can layer mountains.","I can balance layers and space."]),
      R("Talking about art","VA-UC",["Says what they made.","“Mountains.”"],["Explains a choice.","“I left space for mist.”"],["Compares with another work.","“Mine is darker in front; hers is softer.”"],["I can say what I made.","I can explain a choice.","I can compare works."])
    ]
  });

  K.week({
    n:3,
    story:"Knot III is tied to a clay soldier's hand. This week the historians meet the First Emperor and his standards; the geographers learn how the ground moves; the scientists meet gravity and a dragon-decorated jar; the inventors build a seismoscope model; and the artists paint mountains in mist.",
    hononga:"One metre for everyone (Mon) · our own shaky land (Tue) · GeoNet sensors (Wed) · a sensor for our place (Thu) · mountains as ancestors (Fri).",
    answer:42,
    reveal:"🟡 **Knot III loosens!** The thread tugs towards the west, along a narrow corridor between mountains and desert. Three down, seven to go. Next week: *The Honest Scale*.",
    lessons:[mon, tue, wed, thu, fri]
  });
})(window.BM);
