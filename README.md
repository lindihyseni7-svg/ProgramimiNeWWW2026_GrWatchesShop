# Watches Shop

Projekt akademik per lenden e programimit ne web.

## Anetaret e grupit

- Arlind Hyseni
- Enis Kraja
- Nart Grapci

## Per projektin

Watches Shop eshte nje faqe e thjeshte per shitjen e oreve. Ne faqe mund te shikosh koleksionin e oreve, te kerkosh nje ore sipas emrit ose markes, ta shtosh ne shporte dhe ta shenosh si te preferuar. Ka edhe seksionin "Te rejat", disa keshilla per kujdesin e ores, nje artikull te shkurter dhe nje forme kontakti.

Projekti eshte bere me HTML, CSS, JavaScript (DOM) dhe pak React.

## Si hapet

1. Hape folderin e projektit ne terminal.
2. Shkruaj `npm install` (vetem heren e pare).
3. Shkruaj `npm run dev`.
4. Hape adresen qe tregon Vite ne browser.

Faqja nuk punon plotesisht nese hapet index.html direkt, sepse React ka nevoje per Vite.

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

Seksionet "Te rejat" dhe "Kujdesi per oren" jane bere me React. Kodi eshte ne folderin src:

- **main.jsx**: e nis React-in dhe e vendos App ne faqe.
- **App.jsx**: komponenti kryesor, ku ruhet gjendja dhe behet filtrimi.
- **FilterBar.jsx**: fusha e kerkimit dhe butonat e kategorive.
- **OraCard.jsx**: karta e nje ore.
- **Keshilla.jsx**: nje keshille per kujdesin e ores.
- **data.js**: lista e oreve me foto dhe lista e keshillave.

Cfare kemi perdorur:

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
| Hapja e faqes | 6 ore te reja | 6 ore te reja |
| Kerkimi "ROLEX" | 1 karte | 1 karte |
| Kerkimi "zzzz" | Mesazhi "Nuk u gjet asnje ore." | Mesazhi shfaqet |
| Butoni "Sportive" | 2 ore | 2 ore |
| Shto ne shporte | Numri i shportes behet 1 | Numri behet 1 |

## Skedaret

- index.html: struktura e faqes
- style.css: dizajni dhe pamja per telefon
- script.js: JavaScript me DOM
- src: pjesa me React
- images: fotot e oreve
- package.json: React dhe Vite
