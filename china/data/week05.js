/* WEEK 5 — KNOT V · THE OPENING ROAD (Zhang Qian, deserts and mountains, pulleys, hoist build, paper-cutting) */
(function(BM){
  "use strict";
  const K = BM.kit, R = K.R;

  const mon = K.lesson({
    week:5, day:"mon", subject:"history", guide:"meilin",
    title:"Zhang Qian Rides West",
    codes:["SS-H","SS-P","EN"],
    coverage:"Y5 History: exploration and contact between peoples; how journeys changed what people knew; sources and dates (🔎 confirm wording on Tāhūrangi).",
    li:"We are learning how one envoy's journey west helped open the road we now call the Silk Road.",
    sc:["I can say who Zhang Qian was and roughly when he travelled.","I can explain why his reports mattered.","I can say why the name 'Silk Road' is a modern one."],
    vocab:[
      { w:"Zhang Qian", say:"jahng chee-EN", def:"a Han envoy sent west around 138 BCE; his reports about the lands beyond China helped open trade routes" },
      { w:"envoy", def:"a person sent by a ruler to deliver a message or make an agreement" },
      { w:"Silk Road", def:"the name for the network of trade routes joining China to lands in the west; coined in 1877 by Ferdinand von Richthofen" },
      { w:"route", def:"the way you travel from one place to another" },
      { w:"merchant", def:"a person who buys and sells goods" },
      { w:"caravan", def:"a group of travellers and animals journeying together" },
      { w:"trade", def:"to buy, sell or swap goods" },
      { w:"report", def:"a spoken or written account of what someone found out" },
      { w:"frontier", def:"the edge of a country or region" },
      { w:"network", def:"many routes linked together like a web" }
    ],
    prep:{ min:5, items:["A large wall map or the app map","Field Journals ready"] },
    care:["Dates for Zhang Qian vary between sources (his departure about 138 BCE; the road opened about 130 BCE). Say 'about' and 'sources vary'.","Say 'Silk Road' was named by a European in 1877, not by the people who travelled it. They did not use that name."],
    hononga:"**Whakawhanaungatanga: making connections.** Journeys build relationships: Māori voyagers and traders moved goods and knowledge across Aotearoa and the Pacific. A road, a sea route or a river each carries people, goods and ideas.",
    prior:"Students know silk from earlier weeks. They may think the Silk Road was one road. Last week's recall: Han paper, rules, levers.",
    guideMsg:{ who:"Dr Mei-Lin", meta:"The museum · the fifth knot", msg:"Welcome back, team. Knot V is tied to a **small map scratched on bone**, showing a long line running west. **Who made this line, and why did he risk the journey?**" },
    recall:{ kicker:"Recall Check · last week's Knot IV", qs:[ { q:"What number opened the Abacus Lock for Knot IV?", a:"150." }, { q:"Who is said to have made paper in 105 CE?", a:"Cai Lun." }, { q:"What does a fair scale need?", a:"A standard weight and honest marks." } ] },
    survey:"The Han and the western lands; **Zhang Qian's journey** step by step; the 'Silk Road' name; a network, not one road; who travelled and what they carried.",
    prompt:"“What would you want to know before setting out on a journey this long?”",
    mid:[
      K.ix("A long journey","Zhang Qian's Route","stepcards",
        [["SAY","“Step by step: Zhang Qian's route west. Dates are about, and sources vary.”"],["CLICK","Press → to reveal each leg on the map."],["ASK","“Which part would worry you most?” ⏳"],["LISTEN","Deserts, mountains, running out of water, not knowing the people."],["NOTE","Sources: Britannica (Zhang Qian, S7); History.com / Smarthistory (S8). Route is simplified. 🔎 verify details before ERO."]],
        { map:{ opt:{ places:["xian","lanzhou","dunhuang","kashgar"] }, pins:[ { at:[108.95,34.27], t:"Chang'an", c:"#B3342B" }, { at:[103.8,36.06], t:"Lanzhou", c:"#C99A3E" }, { at:[94.7,40.14], t:"Dunhuang", c:"#C99A3E" }, { at:[75.99,39.47], t:"Kashgar", c:"#27476B" } ],
            routes:[ { pts:[[108.95,34.27],[103.8,36.06]], c:"#B3342B", w:7 }, { pts:[[103.8,36.06],[94.7,40.14]], c:"#B3342B", w:7 }, { pts:[[94.7,40.14],[75.99,39.47]], c:"#B3342B", w:7, dash:"14 10" } ], size:1100 },
          frames:[
            { h:"About 138 BCE", t:"The Han emperor sends **Zhang Qian** west to find allies.", n:"He sets out from the capital, Chang'an.", pins:[0] },
            { h:"Along the corridor", t:"He passes through the **Gansu Corridor**, a narrow strip of land between mountains and desert.", n:"A natural road, but a risky one.", pins:[0,1], routes:[0] },
            { h:"The edge of the desert", t:"At **Dunhuang** the desert begins. Travellers rest here before the hardest part.", n:"Water and guides are vital.", pins:[0,1,2], routes:[0,1] },
            { h:"Into the far west", t:"He reaches the lands beyond the **mountains**, near what we now call **Kashgar**.", n:"New peoples, new animals, new goods.", pins:[0,1,2,3], routes:[0,1,2] }
          ] }),
      K.content("Why his report mattered","What he found out",
        "When Zhang Qian returned, he told the emperor about **rich lands, strong horses and busy markets** far to the west.\n\nSoon after, around **130 BCE**, the Han began to **open and guard routes** so that traders and officials could travel and trade safely. Over time, silk, ideas and goods moved along them.",
        [["SAY","Read the slide."],["ASK","“Why would an emperor want to know about markets and horses?” ⏳"],["LISTEN","Trade, wealth, strong cavalry, allies."],["NOTE","Dates: Zhang Qian's journey about 138 BCE, the road opened about 130 BCE. Sources: Britannica (S7); S8. Say 'about'."]]),
      K.content("A modern name","The name 'Silk Road'",
        "The name **'Silk Road'** was coined in **1877** by a German geographer, **Ferdinand von Richthofen**. People who travelled it never called it that.\n\nIt was not one road but a **network of routes**, and **many goods** travelled along it: silk, but also horses, spices, glass, paper and ideas.",
        [["SAY","Read the slide."],["ASK","“Why might a name made up much later still be useful?” ⏳"],["NOTE","Source: Britannica (Silk Road). 🔎 add a museum link before ERO."]]),
      K.disc("What do we gain when people from different places meet and trade?","Think of goods, ideas and also risks.",[["LISTEN","New things and ideas; friendships; also sickness and conflict. Honest answers include both."]])
    ],
    paths:[
      { id:"A", name:"The Recorder", product:"Journey map", steps:["Draw a **map** of Zhang Qian's route with four stops.","Label **what he might have needed** at each.","Write one sentence about **why his report mattered**."], flying:"Explain why a network of routes is more useful than one road." },
      { id:"B", name:"The Maker", product:"Packing card", steps:["Design a **packing list** for a long desert journey.","Draw **six items** and say why each.","Mark the **most important one**."], flying:"Explain what you would leave behind and why." },
      { id:"C", name:"The Storyteller", product:"Diary of the road 🟡", steps:["Write **three diary entries** by a pretend travelling merchant.","Mention **one place, one danger, one kindness**.","Mark clearly that it is story."], flying:"Add an entry written by someone watching the caravan arrive." }
    ],
    supportedShort:"A pre-drawn map with stops; picture cards for the packing list; diary sentence starters.",
    flyingQ:"Why was the road more a network than one single route?",
    lens:{ pillar:"aroha", title:"Two are better than one",
      look:"Look again at the long road: **no one crosses it alone and survives**.",
      ref:"Ecclesiastes 4:9–12",
      paraphrase:"Two people are better than one, because they get more done together. If one falls, the other can help them up. A cord of three strands is not quickly broken.",
      talk:[
        { q:"Why is travelling with others safer than going alone?", listen:"They help, share, warn of danger." },
        { q:"Who helps you when you fall?", listen:"Family, friends, teachers, church, God." }
      ],
      live:"In your Field Journal, finish: **“Someone who helps me when I'm stuck is…”**" },
    clue:{ prompt:"Zhang Qian set out about 138 BCE and the road opened about 130 BCE. About how many years later?", answer:8, explain:"138 − 130 = 8 years. Knot Clue 1 of 4!", working:"138 − 130" },
    next:"Tuesday — Tariq: deserts and mountains",
    look:["Says who Zhang Qian was and roughly when","Explains why his report mattered","Says why 'Silk Road' is a modern name"],
    rubric:[
      R("Chronology","SS-H",["Names Zhang Qian.","“He went west.”"],["Gives about-dates for his journey.","“About 138 BCE; the road opened about 130 BCE.”"],["Works out gaps and says dates vary.","“About 8 years later; sources differ.”"],["I can name Zhang Qian.","I can give about-dates.","I can work out gaps and say dates vary."]),
      R("Cause and effect","SS-P",["Says he went on a journey.","“He travelled.”"],["Explains why his report mattered.","“The emperor learned about markets and horses.”"],["Links the report to opening routes.","“Because of the report, the Han opened and guarded routes.”"],["I can say he travelled.","I can explain why his report mattered.","I can link the report to opening routes."]),
      R("Careful with names","EN",["Says Silk Road.","“The Silk Road.”"],["Says it's a modern name.","“It was named in 1877.”"],["Explains why 'network' is better.","“Many routes and many goods, not one road.”"],["I can say the name.","I can say it's modern.","I can explain why network is better."])
    ]
  });

  const tue = K.lesson({
    week:5, day:"tue", subject:"geography", guide:"tariq",
    title:"Deserts and Mountains on the Road",
    codes:["SS-G","SC-ES","EN"],
    coverage:"Y5 Geography: landforms, deserts and mountain ranges; how landscape shapes travel and settlement (🔎 confirm wording on Tāhūrangi).",
    li:"We are learning how deserts and mountains shaped where travellers on the Silk Road could go.",
    sc:["I can name four landscapes on the road: the Gobi, the Taklamakan, the Tian Shan and the Pamir.","I can explain why routes went round deserts.","I can say what travellers needed to cross them."],
    vocab:[
      { w:"desert", def:"a very dry region with little rain and few plants" },
      { w:"Gobi", say:"GOH-bee", def:"a huge desert in northern China and Mongolia" },
      { w:"Taklamakan", say:"TAH-kluh-muh-KAHN", def:"a large, dry sand desert in western China" },
      { w:"Tian Shan", say:"tyen shahn", def:"a long mountain range north of the Taklamakan; the name means 'Heavenly Mountains'" },
      { w:"Pamir", say:"puh-MEER", def:"a high mountain region where several ranges meet; some peaks are over 7,500 m" },
      { w:"oasis", say:"oh-AY-sis", def:"a green place in a desert where water comes to the surface" },
      { w:"corridor", def:"a narrow strip of land between two barriers" },
      { w:"Gansu Corridor", def:"a long, narrow strip of land between mountains and desert in north-west China" },
      { w:"altitude", def:"how high a place is above sea level" },
      { w:"Kashgar", say:"KASH-gar", def:"an oasis city in western China, roughly halfway along the Silk Road" }
    ],
    prep:{ min:0, items:["A map of the region (the app map works)","Nothing else"] },
    care:["Many Silk Road lands are home to living peoples today. Keep to landscape and history; no political comment about the region now."],
    hononga:"**Alps, plains and rivers.** Aotearoa's Southern Alps, Canterbury Plains and braided rivers shape where people travel and live too. How would early Māori and settlers have crossed the Alps?",
    prior:"Students know 'desert' but few know the Taklamakan or the Pamir. Yesterday's recall: Zhang Qian, 138 BCE, network of routes.",
    guideMsg:{ who:"Tariq", meta:"A high pass · the fifth knot", msg:"Morning, team. Tariq. I'm standing between a **desert of shifting sand** on one side and **mountains that touch the clouds** on the other. **How do you cross land like this, and which way do you go?**" },
    recall:{ kicker:"Recall Check · yesterday's journey", qs:[ { q:"Who was Zhang Qian?", a:"A Han envoy sent west about 138 BCE." }, { q:"Who named the 'Silk Road' and when?", a:"Ferdinand von Richthofen, 1877." }, { q:"Was the Silk Road one road?", a:"No: a network of routes." } ] },
    survey:"The map of the road; **Landscape Sorter**; routes round the Taklamakan; oases; mountain crossings; what travellers needed; D8-style Psalm 107.",
    prompt:"“Why would travellers go round, not across?”",
    mid:[
      K.content("Barriers on the road","Deserts and mountains",
        "The Silk Road had to cross some of the harshest land on Earth: the **Gobi** and **Taklamakan** deserts, and the **Tian Shan** and **Pamir** mountains.\n\nTravellers followed the **Gansu Corridor** west, then chose a route **round the north or the south** of the Taklamakan, stopping at **oasis towns**.",
        [["SAY","Read the slide."],["ASK","“Why not go straight across the desert?” ⏳"],["LISTEN","No water, shifting sand, no landmarks."],["NOTE","Sources: Britannica (Gansu Corridor, S27); National Geographic (Silk Road). 🔎 Check 'Pamir peaks over 7,500 m' with a geography source."]],
        { visual:{ map:{ theme:"paper", labels:true, road:false, places:["xian","dunhuang","turpan","kashgar"] }, size:760 } }),
      K.ix("Which landscape?","Landscape Sorter","sort",
        [["SAY","“Sort each description into the right landscape.”"],["CLICK","Hold up a card, class guesses, then drag it into a box."],["ASK","“Which clue told you?” ⏳"]],
        { bins:[ { id:"D", t:"DESERT", d:"dry, sand, few plants", c:"#C99A3E" }, { id:"M", t:"MOUNTAIN", d:"high, cold, steep", c:"#27476B" }, { id:"O", t:"OASIS / CORRIDOR", d:"water and a way through", c:"#3E7A68" } ],
          cards:[
            { icon:"🏜️", t:"Shifting sand dunes", bin:"D", why:"**Desert.** The Taklamakan is a sand desert." },
            { icon:"🏔️", t:"Peaks over 7,000 m", bin:"M", why:"**Mountain.** The Pamir has some of the highest peaks on the road." },
            { icon:"💧", t:"A green town with wells", bin:"O", why:"**Oasis.** Travellers rested and drank here." },
            { icon:"🌵", t:"Hardly any rain", bin:"D", why:"**Desert.** Very little rain falls." },
            { icon:"🛤️", t:"A narrow strip between mountains and sand", bin:"O", why:"**Corridor.** The Gansu Corridor was a natural road." },
            { icon:"❄️", t:"A high pass in snow", bin:"M", why:"**Mountain.** Passes can be cold and dangerous." }
          ], cardW:260, cardH:230, scale:.6, tip:"Think: what would you see, feel and need?", done:"**Landscape decided the route.** Water, passes and corridors shaped the road." }),
      K.content("Halfway","Oasis towns like Kashgar",
        "Oasis towns such as **Dunhuang**, **Turpan** and **Kashgar** grew where mountain water reached the edge of the desert.\n\n**Kashgar** was roughly **halfway** along the road, a place to rest, trade and change animals. Travellers who had survived the desert could drink, eat and repair before the mountains.",
        [["SAY","Read the slide."],["ASK","“Why would a market grow up at an oasis?” ⏳"],["LISTEN","Travellers have to stop for water."]]),
      K.side("Looking at one world two ways","A hard road, a God who guides",
        "God's word says travellers in deserts cried out to Him, and He led them by a straight path to a city where they could live (Psalm 107:4–9).",
        "Psalm 107:4–9 (paraphrase)",
        { text:"Many scientists say the Taklamakan has been dry for a very long time and describe how its dunes form over thousands or millions of years. Our school teaches the earth is thousands of years old, so we treat those estimates as one view, and we do not mark anyone's answer by which view they hold.", src:"🔎 add a geology/NASA source before ERO" },
        [["SAY","Read the left box first, then the side note, briefly."],["CARE","Never mark a student on which view they hold."]]),
      K.disc("What would you most want to carry across a desert, and why?","Think about water, rest, company and trust.",[["LISTEN","Water first; maps or guides; friends; a plan. Compare with yesterday's 'two are better than one'."]])
    ],
    paths:[
      { id:"A", name:"The Recorder", product:"Labelled route map", steps:["Draw the **Gansu Corridor** and the **Taklamakan**.","Mark the **north and south routes** and three **oasis towns**.","Write **why** the routes avoid the desert."], flying:"Explain why the oases made the route possible." },
      { id:"B", name:"The Maker", product:"Landscape model", steps:["Make a **model** of a desert, an oasis and a mountain pass from clay or card.","Label **each** and add a **caravan**.","Show the **safest way**."], flying:"Explain what the caravan needs at each place." },
      { id:"C", name:"The Storyteller", product:"Guide's briefing 🟡", steps:["Role-play a **guide** briefing travellers on the road ahead.","Cover **water, danger and the best route**.","Mark it as story."], flying:"Add a traveller who disagrees with the guide. How does the guide answer?" }
    ],
    supportedShort:"A pre-drawn blank map; picture cards of landscapes; a briefing checklist.",
    flyingQ:"Why did the best route often curve around, rather than go straight?",
    lens:{ pillar:"mohio", title:"A straight path to a city",
      look:"Look again at the dry road: **travellers needed water and a guide**.",
      ref:"Psalm 107:4–9",
      paraphrase:"Some wandered in the desert, hungry and thirsty. They cried out to the Lord in their trouble, and He led them by a straight way to a city where they could live. Let them thank Him for His love.",
      talk:[
        { q:"What does it mean to cry out to God in trouble?", listen:"Pray honestly; He hears us." },
        { q:"When has someone guided you through something hard?", listen:"Parents, teachers, friends, God's word." }
      ],
      live:"In your Field Journal, finish: **“When I'm lost, I can ask…”**" },
    clue:{ prompt:"Gobi, Taklamakan, Pamir, Tian Shan: how many big landscapes did travellers on the Silk Road face in this lesson?", answer:4, explain:"Four landscapes. Knot Clue 2 of 4!", working:"Gobi, Taklamakan, Pamir, Tian Shan" },
    next:"Wednesday — Dr Aroha: pulleys",
    look:["Names four landscapes on the road","Explains why routes went round deserts","Says what travellers needed"],
    rubric:[
      R("Landscapes","SS-G",["Names a desert.","“The Gobi.”"],["Names deserts and mountains.","“Gobi, Taklamakan, Tian Shan, Pamir.”"],["Explains how landscape shaped the route.","“They went round the Taklamakan to stay near water.”"],["I can name a desert.","I can name deserts and mountains.","I can explain how landscape shaped the route."]),
      R("Needs and adaptations","SC-ES",["Says you need water.","“Water.”"],["Lists what travellers needed.","“Water, guides, animals, rest.”"],["Links needs to landscape.","“Camels carry water through dry land.”"],["I can say you need water.","I can list what travellers needed.","I can link needs to landscape."]),
      R("Reasoning","EN",["Gives an opinion.","“It was hard.”"],["Gives a reason.","“It was hard because there's no water.”"],["Compares two routes.","“The north route has more oases than the south.”"],["I can give an opinion.","I can give a reason.","I can compare two routes."])
    ]
  });

  const wed = K.lesson({
    week:5, day:"wed", subject:"science", guide:"aroha",
    title:"Pulleys: Lifting with a Rope",
    codes:["SC-P","TE-TK","EN"],
    coverage:"Y5 Science: forces and simple machines; pulleys and mechanical advantage (🔎 confirm wording on Tāhūrangi).",
    li:"We are learning how pulleys change the direction or size of a force.",
    sc:["I can name a fixed pulley and a movable pulley.","I can say what a pulley changes.","I can predict the effort for a given load."],
    vocab:[
      { w:"pulley", def:"a wheel with a groove that a rope runs over, to help lift loads" },
      { w:"fixed pulley", def:"a pulley fastened in one place; it changes the direction of the pull" },
      { w:"movable pulley", def:"a pulley that moves with the load; it halves the effort needed" },
      { w:"load", def:"the weight being lifted" },
      { w:"effort", def:"the pull you put on the rope" },
      { w:"rope", def:"a strong cord made of twisted fibres" },
      { w:"supporting rope", def:"a rope section that holds up the load" },
      { w:"mechanical advantage", def:"how much a machine multiplies your effort" },
      { w:"direction", def:"the way something points or moves" },
      { w:"hoist", def:"to lift something up using a rope or machine" }
    ],
    prep:{ min:5, items:["Optional: a real pulley, string and a bag of weights to demonstrate","Field Journals ready"] },
    care:["Weights above feet: demonstrate carefully, no swinging loads."],
    hononga:"**Lifting a waka.** Traditional waka were hauled up beaches with many people and ropes working together. Machines help; so do many hands.",
    prior:"Yesterday's recall: deserts and mountains. Students know levers (Week 4). A pulley is like a lever made of rope.",
    guideMsg:{ who:"Dr Aroha", meta:"The lab · the fifth knot", msg:"Hi, team. Dr Aroha. Knot V is tied to a **small wooden wheel with a rope**. Merchants on the road used ropes and wheels to lift heavy bales. **Can a wheel make a heavy load feel lighter?**" },
    recall:{ kicker:"Recall Check · yesterday's landscapes", qs:[ { q:"Name two deserts on the road.", a:"Gobi and Taklamakan." }, { q:"What is an oasis?", a:"A green place in a desert where water reaches the surface." }, { q:"Why did travellers go round the Taklamakan?", a:"No water in the middle; oases lay at the edges." } ] },
    survey:"A fixed pulley; a movable pulley; **Pulley Lab**; the 10 kg example; how many ropes support the load; safety.",
    prompt:"“How many ropes hold up the load?”",
    mid:[
      K.content("Two kinds","Fixed and movable pulleys",
        "A **fixed pulley** is attached to a beam. It changes the **direction** of your pull: pull **down** to lift **up**. It does not make the load lighter.\n\nA **movable pulley** moves **with the load**. The load hangs from **two** rope sections, so each carries **half**. To lift **10 kg**, you pull with about **5 kg** of effort (ignoring friction).",
        [["SAY","Read the slide."],["ASK","“Why does the movable pulley halve the effort?” ⏳"],["LISTEN","Two ropes share the weight."],["NOTE","Sources: Ministry of Education Y5 science (simple machines); Science Museum Group. 🔎 add a museum or govt source for pulleys before ERO."]]),
      K.ix("Pulley Lab","Pulley Lab","pulleylab",
        [["CLICK","Switch between fixed, movable, and fixed + movable. Read the effort."],["SAY","“Write your prediction first.”"],["ASK","“How far do you have to pull the rope to lift the load a short way?” ⏳"],["LISTEN","The movable pulley needs twice as much rope: you trade distance for effort."]]),
      K.content("The trade-off","You pay in distance",
        "A movable pulley lets you pull with **half** the effort, but you must pull the rope **twice as far**.\n\nNothing is free. A machine makes the job **easier**, not **smaller**.",
        [["SAY","Read the slide."],["ASK","“Why might a merchant still want it?” ⏳"],["LISTEN","Easier on the back; safer; they can lift heavier goods."]]),
      K.safety("Pulley rules",[ { icon:"⬇️", t:"Weights", d:"Keep loads above a table, not over feet." }, { icon:"🧵", t:"Ropes", d:"Never wrap round fingers or necks." }, { icon:"🙌", t:"Slow and steady", d:"Pull smoothly; don't jerk." } ],"Say these before any hands-on pulley work.")
    ],
    paths:[
      { id:"A", name:"The Recorder", product:"Pulley diagrams", steps:["Draw a **fixed** and a **movable** pulley.","Label **load, effort, ropes**.","Write the **effort for a 10 kg load** in each."], flying:"Explain why the effort halves with a movable pulley." },
      { id:"B", name:"The Maker", product:"A string-and-spool pulley", steps:["Build a **small pulley** from a spool and string.","Lift a **bag of coins** with it.","Compare with lifting by hand."], flying:"Explain what you could change to make it easier." },
      { id:"C", name:"The Storyteller", product:"A merchant's demonstration 🟡", steps:["Pretend you're a **Han merchant** showing a new pulley.","Explain **what it does and what it can't do**.","Present to a group."], flying:"Add a customer who asks 'Does it save me work?' How do you answer honestly?" }
    ],
    supportedShort:"Labelled diagrams to complete; a rope and a spool to try; sentence frames.",
    flyingQ:"Why does a movable pulley make the job easier but not smaller?",
    lens:{ pillar:"aroha", title:"A cord of three strands",
      look:"Look again at the ropes: **many strands share the weight**.",
      ref:"Ecclesiastes 4:12",
      paraphrase:"A person alone can be beaten, but two can stand up to danger. A rope of three strands is not quickly broken.",
      talk:[
        { q:"How is a rope like a team?", listen:"Each strand helps; together they are strong." },
        { q:"Who shares the weight when life is heavy for you?", listen:"Family, friends, church, God." }
      ],
      live:"In your Field Journal, finish: **“Someone I can lean on is…”**" },
    clue:{ prompt:"A movable pulley halves the effort. To lift 10 kg, about how many kilograms of effort do you need?", answer:5, explain:"10 ÷ 2 = 5 kg of effort. Knot Clue 3 of 4!", working:"10 ÷ 2" },
    next:"Thursday — Old Yu: build a pulley hoist",
    look:["Names fixed and movable pulleys","Says what each changes","Predicts the effort for a load"],
    rubric:[
      R("Pulleys","SC-P",["Says pulleys lift.","“They lift things.”"],["Names and explains fixed and movable.","“Fixed changes direction; movable halves the effort.”"],["Explains the trade-off.","“Half effort, twice the rope.”"],["I can say pulleys lift.","I can name and explain two kinds.","I can explain the trade-off."]),
      R("Predicting","TE-TK",["Guesses effort.","“Less.”"],["Calculates effort.","“10 ÷ 2 = 5 kg.”"],["Checks against a model.","“The model read about 5 kg.”"],["I can guess.","I can calculate.","I can check against a model."]),
      R("Explaining","EN",["Says it's easier.","“It's easier.”"],["Explains why.","“Two ropes share the weight.”"],["Explains limits.","“It doesn't save work, only effort.”"],["I can say it's easier.","I can explain why.","I can explain its limits."])
    ]
  });

  const thu = K.lesson({
    week:5, day:"thu", subject:"technology", guide:"yu",
    title:"Build a Pulley Hoist",
    codes:["TE-TP","TE-TK","SC-P"],
    coverage:"Technology (NZC L3): brief, planning, making, testing; simple machines (🔎 confirm wording on Tāhūrangi).",
    li:"We are learning to build a hoist that lifts a load using a movable pulley.",
    sc:["I can build a hoist with a fixed and a movable pulley.","I can test it by lifting a load.","I can improve it and explain why."],
    vocab:[
      { w:"hoist", def:"a machine for lifting loads" },
      { w:"movable pulley", def:"a pulley that moves up with the load" },
      { w:"fixed pulley", def:"a pulley attached to a beam" },
      { w:"load", def:"the weight being lifted" },
      { w:"supporting ropes", def:"the sections of rope that hold up the load" },
      { w:"effort", def:"the pull you put on the rope" },
      { w:"friction", def:"a force that slows things rubbing together" },
      { w:"frame", def:"a stiff structure that holds the pulleys" },
      { w:"test", def:"to try something to see whether it works" },
      { w:"evaluate", def:"to judge how well something worked" }
    ],
    prep:{ min:10, items:["Per pair: two spools or pulleys, string, a hook or paper cup, a small bag of coins as a load, a frame (a chair back or a table overhang)","Masking tape; scissors","A kitchen scale to measure effort (optional)"] },
    safety:["Loads above a table, never above feet or faces.","String: never round fingers or necks.","Scissors: cut away from you."],
    safetyNote:"Load and string rules.",
    care:["If a pulley jams or the load drops, stand clear and tell the teacher: don't grab at it."],
    hononga:"**Number 8 wire thinking.** Kiwis fix things with what's at hand. A spool, a string and a good idea can lift more than you'd think.",
    prior:"Yesterday gave the science. Today is the build. Students must count supporting ropes to predict effort.",
    guideMsg:{ who:"Old Yu", meta:"A workshop · a spool and string", msg:"Morning, team. Old Yu. Today we build **a hoist**. It lifts a load using a **movable pulley**. **Count the ropes holding the load. That number is the secret.**" },
    recall:{ kicker:"Recall Check · yesterday's pulleys", qs:[ { q:"What does a fixed pulley change?", a:"The direction of the pull." }, { q:"What does a movable pulley do?", a:"Halves the effort." }, { q:"What do you pay for the saving?", a:"Twice the rope to pull." } ] },
    survey:"The brief; plan the frame; thread the rope; lift; count the supporting ropes; test and improve.",
    surveyDo:"Watch the demo; draw the plan; collect the materials.",
    prompt:"“How many ropes held up the load?”",
    mid:[
      K.brief("Design brief: the Market Hoist","A merchant who must lift heavy bales to a loft","A hoist with a movable pulley that lifts a small bag of coins",["Uses **one movable pulley**","Has a **fixed frame**","Lifts the load **at least 10 cm**","Works **three times**"],
        [["SAY","Read the brief."],["ASK","“How many supporting ropes will the movable pulley give?”"],["LISTEN","Two."]]),
      K.content("How to build it","Five steps",
        "1. Fix a **frame** (a chair back or overhang).\n2. Tie the rope's end to the **frame**.\n3. Pass the rope under the **movable pulley** (which holds the load), then up over the **fixed pulley**.\n4. Pull the free end **down**.\n5. Count the **supporting ropes** at the load.",
        [["SAY","Read the steps."],["CLICK","Demonstrate with a real spool."],["ASK","“How many ropes can you count holding the load up?” ⏳"],["LISTEN","Two supporting ropes: the effort is about half."],["SAFETY","Loads above a table."]]),
      K.safety("Workshop rules",[ { icon:"⬇️", t:"Loads", d:"Above a table, never over feet or faces." }, { icon:"🧵", t:"Ropes", d:"Never round fingers or necks." }, { icon:"✂️", t:"Scissors", d:"Cut away from you." } ],"Say these before the make."),
      K.content("Fix the second try","Test and improve",
        "Lift the load **three times**. Does it rise smoothly?\n\nFeel the effort. Does it feel **about half**? If not, what is **rubbing or jamming**?\n\nChoose **one change**: a smoother spool, a better knot, a steadier frame. Test again.",
        [["SAY","Read the slide."],["ASK","“What is friction doing to your hoist?” ⏳"],["LISTEN","Rubbing slows and wastes effort."]])
    ],
    paths:[
      { id:"A", name:"The Recorder", product:"Test log", steps:["Make a table: **attempt, ropes, effort felt**.","Record **three lifts**.","Write what you noticed."], flying:"Explain the difference between your result and the ideal." },
      { id:"B", name:"The Maker", product:"A neat hoist", steps:["Make your hoist **tidy and clearly labelled**.","Draw a **diagram** with the ropes counted.","Check it still lifts."], flying:"Explain how tidy work makes it more reliable." },
      { id:"C", name:"The Storyteller", product:"Hoist demonstration", steps:["Prepare a **one-minute demonstration**.","Show **the lift** and explain **the ropes**.","Present to a group."], flying:"Explain why you'd add a second movable pulley, and what it would cost." }
    ],
    supportedShort:"A pre-built frame; a step card with pictures; a partner to hold the frame.",
    flyingQ:"What would a second movable pulley do to the effort and the rope you pull?",
    lens:{ pillar:"manaaki", title:"Many hands",
      look:"Look again at the hoist: **it works because the weight is shared**.",
      ref:"Galatians 6:2",
      paraphrase:"Carry each other's heavy loads, and in this way you follow the law of Christ.",
      talk:[
        { q:"What heavy load could you help someone carry?", listen:"A worry, a task, a bag, a friend's sadness." },
        { q:"How is a pulley like sharing a load?", listen:"The weight is split; it's easier together." }
      ],
      live:"In your Field Journal, finish: **“A load I could help someone with is…”**" },
    clue:{ prompt:"How many supporting ropes hold the load on a movable pulley?", answer:2, explain:"Two supporting ropes. Knot Clue 4 of 4!", working:"supporting ropes" },
    next:"Friday — Wen Hui: paper-cutting",
    look:["Builds a hoist with a movable pulley","Counts the supporting ropes","Tests and improves"],
    rubric:[
      R("Making","TE-TP",["Builds a frame with help.","A frame and string."],["Builds a working hoist.","“It lifts the bag.”"],["Improves after testing.","“A smoother spool made it easier.”"],["I can build with help.","I can build a working hoist.","I can improve after testing."]),
      R("Testing","SC-P",["Tests once.","“I lifted it.”"],["Tests three times and counts ropes.","“Two supporting ropes.”"],["Explains differences from the ideal.","“Friction made it less than a perfect half.”"],["I can test once.","I can test three times and count ropes.","I can explain differences."]),
      R("Evaluating","TE-TK",["Says if it worked.","“It worked.”"],["Evaluates against the brief.","“It uses one movable pulley and lifts 10 cm.”"],["Explains limits.","“It can lift small loads only.”"],["I can say if it worked.","I can evaluate against the brief.","I can explain limits."])
    ]
  });

  const fri = K.lesson({
    week:5, day:"fri", subject:"art", guide:"wenhui",
    title:"Paper-Cutting and Symmetry",
    codes:["VA-UC","VA-PK","VA-DI"],
    coverage:"Visual Arts (NZC L3): design, symmetry, cutting and folding; art in cultural context (🔎 confirm wording on Tāhūrangi). Maths link: reflective symmetry.",
    li:"We are learning to fold and cut paper to make symmetrical patterns inspired by Chinese paper-cutting.",
    sc:["I can fold paper so a cut makes a mirror image.","I can design a pattern from nature (flowers, leaves, birds).","I can explain what symmetry is."],
    vocab:[
      { w:"paper-cutting", def:"the art of cutting paper into patterns, a tradition in China for many centuries" },
      { w:"symmetry", say:"SIM-uh-tree", def:"when one half of a shape is a mirror image of the other half" },
      { w:"line of symmetry", def:"the fold line that divides a shape into two matching halves" },
      { w:"fold", def:"to bend paper so that one part lies on another" },
      { w:"pattern", def:"a design that repeats" },
      { w:"positive space", def:"the paper that stays after cutting" },
      { w:"negative space", def:"the holes that are cut out" },
      { w:"motif", say:"moh-TEEF", def:"a single design element that can be repeated" },
      { w:"scissors", def:"a cutting tool with two blades" },
      { w:"mirror image", def:"a copy that is flipped, as if reflected" }
    ],
    prep:{ min:10, items:["Red or cream paper cut to square; small scissors (sharp-pointed ones are best, with adult help); a pencil","Optional: a mirror to show symmetry","Newspaper to catch the scraps"] },
    safety:["Scissors: cut away from your body; carry closed, point down; sit when cutting.","Scraps in the bin, not on the floor."],
    safetyNote:"Scissor rules.",
    care:["Design only nature motifs (leaves, flowers, birds, bamboo, mountains). No religious symbols or sacred figures.","Don't copy a specific traditional pattern: make your own."],
    hononga:"**Kowhaiwhai and tukutuku.** Māori art is full of symmetry and repeated patterns, in the panels of a wharenui and the painted rafters. Different peoples use symmetry and repetition to make meaning. Link to Toi Māori.",
    prior:"Students know symmetry from maths. Paper-cutting adds folding and design. Remind them: fold first, then cut.",
    guideMsg:{ who:"Wen Hui", meta:"The studio · red paper", msg:"Welcome. Wen Hui. Today we make **patterns from folded paper**. **One cut makes two halves that match.** The shapes you cut out are as important as the shapes you keep." },
    survey:"Look at the idea of symmetry; fold a square; draw a half-pattern; cut carefully; open it; scissor-room rules; the Abacus Lock.",
    prompt:"“How did folding change your cut?”",
    mid:[
      K.content("Mirror patterns","What is symmetry?",
        "A shape is **symmetrical** when one half is a **mirror image** of the other. The fold line is the **line of symmetry**.\n\nIn **paper-cutting**, you fold the paper, draw **half** the pattern, and cut. When you unfold it, the pattern is whole.",
        [["SAY","Read the slide."],["ASK","“Where do you see symmetry in nature?” ⏳"],["LISTEN","Butterflies, leaves, faces, flowers."],["NOTE","🔎 Add a museum source on Chinese paper-cutting (e.g. Met, Smithsonian) before ERO. Keep to 'a tradition for many centuries'."]]),
      K.ix("Fold and cut","Paper-Cut","mirrorcut",
        [["CLICK","Draw on the left half of the paper; the right half mirrors it."],["SAY","“Anything you draw on one side appears on the other.”"],["ASK","“What happens if you draw right along the fold line?” ⏳"],["LISTEN","The shapes join, so the paper keeps in one piece."]]),
      K.safety("Scissor rules",[ { icon:"✂️", t:"Cut away", d:"Cut away from your body. Carry closed, point down." }, { icon:"🪑", t:"Sit down", d:"Sit when you cut." }, { icon:"🗑️", t:"Scraps", d:"Scraps in the bin." } ],"Say these before any cutting.")
    ],
    paths:[
      { id:"A", name:"The Recorder", product:"Symmetry sheet", steps:["Find and draw **three symmetrical things** in nature.","Draw the **line of symmetry** on each.","Write **why** each is symmetrical."], flying:"Find something nearly symmetrical but not perfectly. Explain." },
      { id:"B", name:"The Maker", product:"A paper-cut", steps:["Fold a square once (or twice).","Draw a **half-pattern** and cut carefully.","Open it and **mount it**."], flying:"Explain how a second fold changes your pattern." },
      { id:"C", name:"The Storyteller", product:"Pattern story", steps:["Look at your paper-cut and tell a **short story** of what it shows.","Write four sentences.","Share with a partner."], flying:"Explain how someone else's cut shows a different idea." }
    ],
    supportedShort:"Pre-folded paper; a pre-drawn half-pattern to trace; larger-handled scissors; a partner to hold the paper.",
    flyingQ:"Why does a second fold make more complex patterns easier to cut?",
    lens:{ pillar:"aroha", title:"A pattern in creation",
      look:"Look again at your pattern: **God put order and beauty into the things He made**.",
      ref:"Psalm 19:1",
      paraphrase:"The heavens tell of the glory of God. The skies show the work of His hands.",
      talk:[
        { q:"Where do you notice patterns in God's world?", listen:"Snowflakes, leaves, shells, stars." },
        { q:"How can making patterns be a way to thank God?", listen:"We enjoy and copy the order and beauty He made." }
      ],
      live:"In your Field Journal, finish: **“A pattern in nature I love is…”**" },
    seal:19, sealSum:"8 + 4 + 5 + 2 = 19.",
    abacusNote:"19: tens rod = one bottom bead (10); ones rod = one top bead and four bottom beads (9).",
    sealExplain:"8 + 4 + 5 + 2 = 19.",
    smuggler:{ msg:"The road is mine. Pay the toll.", ask:"Why does the Smuggler say the road is his? What do you think of someone who tries to own a road everyone uses?", notes:[["LISTEN","A road belongs to everyone who travels it; a toll must be fair and for the road's upkeep. He's claiming what isn't his."]] },
    next:"Next week — Knot VI",
    look:["Folds and cuts a symmetrical pattern","Uses nature as a motif","Explains symmetry"],
    rubric:[
      R("Making","VA-PK",["Cuts with help.","A shape."],["Folds and cuts a pattern.","“A leaf pattern.”"],["Controls cuts to keep the pattern intact.","“I left bridges so it didn't fall apart.”"],["I can cut with help.","I can fold and cut a pattern.","I can control cuts."]),
      R("Design","VA-DI",["Draws a shape.","A flower."],["Designs a symmetrical pattern.","“A mirrored leaf design.”"],["Chooses motifs deliberately.","“Bamboo leaves to match last week's painting.”"],["I can draw a shape.","I can design a symmetrical pattern.","I can choose motifs deliberately."]),
      R("Symmetry","VA-UC",["Says it matches.","“It's the same.”"],["Explains symmetry.","“One half mirrors the other.”"],["Finds symmetry in nature and art.","“Butterflies and my paper-cut.”"],["I can say it matches.","I can explain symmetry.","I can find symmetry around me."])
    ]
  });

  K.week({
    n:5,
    story:"Knot V is tied to a small map scratched on bone, showing a long line running west. This week the historians follow Zhang Qian west; the geographers cross deserts and mountains; the scientists learn how pulleys halve the effort; the inventors build a hoist; and the artists make mirror patterns in folded paper.",
    hononga:"Journeys and connections (Mon) · the Southern Alps and the Plains (Tue) · lifting a waka (Wed) · number 8 wire (Thu) · kowhaiwhai and symmetry (Fri).",
    answer:19,
    reveal:"🟡 **Knot V loosens!** The thread pulls tight and points to the crossing at the edge of the desert. Five down, five to go: halfway! Next week: *Knot VI*.",
    lessons:[mon, tue, wed, thu, fri]
  });
})(window.BM);
