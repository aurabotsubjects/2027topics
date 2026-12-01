/* SOURCES for Weeks 2–5. Links were chosen at build time; 🔎 = open the page and confirm the exact fact before ERO. */
(function(BM){
  "use strict";
  const MOE = "NZ Ministry of Education";
  const B = "Encyclopaedia Britannica";
  BM.SOURCES = BM.SOURCES || {};
  BM.SOURCES[2] = [
    { day:"mon", s:"S4", t:"Chinese bronzes: The Shang dynasty", by:B, url:"https://www.britannica.com/art/Chinese-bronzes/The-Shang-dynasty-c-1600-1046-bce", fact:"Shang bronze casting in clay moulds; 🔎 confirm the four casting steps and the Fu Hao tomb counts (more than 440 bronzes, 590 jade objects)" },
    { day:"mon", s:"S6", t:"7 Everyday Objects From the Shang Dynasty", by:"History.com", url:"https://www.history.com/articles/everyday-objects-shang-dynasty", fact:"Oracle bones, Anyang, bamboo tablets that rot; 🔎 add a museum source" },
    { day:"tue", s:"S61", t:"Giant panda", by:"WWF", url:"https://www.worldwildlife.org/species/giant-panda", fact:"Bamboo about 99% of the diet; up to about 14 hours a day eating; mountain forests in Sichuan, Shaanxi and Gansu" },
    { day:"tue", s:"S2", t:"Science in Year 5", by:MOE, url:"https://www.education.govt.nz/parents-and-caregivers/schools-year-0-13/parent-portal/guide-for-the-new-zealand-curriculum-years-0-to-8/year-5-new-zealand-curriculum/science-in-year-5", fact:"Year 5 science: ecosystems and living things; 🔎 confirm on Tāhūrangi" },
    { day:"wed", s:"S15", t:"History lesson: the magnetic compass", by:"IEEE Spectrum", url:"https://spectrum.ieee.org/history-lesson-the-magnetic-compass", fact:"Lodestone, the Han south-pointer and Shen Kuo's magnetised needle (about 1088); 🔎 add NASA or USGS for Earth's magnetic field" },
    { day:"thu", s:"S2", t:"Science in Year 5", by:MOE, url:"https://www.education.govt.nz/parents-and-caregivers/schools-year-0-13/parent-portal/guide-for-the-new-zealand-curriculum-years-0-to-8/year-5-new-zealand-curriculum/science-in-year-5", fact:"Magnetism as a non-contact force; 🔎 magnetising by 30 strokes is tested method, not a sourced number" },
    { day:"fri", s:"S62", t:"Chinese calligraphy", by:B, url:"https://www.britannica.com/art/Chinese-calligraphy", fact:"Brush strokes and writing; 🔎 confirm stroke order of 人, 山, 水 against a dictionary or museum source" }
  ];
  BM.SOURCES[3] = [
    { day:"mon", s:"S10", t:"Qin dynasty", by:B, url:"https://www.britannica.com/topic/Qin-dynasty", fact:"Unification in 221 BCE; standard weights, measures, coins and writing" },
    { day:"mon", s:"S11", t:"Terracotta Army", by:B, url:"https://www.britannica.com/topic/Terracotta-Army", fact:"Life-size clay soldiers by the first emperor's tomb; 🔎 confirm the 1974 discovery and 'each different' wording (UNESCO)" },
    { day:"tue", s:"S21", t:"M 7.9 Eastern Sichuan, China, 12 May 2008", by:"US Geological Survey", url:"https://earthquake.usgs.gov/earthquakes/eventpage/usp000g650", fact:"Magnitude 7.9; about 80 km WNW of Chengdu; depth about 19 km; thrust fault; 🔎 confirm the link and the landslide share" },
    { day:"tue", s:"S1", t:"Social sciences in Year 5", by:MOE, url:"https://www.education.govt.nz/parents-and-caregivers/schools-year-0-13/parent-portal/guide-for-the-new-zealand-curriculum-years-0-to-8/year-5-new-zealand-curriculum/social-sciences-in-year-5", fact:"Natural hazards and people; 🔎 NZ Civil Defence wording for Drop, Cover, Hold" },
    { day:"wed", s:"S63", t:"Zhang Heng", by:B, url:"https://www.britannica.com/biography/Zhang-Heng", fact:"The 132 CE seismoscope; mechanism not known for certain; 🔎 add Science Museum Group link" },
    { day:"thu", s:"S2", t:"Science in Year 5", by:MOE, url:"https://www.education.govt.nz/parents-and-caregivers/schools-year-0-13/parent-portal/guide-for-the-new-zealand-curriculum-years-0-to-8/year-5-new-zealand-curriculum/science-in-year-5", fact:"Forces and stability; the model is ours, not a claim about the real mechanism" },
    { day:"fri", s:"S64", t:"Chinese landscape painting (shan shui)", by:B, url:"https://www.britannica.com/art/Chinese-painting", fact:"Mountain-water painting, ink wash and empty space; 🔎 add a museum page (Met)" }
  ];
  BM.SOURCES[4] = [
    { day:"mon", s:"S65", t:"Han dynasty", by:B, url:"https://www.britannica.com/topic/Han-dynasty", fact:"Dates (202 BCE–220 CE; some sources say 206 BCE); census and land register" },
    { day:"mon", s:"S12", t:"Cai Lun", by:B, url:"https://www.britannica.com/biography/Cai-Lun", fact:"Paper reported in 105 CE; older fragments exist (S13)" },
    { day:"tue", s:"S1", t:"Social sciences in Year 5", by:MOE, url:"https://www.education.govt.nz/parents-and-caregivers/schools-year-0-13/parent-portal/guide-for-the-new-zealand-curriculum-years-0-to-8/year-5-new-zealand-curriculum/social-sciences-in-year-5", fact:"Rules and laws; 🔎 add parliament.nz; Legalism detail stays in teacher notes until checked" },
    { day:"wed", s:"S66", t:"Steelyards and balances", by:"Science Museum Group", url:"https://collection.sciencemuseumgroup.org.uk/", fact:"Steelyards used in Rome and China from about 200 BCE; 🔎 add the exact object page" },
    { day:"thu", s:"S2", t:"Science in Year 5", by:MOE, url:"https://www.education.govt.nz/parents-and-caregivers/schools-year-0-13/parent-portal/guide-for-the-new-zealand-curriculum-years-0-to-8/year-5-new-zealand-curriculum/science-in-year-5", fact:"Forces and measurement" },
    { day:"fri", s:"S62", t:"Chinese painting", by:B, url:"https://www.britannica.com/art/Chinese-painting", fact:"Bamboo painting; 🔎 confirm the 'four marks' wording with a museum source" }
  ];
  BM.SOURCES[5] = [
    { day:"mon", s:"S7", t:"Zhang Qian", by:B, url:"https://www.britannica.com/biography/Zhang-Qian", fact:"Sent west about 138 BCE; reports led to opened routes about 130 BCE; dates vary" },
    { day:"mon", s:"S8", t:"Silk Road", by:B, url:"https://www.britannica.com/topic/Silk-Road-trade-route", fact:"Network of routes; term coined by Ferdinand von Richthofen in 1877" },
    { day:"tue", s:"S27", t:"Gansu Corridor and the Silk Road landscapes", by:B, url:"https://www.britannica.com/place/Gansu-Corridor", fact:"The Gansu Corridor; 🔎 confirm Taklamakan, Tian Shan and Pamir details and 'Pamir peaks above 7,500 m'" },
    { day:"wed", s:"S2", t:"Science in Year 5", by:MOE, url:"https://www.education.govt.nz/parents-and-caregivers/schools-year-0-13/parent-portal/guide-for-the-new-zealand-curriculum-years-0-to-8/year-5-new-zealand-curriculum/science-in-year-5", fact:"Simple machines; 🔎 add a museum source for pulleys" },
    { day:"thu", s:"S2", t:"Science in Year 5", by:MOE, url:"https://www.education.govt.nz/parents-and-caregivers/schools-year-0-13/parent-portal/guide-for-the-new-zealand-curriculum-years-0-to-8/year-5-new-zealand-curriculum/science-in-year-5", fact:"A movable pulley has two supporting ropes and halves the ideal effort (ignoring friction)" },
    { day:"fri", s:"S67", t:"Chinese paper-cutting", by:"Metropolitan Museum / Smithsonian", url:"https://www.metmuseum.org/", fact:"🔎 find a specific page on paper-cutting; we use only 'a tradition for many centuries'" }
  ];
})(window.BM);
