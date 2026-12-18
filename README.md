# Watches Shop

Dyqan online per ore, i bere si projekt akademik per lenden e programimit ne web.

![Ballina](docs/screenshots/ballina.jpg)

## Anetaret e grupit

- Arlind Hyseni
- Enis Kraja
- Nart Grapci

## Per projektin

Watches Shop eshte nje faqe nje-faqeshe (one page) per shitjen e oreve. Perdoruesi mund te shfletoje koleksionin, te kerkoje ore sipas emrit ose markes, t'i shtoje ne shporte dhe t'i shenoje si te preferuara. Faqja ka edhe seksione informuese si Rreth nesh, Blog, FAQ dhe Shit oren tende.

Qellimi i projektit ishte te perdorim ne praktike ate qe kemi mesuar: HTML, CSS, JavaScript me DOM dhe bazat e React-it.

## Teknologjite

- **HTML5**: struktura e faqes dhe seksionet
- **CSS3**: dizajni, Flexbox, Grid dhe pamja per telefon (media queries)
- **JavaScript**: shporta, favoritet, kerkimi dhe forma (me DOM)
- **React**: seksionet "Te rejat" dhe "Kujdesi per oren"
- **Vite**: per te nisur projektin me React

## Si hapet projekti

1. Hape folderin e projektit ne terminal.
2. Shkruaj `npm install` (vetem heren e pare).
3. Shkruaj `npm run dev`.
4. Hape adresen qe tregon Vite ne browser (zakonisht http://127.0.0.1:5173).

Shenim: faqja nuk punon plotesisht nese hapet index.html direkt me dopio-klik, sepse pjesa me React ka nevoje per Vite.

## Seksionet e faqes

### Ballina dhe Koleksioni

Ne koleksion jane 15 ore. Mund te kerkosh sipas emrit, te zgjedhesh marken nga lista dhe te shtosh oret ne shporte.

![Koleksioni](docs/screenshots/koleksioni.jpg)

### Shporta

Shporta hapet nga ana e djathte. Aty mund te rritesh ose ulesh sasine, ta heqesh oren dhe te shohesh totalin.

![Shporta](docs/screenshots/shporta.jpg)

### Te rejat (React)

Lista e oreve te reja eshte bere me React. Ka kerkim dhe butona per kategorite Luksoze, Sportive dhe Klasike.

![Te rejat me React](docs/screenshots/react-te-rejat.jpg)

### Rreth nesh

Kush jemi, vlerat tona dhe si i kontrollojme oret.

![Rreth nesh](docs/screenshots/rreth-nesh.jpg)

### Shit oren tende

Kater hapa te thjeshte per ata qe duan te shesin oren e tyre.

![Shit oren tende](docs/screenshots/shit-oren.jpg)

### Blog

Kater artikuj te shkurter per zgjedhjen dhe kujdesin e ores.

![Blog](docs/screenshots/blog.jpg)

### FAQ

Pyetjet e shpeshta hapen dhe mbyllen me klikim.

![FAQ](docs/screenshots/faq.jpg)

### Footer

Footer-i ka linqe per te gjitha seksionet dhe emrat e anetareve te grupit.

![Footer](docs/screenshots/footer.jpg)

### Pamja ne telefon

Faqja pershtatet edhe per telefon dhe tablet.

<img src="docs/screenshots/telefon.jpg" alt="Pamja ne telefon" width="300">

## Ku e kemi perdorur DOM

Ne skedarin script.js kemi punuar me DOM:

- I marrim elementet nga HTML me id ose me klase.
- Me klikim hapim dhe mbyllim menune per telefon dhe panelin e shportes.
- Kur shtojme nje ore ne shporte, shporta vizatohet perseri dhe ndryshon numri dhe totali.
- Butonat plus, minus dhe hiq e ndryshojne sasine ne shporte.
- Zemra ndryshon ngjyren dhe rrit ose ul numrin e favoriteve.
- Kerkimi dhe zgjedhja e markes i fshehin ose i shfaqin kartat.
- Pas dergimit te formes shfaqet nje mesazh pa u rifreskuar faqja.

## Ku e kemi perdorur React

Kodi i React-it eshte ne folderin src:

| Skedari | Cka ben |
| --- | --- |
| main.jsx | E nis React-in dhe e vendos App ne faqe |
| App.jsx | Komponenti kryesor, ruan gjendjen dhe ben filtrimin |
| FilterBar.jsx | Fusha e kerkimit dhe butonat e kategorive |
| OraCard.jsx | Karta e nje ore |
| Keshilla.jsx | Nje keshille per kujdesin e ores |
| data.js | Lista e oreve me foto dhe lista e keshillave |

Cfare kemi perdorur nga React:

- **JSX** per te shkruar HTML brenda JavaScript-it dhe kllapat gjarperuese per te shfaqur vlerat.
- **Komponente funksionale**: App, FilterBar, OraCard dhe Keshilla.
- **Props**: App ua dergon te dhenat komponenteve te tjera.
- **map() dhe key**: listat shfaqen me map dhe cdo element ka nje key unik.
- **useState**: ruajme tekstin e kerkimit dhe kategorine e zgjedhur. Kur ndryshojne, pamja rifreskohet vete.
- **Input i kontrolluar** me value dhe onChange.
- **filter(), includes(), toLowerCase() dhe trim()** per kerkimin.
- **Kushti ternar** per etiketen "E re", per butonin aktiv dhe per mesazhin kur nuk gjendet asnje ore.

Ne komponentet React nuk e ndryshojme DOM-in me dore. Nese ndryshojme nje ore ne data.js, ndryshon edhe karta e saj.

## Testet

| Hyrja | Rezultati i pritur | Rezultati i marre |
| --- | --- | --- |
| Hapja e faqes | Koleksioni ka 15 ore, Te rejat ka 6 | 15 dhe 6 |
| Te rejat: kerkimi "ROLEX" | 1 karte | 1 karte |
| Te rejat: kerkimi "zzzz" | Mesazhi "Nuk u gjet asnje ore." | Mesazhi shfaqet |
| Te rejat: butoni "Sportive" | 2 ore | 2 ore |
| Koleksioni: marka "Bulova" | 2 produkte | 2 produkte |
| Shto ne shporte 2 here te njejten ore | Sasia behet 2 dhe totali rritet | Sasia 2, totali i sakte |
| Klikimi ne nje pyetje te FAQ | Pergjigjja hapet | Pergjigjja hapet |
| Linqet ne menu dhe footer | Te con te seksioni perkates | Te gjitha punojne |

## Struktura e projektit

```
WatchesShop/
  index.html        struktura e faqes
  style.css         dizajni dhe pamja per telefon
  script.js         JavaScript me DOM
  src/              pjesa me React
  images/           fotot e oreve dhe te seksioneve
  docs/screenshots/ fotot per README
  package.json      React dhe Vite
```

## Reflektimi

(Plotesohet nga anetaret e grupit: cfare mesuam, cka ishte me e veshtire dhe cka do te benim ndryshe.)

## Deklarimi i AI dhe burimeve

(Plotesohet nga anetaret e grupit: cilat burime dhe vegla AI jane perdorur dhe per cfare.)
