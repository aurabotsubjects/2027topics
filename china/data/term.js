/* ==========================================================
   TERM DATA — overview, curriculum, core rubrics, kit
   (source: China_App_Blueprint.md §1, §2, §3, §7, §8, §13, §14)
   route = [longitude, latitude] of the week's main place (for the map)
   ========================================================== */
(function(BM){
  "use strict";
  BM.TERM = {
    title:"The Unbroken Thread",
    subtitle:"Ancient China & the Silk Road",
    yearLevels:"Years 5–6",
    lessonLength:50,
    premise:"The parcel came to the museum with no return address. Inside the lacquer box was a spool of silk thread with ten knots, and a folded cloth map so old that the colours had gone soft. The note said only: “For whoever follows the thread.” Dr Mei-Lin Chen, the museum's curator, has no idea who sent it. But she can see that each knot is tied differently, and that the map has ten small stations along a long road. She needs a team who can think like historians, geographers, scientists, inventors and artists. She has chosen you.",
    bigQuestion:"What happens when people share what they know?",
    weeks:[
      { n:1, folio:"I", title:"The Lacquer Box", place:"the Yellow River plain", route:[114.35,36.1], story:"The box arrives. Knot I is tied beside the first station on the map: a muddy river.",
        lessons:{ history:"Where Does China's Story Begin?", geography:"Two Great Rivers: The Yellow and the Yangtze", science:"Magnets: The Invisible Force", technology:"Inventors' Eyes: Materials and the Design Cycle", art:"Four Treasures: Brush, Ink, Paper, Inkstone" }, pillar:"mohio", text:"Acts 17:26–27" },
      { n:2, folio:"II", title:"Bone and Bronze", place:"Anyang", route:[114.35,36.1], off:[-8,30], story:"Knot II is tied around a scrap of bone with scratches on it.",
        lessons:{ history:"Writing and Bronze: The Shang at Anyang", geography:"Bamboo Forest: Biomes and Ecosystems", science:"The Compass and Earth's Magnetic Field", technology:"Build a Working Compass", art:"Strokes and Characters: Calligraphy Basics" }, pillar:"aroha", text:"Gen 1:27" },
      { n:3, folio:"III", title:"The Wall", place:"Xi'an", route:[108.95,34.27], story:"Knot III is tied to a tiny clay soldier.",
        lessons:{ history:"Qin: The First Emperor and the First Great Wall", geography:"Why Does China Shake? Plates and the 2008 Earthquake", science:"Gravity, Weight and the Seismoscope", technology:"Build a Seismoscope Model", art:"Ink-wash Mountains (Shan Shui)" }, pillar:"manaaki", text:"Prov 29:2" },
      { n:4, folio:"IV", title:"The Honest Scale", place:"Chang'an", route:[108.95,34.27], off:[-6,34], story:"Knot IV hides a small bronze weight.",
        lessons:{ history:"Han: Government, Farming and Invention", geography:"Laws and Rules: Qin, Han and Aotearoa", science:"Levers: Balancing the Load", technology:"Build a Steelyard", art:"Bamboo in Four Strokes" }, pillar:"panga", text:"Prov 11:1" },
      { n:5, folio:"V", title:"The Opening Road", place:"the Hexi Corridor", route:[102.6,37.9], story:"A pulley wheel marks a mountain pass.",
        lessons:{ history:"The Silk Road Opens: Zhang Qian and the Han", geography:"Deserts and Mountains on the Road", science:"Pulleys: Changing Direction", technology:"Build a Pulley Hoist", art:"Paper-cutting: Symmetry and Silhouette" }, pillar:"mohio", text:"Eccl 4:9–12" },
      { n:6, folio:"VI", title:"The Silk Secret", place:"Dunhuang", route:[94.7,40.14], story:"A cocoon and a single mulberry leaf.",
        lessons:{ history:"Ideas and Faith on the Road", geography:"From Barter to Paper Money", science:"Silkworms: A Life Cycle", technology:"Make Paper", art:"Silk-weave Patterns" }, pillar:"mohio", text:"Acts 1:8" },
      { n:7, folio:"VII", title:"The Bazaar", place:"Turpan", route:[89.2,42.95], story:"A stack of paper money and a coin.",
        lessons:{ history:"Tang and Song: Golden Ages", geography:"Trade, Exchange and Specialisation", science:"Mass, Volume and Density", technology:"Design a Cargo Boat", art:"Blue-and-white Design" }, pillar:"manaaki", text:"Luke 12:15" },
      { n:8, folio:"VIII", title:"The Long Wall and the Sea", place:"the coast", route:[118.8,32.06], story:"A tiny model boat.",
        lessons:{ history:"Ming: The Wall and the Treasure Fleets", geography:"Work: Making Goods and Providing Services", science:"Floating, Sinking and Buoyancy", technology:"Improve the Boat: Compartments", art:"Lanterns: Paper and Light" }, pillar:"aroha", text:"Ps 107:23–30" },
      { n:9, folio:"IX", title:"Strangers on the Road", place:"Kashgar", route:[75.99,39.47], story:"A kite string and a ticket to a far-off port.",
        lessons:{ history:"Qing and 1912; Chinese People in Aotearoa", geography:"Cities of the Silk Road", science:"Air Resistance", technology:"Make and Fly a Kite", art:"Scroll Painting: A Journey in Ink" }, pillar:"panga", text:"Lev 19:33–34" },
      { n:10, folio:"X", title:"The Last Knot", place:"home again", route:[108.95,34.27], off:[18,-28], story:"The Master Knot opens and the message appears.",
        lessons:{ history:"Compare the Dynasties; Big Project Day", geography:"The Road on a Map; Night Market Prep", science:"The Moon and the Lunar Calendar", technology:"Invention Prototypes", art:"The Silk Road Night Market" }, pillar:"sdg", text:"Matt 10:8" }
    ],
    codes:{
      "SS-H":"Social Sciences — History: understanding the past through sources, perspectives, cause & consequence, continuity & change (2027, Years 4–6). 🔎 check wording on Tāhūrangi.",
      "SS-G":"Social Sciences — Geography: places, physical features, settlement, hazards; maps and geographic tools.",
      "SS-C":"Social Sciences — Civics & Society: rules, laws, leadership, rights & responsibilities.",
      "SS-E":"Social Sciences — Economic Activity: specialisation, exchange, trade, money, work.",
      "SS-P":"Social Sciences — Practices: asking questions, using primary & secondary sources, comparing perspectives, explaining change.",
      "SC-MF":"Science — Forces and motion: non-contact forces (magnetism, gravity), contact forces, simple machines, floating and sinking (2027, Years 4–6). 🔎 check year-level wording.",
      "SC-MA":"Science — Matter: materials, mass, volume, density, states of matter.",
      "SC-ES":"Science — Earth and space: Earth's magnetic field, the Moon and its cycle.",
      "SC-LW":"Science — Living world: life cycles, habitats, ecosystems.",
      "SC-P":"Science — Practices: questioning, observing, fair testing, measuring, modelling, explaining with evidence.",
      "TE-TP":"Technology (NZC 2007 L3) — Technological Practice: brief development, planning, outcome development & evaluation.",
      "TE-TK":"Technology (NZC 2007 L3) — Technological Knowledge: materials, modelling, products.",
      "TE-NT":"Technology (NZC 2007 L3) — Nature of Technology: technology and society.",
      "VA-UC":"Visual Arts (NZC 2007 L3) — Understanding the arts in context.",
      "VA-PK":"Visual Arts (NZC 2007 L3) — Developing practical knowledge.",
      "VA-DI":"Visual Arts (NZC 2007 L3) — Developing ideas.",
      "VA-CI":"Visual Arts (NZC 2007 L3) — Communicating & interpreting.",
      "EN":"English — explanation, retelling, reading sources.",
      "MA":"Mathematics & Statistics — BCE timelines, measurement, comparison, data.",
      "RE":"Christian Character / Bible programme."
    },
    coverage:[
      ["Y5 History: dynasties, the Shang; primary sources and artefacts (🔎 confirm wording)","Mon all term — W1 (legend vs evidence, the Shang), W2 (oracle bones, bronze), W3–W4 (Qin, Han), W5–W9"],
      ["Y5 Geography: physical geography and geographic tools","Tue W1 (the two rivers), W2 (bamboo biome), W3 (plates, 2008 quake), W5 (deserts and mountains), W9 (cities)"],
      ["Y5–6 Economic Activity: exchange, money, specialisation, work","Tue W6–W8 (barter to paper money, trade, services)"],
      ["Y5–6 Civics: rules, laws and leadership","Tue W4 (Qin, Han and Aotearoa laws)"],
      ["Y5 Science: non-contact forces (magnetism, gravity); contact forces","Wed W1–W3"],
      ["Y5–6 Science: simple machines, floating and sinking, density","Wed W4–W5, W7–W8"],
      ["Y5–6 Science: life cycle; Earth and Moon","Wed W6, W10"],
      ["Technology L3 design cycle across the term","Thu every week"],
      ["Visual Arts L3: ink, line, symmetry, pattern, scroll","Fri every week"],
      ["Y6 History: NZ and the Victorian age; Chinese people in Aotearoa (🔎 sources to add)","Mon W9"]
    ],
    coreRubrics:{
      history:{ title:"History", codes:"SS-H · SS-P · RE", rows:[
        ["Using sources","Names a source.","Says what a source tells us and what kind it is.","Compares sources and judges how reliable they are."],
        ["Cause & consequence","Retells an event.","Explains a cause and a consequence.","Weighs several causes or links to today."],
        ["Chronology","Puts some events in order with help.","Orders events on a BCE/CE timeline and counts years.","Links events across places and topics."]]},
      geography:{ title:"Geography & Social Science", codes:"SS-G · SS-C · SS-E · SS-P", rows:[
        ["Places & features","Finds a place on a map with help.","Describes a place using a map and data.","Explains how a feature shaped how people lived."],
        ["Exchange & rules","Says what trade is.","Explains why people trade and what rules do.","Evaluates fairness in a trade or law."]]},
      science:{ title:"Science", codes:"SC-MF · SC-MA · SC-P", rows:[
        ["Scientific understanding","Uses everyday words.","Explains using correct science words.","Predicts and explains with a model."],
        ["Investigating","Observes with help.","Carries out a fair test and records results.","Explains results and improves the method."]]},
      technology:{ title:"Technology", codes:"TE-TP · TE-TK · TE-NT", rows:[
        ["Design & planning","Has an idea.","Writes a brief and specifications; sketches a plan.","Justifies choices against the specifications."],
        ["Making & testing","Builds with help.","Builds a working model and tests it fairly.","Improves after testing and explains why."]]},
      art:{ title:"Visual Art", codes:"VA-UC · VA-PK · VA-DI · VA-CI", rows:[
        ["Context","Names an art form.","Explains its purpose or meaning.","Compares art from different times or places respectfully."],
        ["Technique","Uses materials with help.","Uses the technique carefully.","Combines techniques; refines through trial."],
        ["Reflecting","Says what they like.","Uses art words to describe work.","Gives reasons and suggests improvements."]]}
    },
    kit:[
      ["Every lesson","Field Journal per student (exercise book or sketchbook) · mini-whiteboards & pens"],
      ["Science","Bar magnets (6–8) · a bag of mixed small objects (paper clips, coins, plastic, iron nails, aluminium foil, wood) · later weeks: compasses, string, pulleys, containers for floating"],
      ["Technology","A4 paper, books, coins for load tests, card, tape, glue sticks · later: shoeboxes, craft sticks, trays, jugs"],
      ["Art","Round brushes, black ink or black paint (not permanent), newsprint or cheap paper, water pots, paper towel · later: coloured paper, scissors, a few sheets of rice paper 🔎"],
      ["Optional","A jar and some garden soil (Silt in the Jar) · a globe or world map"]
    ],
    safety:[
      "Magnets: keep away from phones, tablets, watches and cards; do not drop or snap magnets together.",
      "Ink and paint: cover desks; wash brushes in the sink; black ink stains clothes, so use aprons or old shirts.",
      "Scissors and craft knives (later weeks): scissors rules; craft knife is teacher-only.",
      "War, human sacrifice and violence (Shang, Qin) are taught briefly and without gore. 🕊️ Every person was made in God's image.",
      "Real people and cultures are treated with respect (D5). No guide is a spokesperson for Chinese people; the Chinese-heritage whānau in the room are invited, never required, to share."
    ]
  };
  BM.WEEKS = BM.WEEKS || {};
})(window.BM = window.BM || {});
