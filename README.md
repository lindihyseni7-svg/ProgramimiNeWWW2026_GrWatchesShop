# Watches Shop · Prishtinë

Dyqan online për orë dore, ndërtuar si projekt akademik për lëndën e programimit në web.
Projekti është plotësisht **front-end**: nuk ka server dhe nuk ka databazë. Të dhënat e orëve janë në një skedar JavaScript (`js/data.js`), kurse shporta ruhet në `localStorage` të shfletuesit.

![HTML5](https://img.shields.io/badge/HTML5-E34F26?logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?logo=javascript&logoColor=black)
![React](https://img.shields.io/badge/React_19-20232A?logo=react&logoColor=61DAFB)
![Vite](https://img.shields.io/badge/Vite_7-646CFF?logo=vite&logoColor=white)

![Ballina](docs/screenshots/ballina.jpg)

---

## Përmbajtja

1. [Ekipi](#ekipi)
2. [Çfarë është projekti](#çfarë-është-projekti)
3. [Çfarë mund të bëjë përdoruesi](#çfarë-mund-të-bëjë-përdoruesi)
4. [Teknologjitë](#teknologjitë)
5. [Si niset projekti](#si-niset-projekti)
6. [Arkitektura](#arkitektura)
7. [Struktura e skedarëve](#struktura-e-skedarëve)
8. [Të dhënat](#të-dhënat)
9. [Logjika kryesore](#logjika-kryesore)
10. [DOM dhe React: ku dhe pse](#dom-dhe-react-ku-dhe-pse)
11. [Dizajni](#dizajni)
12. [Analiza UI/UX](#analiza-uiux)
13. [Testimi](#testimi)
14. [Kufizimet dhe përmirësimet e ardhshme](#kufizimet-dhe-përmirësimet-e-ardhshme)
15. [Burimet](#burimet)
16. [Reflektimi](#reflektimi)
17. [Deklarimi i AI dhe burimeve](#deklarimi-i-ai-dhe-burimeve)

---

## Ekipi

| Anëtari | Roli |
| --- | --- |
| Arlind Hyseni | (plotësohet) |
| Enis Kraja | (plotësohet) |
| Nart Grapci | (plotësohet) |

---

## Çfarë është projekti

Watches Shop është një dyqan online me **44 orë** nga **26 marka** (Rolex, Omega, Audemars Piguet, Seiko, Tissot, Apple etj.), të ndara në katër kategori: **Luksoze** (10), **Sportive** (9), **Klasike** (16) dhe **Smart** (9). 15 nga orët janë **të reja**.

Projekti ka tri faqe HTML:

| Faqja | Qëllimi |
| --- | --- |
| `index.html` | Ballina: hero, shiriti i markave, kategoritë, koleksioni me filtra, ofertat, të rejat, rreth nesh, blogu, FAQ, kontakti |
| `ora.html?id=…` | Detajet e një ore: galeria, çmimi, stoku, specifikimet, dërgesa, orë të ngjashme |
| `porosia.html` | Shporta dhe porosia: artikujt, totali, forma e dërgesës dhe konfirmimi |

Qëllimi ishte të përdorim në një projekt real atë që kemi mësuar: **HTML semantik**, **CSS** (Flexbox, Grid, media queries, transition), **JavaScript me DOM** dhe **bazat e React-it**. Kodi është mbajtur qëllimisht i thjeshtë: vetëm veçoritë kryesore të një dyqani, pa gjëra që e rëndojnë kodin pa i shtuar vlerë projektit.

---

## Çfarë mund të bëjë përdoruesi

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
- Pas konfirmimit shfaqet një **numër porosie** (p.sh. `WS-48213`) dhe shporta zbrazet.
- Shporta mbetet edhe pas rifreskimit të faqes, sepse ruhet në `localStorage`.

![Shporta dhe porosia](docs/screenshots/shporta.jpg)

### 4. Të tjera

- **Të rejat** (React): orët e reja me butona për kategoritë, dhe linku "Shiko të rejat në koleksion".
- **Këshilla** (React) për kujdesin e orës, **Rreth nesh**, **Shit orën tënde**, **Blog**, **FAQ** (me `<details>`, pa JavaScript) dhe **Kontakti**.
- Shigjeta **↑** në footer të kthen në fillim. Është një link `<a href="#">`, pa JavaScript.
- Në telefon, menyja hapet me butonin ☰.

---

## Teknologjitë

| Teknologjia | Ku përdoret |
| --- | --- |
| **HTML5** | Struktura e faqeve me elemente semantike (`header`, `nav`, `main`, `section`, `article`, `aside`, `footer`, `details`) |
| **CSS3** | Dizajni në folderin `css/`: Flexbox, Grid, `transition`, `transform`, një `@keyframes`, media queries |
| **JavaScript (ES modules)** | Koleksioni, filtrat, faqja e detajeve, shporta, porosia |
| **DOM API** | Krijimi i elementeve, eventet, ndryshimi i tekstit, klasave dhe stileve |
| **localStorage** | Ruajtja e shportës |
| **React 19** | Dy seksione në ballinë: "Të rejat" dhe "Këshilla" |
| **Vite 7** | Serveri për zhvillim dhe ndërtimi (build) i tri faqeve |

---

## Si niset projekti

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

Projekti ka tri shtresa të thjeshta: **të dhënat**, **funksionet e përbashkëta** dhe **kodin e çdo faqeje**.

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
2. **Kodi i përbashkët shkruhet një herë.** `js/shporta.js` përfshihet në të tri faqet. `krijoKarten()` krijon kartën e orës si për ballinën, ashtu edhe për "Mund të të pëlqejnë". `css/baza.css` ka stilet që i përdorin të gjitha faqet.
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
├── css/                  Dizajni, i ndarë sipas faqeve
│   ├── baza.css          E përbashkët: baza, butonat, header, fushat e formave, footer, njoftimi
│   ├── karta.css         Karta e orës (koleksioni, të rejat, të ngjashmet)
│   ├── ballina.css       Seksionet e ballinës (hero, markat, kategoritë, koleksioni, FAQ…)
│   ├── ora.css           Faqja e detajeve
│   ├── shporta.css       Faqja e shportës dhe porosisë
│   └── responsive.css    Pamja për laptop të vogël, tablet dhe telefon (ngarkohet e fundit)
├── js/                   JavaScript me DOM
│   ├── data.js           VETËM të dhënat: 44 orët, kategoritë, këshillat
│   ├── logic.js          gjejOren, cmimiFinal, formatoCmimin, yjet, krijoKarten
│   ├── shporta.js        Shporta, numri në header, njoftimi, menyja (në të gjitha faqet)
│   ├── ballina.js        Koleksioni: kërkimi, filtrat, renditja, "Shfaq më shumë", kontakti
│   ├── ora.js            Faqja e detajeve: informatat, galeria, orë të ngjashme
│   └── porosia.js        Shporta, kontrolli i formës, konfirmimi
├── src/                  React (dy seksione në ballinë)
│   ├── main.jsx          Nis React-in te <div id="root">
│   ├── App.jsx           "Të rejat" (state: kategoria) + "Këshilla"
│   ├── FilterBar.jsx     Butonat e kategorive
│   ├── OraCard.jsx       Karta e orës në React
│   └── Keshilla.jsx      Një këshillë
├── public/               Fotot lokale, favicon dhe foto rezervë
├── docs/screenshots/     Fotot për këtë README
├── vite.config.js        I tregon Vite-it tri faqet HTML
└── package.json          Varësitë (React, Vite) dhe komandat
```

**Pse CSS-ja është e ndarë?** Çdo skedar ka një temë të vetme, kështu që gjendet shpejt ku është një stil, dhe çdo faqe ngarkon vetëm atë që i duhet. Rendi është gjithmonë i njëjtë: `baza.css` → skedari i faqes → `responsive.css`. `responsive.css` ngarkohet i fundit, që rregullat për ekrane të vogla të fitojnë mbi të tjerat.

| Faqja | Skedarët CSS |
| --- | --- |
| `index.html` | baza, karta, ballina, responsive |
| `ora.html` | baza, karta, ora, responsive |
| `porosia.html` | baza, shporta, responsive |

**Madhësia e kodit:**

| Pjesa | Rreshta |
| --- | --- |
| JavaScript (pa të dhënat) | ~550 |
| Të dhënat (`data.js`) | ~550 |
| React | ~135 |
| CSS (6 skedarë) | ~2,100 |
| HTML (3 faqe) | ~870 |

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
4. Përditësohen teksti "X orë u gjetën" dhe butoni "Shfaq më shumë" (fshihet kur janë shfaqur të gjitha).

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
- Çdo fushë e formës kontrollohet me funksionin `kontrolloFushen(id, eshteMire, mesazhi)`, i cili e shfaq ose e fsheh gabimin nën fushë:

| Fusha | Rregulli |
| --- | --- |
| Emri | të paktën 3 shkronja |
| Telefoni | të paktën 8 karaktere |
| Email-i | ka `@` dhe `.` |
| Qyteti | duhet zgjedhur |
| Adresa | të paktën 5 karaktere |

- **Numri i porosisë:** `WS-` + 5 shifra të rastësishme me `Math.random()`.

---

## DOM dhe React: ku dhe pse

### JavaScript me DOM

| Skedari | Teknikat kryesore |
| --- | --- |
| `js/ballina.js` | `addEventListener`, unaza `for`, `sort`, `appendChild`, event delegation, `URLSearchParams` |
| `js/logic.js` | `createElement`, `innerHTML`, foto rezervë kur fotoja nuk hapet (eventi `error`) |
| `js/ora.js` | `URLSearchParams`, `textContent`, `innerHTML`, `style.display` |
| `js/shporta.js` | `localStorage`, `JSON.stringify` / `JSON.parse`, `classList`, `setTimeout` |
| `js/porosia.js` | Eventi `submit`, `preventDefault()`, `dataset`, kontrolli i fushave |

### React

| Komponenti | Props / State | Çfarë tregon |
| --- | --- | --- |
| `App` | `useState`: `kategoria` | Filtron orët me `eRe: true` sipas kategorisë |
| `FilterBar` | props: `kategoria`, `ndryshoKategorine` | Butonat e kategorive (butoni aktiv ka klasën `aktive`) |
| `OraCard` | props: `ora` | Karta e orës |
| `Keshilla` | props: `numri`, `titulli`, `teksti` | Një këshillë |

Konceptet e React-it që përdoren: **JSX**, **komponente funksionale**, **props**, **useState**, **"lifting state up"** (state-i është te `App` dhe `FilterBar` e ndryshon me funksionin që merr si props), **`map()` me `key`** dhe **renditje me kusht** (`? :`).

**Pse vetëm dy seksione?** Pjesa më e madhe e faqes punon me DOM, sepse ashtu e kemi mësuar dhe kodi ndiqet më lehtë. React-in e përdorëm aty ku tregon avantazhin e vet: lista rivizatohet vetë sa herë ndryshon state-i, pa e zbrazur dhe mbushur me dorë.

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

## Analiza UI/UX

Projekti u kontrollua sipas parimeve të njohura të përdorshmërisë (heuristikat e Nielsen-it) dhe rregullave bazë të aksesueshmërisë (WCAG).

| Parimi | Si plotësohet në projekt |
| --- | --- |
| **Hierarkia vizuale** | Një titull i madh për çdo seksion, një buton kryesor (i zi ose i artë) për veprimin më të rëndësishëm, çmimi me shkronja të trasha. |
| **Konsistenca** | E njëjta kartë, i njëjti header, footer dhe butona në të tri faqet. Të njëjtat ngjyra dhe fonte kudo. |
| **Përgjigje për çdo veprim** | Njoftim (toast) kur shtohet një orë, numri i shportës ndryshon menjëherë, "X orë u gjetën" ndryshon gjatë filtrimit. |
| **Parandalimi i gabimeve** | Sasia nuk e kalon stokun, butoni çaktivizohet për orët pa stok, fushat e formës kontrollohen para dërgimit. |
| **Mesazhe të qarta gabimi** | Gabimi shfaqet nën fushën përkatëse, me tekst që thotë çfarë duhet bërë ("Zgjidh qytetin."). |
| **Orientimi** | Header-i qëndron lart gjatë lëvizjes (sticky), "Ballina / Koleksioni / Klasike" tregon ku ndodhet përdoruesi, titulli i skedës ndryshon sipas orës. |
| **Gjendje bosh** | "Shporta është bosh" dhe "Ora nuk u gjet", secila me link për të vazhduar. |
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
| Format | Çdo fushë ka `<label>` ose `aria-label` (forma e kontaktit) |
| Tastiera | Linqet dhe butonat marrin kornizë ari kur zgjidhen me Tab (`:focus-visible`) |
| Butonat me ikonë | ☰ ka `aria-label`, ↑ ka `title` |

### Responsive

| Gjerësia | Ndryshimet |
| --- | --- |
| ≤ 1100px | 3 kolona në koleksion, 2 në blog |
| ≤ 860px | Menyja hapet me ☰, filtrat dhe kartat në 2 kolona, faqja e orës në një kolonë |
| ≤ 560px | Një kolonë, foto dhe tekste më të vogla |

### Çka mund të përmirësohet

- Kur filtrat nuk gjejnë asnjë orë, shfaqet vetëm "0 orë u gjetën". Një mesazh me buton "Pastro filtrat" do ishte më i qartë.
- Fotot nga Unsplash ngarkohen nga interneti, prandaj pa internet shfaqet foto rezervë.
- Faqja nuk është testuar me lexues ekrani (screen reader).

---

## Testimi

Projekti u testua me dorë dhe me një skript automatik që klikon nëpër faqe (Chrome pa ekran).

| # | Skenari | Pritet | Rezultati |
| --- | --- | --- | --- |
| 1 | Hapja e ballinës | 12 karta, "44 orë u gjetën", React tregon 15 të reja | ✅ |
| 2 | "Shfaq më shumë" | 24 karta | ✅ |
| 3 | Kërkimi "rolex" | 9 orë | ✅ |
| 4 | Sportive + deri në €500 | 5 orë | ✅ |
| 5 | Sportive + deri në €500 + vetëm të rejat | 2 orë | ✅ |
| 6 | `index.html?te-reja=1` | 15 orë | ✅ |
| 7 | "+ Shportë" në koleksion | Numri 1, njoftim | ✅ |
| 8 | React: kategoria Smart | 4 orë të reja | ✅ |
| 9 | Shto dy herë orën që ka 1 copë | Njoftim "Kemi vetëm 1 copë", sasia mbetet 1 | ✅ |
| 10 | Galeria: klik te foto e vogël | Foto e madhe ndryshon | ✅ |
| 11 | Ora pa stok (`?id=40`) | Butoni fshihet, shfaqet "Na pyet" | ✅ |
| 12 | `ora.html?id=99` | "Ora nuk u gjet" | ✅ |
| 13 | Shporta: + / Hiq | + nuk e kalon stokun, Hiq e heq rreshtin, totali ndryshon | ✅ |
| 14 | Porosi me formë bosh | 5 gabime | ✅ |
| 15 | Porosi valide | Numri WS-…, shporta 0 | ✅ |
| 16 | Rifreskimi i faqes | Shporta mbetet | ✅ |
| 17 | Pamja në 1440px, 900px dhe 390px | Faqet shfaqen njësoj si para ndarjes së CSS-së | ✅ |
| 18 | `npm run build` | Ndërtohet pa gabime | ✅ |

---

## Kufizimet dhe përmirësimet e ardhshme

**Kufizimet** (sepse projekti është vetëm front-end):

- Porositë nuk ruhen askund: pas konfirmimit shfaqet vetëm numri i porosisë.
- Stoku nuk zvogëlohet pas blerjes, sepse `data.js` nuk ndryshohet nga shfletuesi.
- Nuk ka llogari përdoruesi dhe as pagesë reale.

**Hapat e ardhshëm:**

- Back-end (p.sh. PHP ose Node + MySQL) për orët, porositë dhe stokun.
- Hyrje/regjistrim i përdoruesve dhe panel administrimi.
- Pagesë online dhe email konfirmimi.

---

## Burimet

- **Fotot:** një pjesë e fotove të orëve janë lokale (`public/images`), kurse të tjerat janë nga [Unsplash](https://unsplash.com) dhe përdoren sipas [licencës së Unsplash](https://unsplash.com/license). Të drejtat u takojnë fotografëve të tyre.
- **Fontet:** [Google Fonts](https://fonts.google.com) (Playfair Display, Manrope).
- **Dokumentacioni:** [MDN Web Docs](https://developer.mozilla.org), [react.dev](https://react.dev), [vite.dev](https://vite.dev).
- **UI/UX:** [10 Usability Heuristics (Nielsen Norman Group)](https://www.nngroup.com/articles/ten-usability-heuristics/), [WCAG 2.2](https://www.w3.org/TR/WCAG22/).

---

## Reflektimi

(Plotësohet nga anëtarët e grupit: çfarë mësuam, çka ishte më e vështirë dhe çka do të bënim ndryshe.)

## Deklarimi i AI dhe burimeve

(Plotësohet nga anëtarët e grupit: cilat burime dhe vegla AI janë përdorur dhe për çfarë.)
