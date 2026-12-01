/* =========================================================
   IMAGES STILL TO MAKE — shown in Settings → "Images still to make".
   The Settings page checks assets/img/<file>.webp and hides any that
   now exist. Full copy-paste prompts: ChatGPT_Image_Prompts.md.
   ========================================================= */
(function(BM){
  "use strict";
  BM.IMAGE_STYLE_LOCK = "Layered paper-cut and ink-wash illustration on cream rice paper. Muted palette of cinnabar red, jade green, indigo and ochre with soft shadows between the paper layers. Elegant, not childish. No text, no letters, no logos, no religious symbols, no dragons or pagodas as decoration, no photographs of real people.";
  BM.IMAGES_TODO = [
  {
    "file": "hero-w01",
    "title": "Week 1 hero: the muddy river",
    "where": "Week 1 page banner · hub tile · Monday backdrop",
    "prompt": "A wide quiet scene of a broad, muddy yellow river winding across a flat plain at dawn, low pale hills far behind, a few tall reeds in the foreground and a thin silk thread of golden mist lying along the water. Calm and spacious, with empty sky at the top left for a title. Landscape 3:2 (1536 × 1024)."
  },
  {
    "file": "day-w01-mon",
    "title": "Monday card: oracle bones",
    "where": "Week 1 · Monday (History) day card",
    "prompt": "A flat-lay of a cracked turtle shell and a cow shoulder-blade bone lying on rice paper, with fine scratched marks and hairline cracks on them. The marks must be abstract scratches that are NOT real writing or letters. A soft shadow beneath each piece, an old brush leaning at one side. Landscape 3:2 (1536 × 1024)."
  },
  {
    "file": "day-w01-tue",
    "title": "Tuesday card: two great rivers",
    "where": "Week 1 · Tuesday (Geography) day card",
    "prompt": "A bird's-eye view of two long rivers, one ochre-yellow and one indigo blue, flowing side by side from layered paper-cut mountains in the west to a pale sea in the east. Soft contour lines, tiny cut-paper boats, no borders and no words. Landscape 3:2 (1536 × 1024)."
  },
  {
    "file": "day-w01-wed",
    "title": "Wednesday card: magnets",
    "where": "Week 1 · Wednesday (Science) day card",
    "prompt": "Two bar magnets, one red and one blue, drawing a swirl of fine iron filings into curved field lines between them on cream paper, with a small dark piece of lodestone resting on a folded cloth in the corner. Gentle ink-wash shadows. No letters on the magnets. Landscape 3:2 (1536 × 1024)."
  },
  {
    "file": "day-w01-thu",
    "title": "Thursday card: inventors' eyes",
    "where": "Week 1 · Thursday (Technology) day card",
    "prompt": "A workbench still life: three paper beams (one flat and sagging, one folded zig-zag, one rolled into a tube) each bridging a gap between two books, with coins stacked on them, beside a bamboo tube and a small bronze bell. Warm, tidy, hands-on. Landscape 3:2 (1536 × 1024)."
  },
  {
    "file": "day-w01-fri",
    "title": "Friday card: the four treasures",
    "where": "Week 1 · Friday (Art) day card",
    "prompt": "The four treasures of a scholar's desk arranged neatly: a round-tipped ink brush resting on a rest, a black ink stick, a smooth dark inkstone with a little pool of ink, and a sheet of rice paper with a single bold brushstroke. Plenty of calm space. Landscape 3:2 (1536 × 1024)."
  },
  {
    "file": "char-meilin",
    "title": "Dr Mei-Lin Chen",
    "where": "Monday guide portrait",
    "prompt": "A calm, precise museum curator in her forties of Chinese heritage, hair in a neat low bun, wearing white cotton gloves and a cardigan, holding a small magnifying glass. A soft museum background with shelves of wrapped objects. A friendly, thoughtful face. Portrait 2:3 (1024 × 1536), subject centred with spare space around it because the picture is cropped on the slide."
  },
  {
    "file": "char-tariq",
    "title": "Tariq Rahimi",
    "where": "Tuesday guide portrait",
    "prompt": "A practical, humorous field geographer in his forties, weathered scarf, canvas jacket, a notebook under one arm and a brass compass in his hand, standing before an indistinct landscape of dunes and mountains. Warm, friendly expression with a hint of a grin. Portrait 2:3 (1024 × 1536), subject centred with spare space around it because the picture is cropped on the slide."
  },
  {
    "file": "char-aroha",
    "title": "Dr Aroha Wilson",
    "where": "Wednesday guide portrait",
    "prompt": "A warm, curious physicist from Aotearoa New Zealand in her thirties, a white lab coat over a green jumper, a small silver fern pin, holding two bar magnets, at a bench with simple lab equipment. Bright, encouraging smile. Portrait 2:3 (1024 × 1536), subject centred with spare space around it because the picture is cropped on the slide."
  },
  {
    "file": "char-yu",
    "title": "Old Yu",
    "where": "Thursday guide portrait",
    "prompt": "A gruff but kind elderly bridge-and-boat builder, white stubble, sleeves rolled up, a coil of rope over one shoulder and a small wooden mallet in his hand, standing in a workshop with timber and a half-built boat behind him. Portrait 2:3 (1024 × 1536), subject centred with spare space around it because the picture is cropped on the slide."
  },
  {
    "file": "char-wenhui",
    "title": "Wen Hui",
    "where": "Friday guide portrait",
    "prompt": "A quiet, encouraging ink painter in her sixties, silver hair tied back, an apron with ink stains, holding a round ink brush lightly, in a bright studio with a sheet of rice paper and a single bamboo painting on the wall behind. Portrait 2:3 (1024 × 1536), subject centred with spare space around it because the picture is cropped on the slide."
  },
  {
    "file": "char-smuggler",
    "title": "The Smuggler",
    "where": "Smuggler's note slide",
    "prompt": "A charming, hurried collector seen mostly as a silhouette: a wide-brimmed hat, a high collar and a long coat, the face hidden in deep shadow, one gloved hand holding up a loose end of red silk thread. Dark indigo and cinnabar tones, mysterious but not frightening. Portrait 2:3 (1024 × 1536), subject centred with spare space around it because the picture is cropped on the slide."
  },
  {
    "file": "team-panda",
    "title": "Giant Panda",
    "where": "Team crest",
    "prompt": "A circular crest showing a giant panda sitting among bamboo stalks, framed by a thin ring. The animal is drawn in layered paper-cut shapes with ink-wash shading and a single strong team colour accent. Square 1:1 (1024 × 1024), subject centred as a circular crest."
  },
  {
    "file": "team-camel",
    "title": "Bactrian Camel",
    "where": "Team crest",
    "prompt": "A circular crest showing a two-humped Bactrian camel in profile with sand dunes behind, framed by a thin ring. The animal is drawn in layered paper-cut shapes with ink-wash shading and a single strong team colour accent. Square 1:1 (1024 × 1024), subject centred as a circular crest."
  },
  {
    "file": "team-crane",
    "title": "Red-crowned Crane",
    "where": "Team crest",
    "prompt": "A circular crest showing a red-crowned crane standing in shallow water with one leg raised, wings half open, framed by a thin ring. The animal is drawn in layered paper-cut shapes with ink-wash shading and a single strong team colour accent. Square 1:1 (1024 × 1024), subject centred as a circular crest."
  },
  {
    "file": "team-snow-leopard",
    "title": "Snow Leopard",
    "where": "Team crest",
    "prompt": "A circular crest showing a snow leopard crouched on a rocky ledge with its long tail curled, framed by a thin ring. The animal is drawn in layered paper-cut shapes with ink-wash shading and a single strong team colour accent. Square 1:1 (1024 × 1024), subject centred as a circular crest."
  },
  {
    "file": "team-monkey",
    "title": "Golden Snub-nosed Monkey",
    "where": "Team crest",
    "prompt": "A circular crest showing a golden snub-nosed monkey sitting on a branch with a thick golden coat, framed by a thin ring. The animal is drawn in layered paper-cut shapes with ink-wash shading and a single strong team colour accent. Square 1:1 (1024 × 1024), subject centred as a circular crest."
  },
  {
    "file": "team-porpoise",
    "title": "Yangtze Finless Porpoise",
    "where": "Team crest",
    "prompt": "A circular crest showing a smooth, rounded finless porpoise leaping gently from river water, framed by a thin ring. The animal is drawn in layered paper-cut shapes with ink-wash shading and a single strong team colour accent. Square 1:1 (1024 × 1024), subject centred as a circular crest."
  },
  {
    "file": "hero-w02",
    "title": "Week 2 hero: the bamboo forest and the bone",
    "where": "Week 2 page banner · hub tile · Monday backdrop",
    "prompt": "A wide quiet scene of a misty mountain bamboo forest with tall green stalks in the foreground, and in the lower corner a flat cracked bone lying on rice paper beside a small bronze bowl. Calm and spacious, with empty sky at the top left for a title. Landscape 3:2 (1536 × 1024)."
  },
  {
    "file": "day-w02-mon",
    "title": "Monday card: bronze vessel and bone",
    "where": "Week 2 · Monday (History) day card",
    "prompt": "A flat-lay of a round bronze ritual bowl with fine abstract spiral patterns beside a flat bone with scratched marks that are NOT real writing, on rice paper with a soft shadow beneath each piece. Landscape 3:2 (1536 × 1024)."
  },
  {
    "file": "day-w02-tue",
    "title": "Tuesday card: the bamboo forest",
    "where": "Week 2 · Tuesday (Geography) day card",
    "prompt": "A misty mountain bamboo forest with layered green stalks, a single giant panda seen from behind eating bamboo among the stalks, soft mist between the layers. Landscape 3:2 (1536 × 1024)."
  },
  {
    "file": "day-w02-wed",
    "title": "Wednesday card: the spoon compass",
    "where": "Week 2 · Wednesday (Science) day card",
    "prompt": "A flat-lay of a carved stone spoon balanced on a round bronze plate with simple abstract markings (no writing), a small magnetised needle compass beside it, on rice paper. Landscape 3:2 (1536 × 1024)."
  },
  {
    "file": "day-w02-thu",
    "title": "Thursday card: needle in a bowl",
    "where": "Week 2 · Thursday (Technology) day card",
    "prompt": "A small ceramic bowl of water seen from above with a cork disc floating in it carrying a thin needle, a bar magnet at the edge of the table, soft shadow. Landscape 3:2 (1536 × 1024)."
  },
  {
    "file": "day-w02-fri",
    "title": "Friday card: brush strokes",
    "where": "Week 2 · Friday (Art) day card",
    "prompt": "A bamboo brush resting on a ceramic rest beside an ink stone, with three bold black brush strokes on cream paper: a dot, a long stroke and a hooked stroke. No letters or characters. Landscape 3:2 (1536 × 1024)."
  },
  {
    "file": "hero-w03",
    "title": "Week 3 hero: the long wall in the mist",
    "where": "Week 3 page banner · hub tile · Monday backdrop",
    "prompt": "A wide scene of a long, low stone wall climbing a ridge line through morning mist, a few small watchtowers in the distance, layered mountains behind. Calm and spacious, with empty sky at the top left for a title. Landscape 3:2 (1536 × 1024)."
  },
  {
    "file": "day-w03-mon",
    "title": "Monday card: clay soldiers",
    "where": "Week 3 · Monday (History) day card",
    "prompt": "Rows of life-size clay soldiers seen from the front in a long earthen trench, each face slightly different, soft light from above. No real people, no text. Landscape 3:2 (1536 × 1024)."
  },
  {
    "file": "day-w03-tue",
    "title": "Tuesday card: moving ground",
    "where": "Week 3 · Tuesday (Geography) day card",
    "prompt": "A cut-away landscape showing two great slabs of rock sliding past each other beneath a mountain valley, a thin crack in the earth, a small bridge and a few houses unharmed in the distance. Calm, not frightening, no people. Landscape 3:2 (1536 × 1024)."
  },
  {
    "file": "day-w03-wed",
    "title": "Wednesday card: the seismoscope jar",
    "where": "Week 3 · Wednesday (Science) day card",
    "prompt": "A tall round bronze jar with a domed lid, eight small animal heads evenly spaced around its shoulder each holding a small ball, and eight squat open-mouthed toads sitting round the base. Plain simple patterns, no faces of dragons, no text. Landscape 3:2 (1536 × 1024)."
  },
  {
    "file": "day-w03-thu",
    "title": "Thursday card: the table seismoscope",
    "where": "Week 3 · Thursday (Technology) day card",
    "prompt": "A small cardboard model on a table: a frame with a ball hanging on a string in the middle and four small paper cups around it, scissors and tape beside it, warm workshop light. Landscape 3:2 (1536 × 1024)."
  },
  {
    "file": "day-w03-fri",
    "title": "Friday card: ink-wash mountains",
    "where": "Week 3 · Friday (Art) day card",
    "prompt": "Layered misty mountains in pale grey to dark ink washes with white empty space for mist, a tiny boat on a river at the bottom. No text. Landscape 3:2 (1536 × 1024)."
  },
  {
    "file": "hero-w04",
    "title": "Week 4 hero: the honest scale",
    "where": "Week 4 page banner · hub tile · Monday backdrop",
    "prompt": "A wide quiet scene of a market street at dawn with a long wooden steelyard arm hanging from a stall, sheets of pale paper drying on a line, bamboo in the background. Calm and spacious, with empty sky at the top left for a title. Landscape 3:2 (1536 × 1024)."
  },
  {
    "file": "day-w04-mon",
    "title": "Monday card: paper",
    "where": "Week 4 · Monday (History) day card",
    "prompt": "A flat-lay of a few rough sheets of handmade paper beside a bundle of bark and rags and a wooden paper mould, on rice paper with soft shadows. Landscape 3:2 (1536 × 1024)."
  },
  {
    "file": "day-w04-tue",
    "title": "Tuesday card: the market rules",
    "where": "Week 4 · Tuesday (Geography) day card",
    "prompt": "A busy market town square seen from above with a stall, a pair of scales and a simple notice board with no writing, small anonymous figures in layered paper-cut style. Landscape 3:2 (1536 × 1024)."
  },
  {
    "file": "day-w04-wed",
    "title": "Wednesday card: the lever",
    "where": "Week 4 · Wednesday (Science) day card",
    "prompt": "A wooden lever balanced on a triangular pivot, a small weight far out on one side balancing a larger weight close to the pivot on the other, on rice paper. Landscape 3:2 (1536 × 1024)."
  },
  {
    "file": "day-w04-thu",
    "title": "Thursday card: the steelyard",
    "where": "Week 4 · Thursday (Technology) day card",
    "prompt": "A long wooden steelyard arm hanging from a cord, a hook with a small bag of grain on the short side and a sliding bronze weight on the long side with fine notches. No numbers. Landscape 3:2 (1536 × 1024)."
  },
  {
    "file": "day-w04-fri",
    "title": "Friday card: bamboo painting",
    "where": "Week 4 · Friday (Art) day card",
    "prompt": "A simple ink painting of a few bamboo stems with joints and quick tapered leaves on cream paper, lots of white space. No text. Landscape 3:2 (1536 × 1024)."
  },
  {
    "file": "hero-w05",
    "title": "Week 5 hero: the opening road",
    "where": "Week 5 page banner · hub tile · Monday backdrop",
    "prompt": "A wide scene of a line of camels on a trail winding between sand dunes and snow-capped mountains at golden hour, a green oasis in the middle distance. Calm and spacious, with empty sky at the top left for a title. Landscape 3:2 (1536 × 1024)."
  },
  {
    "file": "day-w05-mon",
    "title": "Monday card: the envoy's route",
    "where": "Week 5 · Monday (History) day card",
    "prompt": "A single rider on horseback with a pack animal on a long trail heading west across open land, a small flag, layered distant mountains. No faces. Landscape 3:2 (1536 × 1024)."
  },
  {
    "file": "day-w05-tue",
    "title": "Tuesday card: desert and mountains",
    "where": "Week 5 · Tuesday (Geography) day card",
    "prompt": "A view of a sand desert meeting steep snow mountains with a narrow green corridor and a small oasis town with flat roofs between them. Landscape 3:2 (1536 × 1024)."
  },
  {
    "file": "day-w05-wed",
    "title": "Wednesday card: pulleys",
    "where": "Week 5 · Wednesday (Science) day card",
    "prompt": "A simple wooden frame with a fixed pulley on top and a movable pulley holding a sack, ropes clearly visible with two ropes supporting the movable pulley, on rice paper. Landscape 3:2 (1536 × 1024)."
  },
  {
    "file": "day-w05-thu",
    "title": "Thursday card: the pulley hoist",
    "where": "Week 5 · Thursday (Technology) day card",
    "prompt": "A small homemade hoist on a table: a card frame, two thread spools used as pulleys, string and a small bag of coins being lifted, workshop light. Landscape 3:2 (1536 × 1024)."
  },
  {
    "file": "day-w05-fri",
    "title": "Friday card: paper-cutting",
    "where": "Week 5 · Friday (Art) day card",
    "prompt": "A red paper-cut of a symmetrical pattern of leaves and bamboo held up against a pale window, folded paper and small scissors beside it. No religious symbols, no text. Landscape 3:2 (1536 × 1024)."
  },
  {
    "file": "hero-w06",
    "title": "Week 6 hero: the oasis at dusk",
    "where": "Week 6 page banner · hub tile · Monday backdrop",
    "prompt": "A wide quiet scene of a green oasis town at the edge of a golden desert at dusk, mulberry trees in the foreground with a few pale cocoons hanging on a branch, a thin silk thread drifting across the sky. Calm and spacious, with empty sky at the top left for a title. Landscape 3:2 (1536 × 1024)."
  },
  {
    "file": "day-w06-mon",
    "title": "Monday card: the stone stele",
    "where": "Week 6 · Monday (History) day card",
    "prompt": "A tall upright carved stone slab with a curved top, standing on a stone turtle base, with only abstract carved bands and NO real writing, seen in soft light with a few pine branches. No religious symbols. Landscape 3:2 (1536 × 1024)."
  },
  {
    "file": "day-w06-tue",
    "title": "Tuesday card: shells, coins and notes",
    "where": "Week 6 · Tuesday (Geography) day card",
    "prompt": "A flat-lay of three kinds of money in a row on rice paper: cowrie shells, round bronze coins with square holes (no writing), and a folded sheet of blank paper money. Soft shadows. Landscape 3:2 (1536 × 1024)."
  },
  {
    "file": "day-w06-wed",
    "title": "Wednesday card: silkworm life cycle",
    "where": "Week 6 · Wednesday (Science) day card",
    "prompt": "Four small stages in a loose circle on a mulberry leaf: tiny eggs, a pale silkworm, a white cocoon, and a cream silk moth. Clean, simple, friendly, accurate. Landscape 3:2 (1536 × 1024)."
  },
  {
    "file": "day-w06-thu",
    "title": "Thursday card: making paper",
    "where": "Week 6 · Thursday (Technology) day card",
    "prompt": "A square mould and deckle lifting a thin layer of pale pulp from a tub of water, torn paper scraps and a sponge nearby, sheets drying on a line behind. Landscape 3:2 (1536 × 1024)."
  },
  {
    "file": "day-w06-fri",
    "title": "Friday card: woven paper",
    "where": "Week 6 · Friday (Art) day card",
    "prompt": "A close-up of red and cream paper strips woven over and under in a checkerboard pattern, with a few loose strips and small scissors beside it. Landscape 3:2 (1536 × 1024)."
  },
  {
    "file": "hero-w07",
    "title": "Week 7 hero: the bazaar",
    "where": "Week 7 page banner · hub tile · Monday backdrop",
    "prompt": "A wide scene of a busy bazaar seen from above with awnings, bolts of cloth, camels resting and baskets of fruit, in warm light. No people's faces, no writing. Calm and spacious, with empty sky at the top left for a title. Landscape 3:2 (1536 × 1024)."
  },
  {
    "file": "day-w07-mon",
    "title": "Monday card: a great city",
    "where": "Week 7 · Monday (History) day card",
    "prompt": "A great walled city with a wide straight avenue, tiled rooftops and a market gate, with a few camels at the gate, in layered paper-cut style. No text, no towers decorated with dragons. Landscape 3:2 (1536 × 1024)."
  },
  {
    "file": "day-w07-tue",
    "title": "Tuesday card: the trade",
    "where": "Week 7 · Tuesday (Geography) day card",
    "prompt": "A weaver's bolt of silk on one side of a market table and three horses on the other, a pair of honest scales between them, small anonymous figures. Landscape 3:2 (1536 × 1024)."
  },
  {
    "file": "day-w07-wed",
    "title": "Wednesday card: float or sink",
    "where": "Week 7 · Wednesday (Science) day card",
    "prompt": "A clear tub of water with a cork and a piece of wood floating and a stone and a coin resting on the bottom, on rice paper, a measuring jug beside it. Landscape 3:2 (1536 × 1024)."
  },
  {
    "file": "day-w07-thu",
    "title": "Thursday card: the cargo boat",
    "where": "Week 7 · Thursday (Technology) day card",
    "prompt": "A small foil boat with four visible compartments, each holding small cubes, floating in a tub of water, workshop light. Landscape 3:2 (1536 × 1024)."
  },
  {
    "file": "day-w07-fri",
    "title": "Friday card: blue-and-white",
    "where": "Week 7 · Friday (Art) day card",
    "prompt": "A round white plate with a deep blue repeating border of waves and leaves, a brush and a small dish of blue paint beside it. No text. Landscape 3:2 (1536 × 1024)."
  },
  {
    "file": "hero-w08",
    "title": "Week 8 hero: the wall and the sea",
    "where": "Week 8 page banner · hub tile · Monday backdrop",
    "prompt": "A wide scene where a long stone wall meets the sea at a rocky headland, a fleet of large sailing ships far out on the water in morning haze. Calm and spacious, with empty sky at the top left for a title. Landscape 3:2 (1536 × 1024)."
  },
  {
    "file": "day-w08-mon",
    "title": "Monday card: the treasure fleet",
    "where": "Week 8 · Monday (History) day card",
    "prompt": "A fleet of large many-masted sailing ships with battened sails on a calm sea, layered waves, a few gulls. No text, no flags with writing. Landscape 3:2 (1536 × 1024)."
  },
  {
    "file": "day-w08-tue",
    "title": "Tuesday card: caravan jobs",
    "where": "Week 8 · Tuesday (Geography) day card",
    "prompt": "A caravan camp with a weaver at a loom, a camel driver with camels, a guide pointing at a map and a cook at a pot, small figures without faces, desert background. Landscape 3:2 (1536 × 1024)."
  },
  {
    "file": "day-w08-wed",
    "title": "Wednesday card: displacement",
    "where": "Week 8 · Wednesday (Science) day card",
    "prompt": "A clear tub of water with a small boat floating and a gentle ring of displaced water, a marker line on the tub's side, a measuring jug beside it. Landscape 3:2 (1536 × 1024)."
  },
  {
    "file": "day-w08-thu",
    "title": "Thursday card: a safer boat",
    "where": "Week 8 · Thursday (Technology) day card",
    "prompt": "A cut-away view of a small boat with watertight walls dividing the hull into sections, one section slightly flooded and the rest dry. Landscape 3:2 (1536 × 1024)."
  },
  {
    "file": "day-w08-fri",
    "title": "Friday card: paper lanterns",
    "where": "Week 8 · Friday (Art) day card",
    "prompt": "Three folded paper lanterns with cut-out patterns, lit softly from inside by small LED lights, hanging in a dim room. No flames. Landscape 3:2 (1536 × 1024)."
  },
  {
    "file": "hero-w09",
    "title": "Week 9 hero: strangers on the road",
    "where": "Week 9 page banner · hub tile · Monday backdrop",
    "prompt": "A wide scene of a harbour at dawn with a large ship at the quay, a small group of travellers with bundles on the road beside it, and a kite high in the sky. No faces, no text. Calm and spacious, with empty sky at the top left for a title. Landscape 3:2 (1536 × 1024)."
  },
  {
    "file": "day-w09-mon",
    "title": "Monday card: a journey across the sea",
    "where": "Week 9 · Monday (History) day card",
    "prompt": "A single ship crossing a wide sea at sunset toward a green coastline with mountains, a small family silhouette on the deck. No faces, no text. Landscape 3:2 (1536 × 1024)."
  },
  {
    "file": "day-w09-tue",
    "title": "Tuesday card: a caravan city",
    "where": "Week 9 · Tuesday (Geography) day card",
    "prompt": "A walled desert city with a gate, a market square and a well, camels resting under awnings, snowy mountains behind. Landscape 3:2 (1536 × 1024)."
  },
  {
    "file": "day-w09-wed",
    "title": "Wednesday card: forces on a kite",
    "where": "Week 9 · Wednesday (Science) day card",
    "prompt": "A diamond kite in the sky with four simple arrows showing gravity down, lift up, string tension towards the ground and air pushing back, on a calm sky. No text or letters. Landscape 3:2 (1536 × 1024)."
  },
  {
    "file": "day-w09-thu",
    "title": "Thursday card: the kite build",
    "where": "Week 9 · Thursday (Technology) day card",
    "prompt": "A flat-lay of two crossed bamboo skewers tied in the middle, a sheet of pale paper cut to a diamond, a ball of string and a tail of paper strips, on rice paper. Landscape 3:2 (1536 × 1024)."
  },
  {
    "file": "day-w09-fri",
    "title": "Friday card: a handscroll",
    "where": "Week 9 · Friday (Art) day card",
    "prompt": "A long paper scroll partly unrolled on a table showing a journey in four ink sections: a village, a road, a mountain pass and a harbour. No text. Landscape 3:2 (1536 × 1024)."
  },
  {
    "file": "hero-w10",
    "title": "Week 10 hero: the last knot",
    "where": "Week 10 page banner · hub tile · Monday backdrop",
    "prompt": "A wide scene of a lantern-lit night market under a full moon, a long golden thread running across the stalls and tying itself into a final knot above the crowd. No faces, no text. Calm and spacious, with empty sky at the top left for a title. Landscape 3:2 (1536 × 1024)."
  },
  {
    "file": "day-w10-mon",
    "title": "Monday card: seven dynasties",
    "where": "Week 10 · Monday (History) day card",
    "prompt": "Seven small objects in a row on a long scroll-like strip: a bone, a clay soldier, a sheet of paper, a coin, a printing block, a blue-and-white bowl and a ship. No text. Landscape 3:2 (1536 × 1024)."
  },
  {
    "file": "day-w10-tue",
    "title": "Tuesday card: the road on one map",
    "where": "Week 10 · Tuesday (Geography) day card",
    "prompt": "A hand-drawn map of a great land with a blue river, a sand-coloured desert, jade mountains, small city dots and a dotted red route, on aged paper. No text or place names. Landscape 3:2 (1536 × 1024)."
  },
  {
    "file": "day-w10-wed",
    "title": "Wednesday card: the Moon",
    "where": "Week 10 · Wednesday (Science) day card",
    "prompt": "Eight moon phases in a gentle arc across a deep indigo sky, from a thin crescent to a full moon and back, with a few stars. No text. Landscape 3:2 (1536 × 1024)."
  },
  {
    "file": "day-w10-thu",
    "title": "Thursday card: the inventors' bench",
    "where": "Week 10 · Thursday (Technology) day card",
    "prompt": "A workbench with a handmade compass, a small boat, a kite frame, a tiny hoist and a steelyard arranged together in warm workshop light. Landscape 3:2 (1536 × 1024)."
  },
  {
    "file": "day-w10-fri",
    "title": "Friday card: the night market",
    "where": "Week 10 · Friday (Art) day card",
    "prompt": "A long table at a night market with a scroll, a lantern, a blue-and-white bowl and an abacus, soft lantern light, a few anonymous figures with no faces. Landscape 3:2 (1536 × 1024)."
  }
];
})(window.BM = window.BM || {});
