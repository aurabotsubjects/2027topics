/* SOURCES for Weeks 6–10. Links chosen at build time; 🔎 = open the page and confirm the exact fact before ERO. */
(function(BM){
  "use strict";
  const MOE = "NZ Ministry of Education", B = "Encyclopaedia Britannica";
  const S1 = "https://www.education.govt.nz/parents-and-caregivers/schools-year-0-13/parent-portal/guide-for-the-new-zealand-curriculum-years-0-to-8/year-5-new-zealand-curriculum/social-sciences-in-year-5";
  const S2 = "https://www.education.govt.nz/parents-and-caregivers/schools-year-0-13/parent-portal/guide-for-the-new-zealand-curriculum-years-0-to-8/year-5-new-zealand-curriculum/science-in-year-5";
  BM.SOURCES = BM.SOURCES || {};
  BM.SOURCES[6] = [
    { day:"mon", s:"S16", t:"Xi'an Stele (Nestorian Stele)", by:B, url:"https://www.britannica.com/topic/Nestorian-Monument", fact:"Erected 781; records about 150 years of the Church of the East; Alopen arrived 635; 🔎 confirm; Buddhism and Confucius need a source" },
    { day:"tue", s:"S17", t:"Paper money in China", by:B, url:"https://www.britannica.com/topic/paper-money", fact:"Jiaozi in Sichuan in the 1020s; 🔎 verify against a second source; cowries as early money (S18)" },
    { day:"tue", s:"S1", t:"Social sciences in Year 5", by:MOE, url:S1, fact:"Forms of exchange: barter, currency, electronic" },
    { day:"wed", s:"S24", t:"Silkworm / sericulture", by:B, url:"https://www.britannica.com/animal/silkworm", fact:"Silkworms eat mulberry; life cycle; 🔎 confirm stages; 3600 BCE (S9) and 552 CE (S23) need a museum source" },
    { day:"thu", s:"S12", t:"Cai Lun and paper-making", by:B, url:"https://www.britannica.com/biography/Cai-Lun", fact:"Han paper materials: bark, hemp, rags, fishing nets" },
    { day:"fri", s:"S68", t:"Chinese silk", by:B, url:"https://www.britannica.com/topic/silk", fact:"Silk weaving; 🔎 add a museum source" }
  ];
  BM.SOURCES[7] = [
    { day:"mon", s:"S69", t:"Tang dynasty", by:B, url:"https://www.britannica.com/topic/Tang-dynasty", fact:"618–907; Chang'an; 🔎 confirm; printing 868 and Song dates 960–1279" },
    { day:"tue", s:"S8", t:"Silk Road", by:B, url:"https://www.britannica.com/topic/Silk-Road-trade-route", fact:"Goods that travelled each way; 🔎 confirm the list" },
    { day:"tue", s:"S1", t:"Social sciences in Year 5", by:MOE, url:S1, fact:"Trade and expanding trade routes; specialisation" },
    { day:"wed", s:"S2", t:"Science in Year 5", by:MOE, url:S2, fact:"Mass, volume and density; 🔎 Cao Chong story marked as story" },
    { day:"thu", s:"S2", t:"Science in Year 5", by:MOE, url:S2, fact:"Forces in fluids; floating and loads" },
    { day:"fri", s:"S70", t:"Chinese porcelain", by:B, url:"https://www.britannica.com/art/Chinese-porcelain", fact:"Blue-and-white porcelain; 🔎 add a museum source (Met / V&A)" }
  ];
  BM.SOURCES[8] = [
    { day:"mon", s:"S71", t:"Ming dynasty and Zheng He", by:B, url:"https://www.britannica.com/biography/Zheng-He", fact:"Voyages 1405–1433; Ming 1368–1644; 🔎 confirm; the Ming Wall (S10)" },
    { day:"tue", s:"S1", t:"Social sciences in Year 5", by:MOE, url:S1, fact:"Types of work; factors shaping work choices" },
    { day:"wed", s:"S2", t:"Science in Year 5", by:MOE, url:S2, fact:"Buoyancy and water resistance; 🔎 Archimedes' principle from a science source" },
    { day:"thu", s:"S72", t:"Chinese junks and watertight compartments", by:B, url:"https://www.britannica.com/technology/junk-ship", fact:"🔎 confirm the compartment claim with a museum or encyclopaedia source" },
    { day:"fri", s:"S73", t:"Lantern Festival", by:B, url:"https://www.britannica.com/topic/Lantern-Festival", fact:"🔎 confirm history before ERO; use LED lights, no flame" }
  ];
  BM.SOURCES[9] = [
    { day:"mon", s:"S1", t:"Social sciences in Year 5", by:MOE, url:S1, fact:"Imperial rule ended in 1912; migration and democracy themes" },
    { day:"mon", s:"S22", t:"Hudson Taylor", by:B, url:"https://www.britannica.com/biography/James-Hudson-Taylor", fact:"1832–1905; China Inland Mission, 1865" },
    { day:"mon", s:"S74", t:"Chinese in New Zealand", by:"Te Ara, the Encyclopedia of New Zealand", url:"https://teara.govt.nz/", fact:"🔎 find the exact page: Otago from the 1860s, the 1881 poll tax, repeal in 1944 and the 2002 apology; check every date" },
    { day:"tue", s:"S75", t:"Silk Road cities", by:B, url:"https://www.britannica.com/place/Kashgar", fact:"🔎 confirm each city fact (Chang'an, Lanzhou, Dunhuang, Turpan, Kashgar)" },
    { day:"wed", s:"S2", t:"Science in Year 5", by:MOE, url:S2, fact:"Forces through fluids, including air resistance; 🔎 history of the kite" },
    { day:"thu", s:"S2", t:"Science in Year 5", by:MOE, url:S2, fact:"Forces on a kite; safe flying space" },
    { day:"fri", s:"S76", t:"Chinese handscrolls", by:B, url:"https://www.britannica.com/art/Chinese-painting", fact:"🔎 add a museum page on handscrolls" }
  ];
  BM.SOURCES[10] = [
    { day:"mon", s:"S1", t:"Social sciences in Year 5", by:MOE, url:S1, fact:"Comparing periods; themes; 🔎 dynasty dates from Britannica" },
    { day:"tue", s:"S1", t:"Social sciences in Year 5", by:MOE, url:S1, fact:"Using maps to bring together features" },
    { day:"wed", s:"S2", t:"Science in Year 5", by:MOE, url:S2, fact:"The Moon's phases and its roughly 29-day cycle; 🔎 maramataka and the Chinese lunisolar calendar need sources" },
    { day:"thu", s:"S60", t:"Four great inventions", by:"China Daily", url:"https://www.chinadaily.com.cn/kindle/2017-07/03/content_29973228.htm", fact:"Papermaking, printing, gunpowder, compass; 🔎 add Britannica" },
    { day:"fri", s:"S8", t:"Silk Road", by:B, url:"https://www.britannica.com/topic/Silk-Road-trade-route", fact:"Night Market: summary of the term" }
  ];
})(window.BM);
