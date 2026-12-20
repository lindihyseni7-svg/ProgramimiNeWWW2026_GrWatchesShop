// =====================================================
// LOGJIKA E PERBASHKET
// Funksione te vogla qe i perdorin te gjitha faqet (edhe React).
// Te dhenat jane te js/data.js.
// =====================================================
import { oret } from "./data.js";

// Gjen oren sipas id-se (kthen undefined nese nuk ekziston)
export function gjejOren(id) {
    for (let i = 0; i < oret.length; i++) {
        if (oret[i].id === Number(id)) {
            return oret[i];
        }
    }
    return undefined;
}

// Cmimi pas zbritjes: 1000 me 10% zbritje -> 900
export function cmimiFinal(ora) {
    return Math.round(ora.cmimi - (ora.cmimi * ora.zbritja) / 100);
}

// Numri ne format cmimi: 8500 -> "€8,500"
export function formatoCmimin(numri) {
    return "€" + numri.toLocaleString("en-US");
}

// Yjet e vleresimit: 4.2 -> "★★★★☆"
export function yjet(vleresimi) {
    let teksti = "";
    for (let i = 1; i <= 5; i++) {
        if (i <= Math.round(vleresimi)) {
            teksti = teksti + "★";
        } else {
            teksti = teksti + "☆";
        }
    }
    return teksti;
}

// Krijon karten e nje ore (ne balline dhe ne faqen e ores)
export function krijoKarten(ora) {
    const karta = document.createElement("article");
    karta.className = "karta";

    let etiketat = "";
    if (ora.eRe) {
        etiketat = etiketat + "<span class='etiketa'>E re</span>";
    }
    if (ora.zbritja > 0) {
        etiketat = etiketat + "<span class='etiketa etiketa-zbritje'>-" + ora.zbritja + "%</span>";
    }

    let cmimiVjeter = "";
    if (ora.zbritja > 0) {
        cmimiVjeter = "<s>" + formatoCmimin(ora.cmimi) + "</s>";
    }

    let butoni = "<button class='butoni-shto' data-id='" + ora.id + "'>+ Shporte</button>";
    if (ora.stoku === 0) {
        butoni = "<button class='butoni-shto' disabled>Pa stok</button>";
    }

    karta.innerHTML =
        "<div class='etiketat'>" + etiketat + "</div>" +
        "<a class='karta-foto' href='ora.html?id=" + ora.id + "'>" +
            "<img src='" + ora.foto + "' alt='" + ora.marka + " " + ora.emri + "'>" +
            "<img class='foto-dyte' src='" + ora.galeria[1] + "' alt=''>" +
            "<span class='shiko-detajet'>Shiko detajet</span>" +
        "</a>" +
        "<div class='karta-info'>" +
            "<p class='marka'>" + ora.marka + "</p>" +
            "<h3><a href='ora.html?id=" + ora.id + "'>" + ora.emri + "</a></h3>" +
            "<p class='yjet'>" + yjet(ora.vleresimi) + " <span>" + ora.vleresimi + "</span></p>" +
            "<div class='karta-fund'>" +
                "<p class='cmimi'>" + formatoCmimin(cmimiFinal(ora)) + " " + cmimiVjeter + "</p>" +
                butoni +
            "</div>" +
        "</div>";

    // Nese fotoja nuk hapet (p.sh. pa internet), vendosim nje foto lokale
    karta.querySelector("img").addEventListener("error", function (event) {
        event.target.src = "images/ora-placeholder.svg";
    });

    return karta;
}

// Shfaq gabimin poshte fushes; kthen true nese fusha eshte ne rregull
export function kontrolloFushen(idFusha, eshteMire, mesazhi) {
    const fusha = document.getElementById(idFusha);
    const gabimi = fusha.parentElement.querySelector(".gabimi");

    if (eshteMire) {
        gabimi.textContent = "";
        fusha.classList.remove("gabim");
    } else {
        gabimi.textContent = mesazhi;
        fusha.classList.add("gabim");
    }
    return eshteMire;
}
