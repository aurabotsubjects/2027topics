/* ==========================================================
   WEEK 2 — KNOT II · BONE AND BRONZE
   Built with BM.kit (data/kit.js). Facts are sourced in data/sources2.js.
   ========================================================== */
(function(BM){
  "use strict";
  const K = BM.kit, R = K.R;

  /* ======================= MONDAY · HISTORY ======================= */
  const mon = K.lesson({
    week:2, day:"mon", subject:"history", guide:"meilin",
    title:"Writing and Bronze: The Shang at Anyang",
    codes:["SS-H","SS-P","EN","RE"],
    coverage:"Y5 History: dynasties (the Shang); artefacts and writing as evidence; why writing matters to rulers (🔎 confirm wording on Tāhūrangi). Y5–6 History practices: sources and chronology.",
    li:"We are learning how the Shang used writing and bronze, and why writing helps a ruler.",
    sc:["I can explain what oracle bones were used for.","I can describe how a bronze vessel was made and used.","I can say why writing helps a ruler."],
    vocab:[
      { w:"Anyang", say:"ahn-YAHNG", def:"the last capital of the Shang, in northern China; where thousands of oracle bones were found" },
      { w:"oracle bone", def:"a cow shoulder blade or turtle shell with questions carved on it, used to ask the ancestors about the future" },
      { w:"ancestor", def:"a person in your family who lived long before you" },
      { w:"bronze", def:"a strong metal made by mixing copper with tin" },
      { w:"vessel", def:"a container, such as a bowl, jar or cup" },
      { w:"mould", def:"a hollow shape that molten metal is poured into so that it sets in that shape" },
      { w:"molten", def:"melted into liquid by great heat" },
      { w:"ritual", say:"RICH-oo-al", def:"a set of actions done in a special way, often as part of belief or ceremony" },
      { w:"pictograph", def:"a picture used as a sign for a word or idea" },
      { w:"bamboo tablet", def:"a thin strip of bamboo used for everyday writing in early China; they rot, so few survive" }
    ],
    prep:{ min:5, items:["Optional: a small piece of clay or Play-Doh per pair for the casting demo","Field Journals ready","A museum image of a Shang bronze vessel to show (describe, don't copy: see sources)"] },
    care:["Shang royal tombs held human sacrifices, and oracle bones were used to ask spirits questions. Say it once, plainly and briefly, without detail: “Every person was made in God's image (Genesis 1:27), which is why we remember them honestly.” Oracle-bone divination is history, never a classroom activity.","Invite (never require) students with Chinese heritage to share. Never ask a child to speak for “Chinese people”."],
    hononga:"**What do we write down, and why?** Our school keeps records: rolls, reports, class rules. Writing lets people far away and long after us know what we decided. Compare with Week 1's Ashburton story: how do we know the date the ferry was built? Someone wrote it down.",
    prior:"Last week: legend vs evidence and the Shang timeline. Most students will not yet know that oracle bones were writing, or that the Shang were famous for bronze.",
    guideMsg:{ who:"Dr Mei-Lin", meta:"The museum · the second knot", msg:"Welcome back, team. Knot II is tied around a **scrap of bone with scratches on it**. They look like marks, but I think they might be **words**. **Who in the Shang could read them, and what would they have written?**" },
    recall:{ kicker:"Recall Check · last week's Knot I", qs:[ { q:"What number opened the Abacus Lock for Knot I?", a:"563 — from the four Knot Clues." }, { q:"What is the difference between a legend and evidence?", a:"A legend is a story people tell; evidence is something we can check." }, { q:"About how many years did the Shang last?", a:"About 554 years (1600 to 1046 BCE)." } ] },
    survey:"Anyang and the last Shang capital on the map; oracle bones; **Evidence Match**; **Bronze Casting Steps**; the lost bamboo writing; the tomb of Fu Hao; 🕊️ care note.",
    prompt:"“What is this telling us, and what is it hiding?”",
    mid:[
      K.content("The last capital of the Shang","Anyang: a city of kings",
        "Anyang was the Shang capital for about **200 years**, from about **1250 to 1050 BCE**. Archaeologists have dug up palaces, tombs, workshops and **thousands of oracle bones** there.\n\nThe Shang kings used writing and bronze to rule, and to keep in touch with their **ancestors**.",
        [["SAY","Read the slide. “Anyang was a big, busy city: kings, craftspeople, scribes and farmers.”"],["CLICK","Press → once. (There is no animation here: point to Anyang on the map.)"],["ASK","“Why might a king want to keep a record of his decisions?”"],["NOTE","Sources: History.com (Anyang about 1250–1050 BCE); Britannica (Shang dates). 🔎 add a museum source (e.g. Metropolitan Museum or British Museum Anyang page) before ERO."]],
        { visual:{ map:{ theme:"paper", labels:true, road:false, places:["anyang","luoyang","xian"] }, size:760 } }),
      K.content("Writing on bone","What are oracle bones?",
        "Shang kings asked their ancestors **questions about the future**: *Will the harvest be good? Will the king be well?* The question was carved on a **cow shoulder blade or a turtle shell**. The bone was heated until it **cracked**, and the cracks were read as the answer.\n\nThese are the **earliest known Chinese writing**. We use them to learn about Shang life and beliefs.",
        [["SAY","Read the slide. “Notice: the bones are history for us. We learn what the Shang believed; we do not do this ourselves.”"],["ASK","“If you wanted to ask an important question, who would you ask? What does the Bible say about asking God?”"],["LISTEN","Pray; ask Him; trust Him. (Compare Deuteronomy 18:10–12: God's people were not to use divination.)"],["CARE","One calm line: the Shang also used bones to ask about sacrifices. We leave it there."],["NOTE","Sources: History.com (Smithsonian curator). 🔎 number of different characters on oracle bones: sources vary, so say “thousands of bones” only."]]),
      K.ix("Which evidence tells us what?","Evidence Match","matcher",
        [["SAY","“Each source tells us different things. Match the source to what it can tell a historian.”"],["CLICK","Click one on the left, then its match on the right. Wrong answers just try again."],["ASK","“Which one tells us about ordinary people? Why is it hard to find?”"],["LISTEN","The bamboo writing, because it rotted. We know a lot about kings and little about farmers."],["NOTE","Sources: Britannica (bronzes, Shang); History.com (Fu Hao tomb, bamboo). 🔎 confirm the tomb numbers (more than 440 bronzes and 590 jade objects) against the Britannica page before ERO."]],
        { pairs:[
          { l:"An oracle bone", lic:"🦴", r:"Questions put to the ancestors: the cracks were “read”", why:"The earliest known Chinese writing, mainly the kings' questions." },
          { l:"A bronze vessel", lic:"🔔", r:"Made in a mould and used in rituals and feasts", why:"Bronze vessels show craft skill and the wealth of the king and his family." },
          { l:"Bamboo tablets", lic:"🎋", r:"Everyday writing that has not survived", why:"Bamboo rots. So we know more about kings than ordinary people." },
          { l:"The tomb of Fu Hao", lic:"👑", r:"A royal woman buried with hundreds of bronze and jade objects", why:"A rich find: she was a real Shang royal woman. Objects are evidence, even with no writing beside them." }
        ], tip:"Click an item on the left, then its match on the right.", done:"**All matched!** A historian puts together *what survived* and asks what *didn't*." }),
      K.ix("How was a bronze vessel made?","Bronze Casting Steps","sequencer",
        [["SAY","“Shang craftspeople made huge, detailed vessels by pouring molten bronze into moulds. Put the four steps in order.”"],["CLICK","Click the cards in order, 1 to 4. Press ‘Check order’."],["ASK","“Why did they need a mould in pieces?” ⏳"],["LISTEN","So they could take it apart after the metal set, and so the pattern could be cut into the clay first."],["NOTE","🔎 Check the wording of the four steps against the Britannica ‘Chinese bronzes’ page (S4) before ERO. Optional demo: press clay round a coin to make a mould, then pour in plaster (adult only)."]],
        { items:[
          { icon:"🧱", t:"Shape a model", d:"Make the vessel in clay and carve the pattern." },
          { icon:"🧩", t:"Make the mould", d:"Press clay round the model and cut it into pieces." },
          { icon:"🔥", t:"Pour the bronze", d:"Fit the pieces together and pour in the molten metal." },
          { icon:"✨", t:"Finish it", d:"Break the mould, then file and polish the bronze." }
        ], tip:"Click the four cards in the right order.", done:"**Right!** Casting in clay moulds let Shang craftspeople make vessels with very fine patterns.", seed:9 }),
      K.content("Why does a ruler need writing?","Writing is power",
        "Writing lets a ruler **send orders** far away, **keep records** (like how much grain is stored), and **remember** what was decided.\n\nIt also lets people today know what the Shang thought. Without writing, we only have objects to guess from.\n\n**Think:** if a king could not write, what would be hard?",
        [["SAY","Read the slide."],["ASK","“If you were the king, what would you write down first?” ⏳"],["LISTEN","Tax; armies; calendar; names; orders."],["NOTE","Link to Week 5: writing, trade and the road."]])
    ],
    paths:[
      { id:"A", name:"The Recorder", product:"Museum label for a bronze vessel", steps:["Choose a **Shang bronze vessel** from the slides or the museum image.","Write a **museum label**: **what it is**, **how it was made**, **what it was used for**.","Add **one question** the vessel leaves unanswered."], flying:"Why do historians say a bronze vessel is a “primary source” even with no writing on it?" },
      { id:"B", name:"The Maker", product:"Clay or foil relief of a pattern", steps:["Roll a small slab of clay (or press foil over string).","Press **animals, spirals or lines of your own design**: no copying of sacred designs.","Add a **label card**: what your pattern might say about its maker."], flying:"Explain why your pattern is original and what makes it look “Shang-like” without copying one." },
      { id:"C", name:"The Storyteller", product:"Interview: “Why write down questions on a bone?”", steps:["Work with a partner: one **historian**, one **Shang scribe** 🟡.","Prepare **three questions** for the scribe.","Perform a **one-minute interview**. Keep it clearly story: no real quotes."], flying:"Add a fourth voice: a farmer who never learned to write. What would they say?" }
    ],
    supportedShort:"Pre-written label frames (“This is a… It was made by… It was used for…”); a photo of the vessel; pre-cut clay slabs.",
    flyingQ:"Why do historians count objects as evidence when there's no writing on them?",
    lens:{ pillar:"aroha", title:"Made in God's image",
      look:"Look again at the bronze vessel: **someone's hands** shaped every line of the pattern.",
      ref:"Genesis 1:27",
      paraphrase:"God made people to be like him. He made every one of them, male and female, in his own image.",
      talk:[
        { q:"What does it mean that every person, king or farmer, is made in God's image?", listen:"Every person has worth: rich or poor, famous or forgotten." },
        { q:"How can remembering that change how we study people from long ago?", listen:"We tell their story carefully and honestly, and don't make fun." }
      ],
      live:"In your Field Journal, finish: **“One thing every person in history has in common with me is…”**" },
    clue:{ prompt:"Anyang was occupied from about 1250 BCE to 1050 BCE. How many years is that?", answer:200, explain:"1250 − 1050 = 200 years. Knot Clue 1 of 4 for the week!", working:"1250 − 1050" },
    next:"Tuesday — Tariq: the bamboo forest",
    look:["Explains what oracle bones were used for","Describes how a bronze vessel was cast","Gives a reason why writing helps a ruler"],
    rubric:[
      R("Evidence","SS-P",["Names a Shang source.","“An oracle bone.”"],["Says what a source tells us.","“Oracle bones tell us what the king asked his ancestors.”"],["Compares two sources and what each hides.","“Bronzes show wealth; bamboo would show daily life, but it rotted.”"],["I can name a source.","I can say what a source tells us.","I can compare two sources."]),
      R("Making things","SS-H",["Knows bronze is a metal.","“It's a metal.”"],["Describes the casting steps in order.","“Make a model, make a mould, pour the metal, finish it.”"],["Explains why casting needs skill and planning.","“The mould in pieces lets them make very detailed shapes.”"],["I can say what bronze is.","I can describe how bronze was cast.","I can explain why casting needed skill."]),
      R("Why writing matters","EN",["Says writing is useful.","“You can remember things.”"],["Explains one way writing helps a ruler.","“He can send orders without going himself.”"],["Compares a ruler with and without writing.","“Without writing he'd have to trust memory; with it he can check the records.”"],["I can say writing is useful.","I can explain how it helps a ruler.","I can compare ruling with and without writing."])
    ]
  });

  /* ======================= TUESDAY · GEOGRAPHY ======================= */
  const tue = K.lesson({
    week:2, day:"tue", subject:"geography", guide:"tariq",
    title:"The Bamboo Forest: Biomes and Ecosystems",
    codes:["SS-G","SC-LW","EN"],
    coverage:"Y5 Geography/Science: biomes and ecosystems; producers, consumers and decomposers; temperate forests (🔎 confirm wording on Tāhūrangi).",
    li:"We are learning what a biome is, using the bamboo forests of Sichuan.",
    sc:["I can say what a biome and an ecosystem are.","I can name a producer, a consumer and a decomposer.","I can explain why bamboo forests matter for giant pandas."],
    vocab:[
      { w:"biome", say:"BY-ohm", def:"a very large area with a particular climate and the plants and animals that live there, such as a forest or a desert" },
      { w:"ecosystem", say:"EE-koh-sis-tum", def:"all the living things in one place and how they depend on each other and on their surroundings" },
      { w:"producer", def:"a living thing that makes its own food, usually a plant using sunlight" },
      { w:"consumer", def:"a living thing that eats other living things" },
      { w:"decomposer", say:"dee-kum-POH-zer", def:"a living thing, such as a fungus or bacteria, that breaks down dead plants and animals and returns nutrients to the soil" },
      { w:"food web", def:"many food chains joined up, showing who eats what in an ecosystem" },
      { w:"habitat", def:"the natural home of a plant or animal" },
      { w:"temperate", def:"not very hot and not very cold; with four seasons" },
      { w:"deforestation", def:"cutting down or clearing large areas of forest" },
      { w:"Sichuan", say:"SICH-wahn", def:"a large province in south-west China, home to many wild giant pandas" }
    ],
    prep:{ min:0, items:["Nothing to prepare: it's all on screen","Optional: pictures of NZ native bush for the Hononga slide"] },
    care:["Keep the focus on the forest and its animals. The 2008 earthquake is next week; don't raise it today.","Be accurate about pandas: they are bears and eat almost only bamboo. Avoid cute-animal stereotypes of China."],
    hononga:"**Our own forests.** Aotearoa's native forests also have producers, consumers and decomposers: a **kererū** eats berries and spreads the seeds, and fungi on the forest floor break down fallen leaves. Every forest depends on all its parts.",
    prior:"Students will know pandas but few will know why they live only in certain mountain forests, or the words producer, consumer and decomposer (Year 4–5 science). Yesterday's recall: bronze, oracle bones, writing.",
    guideMsg:{ who:"Tariq", meta:"A misty mountainside · the second knot", msg:"Morning, team! Tariq here. I'm in the mountains of **Sichuan**, in a forest so thick with bamboo you can hardly see the sky. Knot II's thread is tied to a **bamboo stalk**. I wonder **why this one plant matters so much**, and **who would suffer if it disappeared**." },
    recall:{ kicker:"Recall Check · yesterday's Shang", qs:[ { q:"What were oracle bones used for?", a:"Asking questions of the ancestors; the cracks were read. Earliest known Chinese writing." }, { q:"What is bronze made from?", a:"Copper mixed with tin." }, { q:"Why does a ruler need writing?", a:"To send orders, keep records and remember what was decided." } ] },
    survey:"What is a biome? Producers, consumers, decomposers; the **Forest Food Web** (remove the bamboo); **Biome Sorter**; panda facts (WWF); caring for the forest.",
    prompt:"“What would happen to the forest if…?”",
    mid:[
      K.content("What is a biome?","Living things and their home",
        "A **biome** is a very large area with its own climate and its own plants and animals, such as a **forest**, a **desert** or a **grassland**.\n\nInside a biome there are many **ecosystems**: communities of living things that **depend on each other** and on the soil, water and sunlight around them.\n\nThe mountains of Sichuan have **temperate forests** with bamboo growing under the trees.",
        [["SAY","Read the slide. “A biome is the big picture. An ecosystem is the community inside it.”"],["ASK","“What biome do we live in? What biome is Sichuan's forest?” ⏳"],["LISTEN","Temperate grassland and farmland near Ashburton; Sichuan: temperate forest."],["NOTE","Sources: Ministry of Education Year 5 science and social sciences guides (biomes, ecosystems, nutrient cycles). 🔎 confirm wording on Tāhūrangi."]],
        { visual:{ map:{ theme:"paper", labels:true, road:false, places:["chengdu","xian"] }, size:760 } }),
      K.cards("Every ecosystem has three jobs","Producers, consumers, decomposers",[
        { icon:"🌿", t:"Producers", d:"Plants make their own food from sunlight. In the forest: **bamboo**, trees, ferns.", foot:"Make food" },
        { icon:"🐼", t:"Consumers", d:"Animals eat plants or other animals. In the forest: **pandas**, insects, birds.", foot:"Eat food" },
        { icon:"🍄", t:"Decomposers", d:"Fungi and bacteria break down dead things and return nutrients to the **soil**.", foot:"Recycle" }
      ],[["SAY","“Producers make, consumers eat, decomposers recycle.”"],["ASK","“Which one would you miss most? What if one disappeared?” ⏳"],["LISTEN","They all depend on each other. Without decomposers the forest would pile up with dead leaves."],["NOTE","This is Tonight's Knot Clue: how many kinds? (3). Don't say it aloud yet."]]),
      K.ix("Pull one thread","Forest Food Web","foodweb",
        [["SAY","“A food web shows who eats what. Let's see what happens when something disappears.”"],["CLICK","Click a living thing to remove it. Click again to put it back. The ‘Remove the bamboo’ button does the big one."],["ASK","“Which animals lose their food? Which could switch to something else?” ⏳"],["LISTEN","Panda: almost only bamboo. Insects: other plants too. Birds: depend on insects."],["NOTE","Keep it simple: this is a model. Real food webs have many more links. Panda diet: WWF (about 99% bamboo; up to about 14 hours a day eating)."]]),
      K.content("Why bamboo matters","The panda and its forest",
        "Giant pandas live in **mountain bamboo forests** in China, mainly in **Sichuan, Shaanxi and Gansu**. Bamboo makes up about **99% of a panda's diet**, and a panda spends up to about **14 hours a day** eating it.\n\nPandas also help the forest: they spread seeds, and many other animals share their forest home.\n\nWhen forests are **cleared** or cut by roads, pandas lose food and are cut off from each other.",
        [["SAY","Read the slide."],["ASK","“If you were a forest ranger, what would you protect first?” ⏳"],["LISTEN","Bamboo; connect the forests with corridors; stop clearing."],["NOTE","Sources: WWF (giant panda facts: habitat, 99% bamboo, 14 hours a day, seed spreading). Say “almost all” if a student asks about other foods."],["CARE","Keep it positive and practical: what can people do?"]]),
      K.ix("Which biome?","Biome Sorter","sort",
        [["SAY","“Sort each living thing into the biome it belongs in. Think about the climate!”"],["CLICK","Hold up a card, class guesses, then drag it into a box."],["ASK","“What clues told you the biome?”"]],
        { bins:[ { id:"F", t:"TEMPERATE FOREST", d:"four seasons; trees; bamboo", c:"#3E7A68" }, { id:"D", t:"DESERT", d:"very dry; sand and rock", c:"#C99A3E" }, { id:"G", t:"GRASSLAND", d:"grass; few trees", c:"#6FA84A" } ],
          cards:[
            { icon:"🐼", t:"Giant panda", bin:"F", why:"**Temperate forest.** Pandas live in mountain bamboo forests." },
            { icon:"🎋", t:"Bamboo", bin:"F", why:"**Temperate forest.** Bamboo grows under the trees in Sichuan's forests." },
            { icon:"🐪", t:"Bactrian camel", bin:"D", why:"**Desert.** Camels cross dry deserts on the Silk Road (Week 5)." },
            { icon:"🌵", t:"Cactus-type plants", bin:"D", why:"**Desert.** Desert plants store water." },
            { icon:"🐑", t:"Grazing sheep", bin:"G", why:"**Grassland.** Sheep eat grass: like the plains round Ashburton." },
            { icon:"🌾", t:"Tussock grass", bin:"G", why:"**Grassland.** Tussock grows on open land, like in Canterbury." }
          ], cardW:260, cardH:230, scale:.6, tip:"Think about the climate: which biome fits? Then drag.", done:"**Biomes are named for their climate and their plants.** Each one has its own producers, consumers and decomposers." }),
      K.hononga("","Our forests and the kererū","In **Aotearoa's native forests**, the **kererū** eats fruit and spreads the seeds, a bit like the panda spreading seeds in Sichuan. Fungi and insects break down fallen leaves and logs.\n\nEvery forest depends on all its parts, here and in China.",
        [["SAY","Read the slide."],["ASK","“Which of our own forest animals is a consumer? What is a producer near our school?”"],["NOTE","Sources: DOC / Te Ara on kererū seed spreading. 🔎 add the Te Ara link before ERO."]])
    ],
    paths:[
      { id:"A", name:"The Recorder", product:"Panda habitat fact file", steps:["Write a **fact file** on the giant panda: **where it lives**, **what it eats**, **who shares its forest**.","Add a **producer, a consumer and a decomposer** from the forest.","Say **one threat** to the panda's forest."], flying:"Why is the panda sometimes called an ‘umbrella species’ for the forest?" },
      { id:"B", name:"The Maker", product:"Layered forest diorama", steps:["Make a **layered forest** in a box: ground, bamboo, trees.","Add **labelled** producers, consumers and a decomposer.","Show **one link** with an arrow (who eats what)."], flying:"Add a second, weaker food chain and show how it connects." },
      { id:"C", name:"The Storyteller", product:"Radio report: “Why bamboo matters”", steps:["Plan a **90-second radio report**.","Include **three facts** and **one thing people can do**.","Perform it for a partner, then a group."], flying:"Add an interview with a forest ranger 🟡 explaining how they protect the forest." }
    ],
    supportedShort:"A food-chain template with sentence starters (“A … eats …”); pictures of producers, consumers and decomposers to cut and stick.",
    flyingQ:"Why is the panda sometimes called an “umbrella species”: what else does protecting it protect?",
    lens:{ pillar:"manaaki", title:"Caring for the garden",
      look:"Look again at the forest food web: **everything is connected**, and people can protect it or break it.",
      ref:"Genesis 2:15",
      paraphrase:"God put the man in the Garden of Eden to work it and take care of it.",
      talk:[
        { q:"What does caring for the panda's forest look like?", listen:"Protect the bamboo, don't clear land carelessly, plant corridors." },
        { q:"What is one way we could care for our own patch of nature?", listen:"Plant natives, don't litter, protect streams." }
      ],
      live:"In your Field Journal, finish: **“One way I can look after a living place is…”**" },
    clue:{ prompt:"Producers, consumers and decomposers: how many kinds of living thing does an ecosystem need?", answer:3, explain:"Producer, consumer, decomposer = 3. Knot Clue 2 of 4!", working:"producer, consumer, decomposer" },
    next:"Wednesday — Dr Aroha: the compass and Earth's magnetic field",
    look:["Defines biome and ecosystem in own words","Names a producer, a consumer and a decomposer","Explains why bamboo forests matter to pandas"],
    rubric:[
      R("Biome and ecosystem","SS-G",["Names a forest.","“A forest.”"],["Explains biome and ecosystem.","“A biome is a big area with a climate; an ecosystem is the living things in it.”"],["Links climate to what lives there.","“A temperate forest has four seasons, so bamboo and pandas can live there.”"],["I can name a biome.","I can explain biome and ecosystem.","I can link climate to living things."]),
      R("Producers, consumers, decomposers","SC-LW",["Names an animal and a plant.","“A panda and bamboo.”"],["Sorts each into producer, consumer or decomposer.","“Bamboo makes food; the panda eats; fungi recycle.”"],["Explains what happens if one is removed.","“If bamboo goes, pandas lose food and insects that eat it too.”"],["I can name a plant and an animal.","I can sort producers, consumers and decomposers.","I can explain what happens if one disappears."]),
      R("Caring for the forest","EN",["Says forests are good.","“They're nice.”"],["Explains why bamboo matters for pandas.","“Pandas eat almost only bamboo and live in the forest.”"],["Suggests actions with reasons.","“Joining forests with corridors so pandas can find new bamboo.”"],["I can say forests matter.","I can explain why bamboo matters for pandas.","I can suggest actions to protect them."])
    ]
  });

  /* ======================= WEDNESDAY · SCIENCE ======================= */
  const wed = K.lesson({
    week:2, day:"wed", subject:"science", guide:"aroha",
    title:"The Compass and Earth's Magnetic Field",
    codes:["SC-MF","SC-ES","SC-P"],
    coverage:"Y5 Science: magnetism as a non-contact force; Earth's magnetic field and compasses (🔎 confirm wording on Tāhūrangi).",
    li:"We are learning how a compass works by lining up with Earth's magnetic field.",
    sc:["I can explain how a magnetised needle points along Earth's field.","I can name the four cardinal points.","I can explain why we keep compasses away from other magnets."],
    vocab:[
      { w:"compass", def:"a tool with a magnetised needle that swings to point north, so we can tell direction" },
      { w:"lodestone", def:"a natural rock that is a magnet; early compasses were made from it" },
      { w:"magnetic field", def:"the invisible area around a magnet where its force can be felt" },
      { w:"Earth's magnetic field", def:"the invisible magnetic field around the whole Earth; it acts like a giant bar magnet" },
      { w:"cardinal points", def:"the four main directions: north, east, south and west" },
      { w:"magnetise", def:"to make something into a magnet, for example by stroking it with a magnet" },
      { w:"needle", def:"a thin pointer, such as the part of a compass that swings" },
      { w:"navigate", def:"to find your way, by land, sea or air" },
      { w:"Shen Kuo", say:"shuhn KWOH", def:"a scholar in Song China who wrote about the magnetised needle in about 1088" },
      { w:"south-pointer", def:"an early Han compass: a lodestone spoon that settled with its handle pointing south" }
    ],
    prep:{ min:5, items:["One bar magnet and one compass per pair for the real tests","Optional: a magnetised needle on a cork in a bowl (also Thursday's build)"] },
    care:["Keep strong magnets away from phones, iPads and bank cards: say it as a rule, not a worry.","The “south-pointer” is a Han invention we study. We don't make claims about who invented the compass first."],
    hononga:"**Finding the way in Aotearoa.** Māori navigators crossed the Pacific by reading stars, swells and birds. A compass is another way of finding direction; there is more than one way to find your way.",
    prior:"Students know magnets attract and repel and have the vocabulary from last Wednesday. Few will know that Earth itself behaves like a magnet. Yesterday's recall: producers, consumers, decomposers.",
    guideMsg:{ who:"Dr Aroha", meta:"The lab · the second knot", msg:"Hi, team. Dr Aroha. Knot II comes with a **small bronze plate and a spoon-shaped stone**. When I spin the spoon, it always settles the **same way**. **Why does a stone know which way to point?**" },
    recall:{ kicker:"Recall Check · yesterday's forest", qs:[ { q:"What is a biome?", a:"A very large area with its own climate and living things." }, { q:"Which living thing returns nutrients to the soil?", a:"A decomposer, such as fungi." }, { q:"Why does a panda need bamboo?", a:"Bamboo is about 99% of its diet." } ] },
    survey:"Lodestone and the Han **south-pointer**; **Spoon Compass**; Earth as a giant magnet; **Which Way is North?**; Shen Kuo's magnetised needle; the safety rule about magnets.",
    prompt:"“How do you know it's pointing north and not just somewhere?”",
    mid:[
      K.content("An old Chinese invention","The south-pointer",
        "The first compasses in China were made from **lodestone**, a natural magnet. In **Han** times, people carved a lodestone **spoon** and set it on a smooth **bronze plate**. It swung round and rested with its handle pointing **south**.\n\nBy the **Song** dynasty, compasses were used to **navigate**, and **Shen Kuo** wrote about the **magnetised needle** around **1088**.",
        [["SAY","Read the slide."],["ASK","“Why might a traveller or sailor want to know which way is south?” ⏳"],["LISTEN","To find a route when you can't see landmarks, on the sea, in a desert or in cloud."],["NOTE","Source: IEEE Spectrum, ‘History lesson: the magnetic compass’ (S15). Say “people in China”, not “China invented it first”."]]),
      K.ix("Give it a spin","Spoon Compass","spooncompass",
        [["SAY","“This is a model of the Han south-pointer. Spin it, then watch where it settles.”"],["CLICK","‘Spin the spoon’; then ‘Turn the plate 90°’."],["ASK","“Why does it settle the same way every time?” ⏳"],["LISTEN","The stone is a magnet; it lines up with Earth's magnetic field."],["NOTE","This is a model; real lodestone spoons were hard to make work well."]]),
      K.content("The big idea","Earth is a giant magnet",
        "**Earth has a magnetic field** around it, as if there were a giant bar magnet inside. A magnetised needle that can turn freely **lines up with that field**, so one end points **towards north**.\n\nThe **red end** of a compass needle is its **north-seeking end**. We then read **east, south and west** from north.",
        [["SAY","Read the slide."],["ASK","“If a compass lines up with Earth's field, what do you think happens if you hold a magnet next to it?” ⏳"],["LISTEN","The needle swings toward the magnet instead: that's why we keep them apart."],["NOTE","🔎 Add a government/museum source for Earth's magnetic field (NASA or USGS) before ERO. Keep to “behaves like a giant magnet”; avoid details about the core."],["SAFETY","Keep strong magnets away from phones, iPads and cards."]]),
      K.ix("Practice","Which Way is North?","northquiz",
        [["SAY","“The red end of the needle points north. Which direction is the top of the dial facing?”"],["CLICK","Students answer on mini whiteboards or with their hands; click the answer to reveal."],["ASK","“How did you work it out?” ⏳"],["LISTEN","Count round from the red end: north, east, south, west."]]),
      K.safety("Magnet rules",[ { icon:"📱", t:"Keep apart", d:"Strong magnets away from phones, iPads and cards." }, { icon:"🧭", t:"Keep away from the compass", d:"A magnet near a compass sends the needle the wrong way." }, { icon:"✋", t:"Gentle", d:"Magnets can break, snap together and pinch fingers." } ],"Say these before any hands-on magnet work.")
    ],
    paths:[
      { id:"A", name:"The Recorder", product:"Compass rose and a “how it works” diagram", steps:["Draw a **compass rose** with N, E, S, W.","Draw **Earth as a magnet** with the needle lining up.","Write **two sentences** explaining how a compass works."], flying:"Explain why a compass is no use if a strong magnet is next to it." },
      { id:"B", name:"The Maker", product:"Needle-on-cork demo", steps:["With your partner and a real magnet, **stroke a needle** (adult help) in one direction.","Float it on a small cork in a bowl of water.","Check it against a **real compass**. Record what happens."], flying:"Test: does the needle point to the same place every time? Why does a bowl need to be away from other magnets?" },
      { id:"C", name:"The Storyteller", product:"Navigator role-play", steps:["Work in pairs: one **blindfolded traveller**, one **navigator** with a compass.","The navigator guides the traveller to a target using **compass directions** only.","Swap roles and say what made it easy or hard."], flying:"Add a rule: the navigator may not say ‘left’ or ‘right’, only N, E, S, W." }
    ],
    supportedShort:"A printed compass rose with the points labelled; a partner to read the needle; a step card for the needle test.",
    flyingQ:"Explain why a compass is useless if a strong magnet is next to it.",
    lens:{ pillar:"mohio", title:"Which way do I go?",
      look:"Look again at the compass: it **always points one way**, so we can find our way even when we can't see the road.",
      ref:"Isaiah 30:21",
      paraphrase:"Whether you turn right or left, you will hear a voice behind you saying, “This is the way. Walk in it.”",
      talk:[
        { q:"Where do we look for direction when we can't see the road?", listen:"God's word, wise people, prayer, a compass for hiking." },
        { q:"What helps you hear good advice?", listen:"Stopping, asking, listening, checking it matches what the Bible says." }
      ],
      live:"In your Field Journal, finish: **“When I'm not sure which way to go, I can…”**" },
    clue:{ prompt:"How many cardinal points does a compass show: north, east, south and…?", answer:4, explain:"N, E, S, W = 4. Knot Clue 3 of 4!", working:"N, E, S, W" },
    next:"Thursday — Old Yu: build a working compass",
    look:["Explains why a needle points north","Names the four cardinal points","Explains why we keep compasses away from other magnets"],
    rubric:[
      R("How a compass works","SC-MF",["Says it points north.","“It points north.”"],["Explains the needle lines up with Earth's field.","“Earth is like a magnet and the needle lines up with it.”"],["Explains why a nearby magnet fools a compass.","“The needle lines up with the closer, stronger magnet instead.”"],["I can say it points north.","I can explain why it points north.","I can explain why a nearby magnet fools it."]),
      R("Directions","SC-ES",["Names north.","“North.”"],["Names all four points and orders them.","“N, E, S, W going round.”"],["Uses points to give directions.","“Go two steps east then one step north.”"],["I can name north.","I can name the four points.","I can use the points to give directions."]),
      R("Testing and safe use","SC-P",["Follows the safety rules.","Keeps magnets off the iPad."],["Explains the safety rules.","“A magnet near a compass sends it the wrong way.”"],["Designs a fair test.","“I'd test it away from metal and magnets, three times.”"],["I can follow the rules.","I can explain the rules.","I can plan a fair test."])
    ]
  });

  /* ======================= THURSDAY · TECHNOLOGY ======================= */
  const thu = K.lesson({
    week:2, day:"thu", subject:"technology", guide:"yu",
    title:"Build a Working Compass",
    codes:["TE-TP","TE-TK","SC-P"],
    coverage:"Technology (NZC L3): brief development, planning, outcome development and evaluation; materials and modelling (🔎 confirm Technology wording on Tāhūrangi). Science: magnetism.",
    li:"We are learning to build and test a compass that points north.",
    sc:["I can magnetise a needle.","I can float it and test it away from metal.","I can evaluate my compass against the brief."],
    vocab:[
      { w:"brief", def:"a short description of what must be made, who it is for, and what it must do" },
      { w:"magnetise", def:"to make an object into a magnet, for example by stroking it with a magnet" },
      { w:"float", def:"to rest on the surface of a liquid" },
      { w:"test", def:"to try something to see whether it works" },
      { w:"evaluate", def:"to look carefully at how well something worked and how it could be better" },
      { w:"prototype", def:"a first model of something, made to try out an idea" },
      { w:"interference", def:"anything that gets in the way and changes a result, such as a magnet near a compass" },
      { w:"surface tension", def:"the stretchy skin on the top of water that lets small light things rest on it" },
      { w:"fair test", def:"a test where only one thing is changed and everything else stays the same" },
      { w:"Old Yu", def:"our fictional bridge-and-boat builder: a good maker fixes the second try, not the first" }
    ],
    prep:{ min:10, items:["Sewing needles (or blunt tapestry needles, or straightened paper clips) and one small bar magnet per pair","Cork discs or small leaves; bowls of water; a real compass to check against","Keep the magnets away from the iPads and the bowls away from the keyboards"] },
    safety:["Needles are sharp. Use blunt tapestry needles or straightened paper clips if you prefer. Point them down and away from faces; count them out and in.","Keep strong magnets away from phones, iPads and cards.","Water on the floor: wipe up straight away."],
    care:["Some students may find the fine needle work hard. Offer blunt needles or paper clips and a partner to hold the cork."],
    hononga:"**Make do and make better.** Kiwis are famous for fixing things with what's at hand: “number 8 wire”. A good maker fixes the second try, not the first.",
    prior:"Yesterday's compass lesson gives the science. This lesson is a build: the brief, the plan, the make, the test and the improve. Some students will rush; prompt “What's your plan?” before “What did you make?”.",
    guideMsg:{ who:"Old Yu", meta:"A workshop · a bowl of water", msg:"Morning, team. Old Yu. I've built boats for fifty years and I always carry a compass. Today **we build one**. **A needle, a magnet, a cork and a bowl of water.** It's simple, and it's fiddly, so **go slowly and test it twice**." },
    recall:{ kicker:"Recall Check · yesterday's compass", qs:[ { q:"What does a compass needle line up with?", a:"Earth's magnetic field." }, { q:"Which end of the needle points north?", a:"The red (north-seeking) end." }, { q:"Why keep magnets away from a compass?", a:"They pull the needle the wrong way." } ] },
    survey:"The design cycle again; read the **brief**; how to magnetise a needle (30 strokes); float and test; evaluate against the brief; safety rules.",
    surveyDo:"Watch the demo; plan the steps; collect the materials.",
    prompt:"“What did you change, and why?”",
    safetyNote:"Needle and magnet rules.",
    mid:[
      K.brief("Design brief: the Pocket Compass","A traveller who needs to know which way is north","A small compass made from a needle, a magnet, a cork and water",["Made from **household materials** only","Points the **same way** each time it is tested","Checked against a **real compass**","Kept **away from other magnets** while testing"],
        [["SAY","Read the brief. “What would make a compass easy to trust?”"],["NOTE","Let students predict, then test."]]),
      K.content("How to make it","Magnetise the needle",
        "1. **Stroke** the needle along one pole of a magnet, **30 times**, always in the **same direction** (lift the needle off at the end of each stroke).\n2. **Push** the needle through a small cork disc, or rest it on a floating leaf.\n3. **Float** it in a bowl of water, away from metal.\n4. **Check** which way it settles, then compare with a real compass.",
        [["SAY","Read the steps. “Thirty strokes, one direction. If you stroke back and forth you undo your work.”"],["CLICK","Demonstrate once with a real needle and magnet."],["ASK","“Why do you think we lift the needle off at the end?”"],["LISTEN","Going back and forth would un-magnetise it."],["SAFETY","Needles: point down, count them out and in. Blunt needles or paper clips are fine."],["NOTE","Method from the blueprint: 30 strokes. Test it yourself first; weak magnets need more strokes."]]),
      K.safety("Workshop rules",[ { icon:"🪡", t:"Needles", d:"Point down and away. Count them out and in." }, { icon:"🧲", t:"Magnets", d:"Keep away from iPads, cards and the real compass while testing." }, { icon:"💧", t:"Water", d:"Wipe spills straight away." } ],"Say these before the make."),
      K.content("Fix the second try","Test, then improve",
        "A good maker doesn't stop at the first try. Ask:\n\n**Does it point the same way each time?**\n**Does it settle quickly?**\n**What happens near a magnet or a metal desk?**\n\nWrite **one change** to try next.",
        [["SAY","Read the slide. “This is the Test and Improve step of the design cycle.”"],["ASK","“If your needle won't settle, what might be wrong?” ⏳"],["LISTEN","Not enough strokes; cork is touching the side; magnet too near; the needle is too heavy."]])
    ],
    paths:[
      { id:"A", name:"The Recorder", product:"Test report", steps:["Test your compass **three times** and record where it settles.","Check it against a **real compass**.","Write what **one change** you would try next."], flying:"Test the compass beside a steel desk and beside a magnet. Explain what you found." },
      { id:"B", name:"The Maker", product:"Compass plate", steps:["Draw and cut a **round card plate** with N, E, S, W.","Place your floating needle on it and **decorate the edge** with a clean pattern.","Check it still points north."], flying:"Explain why your design makes the compass easy to read." },
      { id:"C", name:"The Storyteller", product:"Teach-back", steps:["Work with a partner and **teach them** the five steps.","Use a **diagram or demonstration**.","Ask them to explain it back to you."], flying:"Explain what could go wrong at each step and how you'd fix it." }
    ],
    supportedShort:"A step-by-step picture card; blunt needles; a pre-cut cork disc; a partner to hold the cork steady.",
    flyingQ:"Test it beside a steel desk or a magnet and explain what you found.",
    lens:{ pillar:"manaaki", title:"A straight path",
      look:"Look again at your compass: it **always finds the same direction**, and that is why we trust it.",
      ref:"Proverbs 3:5–6",
      paraphrase:"Trust in the Lord with all your heart. Don't lean on your own understanding. Think about him in everything you do, and he will make your paths straight.",
      talk:[
        { q:"What does it mean to trust a guide you can't see?", listen:"We trust a compass because it works every time; we trust God because of who He is." },
        { q:"When is it hard to trust God's direction?", listen:"When we want our own way, when things are unclear." }
      ],
      live:"In your Field Journal, finish: **“A way I can find the right path is…”**" },
    clue:{ prompt:"How many strokes with the magnet do we use to magnetise the needle?", answer:30, explain:"30 strokes, always in the same direction. Knot Clue 4 of 4!", working:"30 strokes" },
    next:"Friday — Wen Hui: strokes and characters",
    look:["Magnetises a needle with consistent strokes","Tests the compass against a real one","Evaluates the build against the brief and suggests an improvement"],
    rubric:[
      R("Making","TE-TP",["Makes a compass with help.","A needle and cork."],["Builds and floats a working compass.","“It settles pointing the same way.”"],["Improves the design after testing.","“I used more strokes, then it worked.”"],["I can make a compass with help.","I can build a working compass.","I can improve it after testing."]),
      R("Testing","SC-P",["Tests once.","“I tried it.”"],["Tests more than once and compares with a real compass.","“I tested it three times; it matched.”"],["Explains why results differ.","“Near the steel desk it moved because metal pulled it.”"],["I can test once.","I can test more than once and compare.","I can explain why results differ."]),
      R("Evaluating","TE-TP",["Says whether it worked.","“It worked.”"],["Evaluates against the brief.","“It points the same way and uses household things.”"],["Suggests specific improvements.","“A bigger cork would make it settle faster.”"],["I can say if it worked.","I can evaluate against the brief.","I can suggest improvements."])
    ]
  });

  /* ======================= FRIDAY · ART ======================= */
  const fri = K.lesson({
    week:2, day:"fri", subject:"art", guide:"wenhui",
    title:"Strokes and Characters: Calligraphy Basics",
    codes:["VA-UC","VA-PK","VA-DI"],
    coverage:"Visual Arts (NZC L3): understanding the arts in context; practical knowledge (brush, ink, line); developing ideas (🔎 confirm Arts wording on Tāhūrangi).",
    li:"We are learning to make careful brush strokes and write a simple character in the right order.",
    sc:["I can make a dot, a horizontal, a vertical and a hook stroke.","I can write 人 (rén, person) in the right order.","I can say what makes a good stroke."],
    vocab:[
      { w:"calligraphy", say:"kuh-LIG-ruh-fee", def:"beautiful writing made with a brush or pen" },
      { w:"stroke", def:"one movement of a brush that makes a mark" },
      { w:"character", def:"a single written sign in Chinese; many are built from simple strokes" },
      { w:"rén 人", say:"ren", def:"the Chinese character for “person”" },
      { w:"shān 山", say:"shahn", def:"the Chinese character for “mountain”" },
      { w:"shuǐ 水", say:"shway", def:"the Chinese character for “water”" },
      { w:"pressure", def:"how hard you press on the brush; more pressure makes a thicker line" },
      { w:"stroke order", def:"the correct order to write the strokes of a character" },
      { w:"brush rest", def:"a small stand to rest a wet brush on" },
      { w:"ink tone", def:"how dark or pale the ink looks" }
    ],
    prep:{ min:10, items:["Brushes (round, soft), black ink or watered paint, newsprint or practice paper, water pots","Old shirts or aprons; newspaper on tables","Optional: a printed copy of 人, 山, 水 for tracing"] },
    safety:[],
    safetyNote:"Ink-room rules.",
    care:["Practise only people, mountains and water: don't copy temple inscriptions or religious texts.","Chinese characters are the writing of a living people. Treat them with respect and don't make fun of how they look."],
    hononga:"**Marks that carry meaning.** Māori carving and tā moko also use lines and patterns to hold meaning and story. Different peoples have different ways of making marks carry ideas. (Link to Toi Māori.)",
    prior:"Students have met oracle bones as the earliest Chinese writing (Monday). Most have never held a soft brush. Warm up with strokes, not characters.",
    guideMsg:{ who:"Wen Hui", meta:"The studio · ink and quiet", msg:"Welcome. Wen Hui. Yesterday's compass pointed one way; today we **find a direction with a brush**. Chinese writing is built from **strokes**, written in a set order. **One stroke, then breathe.**" },
    survey:"Calligraphy and strokes; **Stroke Order** (人, 山, 水); practise on paper; ink-room rules; the Abacus Lock.",
    prompt:"“What did you change to make that stroke thinner?”",
    mid:[
      K.content("How Chinese writing is built","Strokes in a set order",
        "Chinese **characters** are built from a small set of **strokes**: dots, horizontals, verticals, hooks and falling strokes.\n\nThey are written in a **set order**: usually **top to bottom** and **left to right**. Written carefully with a brush, each stroke starts firm, swells, then tapers.\n\nChinese writing began on **oracle bones** (Monday) and has developed over thousands of years.",
        [["SAY","Read the slide."],["ASK","“Why might a set order help?” ⏳"],["LISTEN","Everyone writes the same way; it's faster; it helps with reading."],["NOTE","🔎 Stroke order and stroke names: confirm against a museum or dictionary source (e.g. Smithsonian Asia Archive, Virginia Museum of Fine Arts) before ERO. We use only 人, 山 and 水."],["CARE","Don't copy temple inscriptions or religious texts. Practise people, mountains and water."]]),
      K.ix("Watch the order","Stroke Order","strokeorder",
        [["CLICK","Choose 人, 山 or 水. Press ‘Next stroke’ and say each stroke's name; or ‘Play all’."],["SAY","“Say the stroke with me as it draws. Then you write it in the air with your finger.”"],["ASK","“Which stroke starts first? How can you remember?”"],["NOTE","🔎 Stroke names and order flagged in the slide for checking against a source."]]),
      K.ix("Pressure makes the line","Stroke Lab","strokelab",
        [["CLICK","Choose Light, Medium or Heavy. Draw on the paper with the mouse or a stylus."],["SAY","“A stroke starts firm, swells and tapers: one stroke, then breathe.”"],["ASK","“How would you make a thick line? A thin line?”"],["NOTE","Demonstrate with a real brush before students start."]]),
      K.safety("Ink-room rules",[ { icon:"👕", t:"Cover up", d:"Old shirts or aprons. Black ink stains." }, { icon:"💧", t:"Water pots", d:"Carry with two hands; wash brushes in the sink." }, { icon:"🎨", t:"One stroke, then breathe", d:"Don't rush. Commit to each stroke." } ],"Say these before any painting.")
    ],
    paths:[
      { id:"A", name:"The Recorder", product:"Stroke sheet", steps:["Fill a sheet with **four strokes** (dot, horizontal, vertical, hook), three of each.","Choose your **best** stroke of each kind and circle it.","Write **two sentences** on what made it good."], flying:"Explain how pressure changes the line, with an example from your sheet." },
      { id:"B", name:"The Maker", product:"人 (person) practice", steps:["Trace 人 with your finger, then on paper in **order**.","Write it **six times**, getting smoother each time.","Choose your best and mount it."], flying:"Write 山 (mountain) or 水 (water) the same way." },
      { id:"C", name:"The Storyteller", product:"Calligraphy teach-back", steps:["Work with a partner and **teach them** how to write 人.","Use **words and a demonstration**.","Ask them to try it and give one tip."], flying:"Explain why stroke order matters when many people use the same writing." }
    ],
    supportedShort:"A traced guide for 人; thicker brushes; a printed stroke-order card; a calm table with fewer materials.",
    flyingQ:"Explain why stroke order matters when many people share the same writing.",
    lens:{ pillar:"mohio", title:"A lamp for my feet",
      look:"Look again at your page: **every mark is chosen with care**, and each one adds to the meaning.",
      ref:"Psalm 119:105",
      paraphrase:"Your word is a lamp for my feet and a light for my path.",
      talk:[
        { q:"How can words guide us, as a lamp lights the path?", listen:"They show us what is true and what to do next." },
        { q:"Why does it matter to take care with what we write?", listen:"Words carry meaning; careless writing can mislead or hurt." }
      ],
      live:"In your Field Journal, finish: **“A word that guides me is…”**" },
    seal:237, sealSum:"200 + 3 + 4 + 30 = 237.",
    abacusNote:"237: hundreds rod = two bottom beads (200); tens rod = three bottom beads (30); ones rod = one top bead and two bottom beads (7).",
    sealExplain:"200 + 3 + 4 + 30 = 237.",
    smuggler:{ msg:"Scratches? Throw them away. Only the silk matters.", ask:"Why would the Smuggler say old scratches don't matter? What does he want from the silk?", notes:[["LISTEN","He wants to be the only one who knows the secret. Writing is how secrets are shared."]] },
    next:"Next week — Knot III: The Wall",
    look:["Makes controlled strokes with varied pressure","Writes 人 in the correct stroke order","Explains what makes a good stroke"],
    rubric:[
      R("Brushwork","VA-PK",["Makes marks with the brush.","Some thick, some thin."],["Varies pressure to make thick and thin strokes.","“I pressed harder at the start.”"],["Controls strokes with confidence and rhythm.","“My stroke starts firm, swells, then tapers.”"],["I can make marks with the brush.","I can vary pressure.","I can control strokes with confidence."]),
      R("Characters","VA-DI",["Copies a character with help.","Traces 人."],["Writes 人 in order.","“Left-falling first, then right-falling.”"],["Writes 人 and one more with care.","“人 and 山, with the strokes in order.”"],["I can copy a character with help.","I can write 人 in order.","I can write two characters carefully."]),
      R("Talking about art","VA-UC",["Says what they made.","“A person.”"],["Says what makes a good stroke.","“A smooth, steady line.”"],["Explains choices and compares.","“Mine is thicker at the start; hers is even.”"],["I can say what I made.","I can say what makes a good stroke.","I can explain my choices."])
    ]
  });

  K.week({
    n:2,
    story:"Knot II is tied around a scrap of bone with scratches on it. This week the historians read the Shang's earliest writing and watch bronze being cast; the geographers walk into a Sichuan bamboo forest; the scientists find that a spoon-shaped stone knows which way is south; the inventors build a compass; and the artists learn to make a stroke and then a character.",
    hononga:"What we write down and why (Mon) · our own forests and the kererū (Tue) · finding the way: Māori navigators and compasses (Wed) · number 8 wire: make do and make better (Thu) · marks that carry meaning: Toi Māori (Fri).",
    answer:237,
    reveal:"🟡 **Knot II loosens!** The thread glows along the map, from the muddy river toward the next station: a walled city. Two down, eight to go. Next week: *The Wall*.",
    lessons:[mon, tue, wed, thu, fri]
  });
})(window.BM);
