// =====================================================
// TE DHENAT E DYQANIT (vetem te dhena, pa funksione)
// Funksionet qe punojne me keto te dhena jane te js/logic.js
// =====================================================

// Lista e te gjitha oreve
// kategoria: Luksoze, Sportive, Klasike, Smart
// gjinia: Meshkuj, Femra, Unisex
// zbritja eshte ne perqindje, stoku eshte sa cope kemi
// fotot lokale jane ne public/images, te tjerat nga Unsplash (shiko README.md)
export const oret = [
  {
    id: 1, marka: "Rolex", emri: "Day-Date Turquoise", kategoria: "Luksoze", gjinia: "Unisex",
    cmimi: 45000, zbritja: 0, stoku: 1, eRe: false, vleresimi: 4.9,
    mekanizmi: "Automatik", materiali: "Ar i verdhe 18k", diametri: 36, uji: 100,
    foto: "images/o1.jpg",
    galeria: [
      "images/o1.jpg",
      "images/detaje/o1-1.jpg",
      "images/detaje/o1-2.jpg"
    ],
    pershkrimi: "Day-Date me fushe turkezi dhe kurore me diamante. Nje nga modelet me te njohura te Rolex, e bere teresisht me ar 18 karatesh."
  },
  {
    id: 2, marka: "Rolex", emri: "Submariner Date", kategoria: "Sportive", gjinia: "Meshkuj",
    cmimi: 9800, zbritja: 5, stoku: 3, eRe: false, vleresimi: 4.8,
    mekanizmi: "Automatik", materiali: "Celik inox", diametri: 41, uji: 300,
    foto: "images/o34.jpg",
    galeria: [
      "images/o34.jpg",
      "images/detaje/o34-1.jpg",
      "images/detaje/o34-2.jpg"
    ],
    pershkrimi: "Ora klasike per zhytje me bezel qe rrotullohet ne nje drejtim, fushe te zeze dhe date. E forte, e sakte dhe e perdorshme cdo dite."
  },
  {
    id: 3, marka: "Rolex", emri: "Sea-Dweller 4000", kategoria: "Sportive", gjinia: "Meshkuj",
    cmimi: 13500, zbritja: 0, stoku: 2, eRe: true, vleresimi: 4.9,
    mekanizmi: "Automatik", materiali: "Celik inox", diametri: 40, uji: 1220,
    foto: "images/rolex-sea-dweller-card.webp",
    galeria: [
      "images/rolex-sea-dweller-card.webp",
      "images/detaje/rolex-sea-dweller-card-1.jpg",
      "images/detaje/rolex-sea-dweller-card-2.jpg"
    ],
    pershkrimi: "Sea-Dweller eshte bere per zhytes profesioniste. Ka valvul per helium dhe mban deri ne 1220 metra thellesi."
  },
  {
    id: 4, marka: "Rolex", emri: "Submariner Two-Tone", kategoria: "Luksoze", gjinia: "Meshkuj",
    cmimi: 16200, zbritja: 0, stoku: 1, eRe: true, vleresimi: 4.8,
    mekanizmi: "Automatik", materiali: "Celik dhe ar i verdhe", diametri: 41, uji: 300,
    foto: "https://images.unsplash.com/photo-1639006570490-79c0c53f1080?w=900&q=80&auto=format&fit=crop",
    galeria: [
      "https://images.unsplash.com/photo-1639006570490-79c0c53f1080?w=900&q=80&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1639006570490-79c0c53f1080?w=900&h=900&q=80&auto=format&fit=crop&crop=focalpoint&fp-x=0.45&fp-y=0.4&fp-z=2",
      "https://images.unsplash.com/photo-1639006570490-79c0c53f1080?w=900&h=900&q=80&auto=format&fit=crop&crop=focalpoint&fp-x=0.45&fp-y=0.4&fp-z=3.2"
    ],
    pershkrimi: "Versioni me celik dhe ar i Submariner, me fushe te zeze dhe detaje te arta ne bezel dhe byzylyk."
  },
  {
    id: 5, marka: "Rolex", emri: "Datejust 41 Slate", kategoria: "Klasike", gjinia: "Meshkuj",
    cmimi: 11300, zbritja: 0, stoku: 2, eRe: false, vleresimi: 4.7,
    mekanizmi: "Automatik", materiali: "Celik inox", diametri: 41, uji: 100,
    foto: "https://images.unsplash.com/photo-1547996160-81dfa63595aa?w=900&q=80&auto=format&fit=crop",
    galeria: [
      "https://images.unsplash.com/photo-1547996160-81dfa63595aa?w=900&q=80&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1547996160-81dfa63595aa?w=900&h=900&q=80&auto=format&fit=crop&crop=focalpoint&fp-x=0.45&fp-y=0.45&fp-z=2",
      "https://images.unsplash.com/photo-1547996160-81dfa63595aa?w=900&h=900&q=80&auto=format&fit=crop&crop=focalpoint&fp-x=0.45&fp-y=0.45&fp-z=3.2"
    ],
    pershkrimi: "Datejust me fushe gri te erret dhe byzylyk metalik. Ora qe shkon njesoj mire me kostum dhe me xhinse."
  },
  {
    id: 6, marka: "Audemars Piguet", emri: "Royal Oak Tourbillon", kategoria: "Luksoze", gjinia: "Meshkuj",
    cmimi: 28000, zbritja: 0, stoku: 1, eRe: false, vleresimi: 4.9,
    mekanizmi: "Automatik", materiali: "Celik inox", diametri: 41, uji: 50,
    foto: "images/o6.jpg",
    galeria: [
      "images/o6.jpg",
      "images/detaje/o6-1.jpg",
      "images/detaje/o6-2.jpg"
    ],
    pershkrimi: "Royal Oak me forme tete-kendeshe dhe tourbillon te dukshem ne fushen blu. Nje vepre arti e oreqarise zvicerane."
  },
  {
    id: 7, marka: "Jacob & Co", emri: "Bugatti Chiron", kategoria: "Luksoze", gjinia: "Meshkuj",
    cmimi: 250000, zbritja: 0, stoku: 1, eRe: false, vleresimi: 5,
    mekanizmi: "Automatik", materiali: "Titan dhe safir", diametri: 44, uji: 30,
    foto: "images/o2.jpg",
    galeria: [
      "images/o2.jpg",
      "images/detaje/o2-1.jpg",
      "images/detaje/o2-2.jpg"
    ],
    pershkrimi: "E frymezuar nga motori W16 i Bugatti Chiron. Mekanizmi me pistona levizes duket nga te gjitha anet."
  },
  {
    id: 8, marka: "Omega", emri: "Seamaster Planet Ocean Chrono", kategoria: "Sportive", gjinia: "Meshkuj",
    cmimi: 8900, zbritja: 8, stoku: 3, eRe: true, vleresimi: 4.8,
    mekanizmi: "Automatik", materiali: "Celik inox", diametri: 45, uji: 600,
    foto: "https://images.unsplash.com/photo-1523170335258-f5ed11844a49?w=900&q=80&auto=format&fit=crop",
    galeria: [
      "https://images.unsplash.com/photo-1523170335258-f5ed11844a49?w=900&q=80&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1523170335258-f5ed11844a49?w=900&h=900&q=80&auto=format&fit=crop&crop=focalpoint&fp-x=0.65&fp-y=0.5&fp-z=2",
      "https://images.unsplash.com/photo-1523170335258-f5ed11844a49?w=900&h=900&q=80&auto=format&fit=crop&crop=focalpoint&fp-x=0.65&fp-y=0.5&fp-z=3.2"
    ],
    pershkrimi: "Kronograf per zhytje me fushe blu, bezel te zi dhe detaje te kuqe. Mekanizem automatik me certifikate."
  },
  {
    id: 9, marka: "Seiko", emri: "King Seiko Automatic", kategoria: "Klasike", gjinia: "Meshkuj",
    cmimi: 1700, zbritja: 10, stoku: 4, eRe: false, vleresimi: 4.7,
    mekanizmi: "Automatik", materiali: "Celik inox", diametri: 37, uji: 100,
    foto: "images/o0.jpg",
    galeria: [
      "images/o0.jpg",
      "images/detaje/o0-1.jpg",
      "images/detaje/o0-2.jpg"
    ],
    pershkrimi: "Rikthimi i nje klasiku te viteve '60. Fushe e bardhe me tekstur, indekse te lemuara dhe byzylyk me shume pjese."
  },
  {
    id: 10, marka: "Seiko", emri: "5 Sports Black Gold", kategoria: "Sportive", gjinia: "Meshkuj",
    cmimi: 480, zbritja: 12, stoku: 8, eRe: true, vleresimi: 4.5,
    mekanizmi: "Automatik", materiali: "Celik i zi dhe lekure", diametri: 42, uji: 100,
    foto: "images/seiko-black-card.webp",
    galeria: [
      "images/seiko-black-card.webp",
      "images/detaje/seiko-black-card-1.jpg",
      "images/detaje/seiko-black-card-2.jpg"
    ],
    pershkrimi: "Seiko 5 Sports me kase te zeze dhe detaje te arta. Ore automatike e besueshme me cmim te mire."
  },
  {
    id: 11, marka: "Diesel", emri: "Mega Chief Red", kategoria: "Sportive", gjinia: "Meshkuj",
    cmimi: 220, zbritja: 15, stoku: 10, eRe: false, vleresimi: 4.2,
    mekanizmi: "Kuarc", materiali: "Celik inox", diametri: 51, uji: 50,
    foto: "images/diesel-red-card.jpg",
    galeria: [
      "images/diesel-red-card.jpg",
      "images/detaje/diesel-red-card-1.jpg",
      "images/detaje/diesel-red-card-2.jpg",
      "images/wcard-diesel.jpg"
    ],
    pershkrimi: "Ore e madhe me ngjyre te kuqe te erret dhe forme agresive. Per ata qe duan te bien ne sy."
  },
  {
    id: 12, marka: "Omega", emri: "Seamaster Diver 300M Blue", kategoria: "Sportive", gjinia: "Meshkuj",
    cmimi: 5900, zbritja: 0, stoku: 3, eRe: false, vleresimi: 4.8,
    mekanizmi: "Automatik", materiali: "Celik inox", diametri: 42, uji: 300,
    foto: "https://images.unsplash.com/photo-1774744287122-4a0c96786dbd?w=900&q=80&auto=format&fit=crop",
    galeria: [
      "https://images.unsplash.com/photo-1774744287122-4a0c96786dbd?w=900&q=80&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1774744287122-4a0c96786dbd?w=900&h=900&q=80&auto=format&fit=crop&crop=focalpoint&fp-x=0.45&fp-y=0.45&fp-z=2",
      "https://images.unsplash.com/photo-1774744287122-4a0c96786dbd?w=900&h=900&q=80&auto=format&fit=crop&crop=focalpoint&fp-x=0.45&fp-y=0.45&fp-z=3.2"
    ],
    pershkrimi: "Ora diver me fushe blu me vale, bezel qeramike dhe valvul per helium. Nje klasik i Omega qe nga viti 1993."
  },
  {
    id: 13, marka: "Diesel", emri: "Mega Chief Ice Blue", kategoria: "Sportive", gjinia: "Meshkuj",
    cmimi: 260, zbritja: 10, stoku: 6, eRe: true, vleresimi: 4.4,
    mekanizmi: "Kuarc", materiali: "Celik inox", diametri: 49, uji: 100,
    foto: "images/wcarddiesel.webp",
    galeria: [
      "images/wcarddiesel.webp",
      "images/detaje/wcarddiesel-1.jpg",
      "images/detaje/wcarddiesel-2.jpg"
    ],
    pershkrimi: "Kronograf me fushe blu te celet dhe tre nen-fusha. Ngjyre e fresket per veren."
  },
  {
    id: 14, marka: "Alpina", emri: "Alpiner Extreme Pink", kategoria: "Klasike", gjinia: "Femra",
    cmimi: 650, zbritja: 0, stoku: 4, eRe: true, vleresimi: 4.6,
    mekanizmi: "Automatik", materiali: "Celik inox", diametri: 34, uji: 100,
    foto: "images/alpina-pink-card.webp",
    galeria: [
      "images/alpina-pink-card.webp",
      "images/detaje/alpina-pink-card-1.jpg",
      "images/detaje/alpina-pink-card-2.jpg"
    ],
    pershkrimi: "Fushe roze e teksturuar dhe kase sportive-elegante. Ngjyre e rafinuar per perdorim te perditshem."
  },
  {
    id: 15, marka: "Emporio Armani", emri: "Diver Solar", kategoria: "Sportive", gjinia: "Meshkuj",
    cmimi: 310, zbritja: 0, stoku: 9, eRe: false, vleresimi: 4.3,
    mekanizmi: "Kuarc", materiali: "Celik inox dhe silikon", diametri: 43, uji: 100,
    foto: "images/emporio-armani-diver-card.jpg",
    galeria: [
      "images/emporio-armani-diver-card.jpg",
      "images/detaje/emporio-armani-diver-card-1.jpg",
      "images/detaje/emporio-armani-diver-card-2.jpg",
      "images/Watch-card-emporioarmani.jpg"
    ],
    pershkrimi: "Kronograf diver me fushe blu dhe detaje portokalli. Rrip silikoni i rehatshem per perdorim aktiv."
  },
  {
    id: 16, marka: "Gucci", emri: "G-Timeless Blue", kategoria: "Luksoze", gjinia: "Unisex",
    cmimi: 1200, zbritja: 0, stoku: 5, eRe: false, vleresimi: 4.5,
    mekanizmi: "Automatik", materiali: "Celik inox", diametri: 40, uji: 50,
    foto: "images/gucci-blue-card.jpg",
    galeria: [
      "images/gucci-blue-card.jpg",
      "images/detaje/gucci-blue-card-1.jpg",
      "images/detaje/gucci-blue-card-2.jpg"
    ],
    pershkrimi: "Fushe blu me tekstur dhe byzylyk metalik. Kombinim i modes italiane me pamje klasike."
  },
  {
    id: 17, marka: "Philipp Plein", emri: "Hexagon Black Rainbow", kategoria: "Luksoze", gjinia: "Unisex",
    cmimi: 450, zbritja: 20, stoku: 5, eRe: false, vleresimi: 4.1,
    mekanizmi: "Kuarc", materiali: "Celik i zi", diametri: 42, uji: 50,
    foto: "images/philipp-plein-black-card.webp",
    galeria: [
      "images/philipp-plein-black-card.webp",
      "images/detaje/philipp-plein-black-card-1.jpg",
      "images/detaje/philipp-plein-black-card-2.jpg"
    ],
    pershkrimi: "Kase e zeze gjashte-kendeshe me kristale te te gjitha ngjyrave ne bezel. Pamje moderne dhe e guximshme."
  },
  {
    id: 18, marka: "Philipp Plein", emri: "The G.O.A.T. Red", kategoria: "Luksoze", gjinia: "Femra",
    cmimi: 480, zbritja: 15, stoku: 4, eRe: false, vleresimi: 4.2,
    mekanizmi: "Kuarc", materiali: "Celik ngjyre roze dhe silikon", diametri: 38, uji: 50,
    foto: "images/philipp-plein-red-card.jpg",
    galeria: [
      "images/philipp-plein-red-card.jpg",
      "images/detaje/philipp-plein-red-card-1.jpg",
      "images/detaje/philipp-plein-red-card-2.jpg"
    ],
    pershkrimi: "Rrip i kuq, kase roze dhe gure dekorative. Ore qe shihet nga larg."
  },
  {
    id: 19, marka: "Bulova", emri: "Chronograph Blue", kategoria: "Klasike", gjinia: "Meshkuj",
    cmimi: 420, zbritja: 10, stoku: 6, eRe: false, vleresimi: 4.6,
    mekanizmi: "Kuarc", materiali: "Celik ngjyre ari roze dhe lekure", diametri: 44, uji: 30,
    foto: "images/bulova-chronograph-card.jpg",
    galeria: [
      "images/bulova-chronograph-card.jpg",
      "images/detaje/bulova-chronograph-card-1.jpg",
      "images/detaje/bulova-chronograph-card-2.jpg"
    ],
    pershkrimi: "Kronograf me fushe blu, numra romake dhe rrip lekure blu. Elegante, por me energji sportive."
  },
  {
    id: 20, marka: "Bulova", emri: "Sutton Open Heart", kategoria: "Klasike", gjinia: "Meshkuj",
    cmimi: 560, zbritja: 0, stoku: 5, eRe: false, vleresimi: 4.5,
    mekanizmi: "Automatik", materiali: "Celik inox dhe lekure", diametri: 33, uji: 30,
    foto: "images/bulova-rectangular-card.jpg",
    galeria: [
      "images/bulova-rectangular-card.jpg",
      "images/detaje/bulova-rectangular-card-1.jpg",
      "images/detaje/bulova-rectangular-card-2.jpg"
    ],
    pershkrimi: "Ore drejtkendeshe me rrip lekure kafe dhe dritare 'open heart' qe tregon mekanizmin."
  },
  {
    id: 21, marka: "Rolex", emri: "Datejust 36 Two-Tone", kategoria: "Klasike", gjinia: "Unisex",
    cmimi: 10900, zbritja: 0, stoku: 2, eRe: false, vleresimi: 4.8,
    mekanizmi: "Automatik", materiali: "Celik dhe PVD ari", diametri: 39, uji: 30,
    foto: "https://images.unsplash.com/photo-1620625515032-6ed0c1790c75?w=900&q=80&auto=format&fit=crop",
    galeria: [
      "https://images.unsplash.com/photo-1620625515032-6ed0c1790c75?w=900&q=80&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1620625515032-6ed0c1790c75?w=900&h=900&q=80&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.48&fp-z=2",
      "https://images.unsplash.com/photo-1620625515032-6ed0c1790c75?w=900&h=900&q=80&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.48&fp-z=3.2"
    ],
    pershkrimi: "Datejust me fushe te bardhe, bezel te vijezuar prej ari dhe byzylyk Jubilee me celik dhe ar. Elegance e perditshme."
  },
  {
    id: 22, marka: "Tissot", emri: "Couturier Chrono Rose", kategoria: "Klasike", gjinia: "Unisex",
    cmimi: 590, zbritja: 15, stoku: 5, eRe: true, vleresimi: 4.4,
    mekanizmi: "Kuarc", materiali: "Celik ngjyre ari roze", diametri: 41, uji: 100,
    foto: "https://images.unsplash.com/photo-1522312346375-d1a52e2b99b3?w=900&q=80&auto=format&fit=crop",
    galeria: [
      "https://images.unsplash.com/photo-1522312346375-d1a52e2b99b3?w=900&q=80&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1522312346375-d1a52e2b99b3?w=900&h=900&q=80&auto=format&fit=crop&crop=focalpoint&fp-x=0.45&fp-y=0.38&fp-z=2",
      "https://images.unsplash.com/photo-1522312346375-d1a52e2b99b3?w=900&h=900&q=80&auto=format&fit=crop&crop=focalpoint&fp-x=0.45&fp-y=0.38&fp-z=3.2"
    ],
    pershkrimi: "Kronograf me fushe roze te zbehte dhe kase ari roze. Elegante per cdo rast."
  },
  {
    id: 23, marka: "Frederique Constant", emri: "Classics Heart Beat", kategoria: "Klasike", gjinia: "Meshkuj",
    cmimi: 1450, zbritja: 5, stoku: 3, eRe: false, vleresimi: 4.7,
    mekanizmi: "Automatik", materiali: "Celik inox dhe lekure", diametri: 40, uji: 50,
    foto: "https://images.unsplash.com/photo-1524805444758-089113d48a6d?w=900&q=80&auto=format&fit=crop",
    galeria: [
      "https://images.unsplash.com/photo-1524805444758-089113d48a6d?w=900&q=80&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1524805444758-089113d48a6d?w=900&h=900&q=80&auto=format&fit=crop&crop=focalpoint&fp-x=0.45&fp-y=0.45&fp-z=2",
      "https://images.unsplash.com/photo-1524805444758-089113d48a6d?w=900&h=900&q=80&auto=format&fit=crop&crop=focalpoint&fp-x=0.45&fp-y=0.45&fp-z=3.2"
    ],
    pershkrimi: "Fushe e bardhe me hapje qe tregon zemren e mekanizmit. Rrip lekure kafe me qepje klasike."
  },
  {
    id: 24, marka: "Fossil", emri: "Neutra Chrono Panda", kategoria: "Klasike", gjinia: "Meshkuj",
    cmimi: 160, zbritja: 0, stoku: 12, eRe: false, vleresimi: 4.3,
    mekanizmi: "Kuarc", materiali: "Celik inox dhe lekure", diametri: 44, uji: 50,
    foto: "https://images.unsplash.com/photo-1542496658-e33a6d0d50f6?w=900&q=80&auto=format&fit=crop",
    galeria: [
      "https://images.unsplash.com/photo-1542496658-e33a6d0d50f6?w=900&q=80&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1542496658-e33a6d0d50f6?w=900&h=900&q=80&auto=format&fit=crop&crop=focalpoint&fp-x=0.55&fp-y=0.48&fp-z=2",
      "https://images.unsplash.com/photo-1542496658-e33a6d0d50f6?w=900&h=900&q=80&auto=format&fit=crop&crop=focalpoint&fp-x=0.55&fp-y=0.48&fp-z=3.2"
    ],
    pershkrimi: "Kronograf 'panda': fushe e bardhe me nen-fusha te zeza. Rrip lekure kafe dhe stil retro."
  },
  {
    id: 25, marka: "Fossil", emri: "Machine Bronze", kategoria: "Sportive", gjinia: "Meshkuj",
    cmimi: 145, zbritja: 20, stoku: 9, eRe: false, vleresimi: 4.2,
    mekanizmi: "Kuarc", materiali: "Celik ngjyre bronzi", diametri: 45, uji: 50,
    foto: "https://images.unsplash.com/photo-1622434641406-a158123450f9?w=900&q=80&auto=format&fit=crop",
    galeria: [
      "https://images.unsplash.com/photo-1622434641406-a158123450f9?w=900&q=80&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1622434641406-a158123450f9?w=900&h=900&q=80&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.48&fp-z=2",
      "https://images.unsplash.com/photo-1622434641406-a158123450f9?w=900&h=900&q=80&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.48&fp-z=3.2"
    ],
    pershkrimi: "Kase e madhe me ngjyre bronzi dhe fushe e erret. Pamje industriale dhe e forte."
  },
  {
    id: 26, marka: "Festina", emri: "Timeless Blue", kategoria: "Klasike", gjinia: "Unisex",
    cmimi: 135, zbritja: 0, stoku: 11, eRe: false, vleresimi: 4.1,
    mekanizmi: "Kuarc", materiali: "Celik inox dhe lekure", diametri: 40, uji: 50,
    foto: "https://images.unsplash.com/photo-1533139502658-0198f920d8e8?w=900&q=80&auto=format&fit=crop",
    galeria: [
      "https://images.unsplash.com/photo-1533139502658-0198f920d8e8?w=900&q=80&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1533139502658-0198f920d8e8?w=900&h=900&q=80&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.6&fp-z=2",
      "https://images.unsplash.com/photo-1533139502658-0198f920d8e8?w=900&h=900&q=80&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.6&fp-z=3.2"
    ],
    pershkrimi: "Ore minimaliste me fushe blu dhe rrip lekure. E thjeshte, e lehte dhe me cmim te arritshem."
  },
  {
    id: 27, marka: "Longines", emri: "Master Collection Black", kategoria: "Klasike", gjinia: "Meshkuj",
    cmimi: 2100, zbritja: 0, stoku: 3, eRe: true, vleresimi: 4.7,
    mekanizmi: "Automatik", materiali: "Celik inox dhe lekure", diametri: 40, uji: 30,
    foto: "https://images.unsplash.com/photo-1612817159949-195b6eb9e31a?w=900&q=80&auto=format&fit=crop",
    galeria: [
      "https://images.unsplash.com/photo-1612817159949-195b6eb9e31a?w=900&q=80&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1612817159949-195b6eb9e31a?w=900&h=900&q=80&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&fp-z=2",
      "https://images.unsplash.com/photo-1612817159949-195b6eb9e31a?w=900&h=900&q=80&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&fp-z=3.2"
    ],
    pershkrimi: "Fushe e zeze me indekse argjendi dhe rrip lekure te zeze. Elegance zvicerane per raste formale."
  },
  {
    id: 28, marka: "Calvin Klein", emri: "Minimal Chrono White", kategoria: "Klasike", gjinia: "Meshkuj",
    cmimi: 299, zbritja: 10, stoku: 7, eRe: false, vleresimi: 4.3,
    mekanizmi: "Kuarc", materiali: "Celik inox dhe silikon", diametri: 43, uji: 50,
    foto: "https://images.unsplash.com/photo-1582121757128-252a7f88f7a2?w=900&q=80&auto=format&fit=crop",
    galeria: [
      "https://images.unsplash.com/photo-1582121757128-252a7f88f7a2?w=900&q=80&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1582121757128-252a7f88f7a2?w=900&h=900&q=80&auto=format&fit=crop&crop=focalpoint&fp-x=0.47&fp-y=0.47&fp-z=2",
      "https://images.unsplash.com/photo-1582121757128-252a7f88f7a2?w=900&h=900&q=80&auto=format&fit=crop&crop=focalpoint&fp-x=0.47&fp-y=0.47&fp-z=3.2"
    ],
    pershkrimi: "Kronograf me fushe te bardhe, tre nen-fusha dhe rrip te zi. Dizajn minimal qe lexohet lehte."
  },
  {
    id: 29, marka: "Daniel Wellington", emri: "Classic Petite", kategoria: "Klasike", gjinia: "Femra",
    cmimi: 149, zbritja: 0, stoku: 15, eRe: false, vleresimi: 4.4,
    mekanizmi: "Kuarc", materiali: "Celik inox dhe lekure", diametri: 32, uji: 30,
    foto: "https://images.unsplash.com/photo-1524592094714-0f0654e20314?w=900&q=80&auto=format&fit=crop",
    galeria: [
      "https://images.unsplash.com/photo-1524592094714-0f0654e20314?w=900&q=80&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1524592094714-0f0654e20314?w=900&h=900&q=80&auto=format&fit=crop&crop=focalpoint&fp-x=0.47&fp-y=0.38&fp-z=2",
      "https://images.unsplash.com/photo-1524592094714-0f0654e20314?w=900&h=900&q=80&auto=format&fit=crop&crop=focalpoint&fp-x=0.47&fp-y=0.38&fp-z=3.2"
    ],
    pershkrimi: "Ore e holle me fushe te bardhe dhe rrip lekure. Minimaliste, shkon me cdo veshje."
  },
  {
    id: 30, marka: "Adriatica", emri: "Gold Mesh Lady", kategoria: "Klasike", gjinia: "Femra",
    cmimi: 210, zbritja: 10, stoku: 6, eRe: true, vleresimi: 4.5,
    mekanizmi: "Kuarc", materiali: "Celik me PVD ari", diametri: 34, uji: 30,
    foto: "https://images.unsplash.com/photo-1451290337906-ac938fc89bce?w=900&q=80&auto=format&fit=crop",
    galeria: [
      "https://images.unsplash.com/photo-1451290337906-ac938fc89bce?w=900&q=80&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1451290337906-ac938fc89bce?w=900&h=900&q=80&auto=format&fit=crop&crop=focalpoint&fp-x=0.47&fp-y=0.38&fp-z=2",
      "https://images.unsplash.com/photo-1451290337906-ac938fc89bce?w=900&h=900&q=80&auto=format&fit=crop&crop=focalpoint&fp-x=0.47&fp-y=0.38&fp-z=3.2"
    ],
    pershkrimi: "Byzylyk rrjete ngjyre ari dhe fushe e bardhe me vija. Ore e lehte dhe shume femerore."
  },
  {
    id: 31, marka: "Michael Kors", emri: "Lexington Gold", kategoria: "Luksoze", gjinia: "Femra",
    cmimi: 280, zbritja: 15, stoku: 8, eRe: false, vleresimi: 4.3,
    mekanizmi: "Kuarc", materiali: "Celik me PVD ari", diametri: 38, uji: 50,
    foto: "https://images.unsplash.com/photo-1584208123923-cc027813cbcb?w=900&q=80&auto=format&fit=crop",
    galeria: [
      "https://images.unsplash.com/photo-1584208123923-cc027813cbcb?w=900&q=80&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1584208123923-cc027813cbcb?w=900&h=900&q=80&auto=format&fit=crop&crop=focalpoint&fp-x=0.48&fp-y=0.42&fp-z=2",
      "https://images.unsplash.com/photo-1584208123923-cc027813cbcb?w=900&h=900&q=80&auto=format&fit=crop&crop=focalpoint&fp-x=0.48&fp-y=0.42&fp-z=3.2"
    ],
    pershkrimi: "Ore ngjyre ari me fushe te zeze. Shkelqim i lehte per daljet e mbremjes."
  },
  {
    id: 32, marka: "Skagen", emri: "Signatur Silver", kategoria: "Klasike", gjinia: "Femra",
    cmimi: 155, zbritja: 0, stoku: 10, eRe: false, vleresimi: 4.4,
    mekanizmi: "Kuarc", materiali: "Celik inox", diametri: 36, uji: 50,
    foto: "https://images.unsplash.com/photo-1580837428500-74aa7eefc672?w=900&q=80&auto=format&fit=crop",
    galeria: [
      "https://images.unsplash.com/photo-1580837428500-74aa7eefc672?w=900&q=80&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1580837428500-74aa7eefc672?w=900&h=900&q=80&auto=format&fit=crop&crop=focalpoint&fp-x=0.6&fp-y=0.48&fp-z=2",
      "https://images.unsplash.com/photo-1580837428500-74aa7eefc672?w=900&h=900&q=80&auto=format&fit=crop&crop=focalpoint&fp-x=0.6&fp-y=0.48&fp-z=3.2"
    ],
    pershkrimi: "Dizajn skandinav: kase e holle, fushe e bardhe dhe pamje e paster. Ore per cdo dite."
  },
  {
    id: 33, marka: "Apple", emri: "Watch Series 9 Midnight", kategoria: "Smart", gjinia: "Unisex",
    cmimi: 449, zbritja: 0, stoku: 12, eRe: true, vleresimi: 4.8,
    mekanizmi: "Dixhital", materiali: "Alumin", diametri: 45, uji: 50,
    foto: "https://images.unsplash.com/photo-1579586337278-3befd40fd17a?w=900&q=80&auto=format&fit=crop",
    galeria: [
      "https://images.unsplash.com/photo-1579586337278-3befd40fd17a?w=900&q=80&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1579586337278-3befd40fd17a?w=900&h=900&q=80&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.45&fp-z=2",
      "https://images.unsplash.com/photo-1579586337278-3befd40fd17a?w=900&h=900&q=80&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.45&fp-z=3.2"
    ],
    pershkrimi: "Smartwatch me ekran gjithmone te ndezur, matje te rrahjeve te zemres, GPS dhe njoftime nga telefoni."
  },
  {
    id: 34, marka: "Apple", emri: "Watch Series 9 Starlight", kategoria: "Smart", gjinia: "Femra",
    cmimi: 429, zbritja: 5, stoku: 10, eRe: true, vleresimi: 4.8,
    mekanizmi: "Dixhital", materiali: "Alumin", diametri: 41, uji: 50,
    foto: "https://images.unsplash.com/photo-1617043983671-adaadcaa2460?w=900&q=80&auto=format&fit=crop",
    galeria: [
      "https://images.unsplash.com/photo-1617043983671-adaadcaa2460?w=900&q=80&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1617043983671-adaadcaa2460?w=900&h=900&q=80&auto=format&fit=crop&crop=focalpoint&fp-x=0.53&fp-y=0.38&fp-z=2",
      "https://images.unsplash.com/photo-1617043983671-adaadcaa2460?w=900&h=900&q=80&auto=format&fit=crop&crop=focalpoint&fp-x=0.53&fp-y=0.38&fp-z=3.2"
    ],
    pershkrimi: "Versioni me kase te bardhe dhe rrip sportiv. I lehte, i rehatshem dhe i pershtatshem per sport."
  },
  {
    id: 35, marka: "Apple", emri: "Watch SE Black", kategoria: "Smart", gjinia: "Unisex",
    cmimi: 279, zbritja: 10, stoku: 14, eRe: false, vleresimi: 4.6,
    mekanizmi: "Dixhital", materiali: "Alumin", diametri: 44, uji: 50,
    foto: "https://images.unsplash.com/photo-1624096104992-9b4fa3a279dd?w=900&q=80&auto=format&fit=crop",
    galeria: [
      "https://images.unsplash.com/photo-1624096104992-9b4fa3a279dd?w=900&q=80&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1624096104992-9b4fa3a279dd?w=900&h=900&q=80&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.45&fp-z=2",
      "https://images.unsplash.com/photo-1624096104992-9b4fa3a279dd?w=900&h=900&q=80&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.45&fp-z=3.2"
    ],
    pershkrimi: "Apple Watch me cmim me te ulet. Ka funksionet kryesore: aktiviteti, gjumi, njoftimet dhe pagesat."
  },
  {
    id: 36, marka: "Apple", emri: "Watch Series 8 Space Gray", kategoria: "Smart", gjinia: "Meshkuj",
    cmimi: 349, zbritja: 20, stoku: 4, eRe: false, vleresimi: 4.6,
    mekanizmi: "Dixhital", materiali: "Alumin", diametri: 45, uji: 50,
    foto: "https://images.unsplash.com/photo-1546868871-7041f2a55e12?w=900&q=80&auto=format&fit=crop",
    galeria: [
      "https://images.unsplash.com/photo-1546868871-7041f2a55e12?w=900&q=80&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1546868871-7041f2a55e12?w=900&h=900&q=80&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.4&fp-z=2",
      "https://images.unsplash.com/photo-1546868871-7041f2a55e12?w=900&h=900&q=80&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.4&fp-z=3.2"
    ],
    pershkrimi: "Gjenerata e kaluar me cmim te ulur. Zbulim i rrezimit dhe bateri per gjithe diten."
  },
  {
    id: 37, marka: "Amazfit", emri: "Active Black", kategoria: "Smart", gjinia: "Unisex",
    cmimi: 129, zbritja: 0, stoku: 18, eRe: false, vleresimi: 4.2,
    mekanizmi: "Dixhital", materiali: "Polimer dhe silikon", diametri: 42, uji: 50,
    foto: "https://images.unsplash.com/photo-1637160151663-a410315e4e75?w=900&q=80&auto=format&fit=crop",
    galeria: [
      "https://images.unsplash.com/photo-1637160151663-a410315e4e75?w=900&q=80&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1637160151663-a410315e4e75?w=900&h=900&q=80&auto=format&fit=crop&crop=focalpoint&fp-x=0.4&fp-y=0.5&fp-z=2",
      "https://images.unsplash.com/photo-1637160151663-a410315e4e75?w=900&h=900&q=80&auto=format&fit=crop&crop=focalpoint&fp-x=0.4&fp-y=0.5&fp-z=3.2"
    ],
    pershkrimi: "Smartwatch i lehte me bateri qe zgjat deri ne 14 dite. Shume menyra sporti dhe GPS."
  },
  {
    id: 38, marka: "Amazfit", emri: "GTS Mint", kategoria: "Smart", gjinia: "Femra",
    cmimi: 119, zbritja: 10, stoku: 9, eRe: true, vleresimi: 4.1,
    mekanizmi: "Dixhital", materiali: "Alumin dhe silikon", diametri: 40, uji: 50,
    foto: "https://images.unsplash.com/photo-1660844817855-3ecc7ef21f12?w=900&q=80&auto=format&fit=crop",
    galeria: [
      "https://images.unsplash.com/photo-1660844817855-3ecc7ef21f12?w=900&q=80&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1660844817855-3ecc7ef21f12?w=900&h=900&q=80&auto=format&fit=crop&crop=focalpoint&fp-x=0.55&fp-y=0.5&fp-z=2",
      "https://images.unsplash.com/photo-1660844817855-3ecc7ef21f12?w=900&h=900&q=80&auto=format&fit=crop&crop=focalpoint&fp-x=0.55&fp-y=0.5&fp-z=3.2"
    ],
    pershkrimi: "Ekran me ngjyra te gjalla dhe rrip ngjyre mente. Mat hapat, gjumin dhe stresin."
  },
  {
    id: 39, marka: "Xiaomi", emri: "Smart Watch G208", kategoria: "Smart", gjinia: "Meshkuj",
    cmimi: 89, zbritja: 0, stoku: 20, eRe: false, vleresimi: 4,
    mekanizmi: "Dixhital", materiali: "Polimer dhe silikon", diametri: 44, uji: 50,
    foto: "https://images.unsplash.com/photo-1551816230-ef5deaed4a26?w=900&q=80&auto=format&fit=crop",
    galeria: [
      "https://images.unsplash.com/photo-1551816230-ef5deaed4a26?w=900&q=80&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1551816230-ef5deaed4a26?w=900&h=900&q=80&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&fp-z=2",
      "https://images.unsplash.com/photo-1551816230-ef5deaed4a26?w=900&h=900&q=80&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&fp-z=3.2"
    ],
    pershkrimi: "Smartwatch i thjeshte dhe i lire per ata qe duan vetem hapat, pulsin dhe njoftimet."
  },
  {
    id: 40, marka: "Rugged", emri: "Outdoor Smart X", kategoria: "Smart", gjinia: "Meshkuj",
    cmimi: 189, zbritja: 15, stoku: 0, eRe: true, vleresimi: 4.4,
    mekanizmi: "Dixhital", materiali: "Celik inox dhe silikon", diametri: 49, uji: 100,
    foto: "images/wcard5.webp",
    galeria: [
      "images/wcard5.webp",
      "images/detaje/wcard5-1.jpg",
      "images/detaje/wcard5-2.jpg"
    ],
    pershkrimi: "Smartwatch i forte per pune ne terren dhe per natyre. Mbron nga uji, pluhuri dhe goditjet."
  },
  {
    id: 41, marka: "Smart Watch", emri: "Silver Mesh Edition", kategoria: "Smart", gjinia: "Unisex",
    cmimi: 99, zbritja: 0, stoku: 0, eRe: false, vleresimi: 3.9,
    mekanizmi: "Dixhital", materiali: "Alumin dhe rrjete metalike", diametri: 42, uji: 30,
    foto: "images/smart-watch-card.jpg",
    galeria: [
      "images/smart-watch-card.jpg",
      "images/detaje/smart-watch-card-1.jpg",
      "images/detaje/smart-watch-card-2.jpg"
    ],
    pershkrimi: "Smartwatch me kase argjendi dhe rrip rrjete metalike. Pamje elegante, funksione bazike."
  },
  {
    id: 42, marka: "Rolex", emri: "Datejust 41 Green", kategoria: "Klasike", gjinia: "Meshkuj",
    cmimi: 12400, zbritja: 0, stoku: 1, eRe: true, vleresimi: 4.9,
    mekanizmi: "Automatik", materiali: "Celik inox", diametri: 41, uji: 100,
    foto: "https://images.unsplash.com/photo-1766595898967-22c61e0be796?w=900&q=80&auto=format&fit=crop",
    galeria: [
      "https://images.unsplash.com/photo-1766595898967-22c61e0be796?w=900&q=80&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1766595898967-22c61e0be796?w=900&h=900&q=80&auto=format&fit=crop&crop=focalpoint&fp-x=0.47&fp-y=0.45&fp-z=2",
      "https://images.unsplash.com/photo-1766595898967-22c61e0be796?w=900&h=900&q=80&auto=format&fit=crop&crop=focalpoint&fp-x=0.47&fp-y=0.45&fp-z=3.2"
    ],
    pershkrimi: "Datejust me fushe jeshile 'Mint' dhe bezel te vijezuar. Shkon shume mire me kostum te erret."
  },
  {
    id: 43, marka: "Rolex", emri: "Datejust 36 Chocolate", kategoria: "Luksoze", gjinia: "Unisex",
    cmimi: 13800, zbritja: 5, stoku: 2, eRe: false, vleresimi: 4.8,
    mekanizmi: "Automatik", materiali: "Celik dhe ar roze", diametri: 36, uji: 100,
    foto: "https://images.unsplash.com/photo-1600003014755-ba31aa59c4b6?w=900&q=80&auto=format&fit=crop",
    galeria: [
      "https://images.unsplash.com/photo-1600003014755-ba31aa59c4b6?w=900&q=80&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1600003014755-ba31aa59c4b6?w=900&h=900&q=80&auto=format&fit=crop&crop=focalpoint&fp-x=0.45&fp-y=0.6&fp-z=2",
      "https://images.unsplash.com/photo-1600003014755-ba31aa59c4b6?w=900&h=900&q=80&auto=format&fit=crop&crop=focalpoint&fp-x=0.45&fp-y=0.6&fp-z=3.2"
    ],
    pershkrimi: "Fushe ngjyre cokollate me diamante ne vend te numrave dhe byzylyk Jubilee me ar roze."
  },
  {
    id: 44, marka: "Rolex", emri: "Submariner Blue Two-Tone", kategoria: "Luksoze", gjinia: "Meshkuj",
    cmimi: 17500, zbritja: 0, stoku: 1, eRe: true, vleresimi: 4.9,
    mekanizmi: "Automatik", materiali: "Celik dhe ar i verdhe", diametri: 41, uji: 300,
    foto: "https://images.unsplash.com/photo-1730757679771-b53e798846cf?w=900&q=80&auto=format&fit=crop",
    galeria: [
      "https://images.unsplash.com/photo-1730757679771-b53e798846cf?w=900&q=80&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1730757679771-b53e798846cf?w=900&h=900&q=80&auto=format&fit=crop&crop=focalpoint&fp-x=0.55&fp-y=0.4&fp-z=2",
      "https://images.unsplash.com/photo-1730757679771-b53e798846cf?w=900&h=900&q=80&auto=format&fit=crop&crop=focalpoint&fp-x=0.55&fp-y=0.4&fp-z=3.2"
    ],
    pershkrimi: "Submariner me fushe dhe bezel blu, i njohur si 'Bluesy'. Kombinim i celikut me ar te verdhe."
  }
];

// Kategorite per butonat e filtrit te React
export const kategorite = ["Te gjitha", "Luksoze", "Sportive", "Klasike", "Smart"];

// Keshillat per seksionin "Kujdesi per oren"
export const keshillat = [
  { id: 1, titulli: "Pastroje rregullisht", teksti: "Fshije oren me nje cope te bute dhe te thate." },
  { id: 2, titulli: "Kujdes nga uji", teksti: "Jo cdo ore eshte e pershtatshme per not ose dush." },
  { id: 3, titulli: "Ndrro baterine me kohe", teksti: "Bateria e vjeter mund ta demtoje mekanizmin." }
];
