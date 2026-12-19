// =====================================================
// KARTA E NJE ORE (perdoret ne balline dhe ne faqen e ores)
// Kthen nje <article class="karta"> te gatshem per t'u shtuar me appendChild.
// =====================================================
import { cmimiFinal, formatoCmimin, yjet, fotoRezerve } from "../src/data.js";

export function krijoKarten(ora, favoritet) {
    const karta = document.createElement("article");
    karta.className = "karta";

    // Etiketat lart majtas
    let etiketat = "";
    if (ora.eRe) {
        etiketat = etiketat + "<span class='etiketa'>E re</span>";
    }
    if (ora.zbritja > 0) {
        etiketat = etiketat + "<span class='etiketa etiketa-zbritje'>-" + ora.zbritja + "%</span>";
    }

    // Cmimi i vjeter shfaqet vetem kur ka zbritje
    let cmimiVjeter = "";
    if (ora.zbritja > 0) {
        cmimiVjeter = "<s>" + formatoCmimin(ora.cmimi) + "</s>";
    }

    // Butoni i shportes ndryshon kur ora nuk eshte ne stok
    let butoni = "<button class='butoni-shto' data-id='" + ora.id + "'>+ Shporte</button>";
    if (ora.stoku === 0) {
        butoni = "<button class='butoni-shto' disabled>Pa stok</button>";
    }

    const eshteFavorite = favoritet.includes(ora.id);

    karta.innerHTML =
        "<div class='etiketat'>" + etiketat + "</div>" +
        "<button class='favorit" + (eshteFavorite ? " aktiv" : "") + "' data-id='" + ora.id + "' aria-label='Shto te favoritet'>" +
            (eshteFavorite ? "♥" : "♡") +
        "</button>" +
        "<a class='karta-foto' href='ora.html?id=" + ora.id + "'>" +
            "<img src='" + ora.foto + "' alt='" + ora.marka + " " + ora.emri + "' loading='lazy'>" +
            // Foto e dyte (detaji) shfaqet kur kalon miun mbi karte
            "<img class='foto-dyte' src='" + ora.galeria[1] + "' alt='' loading='lazy'>" +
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

    // Nese fotoja nga interneti nuk hapet, vendosim nje foto lokale
    const fotot = karta.querySelectorAll("img");
    for (let i = 0; i < fotot.length; i++) {
        fotot[i].addEventListener("error", function (event) {
            event.target.src = fotoRezerve;
        });
    }

    return karta;
}
