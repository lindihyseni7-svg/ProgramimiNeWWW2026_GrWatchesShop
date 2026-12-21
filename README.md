# Watches Shop · Prishtinë

Dyqan online për orë dore: 44 orë nga 26 marka botërore, me kërkim, filtra, faqe detajesh për çdo orë, shportë dhe porosi me dërgesë në gjithë Kosovën.

[![Shiko aplikacionin live](https://img.shields.io/badge/Shiko_aplikacionin-LIVE-b08d57?style=for-the-badge)](https://watches-frontend-ten.vercel.app/)

**Aplikacioni live:** [watches-frontend-ten.vercel.app](https://watches-frontend-ten.vercel.app/)

![HTML5](https://img.shields.io/badge/HTML5-E34F26?logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?logo=javascript&logoColor=black)
![React](https://img.shields.io/badge/React_19-20232A?logo=react&logoColor=61DAFB)
![Vite](https://img.shields.io/badge/Vite_7-646CFF?logo=vite&logoColor=white)

![Ballina](docs/screenshots/ballina.jpg)

---

## Përmbajtja

1. [Rreth aplikacionit](#rreth-aplikacionit)
2. [Tri funksionalitetet JavaScript](#tri-funksionalitetet-javascript)
3. [Veçoritë](#veçoritë)
4. [Teknologjitë](#teknologjitë)
5. [Instalimi dhe nisja lokale](#instalimi-dhe-nisja-lokale)
6. [Arkitektura](#arkitektura)
7. [Struktura e skedarëve](#struktura-e-skedarëve)
8. [Të dhënat](#të-dhënat)
9. [Logjika kryesore](#logjika-kryesore)
10. [DOM dhe React](#dom-dhe-react)
11. [Dizajni](#dizajni)
12. [UI/UX dhe aksesueshmëria](#uiux-dhe-aksesueshmëria)
13. [Versionet e ardhshme](#versionet-e-ardhshme)
14. [Burimet](#burimet)
15. [Testimi](#testimi)
16. [Ekipi dhe ndarja e punës](#ekipi-dhe-ndarja-e-punës)
17. [Përdorimi i AI-së](#përdorimi-i-ai-së)

---

## Rreth aplikacionit

Watches Shop është një dyqan online me **44 orë** nga **26 marka** (Rolex, Omega, Audemars Piguet, Seiko, Tissot, Apple etj.), të ndara në katër kategori: **Luksoze** (10), **Sportive** (9), **Klasike** (16) dhe **Smart** (9). 15 nga orët janë **të reja**.

**Qëllimi:** një katalog orësh ku vizitori kërkon, krahason dhe llogarit koston e blerjes. Është projekt akademik: porositë dhe mesazhet janë demonstrim, nuk dërgohen dhe nuk ruhen në server.

Aplikacioni ka katër faqe:

| Faqja | Qëllimi |
| --- | --- |
| `index.html` | Ballina: hero, shiriti i markave, kategoritë, koleksioni me filtra, ofertat, të rejat, rreth nesh, blogu, FAQ |
| `ora.html?id=…` | Detajet e një ore: galeria, çmimi, stoku, specifikimet, dërgesa, orë të ngjashme |
| `porosia.html` | Shporta dhe porosia: artikujt, totali, forma e dërgesës dhe konfirmimi |
| `kontakti.html` | Të dhënat e dyqanit dhe forma e kontaktit |

Aplikacioni është plotësisht **front-end**: të dhënat e orëve janë në `js/data.js`, kurse shporta ruhet në `localStorage` të shfletuesit, kështu që mbetet edhe pas rifreskimit të faqes.

---

## Tri funksionalitetet JavaScript

| Kërkesa | Ku | Si punon |
| --- | --- | --- |
| **A. Kërkim dhe filtrim** | `js/ballina.js` | Kërkon sipas markës ose modelit dhe filtron sipas markës, kategorisë e çmimit. Kur nuk ka rezultate shfaqet një mesazh me butonin "Shfaq të gjitha orët", që i zbraz filtrat. |
| **B. Formular interaktiv** | `js/kontakti.js` | Pas `trim()`, emri duhet të ketë të paktën 3 karaktere dhe mesazhi të paktën 10. Gabimi shfaqet nën fushë. Dërgimi ndalet me `preventDefault()` dhe shfaqet një përmbledhje që thotë se është demonstrim. |
| **C. Llogaritës (shporta)** | `js/shporta.js`, `js/porosia.js` | Llogarit sasi × çmim, transportin dhe totalin. Sasia nuk e kalon stokun dhe totali përditësohet me + / − / Hiq. |

---

## Veçoritë

### 1. Të gjejë orën në koleksion

- **Kërkim** me tekst sipas markës ose modelit (filtron gjatë shkrimit).
- **Filtra** për markën, kategorinë dhe çmimin maksimal (deri në €200, €500, €2,000, €10,000).
- **Renditje** sipas çmimit: nga më i liri ose nga më i shtrenjti.
- Kutia **"Vetëm të rejat"**. Të rejat janë pjesë e koleksionit, kështu që kërkimi i një ore të re e gjen edhe këtu.
- Fillimisht shfaqen 12 orë. Butoni **"Shfaq më shumë"** shton 12 të tjera.
- Kartat e kategorive dhe ofertat janë linqe të thjeshta, p.sh. `index.html?kategoria=Smart#koleksioni`, që e hapin koleksionin me filtrin e vendosur.
- Kur kalon miun mbi një kartë, shfaqet **një foto e dytë** e orës. Kjo bëhet vetëm me CSS.

![Koleksioni](docs/screenshots/koleksioni.jpg)

### 2. Të shohë detajet e një ore

Klikimi i një karte hap `ora.html?id=9`. Aty përdoruesi:

- shikon **galerinë**: klikimi i një fotoje të vogël ndryshon foton e madhe;
- sheh **çmimin** (dhe çmimin e vjetër kur ka zbritje) dhe **stokun**;
- e shton orën në **shportë**;
- lexon **specifikimet** (tabelë) dhe kushtet e **dërgesës dhe kthimit**;
- sheh **"Mund të të pëlqejnë"**: deri në katër orë nga e njëjta kategori.

Nëse ora nuk është në stok, butoni i shportës fshihet dhe shfaqet linku **"Na pyet kur vjen përsëri"**. Nëse ID-ja nuk ekziston (p.sh. `?id=999`), shfaqet **"Ora nuk u gjet"**.

![Faqja e orës](docs/screenshots/ora.jpg)

### 3. Të përdorë shportën dhe të bëjë porosi

- Butoni **"Shporta (n)"** në header tregon sa orë ka në shportë dhe hap faqen `porosia.html`.
- Në shportë, sasia ndryshohet me **+ / −** dhe artikulli hiqet me **Hiq**. Sasia nuk mund ta kalojë stokun.
- Llogariten **nëntotali**, **transporti** (falas mbi €300, përndryshe €5) dhe **totali**.
- Forma kërkon emrin, telefonin, email-in, qytetin, adresën dhe mënyrën e pagesës. Gabimi shfaqet nën fushën përkatëse.
- Pas konfirmimit shfaqet një **numër porosie** (p.sh. `WS-48213`), shënimi se është demonstrim dhe shporta zbrazet.
- Shporta mbetet edhe pas rifreskimit të faqes, sepse ruhet në `localStorage`.

![Shporta dhe porosia](docs/screenshots/shporta.jpg)

### 4. Të tjera

- **Të rejat** (React): orët e reja me butona për kategoritë, dhe linku "Shiko të rejat në koleksion".
- **Këshilla** (React) për kujdesin e orës, **Rreth nesh**, **Shit orën tënde**, **Blog**, **FAQ** (me `<details>`, pa JavaScript) dhe faqja **Kontakt** me formularin.
- Shigjeta **↑** në footer të kthen në fillim. Është një link `<a href="#">`, pa JavaScript.
- Në telefon, menyja hapet me butonin ☰.

---

## Teknologjitë

| Teknologjia | Ku përdoret |
| --- | --- |
| **HTML5** | Struktura e faqeve me elemente semantike (`header`, `nav`, `main`, `section`, `article`, `aside`, `footer`, `details`) |
| **CSS3** | Dizajni në folderin `public/css/`: Flexbox, Grid, `transition`, `transform`, një `@keyframes`, media queries |
| **JavaScript (ES modules)** | Koleksioni, filtrat, faqja e detajeve, shporta, porosia |
| **DOM API** | Krijimi i elementeve, eventet, ndryshimi i tekstit, klasave dhe stileve |
| **localStorage** | Ruajtja e shportës |
| **React 19** | Dy seksione në ballinë: "Të rejat" dhe "Këshilla" |
| **Vite 7** | Serveri për zhvillim dhe ndërtimi (build) i katër faqeve |

---

## Instalimi dhe nisja lokale

Duhet të keni të instaluar **Node.js 20.19+** ose **22.12+**.

```bash
npm install      # vetëm herën e parë
npm run dev      # nis serverin
```

Pastaj hapet adresa që tregon Vite, zakonisht **http://127.0.0.1:5173**.

| Komanda | Çfarë bën |
| --- | --- |
| `npm run dev` | Nis projektin për zhvillim |
| `npm run build` | Krijon versionin final në folderin `dist/` |
| `npm run preview` | Hap versionin final për ta kontrolluar |

> **Kujdes:** `index.html` nuk duhet hapur me dopio-klik. Skedarët JavaScript janë module (`import`/`export`) dhe React-i ka JSX, prandaj duhet Vite.

---

## Arkitektura

Aplikacioni ka tri shtresa të thjeshta: **të dhënat**, **funksionet e përbashkëta** dhe **kodin e çdo faqeje**.

```mermaid
flowchart TB
    DATA["js/data.js<br/>vetëm të dhënat (44 orë)"]
    LOGIC["js/logic.js<br/>gjejOren, cmimiFinal, formatoCmimin, yjet, krijoKarten"]
    SHP["js/shporta.js<br/>shporta, numri në header, njoftimi, menyja"]
    LS[("localStorage<br/>shporta")]

    IDX["index.html<br/>js/ballina.js + React (src/)"]
    ORA["ora.html<br/>js/ora.js"]
    POR["porosia.html<br/>js/porosia.js"]

    DATA --> LOGIC
    LOGIC --> SHP
    SHP <--> LS
    LOGIC --> IDX
    LOGIC --> ORA
    LOGIC --> POR
    SHP --> IDX
    SHP --> ORA
    SHP --> POR
```

**Parimet:**

1. **Të dhënat të ndara nga logjika.** `js/data.js` ka vetëm të dhëna, pa asnjë funksion. Funksionet që punojnë me to janë te `js/logic.js`. Asnjë orë nuk është e shkruar në HTML.
2. **Kodi i përbashkët shkruhet një herë.** `js/shporta.js` përfshihet në të tri faqet. `krijoKarten()` krijon kartën e orës si për ballinën, ashtu edhe për "Mund të të pëlqejnë". `public/css/baza.css` ka stilet që i përdorin të gjitha faqet.
3. **HTML jep strukturën, JavaScript e mbush.** P.sh. `ora.html` ka skeletin e faqes, kurse `js/ora.js` vetëm vendos të dhënat e orës së zgjedhur.
4. **Çfarë mund të bëhet me CSS, bëhet me CSS.** Foto e dytë në hover, shigjeta ↑, FAQ dhe shiriti i markave nuk kanë asnjë rresht JavaScript.
5. **React vetëm aty ku ka kuptim.** Dy seksione në ballinë janë komponente React (`<div id="root">`). Pjesa tjetër është JavaScript me DOM.

### Rrjedha e një blerjeje

```mermaid
sequenceDiagram
    actor P as Përdoruesi
    participant K as Karta / Faqja e orës
    participant S as shporta.js
    participant L as localStorage
    participant O as porosia.js

    P->>K: klikon "+ Shportë"
    K->>S: shtoNeShporte(id)
    S->>S: kontrollon stokun
    S->>L: ruan [{id, sasia}]
    S-->>P: numri në header + njoftim
    P->>O: hap porosia.html
    O->>L: lexon shportën
    O-->>P: artikujt + totali
    P->>O: dërgon formën
    O->>O: kontrollon fushat, krijon numrin WS-…
    O->>L: zbraz shportën
    O-->>P: konfirmimi
```

---

## Struktura e skedarëve

```
WatchesShop/
├── index.html            Ballina dhe koleksioni
├── ora.html              Faqja e detajeve (skeleti HTML)
├── porosia.html          Shporta dhe porosia
├── kontakti.html         Kontakti dhe formulari
├── js/                   JavaScript me DOM
│   ├── data.js           VETËM të dhënat: 44 orët, kategoritë, këshillat
│   ├── logic.js          gjejOren, cmimiFinal, formatoCmimin, yjet, krijoKarten, kontrolloFushen
│   ├── shporta.js        Shporta, numri në header, njoftimi, menyja (në të gjitha faqet)
│   ├── ballina.js        Koleksioni: kërkimi, filtrat, renditja, "Shfaq më shumë"
│   ├── ora.js            Faqja e detajeve: informatat, galeria, orë të ngjashme
│   ├── porosia.js        Shporta, kontrolli i formës, konfirmimi
│   └── kontakti.js       Kontrolli i formës së kontaktit, përmbledhja
├── src/                  React (dy seksione në ballinë)
│   ├── main.jsx          Nis React-in te <div id="root">
│   ├── App.jsx           "Të rejat" (state: kategoria) + "Këshilla"
│   ├── FilterBar.jsx     Butonat e kategorive
│   ├── OraCard.jsx       Karta e orës në React
│   └── Keshilla.jsx      Një këshillë
├── public/               Skedarët që kopjohen pa ndryshim në versionin final
│   ├── css/              Dizajni, i ndarë sipas faqeve
│   │   ├── baza.css          E përbashkët: baza, butonat, header, fushat e formave, footer, njoftimi
│   │   ├── karta.css         Karta e orës (koleksioni, të rejat, të ngjashmet)
│   │   ├── ballina.css       Seksionet e ballinës (hero, markat, kategoritë, koleksioni, FAQ…)
│   │   ├── ora.css           Faqja e detajeve
│   │   ├── shporta.css       Faqja e shportës dhe porosisë
│   │   ├── kontakti.css      Faqja e kontaktit
│   │   └── responsive.css    Pamja për laptop të vogël, tablet dhe telefon (ngarkohet e fundit)
│   └── images/, favicon  Fotot lokale, foto rezervë dhe favicon
├── docs/screenshots/     Fotot për këtë README
├── vite.config.js        I tregon Vite-it katër faqet HTML
└── package.json          Varësitë (React, Vite) dhe komandat
```

**Pse CSS-ja është e ndarë?** Çdo skedar ka një temë të vetme, kështu që gjendet shpejt ku është një stil, dhe çdo faqe ngarkon vetëm atë që i duhet. Rendi është gjithmonë i njëjtë: `baza.css` → skedari i faqes → `responsive.css`. `responsive.css` ngarkohet i fundit, që rregullat për ekrane të vogla të fitojnë mbi të tjerat.

| Faqja | Skedarët CSS |
| --- | --- |
| `index.html` | baza, karta, ballina, responsive |
| `ora.html` | baza, karta, ora, responsive |
| `porosia.html` | baza, shporta, responsive |
| `kontakti.html` | baza, kontakti, responsive |

---

## Të dhënat

### Objekti i një ore (`js/data.js`)

```js
{
  id: 9,
  marka: "Seiko",
  emri: "King Seiko Automatic",
  kategoria: "Klasike",        // Luksoze | Sportive | Klasike | Smart
  gjinia: "Meshkuj",
  cmimi: 1700,                 // çmimi para zbritjes (€)
  zbritja: 10,                 // përqindja e zbritjes
  stoku: 4,                    // 0 = pa stok
  eRe: false,                  // true = shfaqet te "Të rejat"
  vleresimi: 4.7,              // 1 deri 5
  mekanizmi: "Automatik",
  materiali: "Celik inox",
  diametri: 37,                // mm
  uji: 100,                    // rezistenca në ujë, metra
  foto: "images/o0.jpg",
  galeria: ["images/o0.jpg", "images/detaje/o0-1.jpg", "images/detaje/o0-2.jpg"],
  pershkrimi: "..."
}
```

### Funksionet ndihmëse (`js/logic.js`)

| Funksioni | Çfarë kthen |
| --- | --- |
| `gjejOren(id)` | Orën me atë ID (me unazë `for`) ose `undefined` |
| `cmimiFinal(ora)` | Çmimin pas zbritjes, të rrumbullakuar |
| `formatoCmimin(n)` | Tekst si `€1,530` |
| `yjet(v)` | Yjet, p.sh. `★★★★☆` |
| `krijoKarten(ora)` | Elementin `<article>` të kartës, gati për `appendChild` |
| `kontrolloFushen(id, eshteMire, mesazhi)` | `eshteMire`; shfaq ose fsheh gabimin nën fushë |

### localStorage

Ka vetëm një çelës: **`shporta`**, me formën `[{ id: 9, sasia: 2 }, …]`.

Ruhet vetëm **ID-ja dhe sasia**, jo e gjithë ora. Çmimi lexohet gjithmonë nga `data.js` me `gjejOren()`, kështu që nëse ndryshon çmimi, shporta e merr çmimin e ri.

---

## Logjika kryesore

### 1. Koleksioni (`js/ballina.js`)

Çdo filtër ka eventin `input` ose `change` dhe thërret `kurNdryshonFiltri()`:

1. `merrOretEFiltruara()` kalon nëpër orët me një unazë `for`. Për çdo orë, variabla `shtohet` fillon `true` dhe bëhet `false` sapo ora nuk përputhet me një filtër (teksti, marka, kategoria, çmimi, të rejat).
2. Rezultati renditet me `sort()` kur është zgjedhur renditja.
3. `shfaqOret()` zbraz listën dhe shton vetëm `saShfaqen` karta (12, pastaj 24, 36…).
4. Përditësohen teksti "X orë u gjetën" dhe butoni "Shfaq më shumë" (fshihet kur janë shfaqur të gjitha). Kur nuk ka rezultate, shfaqet mesazhi me butonin "Shfaq të gjitha orët".

Butonat "+ Shportë" të të gjitha kartave dëgjohen me **një event** te lista (event delegation): nga `data-id` kuptohet cila orë u klikua.

### 2. Shporta (`js/shporta.js`)

```
shtoNeShporte(id)
  ├─ ora nuk është në shportë        → shtohet { id, sasia: 1 }
  ├─ sasia është më e vogël se stoku → sasia + 1
  ├─ përndryshe                      → njoftim "Kemi vetëm X copë"
  └─ ruajShporten()                  → localStorage + numri në header
```

`llogaritShporten()` mbledh `cmimiFinal × sasia` për çdo artikull. Transporti është €0 kur nëntotali është ≥ €300 ose kur shporta është bosh, përndryshe €5.

### 3. Faqja e detajeve (`js/ora.js`)

1. `new URLSearchParams(window.location.search).get("id")` lexon ID-në.
2. `gjejOren(id)` e gjen orën. Nëse nuk ekziston, shfaqet "Ora nuk u gjet".
3. Tre funksione e mbushin faqen: `shfaqOren()`, `shfaqGalerine()` dhe `shfaqTeNgjashmet()`.
4. Galeria krijon një `<img>` për çdo foto. Klikimi ndryshon `src` e fotos së madhe.

### 4. Shporta dhe porosia (`js/porosia.js`)

- `shfaqShporten()` vizaton artikujt dhe totalet. Butonat **+ / − / Hiq** dallohen me `data-veprimi`.
- Çdo fushë e formës kontrollohet me funksionin `kontrolloFushen(id, eshteMire, mesazhi)` nga `js/logic.js`, i cili e shfaq ose e fsheh gabimin nën fushë:

| Fusha | Rregulli |
| --- | --- |
| Emri | të paktën 3 shkronja |
| Telefoni | të paktën 8 karaktere |
| Email-i | ka `@` dhe `.` |
| Qyteti | duhet zgjedhur |
| Adresa | të paktën 5 karaktere |

- **Numri i porosisë:** `WS-` + 5 shifra të rastësishme me `Math.random()`.

---

## DOM dhe React

### JavaScript me DOM

| Skedari | Teknikat kryesore |
| --- | --- |
| `js/ballina.js` | `addEventListener`, unaza `for`, `sort`, `appendChild`, event delegation, `URLSearchParams` |
| `js/logic.js` | `createElement`, `innerHTML`, foto rezervë kur fotoja nuk hapet (eventi `error`) |
| `js/ora.js` | `URLSearchParams`, `textContent`, `innerHTML`, `style.display` |
| `js/shporta.js` | `localStorage`, `JSON.stringify` / `JSON.parse`, `classList`, `setTimeout` |
| `js/porosia.js` | Eventi `submit`, `preventDefault()`, `dataset`, kontrolli i fushave |
| `js/kontakti.js` | Eventi `submit`, `preventDefault()`, `trim()` |

### React

| Komponenti | Props / State | Çfarë tregon |
| --- | --- | --- |
| `App` | `useState`: `kategoria` | Filtron orët me `eRe: true` sipas kategorisë |
| `FilterBar` | props: `kategoria`, `ndryshoKategorine` | Butonat e kategorive (butoni aktiv ka klasën `aktive`) |
| `OraCard` | props: `ora` | Karta e orës |
| `Keshilla` | props: `numri`, `titulli`, `teksti` | Një këshillë |

Konceptet e React-it që përdoren: **JSX**, **komponente funksionale**, **props**, **useState**, **"lifting state up"** (state-i është te `App` dhe `FilterBar` e ndryshon me funksionin që merr si props), **`map()` me `key`** dhe **renditje me kusht** (`? :`).

**Pse React vetëm në dy seksione?** Pjesa më e madhe e faqes është statike ose punon me DOM, gjë që e mban aplikacionin të lehtë dhe të shpejtë. React përdoret aty ku ka përfitim të qartë: lista rivizatohet vetë sa herë ndryshon state-i.

---

## Dizajni

### Ngjyrat

| Ngjyra | Kodi | Përdorimi |
| --- | --- | --- |
| E zezë | `#111214` | Teksti, hero, seksionet e errëta, butonat kryesorë |
| Krem | `#f5f2ec` | Sfondi i seksioneve të lehta |
| Rërë | `#ece6dc` | Kartat (pak më të errëta se sfondi, që të dallohen) |
| Ari | `#b08d57` | Theksimet, butonat e artë, korniza në hover |
| Ari i errët | `#7a5c2e` | Emri i markës në karta (kontrast më i mirë) |
| Gri e errët | `#4f535a` | Teksti dytësor |
| E gjelbër / e kuqe | `#2e7d4f` / `#b6402f` | Stoku, zbritja, gabimet |

Ngjyrat janë shkruar drejtpërdrejt në CSS, pa variabla.

### Tipografia

- **Playfair Display** (serif) për titujt: pamje elegante, luksoze.
- **Manrope** (sans-serif) për tekstin: e qartë dhe lexohet lehtë.

### Animacionet

| Ku | Si |
| --- | --- |
| Shiriti i markave | I vetmi `@keyframes`: `translateX(0 → -50%)`. Markat shkruhen dy herë, kështu që kur lista e parë del jashtë, e dyta është saktësisht në vendin e saj dhe animacioni rifillon pa u vënë re. Ndalet kur kalon miun. |
| Kartat dhe butonat | Vetëm `transition`: shfaqet foto e dytë (`opacity`) dhe "Shiko detajet" |
| Shigjeta ↑ në footer | `transition` në hover; lëvizja e butë vjen nga `scroll-behavior: smooth` te `html` |

---

## UI/UX dhe aksesueshmëria

Ndërfaqja është ndërtuar sipas parimeve të njohura të përdorshmërisë (heuristikat e Nielsen-it) dhe rregullave bazë të aksesueshmërisë (WCAG).

| Parimi | Si zbatohet |
| --- | --- |
| **Hierarkia vizuale** | Një titull i madh për çdo seksion, një buton kryesor (i zi ose i artë) për veprimin më të rëndësishëm, çmimi me shkronja të trasha. |
| **Konsistenca** | E njëjta kartë, i njëjti header, footer dhe butona në të gjitha faqet. Të njëjtat ngjyra dhe fonte kudo. |
| **Përgjigje për çdo veprim** | Njoftim (toast) kur shtohet një orë, numri i shportës ndryshon menjëherë, "X orë u gjetën" ndryshon gjatë filtrimit. |
| **Parandalimi i gabimeve** | Sasia nuk e kalon stokun, butoni çaktivizohet për orët pa stok, fushat e formës kontrollohen para dërgimit. |
| **Mesazhe të qarta gabimi** | Gabimi shfaqet nën fushën përkatëse, me tekst që thotë çfarë duhet bërë ("Zgjidh qytetin."). |
| **Orientimi** | Header-i qëndron lart gjatë lëvizjes (sticky), "Ballina / Koleksioni / Klasike" tregon ku ndodhet përdoruesi, titulli i skedës ndryshon sipas orës. |
| **Gjendje bosh** | "Shporta është bosh", "Ora nuk u gjet" dhe "Nuk u gjet asnjë orë", secila me link ose buton për të vazhduar. |
| **Thjeshtësia** | Vetëm veçoritë që i duhen një blerësi; asnjë dritare që hapet vetë dhe asnjë animacion që shpërqendron. |

### Aksesueshmëria

| Kontrolli | Rezultati |
| --- | --- |
| Kontrasti, teksti kryesor `#111214` mbi kartat `#ece6dc` | **15.1 : 1** (minimumi WCAG AA është 4.5) |
| Kontrasti, teksti dytësor `#4f535a` mbi kartat | **6.2 : 1** |
| Kontrasti, emri i markës `#7a5c2e` mbi kartat | **5.0 : 1** |
| Kontrasti, ari `#b08d57` mbi të zezë | **6.1 : 1** |
| Kontrasti, teksti `#dcd8d0` në seksionet e errëta | **13.2 : 1** |
| Fotot | Çdo `<img>` ka tekst `alt` |
| Format | Çdo fushë ka `<label>`; në formularët etiketa lidhet me `for`/`id` |
| Tastiera | Linqet dhe butonat marrin kornizë ari kur zgjidhen me Tab (`:focus-visible`) |
| Butonat me ikonë | ☰ ka `aria-label`, ↑ ka `title` |

### Responsive

| Gjerësia | Ndryshimet |
| --- | --- |
| ≤ 1100px | 3 kolona në koleksion, 2 në blog |
| ≤ 860px | Menyja hapet me ☰, filtrat dhe kartat në 2 kolona, faqja e orës në një kolonë |
| ≤ 560px | Një kolonë, foto dhe tekste më të vogla |

---

## Versionet e ardhshme

Versioni aktual është front-end: porositë nuk ruhen në server dhe stoku nuk zvogëlohet pas blerjes. Hapat e planifikuar:

- Back-end me databazë për orët, porositë dhe stokun.
- Llogari përdoruesi dhe panel administrimi.
- Pagesë online dhe email konfirmimi.

---

## Burimet

- **Fotot lokale** (`public/images`): janë marrë nga faqet zyrtare të markave të orëve dhe përdoren vetëm për qëllime mësimore. Të drejtat u takojnë markave përkatëse.
- **Fotot e orëve te `js/data.js`** (104 linqe) janë nga [Unsplash](https://unsplash.com) dhe përdoren sipas [licencës së Unsplash](https://unsplash.com/license). Të drejtat u takojnë fotografëve të tyre.
- **Fontet:** [Google Fonts](https://fonts.google.com) (Playfair Display, Manrope).
- **Dokumentacioni:** [MDN Web Docs](https://developer.mozilla.org), [react.dev](https://react.dev), [vite.dev](https://vite.dev).
- **Vegla:** [Node.js](https://nodejs.org) dhe npm, [Vite](https://vite.dev).
- **UI/UX:** [10 Usability Heuristics (Nielsen Norman Group)](https://www.nngroup.com/articles/ten-usability-heuristics/), [WCAG 2.2](https://www.w3.org/TR/WCAG22/).

---

## Testimi

Faqet i kam testuar vetë në shfletues (F12, pastaj ikona e telefonit për madhësitë e ekranit):

- **360 px dhe 1000 px:** faqet shfaqen mirë në të dyja madhësitë; menuja, kartat e orëve dhe format përshtaten me ekranin.
- **Tab-i nëpër faqe:** me Tab arrihen lidhjet, butonat dhe fushat e formave te `kontakti.html`, `porosia.html` dhe filtrat e ballinës; elementi aktiv merr kornizë ari. Te `ora.html` fotot e vogla arrihen me Tab dhe me Enter ndërrojnë foton e madhe.
- **Forma e kontaktit:** me emër më të shkurtër se 3 karaktere shfaqet mesazhi i gabimit; numëruesi i mesazhit rritet gjatë shkrimit, bëhet i gjelbër në 10 karaktere dhe kthehet në 0 pas dërgimit.
- **Filtrat pa rezultate:** shfaqet mesazhi "Nuk u gjet asnjë orë" dhe butoni "Shfaq të gjitha oret" i kthen të gjitha orët.
- **Shporta:** orët shtohen në shportë, numri dhe totali përditësohen dhe shporta mbetet edhe pas rifreskimit të faqes.

---

## Ekipi dhe ndarja e punës

| Anëtari | Puna e bërë | Commit-et (SHA) |
| --- | --- | --- |
| Arlind Hyseni | Versioni i parë pa React (HTML, CSS, JS dhe fotot e orëve). Shtimi i React-it për "Të rejat" dhe "Këshilla". Ndarja e projektit në faqe (`ora.html`, `porosia.html`), e JS-së në module (`data.js`, `logic.js`, `shporta.js`, `ora.js`, `porosia.js`) dhe e CSS-së sipas faqeve. Shporta me `localStorage` dhe llogaritja e totalit. | `eb87924`, `8e8cad2`, `ad5804b`, `e163764`, `288d2ce` |
| Nart Grapci | Faqja `kontakti.html` me formularin dhe kontrollin në `js/kontakti.js`; mesazhi "Nuk u gjet asnjë orë" me butonin "Shfaq të gjitha orët"; filtrat në telefon; etiketat `for`/`id` dhe atributet `name`/`required` në forma; tekstet "demonstrim" te konfirmimet; seksionet e reja të README. | `ca4236e`, `0130baf` |
| Enis Kraja | Fokusi i dukshëm me Tab te fushat e formave; galeria e orës me butona që punon me tastierë dhe alt me emrin e orës; numëruesi i karaktereve te forma e kontaktit; burimet e fotove dhe seksioni i testimit (360 px, 1000 px, Tab) te README. | `f29f2de`, `c441874`, `c42dfa6`, `2adad5d`, `2406eb2` |
| Punë e përbashkët | Zgjodhëm temën dhe pamjen bashkë, kontrolluam kërkesat pikë për pikë, testuam faqet para dorëzimit dhe e shkruam dokumentimin në README. | `7d13338`, `d35424d`, `131f196`, `ae6d43a`, `a700c15` |

---

## Përdorimi i AI-së

| Mjeti | Pjesët ku është përdorur | Çfarë kemi verifikuar ose ndryshuar |
| --- | --- | --- |
| Claude Code (Anthropic) | Kontrolli i projektit sipas kërkesave; `public/css/kontakti.css`, `js/kontakti.js`; filtrat në telefon; atributet e formularit të porosisë; tekstet "demonstrim"; fokusi me Tab te formularët; galeria e orës me butona; numëruesi i karaktereve; përditësimi i këtij README | I hapëm të gjitha faqet dhe i testuam vetë: formularin me emër më të shkurtër se 3 karaktere, filtrat pa rezultate, galerinë me Tab dhe Enter, numëruesin, shportën dhe pamjen në 360 px e 1000 px. E lexuam kodin rresht për rresht që ta dimë ta shpjegojmë në prezantim, dhe i ndryshuam disa tekste e mesazhe gabimi. |
