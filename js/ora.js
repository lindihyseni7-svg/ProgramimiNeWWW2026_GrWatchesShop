// =====================================================
// FAQJA E NJE ORE (JavaScript me DOM)
// Lexojme ?id= nga adresa (p.sh. ora.html?id=5), gjejme oren
// dhe mbushim elementet qe jane gati ne ora.html.
// =====================================================
import { oret } from "./data.js";
import { gjejOren, cmimiFinal, formatoCmimin, yjet, krijoKarten } from "./logic.js";
import { shtoNeShporte } from "./shporta.js";

const parametrat = new URLSearchParams(window.location.search);
const ora = gjejOren(parametrat.get("id"));


// 1. Informatat e ores
function shfaqOren() {
    document.title = ora.marka + " " + ora.emri + " | Watches Shop";
    document.getElementById("lidhjaKategorise").textContent = ora.kategoria;
    document.getElementById("lidhjaKategorise").href = "index.html?kategoria=" + ora.kategoria + "#koleksioni";
    document.getElementById("emriNavigimi").textContent = ora.emri;

    document.getElementById("oraMarka").textContent = ora.marka;
    document.getElementById("oraEmri").textContent = ora.emri;
    document.getElementById("oraYjet").textContent = yjet(ora.vleresimi) + " " + ora.vleresimi + " / 5";
    document.getElementById("oraPershkrimi").textContent = ora.pershkrimi;
    document.getElementById("oraMekanizmi").textContent = ora.mekanizmi;
    document.getElementById("oraDiametri").textContent = ora.diametri + " mm";
    document.getElementById("oraUji").textContent = ora.uji + " m";
    document.getElementById("oraGjinia").textContent = ora.gjinia;

    // Cmimi (me cmimin e vjeter kur ka zbritje)
    let cmimi = formatoCmimin(cmimiFinal(ora));
    if (ora.zbritja > 0) {
        cmimi = cmimi + " <s>" + formatoCmimin(ora.cmimi) + "</s>";
    }
    document.getElementById("oraCmimi").innerHTML = cmimi;

    // Stoku
    const stoku = document.getElementById("oraStoku");
    if (ora.stoku === 0) {
        stoku.textContent = "● Nuk ka ne stok";
        stoku.className = "stoku pa-stok";
        document.getElementById("butoniShto").style.display = "none";
        document.getElementById("lidhjaPaStok").style.display = "inline-block";
    } else {
        stoku.textContent = "● Ne stok (" + ora.stoku + " cope)";
        stoku.className = "stoku ne-stok";
    }

    // Tabela e specifikimeve
    document.getElementById("tabelaSpec").innerHTML =
        "<tr><th>Marka</th><td>" + ora.marka + "</td></tr>" +
        "<tr><th>Modeli</th><td>" + ora.emri + "</td></tr>" +
        "<tr><th>Kategoria</th><td>" + ora.kategoria + "</td></tr>" +
        "<tr><th>Mekanizmi</th><td>" + ora.mekanizmi + "</td></tr>" +
        "<tr><th>Materiali</th><td>" + ora.materiali + "</td></tr>" +
        "<tr><th>Diametri</th><td>" + ora.diametri + " mm</td></tr>" +
        "<tr><th>Rezistenca ne uje</th><td>" + ora.uji + " m</td></tr>";
}


// 2. Galeria: klikimi te nje foto e vogel e vendos ate si foto te madhe
function shfaqGalerine() {
    const fotoKryesore = document.getElementById("fotoKryesore");
    const vendi = document.getElementById("fotoTeVogla");
    fotoKryesore.src = ora.foto;
    fotoKryesore.alt = ora.marka + " " + ora.emri;

    for (let i = 0; i < ora.galeria.length; i++) {
        // Butoni e ben foton te arritshme me Tab dhe Enter
        const butoni = document.createElement("button");
        butoni.type = "button";
        butoni.className = "foto-vogel";
        butoni.setAttribute("aria-label", "Shfaq foton " + (i + 1) + " te " + ora.marka + " " + ora.emri);

        const foto = document.createElement("img");
        foto.src = ora.galeria[i];
        foto.alt = "";
        butoni.appendChild(foto);

        butoni.addEventListener("click", function () {
            fotoKryesore.src = ora.galeria[i];
            fotoKryesore.alt = ora.marka + " " + ora.emri + " - foto " + (i + 1);
        });
        vendi.appendChild(butoni);
    }
}


// 3. Oret e ngjashme: deri ne 4 ora te se njejtes kategori
function shfaqTeNgjashmet() {
    const vendi = document.getElementById("teNgjashme");
    let sa = 0;
    for (let i = 0; i < oret.length && sa < 4; i++) {
        if (oret[i].id !== ora.id && oret[i].kategoria === ora.kategoria) {
            vendi.appendChild(krijoKarten(oret[i]));
            sa++;
        }
    }
}


// 4. Eventet dhe fillimi
if (ora === undefined) {
    document.getElementById("faqja-ores").style.display = "none";
    document.getElementById("nukUGjet").style.display = "block";
} else {
    shfaqOren();
    shfaqGalerine();
    shfaqTeNgjashmet();

    document.getElementById("butoniShto").addEventListener("click", function () {
        shtoNeShporte(ora.id);
    });

    // Butonat "+ Shporte" te oret e ngjashme
    document.getElementById("teNgjashme").addEventListener("click", function (event) {
        if (event.target.classList.contains("butoni-shto")) {
            shtoNeShporte(Number(event.target.dataset.id));
        }
    });
}
