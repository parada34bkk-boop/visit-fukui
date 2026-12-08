// Let's Fukui · Live guide demo content.
// A ready-made car-free trip, step by step, with a story card for the main stops.
// Times are a rough plan for the demo, not a timetable. Facts in the stories come from the sources listed with each one.
const LIVE = {
  name: "Zen, crafts & cliffs",
  sub: "2 days · no car · from Fukui Station",
  steps: [
    {day: 1, k: "stop", place: "stndino", t: "08:30", end: "08:50", title: "Fukui Station · Dinosaur Plaza", note: "Say hi to the life-size moving dinosaurs outside the station."},
    {day: 1, k: "move", mode: "bus", t: "09:00", end: "09:30", title: "Eiheiji Liner (express bus)", jp: "特急永平寺ライナー", from: "Fukui Stn East exit", to: "Eiheiji"},
    {day: 1, k: "stop", place: "eiheiji", t: "09:30", end: "11:00", title: "Eiheiji Temple", story: "eiheiji"},
    {day: 1, k: "meal", place: "eiheiji", t: "11:00", end: "11:50", title: "Lunch in the temple town", note: "Sesame tofu and Echizen oroshi soba on the street below the temple."},
    {day: 1, k: "move", mode: "bus", t: "12:00", end: "12:30", title: "Eiheiji Liner back", jp: "特急永平寺ライナー", from: "Eiheiji", to: "Fukui Stn"},
    {day: 1, k: "move", mode: "train", t: "12:45", end: "13:05", title: "Hapi Line Fukui", jp: "ハピラインふくい", from: "Fukui Stn", to: "Takefu Stn"},
    {day: 1, k: "move", mode: "bus", t: "13:15", end: "13:45", title: "Fukutetsu bus, Nanetsu Line", jp: "福鉄バス 南越線", from: "Takefu Stn", to: "Washi no Sato"},
    {day: 1, k: "stop", place: "washi", t: "13:45", end: "15:30", title: "Echizen Washi Village", story: "washi"},
    {day: 1, k: "move", mode: "bus", t: "15:40", end: "16:10", title: "Fukutetsu bus back", jp: "福鉄バス 南越線", from: "Washi no Sato", to: "Takefu Stn"},
    {day: 1, k: "move", mode: "train", t: "16:20", end: "16:40", title: "Hapi Line Fukui", jp: "ハピラインふくい", from: "Takefu Stn", to: "Fukui Stn"},
    {day: 1, k: "stop", place: "curuf", t: "16:45", end: "17:45", title: "CURU-F at Fukui Station", story: "curuf"},
    {day: 1, k: "meal", place: "curuf", t: "18:30", end: "19:30", title: "Dinner: sauce katsudon", note: "Fukui's own katsudon, near the station or in Katamachi."},
    {day: 1, k: "sleep", t: "21:00", end: "23:59", title: "Sleep near Fukui Station", note: "Tomorrow starts at 8:30 from the same station."},
    {day: 2, k: "move", mode: "train", t: "08:30", end: "09:15", title: "Echizen Railway, Mikuni-Awara Line", jp: "えちぜん鉄道 三国芦原線", from: "Fukui Stn", to: "Mikuni Stn"},
    {day: 2, k: "move", mode: "bus", t: "09:25", end: "09:40", title: "Keifuku bus to Tojinbo", jp: "京福バス 東尋坊行き", from: "Mikuni Stn", to: "Tojinbo (last stop)"},
    {day: 2, k: "stop", place: "tojinbo", t: "09:40", end: "11:30", title: "Tojinbo Cliffs", story: "tojinbo"},
    {day: 2, k: "meal", place: "tojinbo", t: "11:30", end: "12:30", title: "Seafood lunch by the cliffs", note: "Seafood bowls and grilled squid on the shop street. Echizen crab is in season from November to March."},
    {day: 2, k: "move", mode: "bus", t: "12:40", end: "13:10", title: "Keifuku bus, Tojinbo Line", jp: "京福バス 東尋坊線", from: "Tojinbo", to: "Awara-Yunomachi Stn"},
    {day: 2, k: "stop", place: "awara", t: "13:10", end: "16:30", title: "Awara Onsen", story: "awara"},
    {day: 2, k: "move", mode: "taxi", t: "16:40", end: "16:50", title: "Taxi to the Shinkansen", jp: "タクシー", from: "Awara Onsen", to: "Awara-Onsen Stn"},
    {day: 2, k: "end", t: "17:00", end: "17:30", title: "Shinkansen home", note: "Or stay one more night at a ryokan in Awara."}
  ]
};

const STORIES = {
  eiheiji: {
    en: {
      hook: "Zen master Dogen founded Eiheiji in 1244. It is the head temple of Soto Zen, and about 150 monks still live and train here every day: sitting zazen, chanting, cleaning. You are walking through a working monastery, not a museum. More than 70 halls stand among old cedar trees.",
      see: ["Sanshokaku hall: a ceiling of 230 paintings, mostly birds and flowers, by 144 artists", "Find the 5 hidden animals in that ceiling: 2 carp, 2 lions and 1 squirrel. Spot them all and your wish comes true, people say", "The cedars on the way in, some over 600 years old"],
      buy: ["Sesame tofu from Danjo, maker for the temple since 1888", "Sesame pudding, sold only at Danjo's own shop"],
      tip: "Keep your voice down: monks are training. Zazen sessions for visitors run three times a day."
    },
    th: {
      hook: "ท่านโดเง็นก่อตั้งวัดเอเฮจิเมื่อปี 1244 เป็นวัดใหญ่ของนิกายเซนโซโต ทุกวันนี้ยังมีพระราว 150 รูปอาศัยและฝึกอยู่ที่นี่ ทั้งนั่งสมาธิ สวดมนต์ และทำความสะอาด ที่นี่จึงเป็นวัดที่ยังฝึกปฏิบัติอยู่จริง ไม่ใช่พิพิธภัณฑ์ มีอาคารกว่า 70 หลังตั้งอยู่ท่ามกลางต้นซีดาร์เก่าแก่",
      see: ["ห้องซันโชคาคุ: เพดานภาพวาด 230 ภาพ ส่วนใหญ่เป็นนกและดอกไม้ จากศิลปิน 144 คน", "หาสัตว์ 5 ตัวที่ซ่อนอยู่บนเพดาน: ปลาคาร์ป 2 ตัว สิงโต 2 ตัว กระรอก 1 ตัว เขาว่าหาเจอครบจะสมหวัง", "ต้นซีดาร์ตามทางเข้า บางต้นอายุกว่า 600 ปี"],
      buy: ["โกมะโทฟุ (เต้าหู้งา) ร้าน 團助 ที่ทำส่งวัดมาตั้งแต่ปี 1888", "พุดดิ้งงา มีขายเฉพาะที่ร้านของ 團助 เอง"],
      tip: "พูดเบาๆ เพราะพระกำลังฝึกอยู่ · มีให้นักท่องเที่ยวลองนั่งสมาธิวันละ 3 รอบ"
    },
    src: ["https://www.mlit.go.jp/tagengo-db/en/R2-01283.html", "https://www.walkerplus.com/article/1007584/", "https://www.gltjp.com/ja/directory/item/12729/", "https://fuku-iro.jp/gourmet/detail_12573.html"]
  },
  washi: {
    en: {
      hook: "About 1,500 years ago, the legend goes, a princess appeared by the Okamoto River and taught the villagers to make paper. She is Kawakami Gozen, the only paper goddess in Japan. Echizen paper became so good that it was used for Japan's first banknotes in the Meiji era, and artists still paint on it today.",
      see: ["Papyrus-kan: make your own sheet of washi to take home", "Udatsu Craft House: watch a master make paper by hand with old tools", "Okamoto–Otaki Shrine, home of the paper goddess, about 15 min on foot"],
      buy: ["Washi stationery and cards: light, flat and easy to fly home with"],
      tip: "The whole paper village takes about 3 hours. The bus from Takefu Station takes about 30 minutes."
    },
    th: {
      hook: "ตำนานเล่าว่าราว 1,500 ปีก่อน มีเจ้าหญิงปรากฏตัวที่ริมแม่น้ำโอกาโมโตะ แล้วสอนชาวบ้านทำกระดาษ เธอคือ “คาวาคามิโกเซ็น” เทพีแห่งกระดาษองค์เดียวในญี่ปุ่น กระดาษเอจิเซ็นดีจนถูกเลือกไปทำธนบัตรใบแรกของญี่ปุ่นในยุคเมจิ และศิลปินก็ยังใช้วาดภาพมาจนถึงทุกวันนี้",
      see: ["ปาปิรุสคัง: ทำกระดาษวาชิแผ่นของตัวเองกลับบ้าน", "อุดัตสึคราฟต์เฮาส์: ดูช่างทำกระดาษด้วยมือ ด้วยเครื่องมือแบบโบราณ", "ศาลเจ้าโอกาโมโตะ-โอทากิ บ้านของเทพีแห่งกระดาษ เดินราว 15 นาที"],
      buy: ["เครื่องเขียนและการ์ดกระดาษวาชิ เบา แบน พกขึ้นเครื่องง่าย"],
      tip: "เดินชมทั้งหมู่บ้านใช้เวลาราว 3 ชั่วโมง · บัสจากสถานีทาเคฟุใช้เวลาราว 30 นาที"
    },
    src: ["https://fuku-iro.jp/omiyage/detail_10543.html", "https://www.mapple.net/original/362549/"]
  },
  tojinbo: {
    en: {
      hook: "These cliffs are columns of pyroxene andesite: magma that cooled about 12 to 13 million years ago and cracked into pillars, many of them six-sided. They run for about 1 km and rise up to 25 m. Columns this big are found in only about three places in the world, and Tojinbo is a national Natural Monument. The name comes from a wild monk called Tojinbo. Legend says he was pushed off these cliffs, and the sea raged for 49 days.",
      see: ["The cliff edge at Oike, the highest point", "The sightseeing boat, to see the rocks from the sea", "Oshima island across the red bridge, then 78 stone steps up to Ominato Shrine"],
      buy: ["The 'Gakeppuchi' (cliff edge) T-shirt, Tojinbo's joke souvenir", "Sweet-shrimp crackers from Mikuni port", "Sake manju, Mikuni's sake-scented bun"],
      tip: "There are no fences. Stay back from the edge, above all in wind or rain."
    },
    th: {
      hook: "หน้าผานี้เป็นแท่งหินแอนดีไซต์ เกิดจากแมกมาที่เย็นตัวเมื่อราว 12–13 ล้านปีก่อน แล้วแตกเป็นแท่ง หลายแท่งเป็นหกเหลี่ยม ยาวราว 1 กม. สูงถึง 25 เมตร แท่งหินใหญ่ขนาดนี้มีแค่ราว 3 แห่งในโลก โทจินโบจึงเป็นอนุสรณ์ทางธรรมชาติของญี่ปุ่น ชื่อมาจากพระจอมเกเรชื่อ “โทจินโบ” ตำนานเล่าว่าเขาถูกผลักตกหน้าผานี้ แล้วทะเลก็คลั่งอยู่ 49 วัน",
      see: ["ขอบหน้าผาที่โออิเกะ จุดที่สูงที่สุด", "เรือชมวิว ดูหินจากทะเล", "เกาะโอชิมะ ข้ามสะพานแดง แล้วขึ้นบันไดหิน 78 ขั้นไปศาลเจ้าโอมินาโตะ"],
      buy: ["เสื้อยืด “がけっぷち” (ริมหน้าผา) ของฝากตลกๆ ของโทจินโบ", "ข้าวเกรียบกุ้งหวานจากท่ามิคุนิ", "ซาลาเปาสาเก ของขึ้นชื่อมิคุนิ"],
      tip: "ที่นี่ไม่มีรั้วกั้น อย่าเข้าใกล้ขอบ โดยเฉพาะตอนลมแรงหรือฝนตก"
    },
    src: ["https://tabi-mag.jp/hu0096/", "https://www.gltjp.com/ja/directory/item/11565/", "https://www.nippon.com/hk/guide-to-japan/gu900293/", "https://www.japan.travel/tw/spot/1380/", "https://www.mapple.net/article/441481/"]
  },
  awara: {
    en: {
      hook: "In 1883 a farmer dug a well to water his rice fields, and hot water came out. Awara grew into a hot spring town known as 'the inner parlour of Kansai'. There are 74 hot spring sources and each inn has its own, so the water is a little different at every inn.",
      see: ["Ashiyu: a free indoor footbath of cypress wood, by Awara-Yunomachi Station", "In Ashiyu, the boat-shaped tub: the first bathers soaked in small field boats filled with hot water", "Fujino Genkuro Memorial: the home of the doctor whom the Chinese writer Lu Xun called his teacher"],
      buy: ["Face lotion made from 100% Awara hot spring water, at the tourist desk in the station"],
      tip: "Bring a small towel for the footbath."
    },
    th: {
      hook: "ปี 1883 ชาวนาคนหนึ่งขุดบ่อหาน้ำไปใช้ในนาข้าว แต่กลับเจอน้ำร้อนพุ่งขึ้นมา อาวาระจึงกลายเป็นเมืองออนเซ็นที่ได้ฉายาว่า “ห้องรับแขกชั้นในของคันไซ” มีบ่อน้ำพุร้อน 74 บ่อ แต่ละเรียวกังมีบ่อของตัวเอง น้ำแต่ละที่จึงต่างกันนิดๆ",
      see: ["อาชิยุ: บ่อแช่เท้าในร่มฟรี ทำจากไม้สนญี่ปุ่น ข้างสถานีอาวาระยุโนะมาจิ", "ในอาชิยุมีอ่างทรงเรือ เพราะคนรุ่นแรกแช่น้ำร้อนในเรือลำเล็กที่ใช้ในนาข้าว", "บ้านที่ระลึกฟุจิโนะ เก็นคุโร หมอที่หลู่ซวิ่น นักเขียนชื่อดังของจีน เรียกว่าอาจารย์"],
      buy: ["น้ำตบหน้าจากน้ำพุร้อนอาวาระ 100% ที่จุดบริการนักท่องเที่ยวในสถานี"],
      tip: "พกผ้าขนหนูผืนเล็กไปด้วยสำหรับแช่เท้า"
    },
    src: ["https://www.gltjp.com/ja/directory/item/12728/", "https://serai.jp/tour/1179349", "https://www.nta.co.jp/media/tripa/articles/nercx", "https://www.mapple.net/article/110961/"]
  },
  curuf: {
    en: {
      hook: "The Shinkansen station's shopping street, with 44 shops of Fukui food, sweets and crafts. It is the easiest place to buy everything on your last day, right where your train leaves.",
      see: ["Habutae mochi: a silk-smooth rice cake named after Fukui's habutae silk. Matsuoka-ken, founded in 1897, is known as the shop that created it", "Mizu yokan: a red bean jelly that Fukui eats in winter, not summer", "Modern Fukui crafts (washi, lacquer, glasses-themed goods) at Fukuninki in Happiring, across the square"],
      buy: ["Habutae mochi", "Mizu yokan (winter)", "Small craft goods from Fukuninki"],
      tip: "The moving dinosaurs are just outside the station. Take your last photo there."
    },
    th: {
      hook: "ถนนช้อปปิ้งในสถานีชินคันเซ็น มี 44 ร้าน ขายอาหาร ขนม และงานฝีมือของฟุกุอิ ที่ที่ซื้อของฝากได้ง่ายที่สุดในวันสุดท้าย ตรงจุดที่ขึ้นรถไฟพอดี",
      see: ["ฮาบุทาเอะโมจิ: โมจินุ่มลื่นเหมือนผ้าไหม ตั้งชื่อตามผ้าไหมฮาบุทาเอะของฟุกุอิ ร้านมัตสึโอกะเค็น (ก่อตั้งปี 1897) ขึ้นชื่อว่าเป็นต้นตำรับ", "มิซุโยคัง: เยลลี่ถั่วแดงที่คนฟุกุอิกินตอนหน้าหนาว ไม่ใช่หน้าร้อน", "งานฝีมือฟุกุอิดีไซน์ใหม่ (วาชิ เครื่องเขิน ของธีมแว่นตา) ที่ร้าน 福人喜 ในฮาปิริน ฝั่งตรงข้าม"],
      buy: ["ฮาบุทาเอะโมจิ", "มิซุโยคัง (หน้าหนาว)", "ของจุกจิกงานฝีมือจาก 福人喜"],
      tip: "ไดโนเสาร์ขยับได้อยู่ข้างนอกสถานี ถ่ายรูปปิดทริปที่นั่น"
    },
    src: ["https://www.fuku-e.com/en/attractions/detail_6449.html", "https://fuku-iro.jp/omiyage/detail_10498.html", "https://www.mapple.net/region/a0401060000/collection/", "https://fuku-iro.jp/feature/detail_185.html"]
  }
};

// Souvenirs per place (names only; prices and shops change)
const SOUVS = {
 "curuf": [
  {
   "name": "Habutae mochi",
   "jp": "羽二重餅",
   "note": "Fukui's classic silky rice-cake sweet; sold at the station shops",
   "src": "https://fuku-iro.jp/omiyage/detail_10498.html"
  },
  {
   "name": "Mizu yokan (winter)",
   "jp": "水ようかん",
   "note": "Fukui eats this red-bean jelly in winter, not summer",
   "src": "https://www.mapple.net/region/a0401060000/collection/"
  },
  {
   "name": "Fukui crafts, modern designs",
   "jp": "工芸品（福人喜・かゞみや）",
   "note": "Washi, lacquer and glasses-themed goods at Happiring by the station",
   "src": "https://fuku-iro.jp/feature/detail_185.html"
  }
 ],
 "eiheiji": [
  {
   "name": "Eiheiji goma tofu",
   "jp": "永平寺ごま豆腐（團助）",
   "note": "Sesame tofu, a Zen temple food; Danjo has supplied Eiheiji since 1888",
   "src": "https://fuku-iro.jp/gourmet/detail_12573.html"
  },
  {
   "name": "Goma pudding",
   "jp": "胡麻プリン",
   "note": "Only at Danjo's own shop",
   "src": "https://fuku-iro.jp/gourmet/detail_12573.html"
  }
 ],
 "tojinbo": [
  {
   "name": "'Gakeppuchi' cliff-edge T-shirt",
   "jp": "がけっぷちTシャツ",
   "note": "Tojinbo's joke souvenir (cliff edge)",
   "src": "https://www.mapple.net/article/441481/"
  },
  {
   "name": "Sweet-shrimp crackers",
   "jp": "から揚げせんべい",
   "note": "Mikuni port is famous for amaebi",
   "src": "https://stay.rakuten.co.jp/discover/area/tojinbo-omiyage/"
  },
  {
   "name": "Sake manju (Mikuni)",
   "jp": "酒まんじゅう（にしさか）",
   "note": "Mikuni's sake-scented bun",
   "src": "https://www.yukoyuko.net/onsen/0762/kanko/buy"
  }
 ],
 "dino": [
  {
   "name": "Museum dinosaur goods",
   "jp": "恐竜博物館オリジナルグッズ",
   "note": "Original plush and caps sold only at the museum",
   "src": "https://kids.rurubu.jp/article/157696/3/"
  },
  {
   "name": "Kachiyama habutae",
   "jp": "勝ち山羽二重",
   "note": "Brown-sugar walnut habutae, only at Michi-no-Eki Kyoryu Keikoku Katsuyama",
   "src": "https://fuku-iro.jp/spot/detail_10208.html"
  }
 ],
 "sancho": [
  {
   "name": "Kodai sasazuke",
   "jp": "小鯛ささ漬",
   "note": "Small sea bream cured in salt and vinegar in a cedar tub (keep cold)",
   "src": "https://www.maff.go.jp/j/keikaku/syokubunka/traditional-foods/menu/wakasa_obama_kodai_sasazuke.html"
  },
  {
   "name": "Heshiko",
   "jp": "へしこ",
   "note": "Mackerel aged in rice bran for over a year",
   "src": "https://www.fuku-e.com/040_souvenir/pdf/list-10.pdf"
  }
 ],
 "knife": [
  {
   "name": "Echizen knife",
   "jp": "越前打刃物",
   "note": "700-year knife craft; buy at Takefu Knife Village",
   "src": "https://fuku-iro.jp/omiyage/detail_10542.html"
  }
 ]
};
