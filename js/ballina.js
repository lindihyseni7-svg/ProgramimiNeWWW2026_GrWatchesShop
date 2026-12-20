// =====================================================
// BALLINA: KOLEKSIONI (JavaScript me DOM)
// Kur ndryshon nje filter, kartat vizatohen perseri.
// =====================================================
import { oret } from "./data.js";
import { cmimiFinal, krijoKarten } from "./logic.js";
import { shtoNeShporte } from "./shporta.js";

const kerkimi = document.getElementById("kerkimi");
const zgjedhjaMarkes = document.getElementById("zgjedhjaMarkes");
const zgjedhjaKategorise = document.getElementById("zgjedhjaKategorise");
const zgjedhjaCmimit = document.getElementById("zgjedhjaCmimit");
const renditja = document.getElementById("renditja");
const vetemTeReja = document.getElementById("vetemTeReja");
const listaProdukteve = document.getElementById("listaProdukteve");
const butoniMeShume = document.getElementById("butoniMeShume");

let saShfaqen = 12;   // ne fillim 12 ore, "Shfaq me shume" shton edhe 12


// 1. Mbushim listen e markave (cdo marke vetem nje here)
const markat = [];
for (let i = 0; i < oret.length; i++) {
    if (!markat.includes(oret[i].marka)) {
        markat.push(oret[i].marka);
    }
}
markat.sort();
for (let i = 0; i < markat.length; i++) {
    zgjedhjaMarkes.innerHTML += "<option>" + markat[i] + "</option>";
}


// 2. Filtrimi: per cdo ore kontrollojme filtrat nje nga nje
function merrOretEFiltruara() {
    const teksti = kerkimi.value.toLowerCase();
    const rezultati = [];

    for (let i = 0; i < oret.length; i++) {
        const ora = oret[i];
        let shtohet = true;

        if (!(ora.marka + " " + ora.emri).toLowerCase().includes(teksti)) shtohet = false;
        if (zgjedhjaMarkes.value !== "" && ora.marka !== zgjedhjaMarkes.value) shtohet = false;
        if (zgjedhjaKategorise.value !== "" && ora.kategoria !== zgjedhjaKategorise.value) shtohet = false;
        if (zgjedhjaCmimit.value !== "" && cmimiFinal(ora) > Number(zgjedhjaCmimit.value)) shtohet = false;
        if (vetemTeReja.checked && !ora.eRe) shtohet = false;

        if (shtohet) {
            rezultati.push(ora);
        }
    }

    // Renditja
    if (renditja.value === "lire") {
        rezultati.sort(function (a, b) { return cmimiFinal(a) - cmimiFinal(b); });
    }
    if (renditja.value === "shtrenjte") {
        rezultati.sort(function (a, b) { return cmimiFinal(b) - cmimiFinal(a); });
    }

    return rezultati;
}


// 3. Shfaqja e kartave
function shfaqOret() {
    const rezultati = merrOretEFiltruara();

    listaProdukteve.innerHTML = "";
    for (let i = 0; i < rezultati.length && i < saShfaqen; i++) {
        listaProdukteve.appendChild(krijoKarten(rezultati[i]));
    }

    document.getElementById("tekstiRezultatit").textContent = rezultati.length + " ora u gjeten";

    // Mesazhi kur asnje ore nuk i ploteson filtrat
    if (rezultati.length === 0) {
        document.getElementById("paRezultate").style.display = "block";
    } else {
        document.getElementById("paRezultate").style.display = "none";
    }

    // Butoni shfaqet vetem kur ka ende ora te pashfaqura
    if (rezultati.length > saShfaqen) {
        butoniMeShume.style.display = "inline-block";
    } else {
        butoniMeShume.style.display = "none";
    }
}

function kurNdryshonFiltri() {
    saShfaqen = 12;
    shfaqOret();
}


// 4. Eventet
kerkimi.addEventListener("input", kurNdryshonFiltri);
zgjedhjaMarkes.addEventListener("change", kurNdryshonFiltri);
zgjedhjaKategorise.addEventListener("change", kurNdryshonFiltri);
zgjedhjaCmimit.addEventListener("change", kurNdryshonFiltri);
renditja.addEventListener("change", kurNdryshonFiltri);
vetemTeReja.addEventListener("change", kurNdryshonFiltri);

butoniMeShume.addEventListener("click", function () {
    saShfaqen = saShfaqen + 12;
    shfaqOret();
});

// "Shfaq te gjitha oret" i zbraz te gjithe filtrat
document.getElementById("butoniPastro").addEventListener("click", function () {
    kerkimi.value = "";
    zgjedhjaMarkes.value = "";
    zgjedhjaKategorise.value = "";
    zgjedhjaCmimit.value = "";
    vetemTeReja.checked = false;
    kurNdryshonFiltri();
    kerkimi.focus();   // butoni fshihet, prandaj fokusi kalon te kerkimi
});

// Nje event per te gjitha butonat "+ Shporte" (event delegation)
listaProdukteve.addEventListener("click", function (event) {
    if (event.target.classList.contains("butoni-shto")) {
        shtoNeShporte(Number(event.target.dataset.id));
    }
});


// 5. Fillimi: linqet si index.html?kategoria=Smart ose ?te-reja=1 vendosin filtrin
const parametrat = new URLSearchParams(window.location.search);
if (parametrat.get("kategoria") !== null) {
    zgjedhjaKategorise.value = parametrat.get("kategoria");
}
if (parametrat.get("te-reja") === "1") {
    vetemTeReja.checked = true;
}

shfaqOret();
