// =====================================================
// FAQJA E SHPORTES DHE POROSISE (JavaScript me DOM)
// 1. Shfaq oret ne shporte (me +, - dhe Hiq)
// 2. Kontrollon formen dhe konfirmon porosine
// =====================================================
import { gjejOren, cmimiFinal, formatoCmimin } from "./logic.js";
import { merrShporten, ruajShporten, llogaritShporten } from "./shporta.js";

const listaShportes = document.getElementById("listaShportes");


// 1. SHPORTA
function shfaqShporten() {
    const shporta = merrShporten();

    // Kur shporta eshte bosh shfaqim vetem mesazhin
    if (shporta.length === 0) {
        document.getElementById("porosiaBosh").style.display = "block";
        document.getElementById("porosiaGrid").style.display = "none";
        return;
    }

    let html = "";
    for (let i = 0; i < shporta.length; i++) {
        const ora = gjejOren(shporta[i].id);
        html = html +
            "<div class='rreshti-porosise'>" +
                "<img src='" + ora.foto + "' alt='" + ora.emri + "'>" +
                "<div>" +
                    "<strong>" + ora.marka + " " + ora.emri + "</strong>" +
                    "<span>" + formatoCmimin(cmimiFinal(ora)) + "</span>" +
                    "<div class='sasia'>" +
                        "<button data-veprimi='minus' data-id='" + ora.id + "'>-</button>" +
                        "<b>" + shporta[i].sasia + "</b>" +
                        "<button data-veprimi='plus' data-id='" + ora.id + "'>+</button>" +
                        "<button class='hiq' data-veprimi='hiq' data-id='" + ora.id + "'>Hiq</button>" +
                    "</div>" +
                "</div>" +
            "</div>";
    }
    listaShportes.innerHTML = html;

    const shumat = llogaritShporten();
    document.getElementById("nentotali").textContent = formatoCmimin(shumat.nentotali);
    document.getElementById("totali").textContent = formatoCmimin(shumat.totali);
    if (shumat.transporti === 0) {
        document.getElementById("transporti").textContent = "Falas";
    } else {
        document.getElementById("transporti").textContent = formatoCmimin(shumat.transporti);
    }
}

// Nje event per te gjitha butonat e shportes (+, -, Hiq)
listaShportes.addEventListener("click", function (event) {
    const veprimi = event.target.dataset.veprimi;
    const id = Number(event.target.dataset.id);
    const shporta = merrShporten();
    const eRe = [];   // shporta pas ndryshimit

    for (let i = 0; i < shporta.length; i++) {
        const artikulli = shporta[i];
        if (artikulli.id === id) {
            if (veprimi === "plus" && artikulli.sasia < gjejOren(id).stoku) {
                artikulli.sasia = artikulli.sasia + 1;
            }
            if (veprimi === "minus") {
                artikulli.sasia = artikulli.sasia - 1;
            }
            if (veprimi === "hiq") {
                artikulli.sasia = 0;
            }
        }
        // Ruajme vetem oret qe kane sasi me te madhe se 0
        if (artikulli.sasia > 0) {
            eRe.push(artikulli);
        }
    }

    ruajShporten(eRe);
    shfaqShporten();
});


// 2. FORMA E POROSISE
// Shfaq gabimin poshte fushes; kthen true nese fusha eshte ne rregull
function kontrolloFushen(idFusha, eshteMire, mesazhi) {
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

document.getElementById("formaPorosise").addEventListener("submit", function (event) {
    event.preventDefault();   // faqja nuk rifreskohet

    const emri = document.getElementById("emri").value.trim();
    const telefoni = document.getElementById("telefoni").value.trim();
    const email = document.getElementById("email").value.trim();
    const qyteti = document.getElementById("qyteti").value;
    const adresa = document.getElementById("adresa").value.trim();

    // Kontrollojme te gjitha fushat (qe te shfaqen te gjitha gabimet njeheresh)
    const ok1 = kontrolloFushen("emri", emri.length >= 3, "Shkruaj emrin dhe mbiemrin.");
    const ok2 = kontrolloFushen("telefoni", telefoni.length >= 8, "Shkruaj nje numer telefoni valid.");
    const ok3 = kontrolloFushen("email", email.includes("@") && email.includes("."), "Shkruaj nje email valid.");
    const ok4 = kontrolloFushen("qyteti", qyteti !== "", "Zgjidh qytetin.");
    const ok5 = kontrolloFushen("adresa", adresa.length >= 5, "Shkruaj adresen e plote.");

    if (!ok1 || !ok2 || !ok3 || !ok4 || !ok5) {
        return;
    }

    // Porosia u pranua: shfaqim konfirmimin dhe zbrazim shporten
    const totali = llogaritShporten().totali;
    document.getElementById("numriPorosise").textContent = "WS-" + Math.floor(10000 + Math.random() * 90000);
    document.getElementById("tekstiKonfirmimit").textContent =
        emri + ", porosia prej " + formatoCmimin(totali) + " do te dergohet ne " + qyteti + " per 1 deri ne 3 dite pune.";

    ruajShporten([]);
    document.getElementById("porosiaGrid").style.display = "none";
    document.getElementById("konfirmimi").style.display = "block";
    window.scrollTo(0, 0);
});


shfaqShporten();
