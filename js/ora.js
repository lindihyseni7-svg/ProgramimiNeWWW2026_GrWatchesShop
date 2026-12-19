// =====================================================
// FAQJA E NJE ORE (JavaScript me DOM)
// Lexojme ?id= nga adresa, gjejme oren ne data.js
// dhe i mbushim elementet qe jane ne ora.html.
// =====================================================
import { oret, gjejOren, cmimiFinal, formatoCmimin, yjet, fotoRezerve } from "../src/data.js";
import { shtoNeShporte, eshteFavorite, ndryshoFavoritin, merrFavoritet } from "./shporta.js";
import { krijoKarten } from "./karta.js";


// =====================================================
// 1. CILA ORE PO SHFAQET?
// =====================================================
const parametrat = new URLSearchParams(window.location.search);
const id = Number(parametrat.get("id"));
const ora = gjejOren(id);

let fotoAktive = 0;   // indeksi i fotos se madhe ne galeri
let sasia = 1;        // sasia qe zgjedh klienti


// =====================================================
// 2. INFORMATAT KRYESORE
// =====================================================
function shfaqInformatat() {
    document.title = ora.marka + " " + ora.emri + " | Watches Shop";

    const lidhjaKategorise = document.getElementById("lidhjaKategorise");
    lidhjaKategorise.textContent = ora.kategoria;
    lidhjaKategorise.href = "index.html?kategoria=" + ora.kategoria + "#koleksioni";
    document.getElementById("emriNavigimi").textContent = ora.emri;

    document.getElementById("oraMarka").textContent = ora.marka;
    document.getElementById("oraEmri").textContent = ora.emri;
    document.getElementById("oraYjet").innerHTML = yjet(ora.vleresimi) + " <span>" + ora.vleresimi + " / 5</span>";

    // Cmimi: nese ka zbritje shfaqim edhe cmimin e vjeter
    let cmimi = formatoCmimin(cmimiFinal(ora));
    if (ora.zbritja > 0) {
        cmimi = cmimi + "<s>" + formatoCmimin(ora.cmimi) + "</s>" +
            "<span class='kursimi'>Kursen " + formatoCmimin(ora.cmimi - cmimiFinal(ora)) + "</span>";
    }
    document.getElementById("oraCmimi").innerHTML = cmimi;

    // Stoku
    const stoku = document.getElementById("oraStoku");
    if (ora.stoku === 0) {
        stoku.textContent = "● Nuk ka ne stok";
        stoku.classList.add("pa-stok");
    } else if (ora.stoku <= 2) {
        stoku.textContent = "● Vetem " + ora.stoku + " cope te mbetura";
        stoku.classList.add("pak-stok");
    } else {
        stoku.textContent = "● Ne stok";
        stoku.classList.add("ne-stok");
    }

    document.getElementById("oraPershkrimi").textContent = ora.pershkrimi;
    document.getElementById("oraMekanizmi").textContent = ora.mekanizmi;
    document.getElementById("oraDiametri").textContent = ora.diametri + " mm";
    document.getElementById("oraUji").textContent = ora.uji + " m";
    document.getElementById("oraGjinia").textContent = ora.gjinia;

    // Kur nuk ka stok fshehim butonat e blerjes
    if (ora.stoku === 0) {
        document.getElementById("blerjaMeStok").style.display = "none";
        document.getElementById("blerjaPaStok").style.display = "flex";
        // Zemren e levizim te blloku tjeter qe te mbetet e dukshme
        document.getElementById("blerjaPaStok").appendChild(document.getElementById("butoniZemra"));
    }

    perditesoZemren();
}


// =====================================================
// 3. GALERIA
// =====================================================
function shfaqGalerine() {
    const fotoKryesore = document.getElementById("fotoKryesore");
    fotoKryesore.src = ora.galeria[fotoAktive];
    fotoKryesore.alt = ora.marka + " " + ora.emri;
    document.getElementById("numriFotos").textContent = (fotoAktive + 1) + " / " + ora.galeria.length;

    // Fotoja e vogel aktive merr klasen "aktive"
    const butonat = document.querySelectorAll("#fotoTeVogla button");
    for (let i = 0; i < butonat.length; i++) {
        if (i === fotoAktive) {
            butonat[i].classList.add("aktive");
        } else {
            butonat[i].classList.remove("aktive");
        }
    }
}

function krijoFotoTeVogla() {
    const vendi = document.getElementById("fotoTeVogla");
    for (let i = 0; i < ora.galeria.length; i++) {
        const butoni = document.createElement("button");
        butoni.innerHTML = "<img src='" + ora.galeria[i] + "' alt='" + ora.emri + " foto " + (i + 1) + "'>";
        butoni.addEventListener("click", function () {
            fotoAktive = i;
            shfaqGalerine();
        });
        vendi.appendChild(butoni);
    }
}

document.getElementById("fotoPara").addEventListener("click", function () {
    fotoAktive = fotoAktive - 1;
    if (fotoAktive < 0) {
        fotoAktive = ora.galeria.length - 1;   // nga e para kalojme te e fundit
    }
    shfaqGalerine();
});

document.getElementById("fotoPas").addEventListener("click", function () {
    fotoAktive = fotoAktive + 1;
    if (fotoAktive >= ora.galeria.length) {
        fotoAktive = 0;
    }
    shfaqGalerine();
});


// =====================================================
// 4. SASIA, SHPORTA DHE FAVORITET
// =====================================================
document.getElementById("rritSasine").addEventListener("click", function () {
    if (sasia < ora.stoku) {
        sasia = sasia + 1;
        document.getElementById("sasia").textContent = sasia;
    }
});

document.getElementById("ulSasine").addEventListener("click", function () {
    if (sasia > 1) {
        sasia = sasia - 1;
        document.getElementById("sasia").textContent = sasia;
    }
});

document.getElementById("butoniShto").addEventListener("click", function () {
    shtoNeShporte(ora.id, sasia);
});

function perditesoZemren() {
    const zemra = document.getElementById("butoniZemra");
    if (eshteFavorite(ora.id)) {
        zemra.textContent = "♥";
        zemra.classList.add("aktiv");
    } else {
        zemra.textContent = "♡";
        zemra.classList.remove("aktiv");
    }
}

document.getElementById("butoniZemra").addEventListener("click", function () {
    ndryshoFavoritin(ora.id);
    perditesoZemren();
});


// =====================================================
// 5. TABET
// =====================================================
function kodiProduktit(numri) {
    // p.sh. 7 -> "WS-0007"
    let teksti = String(numri);
    while (teksti.length < 4) {
        teksti = "0" + teksti;
    }
    return "WS-" + teksti;
}

function shfaqSpecifikimet() {
    const rreshtat = [
        ["Marka", ora.marka],
        ["Modeli", ora.emri],
        ["Kategoria", ora.kategoria],
        ["Per", ora.gjinia],
        ["Mekanizmi", ora.mekanizmi],
        ["Materiali", ora.materiali],
        ["Diametri i kases", ora.diametri + " mm"],
        ["Rezistenca ne uje", ora.uji + " m"],
        ["Kodi i produktit", kodiProduktit(ora.id)]
    ];

    let html = "";
    for (let i = 0; i < rreshtat.length; i++) {
        html = html + "<tr><th>" + rreshtat[i][0] + "</th><td>" + rreshtat[i][1] + "</td></tr>";
    }
    document.getElementById("tabelaSpec").innerHTML = html;
    document.getElementById("tabiTeksti").textContent = ora.pershkrimi;
}

const butonatETabeve = document.querySelectorAll(".tabet-butonat button");
for (let i = 0; i < butonatETabeve.length; i++) {
    butonatETabeve[i].addEventListener("click", function () {
        // Fshehim te gjitha tabet dhe heqim klasen aktive
        const tabet = document.querySelectorAll(".tabi");
        for (let j = 0; j < tabet.length; j++) {
            tabet[j].style.display = "none";
        }
        for (let j = 0; j < butonatETabeve.length; j++) {
            butonatETabeve[j].classList.remove("aktive");
        }

        // Shfaqim vetem tabin e klikuar
        document.getElementById(butonatETabeve[i].dataset.tabi).style.display = "block";
        butonatETabeve[i].classList.add("aktive");
    });
}


// =====================================================
// 6. ORET E NGJASHME DHE TE SHIKUARA SE FUNDMI
// =====================================================
function shfaqListen(vendi, lista) {
    const favoritet = merrFavoritet();
    vendi.innerHTML = "";
    for (let i = 0; i < lista.length; i++) {
        vendi.appendChild(krijoKarten(lista[i], favoritet));
    }
}

function shfaqTeNgjashmet() {
    // Fillimisht oret e se njejtes marke, pastaj te se njejtes kategori
    const lista = [];
    for (let i = 0; i < oret.length; i++) {
        if (oret[i].id !== ora.id && oret[i].marka === ora.marka) {
            lista.push(oret[i]);
        }
    }
    for (let i = 0; i < oret.length; i++) {
        if (oret[i].id !== ora.id && oret[i].marka !== ora.marka && oret[i].kategoria === ora.kategoria) {
            lista.push(oret[i]);
        }
    }
    shfaqListen(document.getElementById("teNgjashme"), lista.slice(0, 4));
}

function shfaqTeShikuarat() {
    const ruajtura = JSON.parse(localStorage.getItem("teShikuara") || "[]");

    // Oret e shikuara me pare (pa oren qe po shohim tani)
    const lista = [];
    for (let i = 0; i < ruajtura.length; i++) {
        const o = gjejOren(ruajtura[i]);
        if (o && o.id !== ora.id && lista.length < 4) {
            lista.push(o);
        }
    }
    if (lista.length > 0) {
        document.getElementById("seksioniShikuara").style.display = "block";
        shfaqListen(document.getElementById("teShikuara"), lista);
    }

    // E ruajme kete ore ne fillim te listes (maksimumi 8 ore)
    const listaERe = [ora.id];
    for (let i = 0; i < ruajtura.length; i++) {
        if (ruajtura[i] !== ora.id && listaERe.length < 8) {
            listaERe.push(ruajtura[i]);
        }
    }
    localStorage.setItem("teShikuara", JSON.stringify(listaERe));
}

// Klikimet te kartat poshte (shporta dhe zemra) - nje event per te gjitha
document.getElementById("faqja-ores").addEventListener("click", function (event) {
    const butoni = event.target;
    const idKartes = Number(butoni.dataset.id);
    if (!idKartes) return;

    if (butoni.classList.contains("butoni-shto")) {
        shtoNeShporte(idKartes, 1);
    }
    if (butoni.classList.contains("favorit")) {
        const tani = ndryshoFavoritin(idKartes);
        butoni.classList.toggle("aktiv", tani);
        butoni.textContent = tani ? "♥" : "♡";
        if (idKartes === ora.id) {
            perditesoZemren();
        }
    }
});


// =====================================================
// 7. FILLIMI
// =====================================================
// Nese ndonje foto nuk hapet, vendosim foton rezerve
document.addEventListener("error", function (event) {
    if (event.target.tagName === "IMG" && !event.target.src.includes("ora-placeholder")) {
        event.target.src = fotoRezerve;
    }
}, true);

if (ora === undefined) {
    // Ora nuk ekziston
    document.getElementById("faqja-ores").style.display = "none";
    document.getElementById("nukUGjet").style.display = "block";
} else {
    shfaqInformatat();
    krijoFotoTeVogla();
    shfaqGalerine();
    shfaqSpecifikimet();
    shfaqTeNgjashmet();
    shfaqTeShikuarat();
}
