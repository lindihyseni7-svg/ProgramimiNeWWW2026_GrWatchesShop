// =====================================================
// KOLEKSIONI NE BALLINE (JavaScript me DOM)
// Kartat krijohen nga lista "oret" ne src/data.js,
// pastaj i filtrojme, i renditim dhe i shfaqim me DOM.
// =====================================================
import { oret, cmimiFinal } from "./src/data.js";
import { shtoNeShporte, ndryshoFavoritin, merrFavoritet } from "./js/shporta.js";
import { krijoKarten } from "./js/karta.js";


// =====================================================
// 1. ELEMENTET QE I MARRIM NGA HTML
// =====================================================
const kerkimi = document.getElementById("kerkimi");
const zgjedhjaMarkes = document.getElementById("zgjedhjaMarkes");
const zgjedhjaKategorise = document.getElementById("zgjedhjaKategorise");
const zgjedhjaGjinise = document.getElementById("zgjedhjaGjinise");
const zgjedhjaMekanizmit = document.getElementById("zgjedhjaMekanizmit");
const zgjedhjaCmimit = document.getElementById("zgjedhjaCmimit");
const renditja = document.getElementById("renditja");
const vetemZbritje = document.getElementById("vetemZbritje");
const vetemStok = document.getElementById("vetemStok");
const vetemFavorite = document.getElementById("vetemFavorite");
const butoniPastro = document.getElementById("butoniPastro");

const listaProdukteve = document.getElementById("listaProdukteve");
const tekstiRezultatit = document.getElementById("tekstiRezultatit");
const mesazhiBosh = document.getElementById("mesazhiBosh");
const butoniMeShume = document.getElementById("butoniMeShume");

const formaKontaktit = document.getElementById("formaKontaktit");
const emriInput = document.getElementById("emriInput");
const pergjigja = document.getElementById("pergjigja");


// =====================================================
// 2. VARIABLAT
// =====================================================
const PER_FAQE = 12;          // sa ora shfaqen ne fillim
let saShfaqen = PER_FAQE;     // rritet kur klikojme "Shfaq me shume"


// =====================================================
// 3. MBUSHIM LISTAT E FILTRAVE NGA TE DHENAT
// =====================================================

// Kthen vlerat unike te nje fushe, p.sh. te gjitha markat
function vleratUnike(fusha) {
    const lista = [];
    for (let i = 0; i < oret.length; i++) {
        if (!lista.includes(oret[i][fusha])) {
            lista.push(oret[i][fusha]);
        }
    }
    return lista.sort();
}

function mbushListen(select, vlerat) {
    for (let i = 0; i < vlerat.length; i++) {
        const opsioni = document.createElement("option");
        opsioni.value = vlerat[i];
        opsioni.textContent = vlerat[i];
        select.appendChild(opsioni);
    }
}

mbushListen(zgjedhjaMarkes, vleratUnike("marka"));
mbushListen(zgjedhjaKategorise, vleratUnike("kategoria"));
mbushListen(zgjedhjaGjinise, vleratUnike("gjinia"));
mbushListen(zgjedhjaMekanizmit, vleratUnike("mekanizmi"));



// 4. Karta e nje ore krijohet ne js/karta.js (funksioni krijoKarten)


// =====================================================
// 5. FILTRIMI, RENDITJA DHE SHFAQJA
// =====================================================
function merrOretEFiltruara() {
    const teksti = kerkimi.value.trim().toLowerCase();
    const favoritet = merrFavoritet();

    const rezultati = oret.filter(function (ora) {
        const teksti_i_ores = (ora.marka + " " + ora.emri + " " + ora.kategoria + " " + ora.materiali).toLowerCase();

        if (!teksti_i_ores.includes(teksti)) return false;
        if (zgjedhjaMarkes.value !== "" && ora.marka !== zgjedhjaMarkes.value) return false;
        if (zgjedhjaKategorise.value !== "" && ora.kategoria !== zgjedhjaKategorise.value) return false;
        if (zgjedhjaGjinise.value !== "" && ora.gjinia !== zgjedhjaGjinise.value) return false;
        if (zgjedhjaMekanizmit.value !== "" && ora.mekanizmi !== zgjedhjaMekanizmit.value) return false;
        // Cmimi vjen si tekst "200-500": e ndajme ne dy numra
        if (zgjedhjaCmimit.value !== "") {
            const kufijte = zgjedhjaCmimit.value.split("-");
            const min = Number(kufijte[0]);
            const max = Number(kufijte[1]);
            if (cmimiFinal(ora) < min || cmimiFinal(ora) > max) return false;
        }
        if (vetemZbritje.checked && ora.zbritja === 0) return false;
        if (vetemStok.checked && ora.stoku === 0) return false;
        if (vetemFavorite.checked && !favoritet.includes(ora.id)) return false;

        return true;
    });

    // Renditja
    if (renditja.value === "cmimi-rrites") {
        rezultati.sort(function (a, b) { return cmimiFinal(a) - cmimiFinal(b); });
    } else if (renditja.value === "cmimi-zbrites") {
        rezultati.sort(function (a, b) { return cmimiFinal(b) - cmimiFinal(a); });
    } else if (renditja.value === "emri") {
        rezultati.sort(function (a, b) { return (a.marka + a.emri).localeCompare(b.marka + b.emri); });
    } else if (renditja.value === "vleresimi") {
        rezultati.sort(function (a, b) { return b.vleresimi - a.vleresimi; });
    } else if (renditja.value === "zbritja") {
        rezultati.sort(function (a, b) { return b.zbritja - a.zbritja; });
    }

    return rezultati;
}

function shfaqOret() {
    const rezultati = merrOretEFiltruara();
    const favoritet = merrFavoritet();

    listaProdukteve.innerHTML = "";

    // Shfaqim vetem aq sa lejon "saShfaqen"
    const sa = Math.min(saShfaqen, rezultati.length);
    for (let i = 0; i < sa; i++) {
        listaProdukteve.appendChild(krijoKarten(rezultati[i], favoritet));
    }

    tekstiRezultatit.textContent = rezultati.length + " ora u gjeten";

    if (rezultati.length === 0) {
        mesazhiBosh.style.display = "block";
    } else {
        mesazhiBosh.style.display = "none";
    }

    if (rezultati.length > saShfaqen) {
        butoniMeShume.style.display = "inline-block";
        butoniMeShume.textContent = "Shfaq me shume (" + (rezultati.length - saShfaqen) + " te tjera)";
    } else {
        butoniMeShume.style.display = "none";
    }
}

// Kur ndryshon nje filter, fillojme perseri nga faqja e pare
function kurNdryshonFiltri() {
    saShfaqen = PER_FAQE;
    shfaqOret();
}


// =====================================================
// 6. EVENTET E KOLEKSIONIT
// =====================================================
kerkimi.addEventListener("input", kurNdryshonFiltri);

const listatEFiltrave = [zgjedhjaMarkes, zgjedhjaKategorise, zgjedhjaGjinise, zgjedhjaMekanizmit,
    zgjedhjaCmimit, renditja, vetemZbritje, vetemStok, vetemFavorite];
for (let i = 0; i < listatEFiltrave.length; i++) {
    listatEFiltrave[i].addEventListener("change", kurNdryshonFiltri);
}

butoniMeShume.addEventListener("click", function () {
    saShfaqen = saShfaqen + PER_FAQE;
    shfaqOret();
});

butoniPastro.addEventListener("click", function () {
    kerkimi.value = "";
    zgjedhjaMarkes.value = "";
    zgjedhjaKategorise.value = "";
    zgjedhjaGjinise.value = "";
    zgjedhjaMekanizmit.value = "";
    renditja.value = "";
    zgjedhjaCmimit.value = "";
    vetemZbritje.checked = false;
    vetemStok.checked = false;
    vetemFavorite.checked = false;
    kurNdryshonFiltri();
});

// Nje event per te gjitha kartat: shporta dhe zemra
listaProdukteve.addEventListener("click", function (event) {
    const butoni = event.target;
    const id = Number(butoni.dataset.id);

    if (butoni.classList.contains("butoni-shto") && id) {
        shtoNeShporte(id, 1);
    }

    if (butoni.classList.contains("favorit")) {
        const tani = ndryshoFavoritin(id);
        butoni.classList.toggle("aktiv", tani);
        butoni.textContent = tani ? "♥" : "♡";

        // Nese po shohim vetem favoritet, karta duhet te zhduket
        if (vetemFavorite.checked) {
            shfaqOret();
        }
    }
});

// Kartat e kategorive ne balline e vendosin filtrin
document.querySelectorAll("[data-kategoria]").forEach(function (lidhja) {
    lidhja.addEventListener("click", function () {
        zgjedhjaKategorise.value = lidhja.dataset.kategoria;
        kurNdryshonFiltri();
    });
});

// Numri i oreve ne secilen karte te kategorive
document.querySelectorAll("[data-numri]").forEach(function (vendi) {
    const sa = oret.filter(function (ora) { return ora.kategoria === vendi.dataset.numri; }).length;
    vendi.textContent = sa;
});

// Ne telefon filtrat fshihen; ky buton i hap dhe i mbyll
document.getElementById("butoniFiltrave").addEventListener("click", function () {
    document.getElementById("filtrat").classList.toggle("hapur");
});

// Klikimi te zemra ne header i shfaq vetem favoritet
document.getElementById("lidhjaFavoriteve").addEventListener("click", function () {
    vetemFavorite.checked = true;
    kurNdryshonFiltri();
});


// =====================================================
// 7. FORMA E KONTAKTIT
// =====================================================
formaKontaktit.addEventListener("submit", function (event) {
    event.preventDefault();   // nuk lejon faqen te rifreskohet

    pergjigja.textContent = "Faleminderit " + emriInput.value + ". Mesazhi u pranua!";
    formaKontaktit.reset();
});

// Newsletter
const formaNewsletter = document.getElementById("formaNewsletter");
formaNewsletter.addEventListener("submit", function (event) {
    event.preventDefault();
    document.getElementById("pergjigjaNewsletter").textContent = "U regjistrove! Do te marresh ofertat e reja.";
    formaNewsletter.reset();
});


// =====================================================
// 8. FILLIMI
// =====================================================
// Nese faqja hapet me ?favoritet=1 (nga faqet e tjera), shfaqim favoritet
const parametrat = new URLSearchParams(window.location.search);
if (parametrat.get("favoritet") === "1") {
    vetemFavorite.checked = true;
}
if (parametrat.get("kategoria") !== null) {
    zgjedhjaKategorise.value = parametrat.get("kategoria");
}

kurNdryshonFiltri();
