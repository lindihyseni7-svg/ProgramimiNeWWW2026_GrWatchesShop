// =====================================================
// SHPORTA, FAVORITET DHE NJOFTIMET
// Ky skedar perdoret ne te gjitha faqet (index, ora, porosia).
// Te dhenat ruhen ne localStorage qe te mos humbin kur
// rifreskohet faqja ose kur kalojme ne nje faqe tjeter.
// =====================================================
import { gjejOren, cmimiFinal, formatoCmimin } from "../src/data.js";

// Transporti eshte falas mbi kete shume
export const KUFIRI_TRANSPORTIT = 300;
export const CMIMI_TRANSPORTIT = 5;


// -----------------------------------------------------
// 1. LOCALSTORAGE
// -----------------------------------------------------

// Shporta ruhet si liste: [{ id: 3, sasia: 2 }, ...]
export function merrShporten() {
    const teDhenat = localStorage.getItem("shporta");
    if (teDhenat === null) {
        return [];
    }
    return JSON.parse(teDhenat);
}

function ruajShporten(shporta) {
    localStorage.setItem("shporta", JSON.stringify(shporta));
    perditesoNumrat();
    vizatoShporten();
}

// Favoritet ruhen si liste me id: [3, 8, 15]
export function merrFavoritet() {
    const teDhenat = localStorage.getItem("favoritet");
    if (teDhenat === null) {
        return [];
    }
    return JSON.parse(teDhenat);
}

export function eshteFavorite(id) {
    return merrFavoritet().includes(id);
}

// Shton ose heq oren nga favoritet. Kthen true nese tani eshte favorite.
export function ndryshoFavoritin(id) {
    let favoritet = merrFavoritet();

    if (favoritet.includes(id)) {
        favoritet = favoritet.filter(function (f) { return f !== id; });
    } else {
        favoritet.push(id);
    }

    localStorage.setItem("favoritet", JSON.stringify(favoritet));
    perditesoNumrat();
    return favoritet.includes(id);
}


// -----------------------------------------------------
// 2. VEPRIMET ME SHPORTEN
// -----------------------------------------------------

// Shton nje ore ne shporte. Nuk lejon me shume se sa ka ne stok.
export function shtoNeShporte(id, sasia) {
    const ora = gjejOren(id);
    const shporta = merrShporten();

    if (ora.stoku === 0) {
        shfaqNjoftimin("Kjo ore nuk eshte ne stok.", "gabim");
        return;
    }

    let artikulli = shporta.find(function (a) { return a.id === id; });

    if (artikulli === undefined) {
        artikulli = { id: id, sasia: 0 };
        shporta.push(artikulli);
    }

    if (artikulli.sasia + sasia > ora.stoku) {
        artikulli.sasia = ora.stoku;
        shfaqNjoftimin("Kemi vetem " + ora.stoku + " cope nga kjo ore.", "gabim");
    } else {
        artikulli.sasia = artikulli.sasia + sasia;
        shfaqNjoftimin(ora.marka + " " + ora.emri + " u shtua ne shporte.");
    }

    ruajShporten(shporta);
}

function ndryshoSasine(id, ndryshimi) {
    let shporta = merrShporten();
    const ora = gjejOren(id);

    for (let i = 0; i < shporta.length; i++) {
        if (shporta[i].id === id) {
            const sasiaERe = shporta[i].sasia + ndryshimi;

            if (sasiaERe > ora.stoku) {
                shfaqNjoftimin("Kemi vetem " + ora.stoku + " cope nga kjo ore.", "gabim");
            } else {
                shporta[i].sasia = sasiaERe;
            }
        }
    }

    // Heqim artikujt qe kane mbetur me sasi 0
    shporta = shporta.filter(function (a) { return a.sasia > 0; });
    ruajShporten(shporta);
}

function hiqNgaShporta(id) {
    const shporta = merrShporten().filter(function (a) { return a.id !== id; });
    ruajShporten(shporta);
}

export function zbraziShporten() {
    ruajShporten([]);
}

// Llogarit shumat e shportes
export function llogaritShporten() {
    const shporta = merrShporten();
    let nentotali = 0;
    let numri = 0;

    for (let i = 0; i < shporta.length; i++) {
        const ora = gjejOren(shporta[i].id);
        nentotali = nentotali + cmimiFinal(ora) * shporta[i].sasia;
        numri = numri + shporta[i].sasia;
    }

    let transporti = CMIMI_TRANSPORTIT;
    if (nentotali >= KUFIRI_TRANSPORTIT || nentotali === 0) {
        transporti = 0;
    }

    return {
        numri: numri,
        nentotali: nentotali,
        transporti: transporti,
        totali: nentotali + transporti,
    };
}


// -----------------------------------------------------
// 3. NJOFTIMI (mesazhi i vogel poshte djathtas)
// -----------------------------------------------------
let kohaENjoftimit;

export function shfaqNjoftimin(teksti, lloji) {
    const njoftimi = document.getElementById("njoftimi");
    if (njoftimi === null) {
        return;
    }

    njoftimi.textContent = teksti;
    njoftimi.className = "njoftimi shfaqur";
    if (lloji === "gabim") {
        njoftimi.classList.add("gabim");
    }

    clearTimeout(kohaENjoftimit);
    kohaENjoftimit = setTimeout(function () {
        njoftimi.classList.remove("shfaqur");
    }, 2500);
}


// -----------------------------------------------------
// 4. PAMJA (DOM): numrat ne header dhe paneli i shportes
// -----------------------------------------------------
export function perditesoNumrat() {
    const numriShportes = document.getElementById("numriShportes");
    const numriFavoriteve = document.getElementById("numriFavoriteve");

    if (numriShportes !== null) {
        numriShportes.textContent = llogaritShporten().numri;
    }
    if (numriFavoriteve !== null) {
        numriFavoriteve.textContent = merrFavoritet().length;
    }
}

function vizatoShporten() {
    const shportaLista = document.getElementById("shportaLista");
    if (shportaLista === null) {
        return;
    }

    const shporta = merrShporten();
    const shumat = llogaritShporten();
    let html = "";

    if (shporta.length === 0) {
        html = "<p class='shporta-bosh'>Shporta eshte bosh.</p>";
    }

    for (let i = 0; i < shporta.length; i++) {
        const ora = gjejOren(shporta[i].id);

        html = html +
            "<div class='artikull'>" +
                "<a href='ora.html?id=" + ora.id + "'><img src='" + ora.foto + "' alt='" + ora.emri + "'></a>" +
                "<div class='artikull-info'>" +
                    "<strong>" + ora.marka + " " + ora.emri + "</strong>" +
                    "<span>" + formatoCmimin(cmimiFinal(ora)) + "</span>" +
                    "<div class='sasia'>" +
                        "<button data-veprimi='minus' data-id='" + ora.id + "'>-</button>" +
                        "<span>" + shporta[i].sasia + "</span>" +
                        "<button data-veprimi='plus' data-id='" + ora.id + "'>+</button>" +
                    "</div>" +
                "</div>" +
                "<button class='hiq' data-veprimi='hiq' data-id='" + ora.id + "'>Hiq</button>" +
            "</div>";
    }

    shportaLista.innerHTML = html;

    document.getElementById("nentotali").textContent = formatoCmimin(shumat.nentotali);
    document.getElementById("transporti").textContent =
        shumat.transporti === 0 ? "Falas" : formatoCmimin(shumat.transporti);
    document.getElementById("totali").textContent = formatoCmimin(shumat.totali);

    // Mesazhi sa mungon per transport falas
    const mungon = KUFIRI_TRANSPORTIT - shumat.nentotali;
    const mesazhiTransportit = document.getElementById("mesazhiTransportit");
    if (shumat.nentotali > 0 && mungon > 0) {
        mesazhiTransportit.textContent = "Edhe " + formatoCmimin(mungon) + " per transport falas.";
    } else if (shumat.nentotali > 0) {
        mesazhiTransportit.textContent = "Transporti eshte falas!";
    } else {
        mesazhiTransportit.textContent = "";
    }
}


// -----------------------------------------------------
// 5. EVENTET QE JANE NE CDO FAQE
// -----------------------------------------------------
function nisFaqen() {
    // Menuja per telefon
    const menuButoni = document.getElementById("menuButoni");
    const menu = document.getElementById("menu");
    if (menuButoni !== null) {
        menuButoni.addEventListener("click", function () {
            menu.classList.toggle("hapur");
        });
        menu.addEventListener("click", function () {
            menu.classList.remove("hapur");
        });
    }

    // Paneli i shportes
    const mbulesa = document.getElementById("mbulesa");
    const butoniShporte = document.getElementById("butoniShporte");
    const mbyllShporten = document.getElementById("mbyllShporten");
    const shportaLista = document.getElementById("shportaLista");
    const butoniPorosise = document.getElementById("butoniPorosise");

    if (mbulesa !== null) {
        butoniShporte.addEventListener("click", function () {
            mbulesa.classList.add("hapur");
        });

        mbyllShporten.addEventListener("click", function () {
            mbulesa.classList.remove("hapur");
        });

        // Klikimi ne sfondin e erret e mbyll panelin
        mbulesa.addEventListener("click", function (event) {
            if (event.target === mbulesa) {
                mbulesa.classList.remove("hapur");
            }
        });

        // Nje event per te gjitha butonat brenda listes (+, -, Hiq)
        shportaLista.addEventListener("click", function (event) {
            const veprimi = event.target.dataset.veprimi;
            const id = Number(event.target.dataset.id);

            if (veprimi === "plus") {
                ndryshoSasine(id, 1);
            }
            if (veprimi === "minus") {
                ndryshoSasine(id, -1);
            }
            if (veprimi === "hiq") {
                hiqNgaShporta(id);
            }
        });

        butoniPorosise.addEventListener("click", function () {
            if (merrShporten().length === 0) {
                shfaqNjoftimin("Shporta eshte bosh.", "gabim");
            } else {
                window.location.href = "porosia.html";
            }
        });
    }

    // Tasti Escape e mbyll shporten
    document.addEventListener("keydown", function (event) {
        if (event.key === "Escape" && mbulesa !== null) {
            mbulesa.classList.remove("hapur");
        }
    });

    // Kur ndryshon shporta ne nje tab tjeter, rifreskojme pamjen
    window.addEventListener("storage", function () {
        perditesoNumrat();
        vizatoShporten();
    });

    // Butoni "kthehu lart" dhe hija e header-it kur leviz faqja
    const butoniLart = document.getElementById("butoniLart");
    const kreu = document.querySelector(".kreu");
    window.addEventListener("scroll", function () {
        if (window.scrollY > 600) {
            butoniLart.classList.add("shfaqur");
        } else {
            butoniLart.classList.remove("shfaqur");
        }
        kreu.classList.toggle("me-hije", window.scrollY > 10);
    });
    butoniLart.addEventListener("click", function () {
        window.scrollTo({ top: 0, behavior: "smooth" });
    });

    perditesoNumrat();
    vizatoShporten();
}

nisFaqen();
