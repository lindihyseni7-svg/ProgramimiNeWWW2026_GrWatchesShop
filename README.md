# Watches Shop · Prishtinë

Dyqan online për orë dore, ndërtuar si projekt akademik për lëndën e programimit në web.
Projekti është plotësisht **front-end**: nuk ka server dhe nuk ka databazë. Të dhënat e orëve janë në një skedar JavaScript, kurse shporta, favoritet dhe porositë ruhen në `localStorage` të shfletuesit.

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
11. [Dizajni dhe UI/UX](#dizajni-dhe-uiux)
12. [Testimi](#testimi)
13. [Kufizimet dhe përmirësimet e ardhshme](#kufizimet-dhe-përmirësimet-e-ardhshme)
14. [Burimet](#burimet)
15. [Reflektimi](#reflektimi)
16. [Deklarimi i AI dhe burimeve](#deklarimi-i-ai-dhe-burimeve)

---

## Ekipi

| Anëtari | Roli |
| --- | --- |
| Arlind Hyseni | (plotësohet) |
| Enis Kraja | (plotësohet) |
| Nart Grapci | (plotësohet) |

---

## Çfarë është projekti

Watches Shop është një dyqan online me **44 orë** nga **26 marka** (Rolex, Omega, Audemars Piguet, Seiko, Tissot, Apple etj.), të ndara në katër kategori: **Luksoze**, **Sportive**, **Klasike** dhe **Smart**. Çmimet shkojnë nga €89 deri në €250,000.

Faqja përbëhet nga tri faqe HTML:

| Faqja | Qëllimi |
| --- | --- |
| `index.html` | Ballina: hero, markat, kategoritë, koleksioni me filtra, ofertat, të rejat, rreth nesh, blogu, FAQ, kontakti |
| `ora.html?id=…` | Detajet e një ore: galeria, çmimi, stoku, specifikimet, orë të ngjashme |
| `porosia.html` | Përfundimi i blerjes: forma e dërgesës, kuponi, konfirmimi dhe porositë e mëparshme |

Qëllimi ishte të përdorim në një projekt real atë që kemi mësuar: **HTML semantik**, **CSS** (Flexbox, Grid, media queries, animacione), **JavaScript me DOM** dhe **bazat e React-it**.

---

## Çfarë mund të bëjë përdoruesi

### Të shfletojë dhe të kërkojë orët

- Kërkim i drejtpërdrejtë me tekst (markë, model, kategori, material).
- Filtra për **markën**, **kategorinë**, **gjininë**, **mekanizmin** dhe **çmimin**.
- Shenja për **vetëm me zbritje**, **vetëm në stok** dhe **vetëm të preferuarat**.
- Renditje sipas çmimit (rritës/zbritës), emrit, vlerësimit ose zbritjes.
- Fillimisht shfaqen 12 orë, kurse butoni **"Shfaq më shumë"** shton 12 të tjera.
- Kartat e kategorive në ballinë dhe ikona ♡ në header i aplikojnë filtrat menjëherë.

![Koleksioni](docs/screenshots/koleksioni.jpg)

### Të shohë detajet e një ore

Kur klikohet një kartë, hapet `ora.html?id=9`. Aty përdoruesi:

- shikon **galerinë** (foto e plotë + dy zmadhime të fushës), me foto të vogla dhe shigjeta ‹ ›;
- sheh **çmimin final**, çmimin e vjetër dhe sa kursen;
- sheh **gjendjen e stokut**: në stok, "vetëm 2 copë", ose pa stok;
- zgjedh **sasinë**, e cila nuk mund ta kalojë stokun;
- e shton në **shportë** ose në **të preferuarat**;
- lexon tre **tabe**: Përshkrimi, Specifikimet, Dërgesa dhe kthimi;
- sheh **"Mund të të pëlqejnë"** (e njëjta markë, pastaj e njëjta kategori) dhe **"Të shikuara së fundmi"**.

Nëse ID-ja nuk ekziston, p.sh. `?id=999`, shfaqet mesazhi **"Ora nuk u gjet"**.

### Të përdorë shportën dhe të preferuarat

- Shporta hapet si panel anësor në çdo faqe dhe mbyllet me ✕, me klikim jashtë panelit ose me tastin **Escape**.
- Sasia ndryshohet me + / − dhe artikulli mund të hiqet.
- Llogaritet automatikisht **nëntotali**, **transporti** (falas mbi €300, përndryshe €5) dhe **totali**.
- Numrat e shportës dhe të favoriteve në header përditësohen menjëherë.
- Çdo veprim tregon një **njoftim** të shkurtër (toast). Ngjyra e gjelbër tregon sukses, e kuqja gabim.

![Shporta](docs/screenshots/shporta.jpg)

### Të bëjë porosi

- Plotëson emrin, telefonin, email-in, qytetin, adresën dhe mënyrën e pagesës.
- Çdo fushë kontrollohet. Gabimi shfaqet nën fushë dhe fusha merr kornizë të kuqe.
- Kodi **`STUDENT10`** jep 10% zbritje.
- Pas konfirmimit krijohet një **numër porosie**, p.sh. `WS-261219-4821`, dhe shporta zbrazet.
- Porosia ruhet dhe shfaqet në tabelën **"Porositë e mia"**.

### Të tjera

- **Të rejat** (React): kërkim dhe butona për kategoritë.
- **Kujdesi për orën**, **Rreth nesh**, **Shit orën tënde**, **Blog**, **FAQ** (hapet/mbyllet), **Newsletter** dhe **Kontakti** me formë.
- Në telefon, menyja dhe filtrat hapen me buton. Ka edhe buton **"kthehu lart"**.

---

## Teknologjitë

| Teknologjia | Ku përdoret |
| --- | --- |
| **HTML5** | Struktura e tri faqeve me elemente semantike (`header`, `main`, `section`, `article`, `aside`, `footer`, `details`) |
| **CSS3** | I gjithë dizajni në `style.css`: Flexbox, Grid, `transition`, `transform`, `@keyframes`, media queries |
| **JavaScript (ES modules)** | Koleksioni, filtrat, faqja e detajeve, shporta, favoritet, porosia |
| **DOM API** | Krijimi i elementeve, eventet, ndryshimi i klasave dhe stileve |
| **localStorage** | "Databaza" e shfletuesit: shporta, favoritet, porositë, orët e shikuara |
| **React 19** | Dy seksione në ballinë: "Të rejat" dhe "Kujdesi për orën" |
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

Projekti ka tre shtresa të thjeshta: **të dhënat**, **logjikën e përbashkët** dhe **logjikën e çdo faqeje**.

```mermaid
flowchart TB
    subgraph Te_dhenat["Të dhënat"]
        DATA["src/data.js<br/>44 orë + funksione ndihmëse"]
        LS[("localStorage<br/>shporta · favoritet · porositë · teShikuara")]
    end

    subgraph Te_perbashketa["E përbashkët për të gjitha faqet"]
        SHP["js/shporta.js<br/>shporta, favoritet, njoftimet, header-i"]
        KARTA["js/karta.js<br/>krijoKarten()"]
    end

    subgraph Faqet["Faqet"]
        IDX["index.html<br/>script.js (DOM) + src/main.jsx (React)"]
        ORA["ora.html<br/>js/ora.js (DOM)"]
        POR["porosia.html<br/>js/porosia.js (DOM)"]
    end

    DATA --> SHP
    DATA --> KARTA
    DATA --> IDX
    DATA --> ORA
    SHP <--> LS
    POR <--> LS
    ORA <--> LS
    SHP --> IDX
    SHP --> ORA
    SHP --> POR
    KARTA --> IDX
    KARTA --> ORA
```

**Parimet:**

1. **Një burim i vetëm i të dhënave.** Të gjitha orët janë në `src/data.js`. Asnjë orë nuk është e shkruar në HTML. Kartat krijohen nga kjo listë.
2. **Kodi i përbashkët shkruhet një herë.** `js/shporta.js` përfshihet në të tri faqet dhe kujdeset për header-in, panelin e shportës dhe njoftimet. `js/karta.js` krijon kartën e orës për ballinën dhe për faqen e detajeve.
3. **localStorage është "databaza".** Çdo ndryshim ruhet menjëherë me `JSON.stringify`, kurse leximi bëhet me `JSON.parse`. Kështu të dhënat mbeten edhe pas rifreskimit dhe kur kalohet nga një faqe në tjetrën.
4. **HTML jep strukturën, JavaScript e mbush.** P.sh. `ora.html` ka skeletin e faqes, kurse `js/ora.js` vetëm e mbush me të dhënat e orës së zgjedhur.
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
    K->>S: shtoNeShporte(id, sasia)
    S->>S: kontrollon stokun
    S->>L: ruan [{id, sasia}]
    S-->>P: përditëson numrin + njoftim
    P->>O: hap porosia.html
    O->>L: lexon shportën
    O-->>P: përmbledhja + totali
    P->>O: dërgon formën
    O->>O: kontrollon fushat, krijon numrin WS-…
    O->>L: ruan porosinë, zbraz shportën
    O-->>P: konfirmimi
```

---

## Struktura e skedarëve

```
WatchesShop/
├── index.html            Ballina dhe koleksioni
├── ora.html              Faqja e detajeve (skeleti HTML)
├── porosia.html          Faqja e porosisë
├── style.css             I gjithë dizajni (pjesë të numëruara + pamja për telefon)
├── script.js             Koleksioni: filtrat, renditja, "Shfaq më shumë", format
├── js/
│   ├── shporta.js        Shporta, favoritet, njoftimet, menyja (në të gjitha faqet)
│   ├── karta.js          krijoKarten(): karta e një ore
│   ├── ora.js            Faqja e detajeve: galeria, sasia, tabet, orë të ngjashme
│   └── porosia.js        Përmbledhja, kuponi, kontrolli i formës, porositë e mia
├── src/
│   ├── data.js           44 orët dhe funksionet ndihmëse
│   ├── main.jsx          Nis React-in te <div id="root">
│   ├── App.jsx           "Të rejat" (state: kërkimi, kategoria) + "Kujdesi"
│   ├── FilterBar.jsx     Fusha e kërkimit dhe butonat e kategorive
│   ├── OraCard.jsx       Karta e orës në React
│   └── Keshilla.jsx      Një këshillë për kujdesin e orës
├── public/images/        Fotot e orëve dhe të seksioneve
│   └── detaje/           Zmadhimet për galeritë
├── docs/screenshots/     Fotot për këtë README
├── vite.config.js        I tregon Vite-it tri faqet HTML
└── package.json          Varësitë (React, Vite) dhe komandat
```

**Madhësia e kodit:** rreth 2,450 rreshta CSS, 1,600 rreshta JavaScript (bashkë me të dhënat), 165 rreshta React dhe 1,000 rreshta HTML.

---

## Të dhënat

### Objekti i një ore (`src/data.js`)

```js
{
  id: 9,
  marka: "Seiko",
  emri: "King Seiko Automatic",
  kategoria: "Klasike",        // Luksoze | Sportive | Klasike | Smart
  gjinia: "Meshkuj",           // Meshkuj | Femra | Unisex
  cmimi: 1700,                 // çmimi para zbritjes (€)
  zbritja: 10,                 // përqindja e zbritjes
  stoku: 4,                    // 0 = pa stok
  eRe: false,                  // shfaqet te "Të rejat"
  vleresimi: 4.7,              // 1 deri 5
  mekanizmi: "Automatik",
  materiali: "Celik inox",
  diametri: 37,                // mm
  uji: 100,                    // rezistenca në ujë, metra
  foto: "images/o0.jpg",
  galeria: ["...", "...", "..."],
  pershkrimi: "..."
}
```

**Funksionet ndihmëse:**

| Funksioni | Çfarë kthen |
| --- | --- |
| `gjejOren(id)` | Orën me atë ID ose `undefined` |
| `cmimiFinal(ora)` | Çmimin pas zbritjes, të rrumbullakuar |
| `formatoCmimin(n)` | Tekst si `€1,530` |
| `yjet(v)` | Yjet, p.sh. `★★★★☆` |

### Çelësat në localStorage

| Çelësi | Forma | Kush e përdor |
| --- | --- | --- |
| `shporta` | `[{ id: 9, sasia: 2 }, …]` | `shporta.js`, `porosia.js` |
| `favoritet` | `[3, 8, 15]` | `shporta.js`, `script.js`, `ora.js` |
| `porosite` | `[{ numri, data, emri, qyteti, pagesa, artikujt, totali }, …]` | `porosia.js` |
| `teShikuara` | `[9, 4, 21]` (deri në 8, më e reja e para) | `ora.js` |

Në shportë ruhet vetëm **ID-ja dhe sasia**, jo e gjithë ora. Çmimi lexohet gjithmonë nga `data.js`, kështu që nëse ndryshon çmimi, shporta e merr çmimin e ri.

---

## Logjika kryesore

### 1. Filtrimi i koleksionit (`script.js`)

Çdo filtër ka eventin `change` ose `input` dhe thërret `kurNdryshonFiltri()`:

1. `merrOretEFiltruara()` kalon nëpër listë me `filter()`. Një orë hidhet poshtë sapo nuk përputhet me një kusht, p.sh. marka, kategoria, çmimi ose stoku.
2. Rezultati renditet me `sort()` sipas zgjedhjes.
3. `shfaqOret()` zbraz listën dhe shton vetëm `saShfaqen` karta (12, 24, 36…).
4. Teksti "X orë u gjetën", mesazhi kur s'ka rezultate dhe butoni "Shfaq më shumë" përditësohen.

Intervali i çmimit vjen si tekst `"200-500"` dhe ndahet me `split("-")`.

### 2. Shporta (`js/shporta.js`)

```
shtoNeShporte(id, sasia)
  ├─ nëse stoku = 0          → njoftim gabimi, ndalet
  ├─ gjen ose krijon artikullin { id, sasia }
  ├─ nëse sasia e re > stoku → kufizohet te stoku + njoftim
  └─ ruajShporten()          → localStorage + numrat në header + paneli
```

`llogaritShporten()` mbledh `cmimiFinal × sasia` për çdo artikull. Transporti është €0 kur nëntotali është ≥ €300 ose kur shporta është bosh, përndryshe €5.

Butonat brenda panelit përdorin **event delegation**: ka një event `click` te lista, dhe nga `data-veprimi` (`plus`, `minus`, `hiq`) dhe `data-id` kuptohet çfarë u klikua.

Eventi `storage` i `window` e përditëson shportën edhe kur ndryshon në një tab tjetër.

### 3. Faqja e detajeve (`js/ora.js`)

1. `new URLSearchParams(window.location.search).get("id")` lexon ID-në.
2. `gjejOren(id)` e gjen orën. Nëse nuk ekziston, fshihet faqja dhe shfaqet "Ora nuk u gjet".
3. Funksionet `shfaqInformatat`, `krijoFotoTeVogla`, `shfaqGalerine`, `shfaqSpecifikimet`, `shfaqTeNgjashmet` dhe `shfaqTeShikuarat` mbushin skeletin.
4. Galeria mban një variabël `fotoAktive`. Shigjetat e ndryshojnë dhe kthehen në fillim pas fotos së fundit.
5. Tabet fshehin të gjitha pjesët me `display: none` dhe shfaqin vetëm atë që i përket butonit (`data-tabi`).

### 4. Porosia (`js/porosia.js`)

- **Telefoni:** një unazë kalon çdo karakter. Lejohen vetëm shifra, hapësirë, `+` dhe `-`, dhe duhen të paktën 8 shifra.
- **Email-i:** duhet të ketë `@` (jo në fillim), një pikë pas `@`, të mos mbarojë me pikë dhe të mos ketë hapësira.
- **Emri** duhet të ketë të paktën 3 shkronja, **adresa** të paktën 5, dhe **qyteti** duhet zgjedhur.
- **Numri i porosisë:** `WS-` + vit, muaj, ditë + 4 shifra të rastësishme (p.sh. `WS-261219-4821`).
- **Totali:** nëntotali − zbritja e kuponit + transporti.

---

## DOM dhe React: ku dhe pse

### JavaScript me DOM

| Skedari | Teknikat kryesore |
| --- | --- |
| `script.js` | `createElement`, `appendChild`, `filter`, `sort`, event delegation, `URLSearchParams` |
| `js/karta.js` | Ndërtimi i kartës me `innerHTML` dhe fallback për fotot që nuk hapen (eventi `error`) |
| `js/ora.js` | `textContent`, `classList`, `style.display`, `dataset`, unaza `for` |
| `js/shporta.js` | `localStorage`, `JSON`, eventet `keydown` (Escape), `scroll`, `storage` |
| `js/porosia.js` | Eventi `submit`, `preventDefault()`, kontrolli i fushave, tabela e porosive |

### React

| Komponenti | Props / State | Çfarë tregon |
| --- | --- | --- |
| `App` | `useState`: `kerkimi`, `kategoria` | Filtron orët me `eRe: true` |
| `FilterBar` | props: `kerkimi`, `kategoria`, dy funksione | Input i kontrolluar + butonat e kategorive |
| `OraCard` | props: `ora` | Karta e orës |
| `Keshilla` | props: `numri`, `titulli`, `teksti` | Një këshillë |

Konceptet e React-it që përdoren:
- **JSX** dhe **komponente funksionale**,
- **props** dhe **useState**,
- **input i kontrolluar**,
- **"lifting state up"**: state-i është te `App`, dhe `FilterBar` e ndryshon përmes funksioneve që merr si props,
- **`map()` me `key`**,
- **renditje me kusht** (operatori `? :`).

**Pse vetëm dy seksione?** Pjesa më e madhe e faqes punon me DOM, sepse ashtu e kemi mësuar dhe kodi është më i lehtë për t'u ndjekur. React-in e përdorëm aty ku tregon më mirë avantazhin e vet: lista që rivizatohet vetë sa herë ndryshon state-i, pa e zbrazur dhe mbushur listën me dorë.

---

## Dizajni dhe UI/UX

### Ngjyrat

| Ngjyra | Kodi | Përdorimi |
| --- | --- | --- |
| E zezë | `#111214` | Teksti, hero, seksionet e errëta, butonat kryesorë |
| Krem | `#f5f2ec` | Sfondi i seksioneve të lehta |
| Rërë | `#ece6dc` | Kartat (pak më të errëta se sfondi, që të dallohen) |
| Ari | `#b08d57` | Markat, numrat, butonat e theksuar, korniza në hover |
| Gri e errët | `#4f535a` | Teksti dytësor |
| E gjelbër / e kuqe | `#2e7d4f` / `#b6402f` | Stoku, zbritja, njoftimet dhe gabimet |

Ngjyrat janë shkruar drejtpërdrejt në CSS, pa variabla.

### Tipografia

- **Playfair Display** (serif) për titujt jep pamje elegante dhe luksoze.
- **Manrope** (sans-serif) për tekstin e zakonshëm është e qartë dhe lexohet lehtë.

### Animacionet

| Ku | Si |
| --- | --- |
| Shiriti i markave | `@keyframes` me `translateX(0 → -50%)`. Markat shkruhen dy herë, kështu që animacioni rifillon pa u vënë re. Ndalet kur kalon miun. |
| Hero | Teksti hyn duke u ngritur (`opacity` + `translateY`) |
| "Shit orën tënde" | Ora lëviz lehtë lart e poshtë |
| Kartat | Ngrihen kur kalon miun (`translateY(-6px)`), shfaqet foto e dytë dhe "Shiko detajet" |
| Shporta | Paneli hyn nga e djathta me `transform` + `transition` |

### Responsive

| Gjerësia | Ndryshimet |
| --- | --- |
| ≤ 1100px | 3 kolona në koleksion, 2 në blog |
| ≤ 860px | Menyja dhe filtrat hapen me buton, kartat në 2 kolona, hero me gradient të plotë |
| ≤ 560px | Një kolonë, foto dhe tekste më të vogla |

<img src="docs/screenshots/telefon.jpg" alt="Pamja në telefon" width="300">

### Detaje UX

- Çdo veprim ka **përgjigje vizuale**, si njoftimi, numri në header ose zemra që mbushet.
- Butoni i shportës **çaktivizohet** për orët pa stok, dhe sasia nuk e kalon stokun.
- Gabimet e formës shfaqen **pranë fushës**, jo në një dritare.
- Nëse një foto nga interneti nuk hapet, shfaqet automatikisht `images/ora-placeholder.svg`.
- Titulli i skedës ndryshon sipas orës, p.sh. "Seiko King Seiko Automatic | Watches Shop".

---

## Testimi

Projekti u testua me dorë dhe me një skript automatik që klikon nëpër faqe (Chrome pa ekran).

| # | Skenari | Pritet | Rezultati |
| --- | --- | --- | --- |
| 1 | Hapja e ballinës | 12 karta, "44 ora u gjeten" | ✅ |
| 2 | "Shfaq më shumë" dy herë | 36 karta | ✅ |
| 3 | Kërkimi "rolex" | 9 orë | ✅ |
| 4 | Smart + çmimi rritës | 9 orë, e para G208 (€89) | ✅ |
| 5 | Smart + vetëm në stok | 7 orë | ✅ |
| 6 | Shto dy herë orën që ka 1 copë | Sasia mbetet 1, njoftim i kuq | ✅ |
| 7 | `ora.html?id=9`, sasia 2, shto | Shporta +2 | ✅ |
| 8 | Galeria: shigjeta djathtas | "2 / 3" | ✅ |
| 9 | `ora.html?id=999` | "Ora nuk u gjet" | ✅ |
| 10 | Ora pa stok (`?id=40`) | Pa buton shporte, zemra mbetet | ✅ |
| 11 | Porosi me formë bosh | 5 gabime | ✅ |
| 12 | Telefoni "044 123", email "ab.com" | Të dyja gabim | ✅ |
| 13 | Telefoni "+383 44 123 456", email "a@b.co" | Të dyja në rregull | ✅ |
| 14 | Kuponi STUDENT10 | −10% në total | ✅ |
| 15 | Porosi valide | Numri WS-…, shporta 0 | ✅ |
| 16 | Rifreskimi i faqes | Shporta dhe favoritet mbeten | ✅ |
| 17 | `npm run build` | Ndërtohet pa gabime | ✅ |

---

## Kufizimet dhe përmirësimet e ardhshme

**Kufizimet** (sepse projekti është vetëm front-end):

- Porositë ruhen vetëm në shfletuesin e përdoruesit dhe nuk i sheh askush tjetër.
- Stoku nuk zvogëlohet pas blerjes, sepse `data.js` nuk mund të ndryshohet nga shfletuesi.
- Nuk ka llogari përdoruesi dhe as pagesë reale.
- Disa foto vijnë nga Unsplash dhe kërkojnë internet.

**Hapat e ardhshëm:**

- Back-end (p.sh. PHP/Node + MySQL) për orët, porositë dhe stokun.
- Hyrje/regjistrim i përdoruesve dhe panel administrimi.
- Pagesë online dhe email konfirmimi.
- Krahasimi i dy orëve krah për krah.

---

## Burimet

- Fotot e disa orëve: [Unsplash](https://unsplash.com) (licencë falas).
- Fontet: [Google Fonts](https://fonts.google.com) (Playfair Display, Manrope).
- Dokumentacioni: [MDN Web Docs](https://developer.mozilla.org), [react.dev](https://react.dev), [vite.dev](https://vite.dev).

---

## Reflektimi

(Plotësohet nga anëtarët e grupit: çfarë mësuam, çka ishte më e vështirë dhe çka do të bënim ndryshe.)

## Deklarimi i AI dhe burimeve

(Plotësohet nga anëtarët e grupit: cilat burime dhe vegla AI janë përdorur dhe për çfarë.)
