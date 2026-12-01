/* ==========================================================
   SOURCES — where the key facts in each week can be checked.
   Shown on each Week page and lesson page, and printed on the last
   page of every Lesson Plan PDF and in the Week Pack.
   Tags like S4 match §18 of China_App_Blueprint.md; tags with a
   letter (S60) were added at build. 🔎 = confirm or upgrade before ERO.
   ========================================================== */
(function(BM){
  "use strict";
  const MOE = "NZ Ministry of Education";
  BM.SOURCES = {
    1:[
      /* ---- Monday · History ---- */
      { day:"mon", s:"S4", t:"Chinese bronzes: The Shang dynasty (c. 1600–1046 BCE)", by:"Encyclopaedia Britannica", url:"https://www.britannica.com/art/Chinese-bronzes/The-Shang-dynasty-c-1600-1046-bce", fact:"The Shang dynasty dates, about 1600 to 1046 BCE" },
      { day:"mon", s:"S5", t:"Shang dynasty", by:"Britannica Kids", url:"https://kids.britannica.com/students/article/Shang-dynasty/601196", fact:"The Xia is traditionally the first dynasty but might not have existed; the Shang is the first with written and archaeological evidence" },
      { day:"mon", s:"S6", t:"7 Everyday Objects From the Shang Dynasty", by:"History.com (quotes a Smithsonian curator)", url:"https://www.history.com/articles/everyday-objects-shang-dynasty", fact:"Oracle bones, “dragon bones” sold by farmers, Anyang, the Shang tombs (🔎 add a museum source)" },
      { day:"mon", s:"S1", t:"Social sciences in Year 5", by:MOE, url:"https://www.education.govt.nz/parents-and-caregivers/schools-year-0-13/parent-portal/guide-for-the-new-zealand-curriculum-years-0-to-8/year-5-new-zealand-curriculum/social-sciences-in-year-5", fact:"Year 5 required Social Sciences content (parent guide, under review)" },
      /* ---- Tuesday · Geography ---- */
      { day:"tue", s:"S19", t:"Huang He (Yellow River)", by:"Encyclopaedia Britannica", url:"https://www.britannica.com/place/Huang-He", fact:"Length about 5,464 km; cradle of Chinese civilisation; three courses; loess; “China's Sorrow”" },
      { day:"tue", s:"S19-B", t:"Yellow River", by:"Britannica Kids", url:"https://kids.britannica.com/students/article/Yellow-River/110535", fact:"Student-friendly facts about the Yellow River" },
      { day:"tue", s:"S20", t:"Cradles of Chinese Civilization: Yellow River and Yangtze River", by:"Chinese Culture portal (Hong Kong) 🔎 confirm publisher", url:"https://chiculture.org.hk/en/china-five-thousand-years/1919", fact:"Yangtze about 6,397 km; about 1,600 Yellow River floods and 26 course changes in about 3,300 years" },
      { day:"tue", s:"S26", t:"Yellow River flood history and the Loess Plateau", by:"PubMed Central (research article)", url:"https://pmc.ncbi.nlm.nih.gov/articles/PMC3472015", fact:"Loess more than 100 m deep on the Loess Plateau" },
      { day:"tue", s:"S45", t:"Canterbury places: Mid-Canterbury", by:"Te Ara — Encyclopedia of New Zealand", url:"https://teara.govt.nz/en/canterbury-places/page-17", fact:"Ashburton: accommodation house beside the river ferry (1858); town surveyed 1863–64" },
      /* ---- Wednesday · Science ---- */
      { day:"wed", s:"S2", t:"Science in Year 5", by:MOE, url:"https://www.education.govt.nz/parents-and-caregivers/schools-year-0-13/parent-portal/guide-for-the-new-zealand-curriculum-years-0-to-8/year-5-new-zealand-curriculum/science-in-year-5", fact:"Year 5 required Science content, including non-contact forces (parent guide, under review)" },
      { day:"wed", s:"S15", t:"History lesson: the magnetic compass", by:"IEEE Spectrum", url:"https://spectrum.ieee.org/history-lesson-the-magnetic-compass", fact:"Lodestone, a natural magnet, and the first compasses" },
      /* ---- Thursday · Technology ---- */
      { day:"thu", s:"S60", t:"A brief history of four great Chinese inventions", by:"China Daily", url:"https://www.chinadaily.com.cn/kindle/2017-07/03/content_29973228.htm", fact:"The four great inventions: papermaking, printing, gunpowder and the compass (🔎 add Britannica or a museum source)" },
      { day:"thu", s:"S60-B", t:"Four Great Inventions", by:"Wikipedia (starting point only)", url:"https://en.wikipedia.org/wiki/Four_Great_Inventions", fact:"Same list; some scholars suggest other inventions could also be named" },
      { day:"thu", s:"S12", t:"Origins of paper", by:"University of Oxford (Cabinet)", url:"https://www.cabinet.ox.ac.uk/node/7013", fact:"Background on the origins of paper (we use it in Week 6)" },
      /* ---- Friday · Art ---- */
      { day:"fri", s:"S61", t:"Four Treasures of a Scholar's Studio", by:"Smithsonian Asia Archive", url:"https://asia-archive.si.edu/learn/chinas-calligraphic-arts/four-treasures", fact:"The four treasures: brush, inkstick, paper and inkstone" },
      { day:"fri", s:"S61-B", t:"Calligraphy: Beyond the Walls", by:"Virginia Museum of Fine Arts", url:"https://vmfa.museum/interactives/beyond-the-walls/calligraphy/index.html", fact:"Chinese calligraphy is practised with the Four Treasures; copying master works" },
      { day:"fri", s:"S61-C", t:"The four treasures of the study", by:"University of Oxford (Cabinet)", url:"https://www.cabinet.ox.ac.uk/node/6964", fact:"Ink, inkstone, brush and paper as the four treasures" },
      { day:"fri", s:"S62", t:"Suan-p'an, or Chinese Abacus", by:"Smithsonian National Museum of American History", url:"https://si.edu/object/suan-pan-or-chinese-abacus:nmah_690527", fact:"A Chinese abacus has two beads above the cross piece and five below" },
      { day:"fri", s:"S62-B", t:"The Versatile, Venerable Abacus", by:"Computer History Museum", url:"https://www.computerhistory.org/revolution/calculators/1/1", fact:"The Chinese suan pan (two beads over five) compared with the Japanese soroban (one over four)" },
      { day:"fri", s:"S62-C", t:"Chinese abacus (counting)", by:"Britannica Kids", url:"https://kids.britannica.com/students/assembly/view/52860", fact:"Beads above the bar count 5; beads below count 1; a bead counts when it is next to the bar" },
      /* ---- Whole week ---- */
      { day:"all", s:"S25", t:"Science and Social Sciences released for Years 0–10", by:MOE, url:"https://www.education.govt.nz/news/science-and-social-sciences-released-years-0-10", fact:"New Science and Social Sciences content is used from 2027" }
    ]
  };

  /* ---- source types (coloured labels; most to least authoritative) ---- */
  const OVERRIDE = { "chiculture.org.hk":"Education / organisation", "history.com":"News", "pmc.ncbi.nlm.nih.gov":"University / academic", "computerhistory.org":"Museum", "asia-archive.si.edu":"Museum", "si.edu":"Museum", "vmfa.museum":"Museum", "cabinet.ox.ac.uk":"University / academic", "chinadaily.com.cn":"News", "spectrum.ieee.org":"Education / organisation" };
  const KINDS = [
    [/wikipedia\.org$/, "Wikipedia (starting point only)"],
    [/britishmuseum\.org$|metmuseum\.org$|tepapa\.govt\.nz$/, "Museum"],
    [/teara\.govt\.nz$|britannica\.com$|worldhistory\.org$/, "Encyclopaedia"],
    [/\.govt\.nz$|unesco\.org$|usgs\.gov$/, "Government / official"],
    [/\.edu$|\.ac\.uk$/, "University / academic"],
    [/smarthistory\.org$|biblegateway\.com$/, "Education / organisation"],
    [/nationalgeographic\.com$|rnz\.co\.nz$/, "News"]
  ];
  BM.srcKind = url => { let host = ""; try { host = new URL(url).hostname.replace(/^www\./, ""); } catch(e){}
    if (OVERRIDE[host]) return OVERRIDE[host];
    for (const [re, k] of KINDS) if (re.test(host)) return k; return "Other website (cross-check)"; };
  const RANK = ["Museum","Government / official","University / academic","Encyclopaedia","Education / organisation","News","Other website (cross-check)","Wikipedia (starting point only)"];
  BM.srcSorted = list => list.slice().sort((a, b) => RANK.indexOf(BM.srcKind(a.url)) - RANK.indexOf(BM.srcKind(b.url)));
  BM.srcHost = url => { try { return new URL(url).hostname.replace(/^www\./, ""); } catch(e){ return url; } };
  BM.srcForLesson = L => BM.srcSorted(((BM.SOURCES || {})[L.week] || []).filter(x => x.day === L.day || x.day === "all"));
})(window.BM);
