// =====================================================
// FAQJA E POROSISE (JavaScript me DOM)
// Shfaq permbledhjen e shportes, kontrollon formen
// dhe e ruan porosine ne localStorage.
// =====================================================
import { gjejOren, cmimiFinal, formatoCmimin } from "../src/data.js";
import { merrShporten, llogaritShporten, zbraziShporten, shfaqNjoftimin } from "./shporta.js";

const porosiaBosh = document.getElementById("porosiaBosh");
const porosiaGrid = document.getElementById("porosiaGrid");
const listaPorosise = document.getElementById("listaPorosise");
const forma = document.getElementById("formaPorosise");
const konfirmimi = document.getElementById("konfirmimi");

const kodiKuponit = document.getElementById("kodiKuponit");
const mesazhiKuponit = document.getElementById("mesazhiKuponit");

let zbritjaKuponit = 0;   // ne perqindje


// =====================================================
// 1. PERMBLEDHJA E POROSISE
// =====================================================
function llogaritTotalin() {
    const shumat = llogaritShporten();
    const zbritja = Math.round((shumat.nentotali * zbritjaKuponit) / 100);
    return {
        nentotali: shumat.nentotali,
        zbritja: zbritja,
        transporti: shumat.transporti,
        totali: shumat.nentotali - zbritja + shumat.transporti,
    };
}

function shfaqPermbledhjen() {
    const shporta = merrShporten();

    if (shporta.length === 0) {
        porosiaBosh.style.display = "block";
        porosiaGrid.style.display = "none";
        return;
    }

    porosiaBosh.style.display = "none";
    porosiaGrid.style.display = "grid";

    let html = "";
    for (let i = 0; i < shporta.length; i++) {
        const ora = gjejOren(shporta[i].id);
        html = html +
            "<div class='rreshti-porosise'>" +
                "<img src='" + ora.foto + "' alt='" + ora.emri + "'>" +
                "<div><strong>" + ora.marka + " " + ora.emri + "</strong>" +
                "<span>" + shporta[i].sasia + " x " + formatoCmimin(cmimiFinal(ora)) + "</span></div>" +
                "<b>" + formatoCmimin(cmimiFinal(ora) * shporta[i].sasia) + "</b>" +
            "</div>";
    }
    listaPorosise.innerHTML = html;

    const totali = llogaritTotalin();
    document.getElementById("pNentotali").textContent = formatoCmimin(totali.nentotali);
    document.getElementById("pZbritja").textContent = "-" + formatoCmimin(totali.zbritja);
    document.getElementById("pTransporti").textContent =
        totali.transporti === 0 ? "Falas" : formatoCmimin(totali.transporti);
    document.getElementById("pTotali").textContent = formatoCmimin(totali.totali);
}


// =====================================================
// 2. KUPONI
// =====================================================
document.getElementById("butoniKuponit").addEventListener("click", function () {
    const kodi = kodiKuponit.value.trim().toUpperCase();

    if (kodi === "STUDENT10") {
        zbritjaKuponit = 10;
        mesazhiKuponit.textContent = "Kuponi u aplikua: -10%";
        mesazhiKuponit.className = "mesazhi-kuponit sukses";
    } else {
        zbritjaKuponit = 0;
        mesazhiKuponit.textContent = "Ky kod nuk eshte valid.";
        mesazhiKuponit.className = "mesazhi-kuponit gabim";
    }

    shfaqPermbledhjen();
});


// =====================================================
// 3. KONTROLLI I FORMES
// =====================================================

// Shfaq ose fshin gabimin poshte nje fushe
function vendosGabimin(idFusha, idGabimi, mesazhi) {
    document.getElementById(idGabimi).textContent = mesazhi;
    if (mesazhi === "") {
        document.getElementById(idFusha).classList.remove("gabim");
        return true;
    }
    document.getElementById(idFusha).classList.add("gabim");
    return false;
}

function kontrolloFormen() {
    const emri = document.getElementById("emri").value.trim();
    const telefoni = document.getElementById("telefoni").value.trim();
    const email = document.getElementById("email").value.trim();
    const qyteti = document.getElementById("qyteti").value;
    const adresa = document.getElementById("adresa").value.trim();

    // Telefoni: lejohen vetem shifra, hapesira, + dhe -, dhe duhen te pakten 8 shifra
    let shifrat = 0;
    let telefoniOk = true;
    for (let i = 0; i < telefoni.length; i++) {
        const shkronja = telefoni[i];
        if (shkronja >= "0" && shkronja <= "9") {
            shifrat++;
        } else if (shkronja !== " " && shkronja !== "+" && shkronja !== "-") {
            telefoniOk = false;
        }
    }
    if (shifrat < 8) {
        telefoniOk = false;
    }

    // Email: duhet te kete @ dhe nje pike pas @, pa hapesira
    const pozitaEt = email.indexOf("@");
    const emailOk = pozitaEt > 0 && email.indexOf(".", pozitaEt) > pozitaEt + 1 &&
        !email.endsWith(".") && !email.includes(" ");

    let gjithckaOk = true;

    if (!vendosGabimin("emri", "gabimiEmri", emri.length < 3 ? "Shkruaj emrin dhe mbiemrin." : "")) gjithckaOk = false;
    if (!vendosGabimin("telefoni", "gabimiTelefoni", telefoniOk ? "" : "Shkruaj nje numer telefoni valid.")) gjithckaOk = false;
    if (!vendosGabimin("email", "gabimiEmail", emailOk ? "" : "Shkruaj nje email valid.")) gjithckaOk = false;
    if (!vendosGabimin("qyteti", "gabimiQyteti", qyteti === "" ? "Zgjidh qytetin." : "")) gjithckaOk = false;
    if (!vendosGabimin("adresa", "gabimiAdresa", adresa.length < 5 ? "Shkruaj adresen e plote." : "")) gjithckaOk = false;

    return gjithckaOk;
}

// Krijon numer porosie si WS-261218-4821
function krijoNumrinEPorosise() {
    const data = new Date();
    const viti = String(data.getFullYear()).slice(2);
    let muaji = String(data.getMonth() + 1);
    let dita = String(data.getDate());
    if (muaji.length === 1) muaji = "0" + muaji;   // 7 -> "07"
    if (dita.length === 1) dita = "0" + dita;
    const rastesor = Math.floor(1000 + Math.random() * 9000);
    return "WS-" + viti + muaji + dita + "-" + rastesor;
}

forma.addEventListener("submit", function (event) {
    event.preventDefault();

    if (!kontrolloFormen()) {
        shfaqNjoftimin("Kontrollo fushat me te kuqe.", "gabim");
        return;
    }

    const totali = llogaritTotalin();
    const porosia = {
        numri: krijoNumrinEPorosise(),
        data: new Date().toLocaleDateString("sq-AL"),
        emri: document.getElementById("emri").value.trim(),
        qyteti: document.getElementById("qyteti").value,
        pagesa: document.querySelector("input[name='pagesa']:checked").value,
        artikujt: merrShporten(),
        totali: totali.totali,
    };

    // Ruajme porosine ne listen e porosive
    const porosite = JSON.parse(localStorage.getItem("porosite") || "[]");
    porosite.unshift(porosia);
    localStorage.setItem("porosite", JSON.stringify(porosite));

    zbraziShporten();

    // Fshehim formen dhe shfaqim konfirmimin
    porosiaGrid.style.display = "none";
    konfirmimi.style.display = "block";
    document.getElementById("numriPorosise").textContent = porosia.numri;
    document.getElementById("tekstiKonfirmimit").textContent =
        porosia.emri + ", porosia prej " + formatoCmimin(porosia.totali) +
        " do te dergohet ne " + porosia.qyteti + " per 1 deri ne 3 dite pune.";
    window.scrollTo(0, 0);

    shfaqPorosite();
});


// =====================================================
// 4. POROSITE E MIA
// =====================================================
function shfaqPorosite() {
    const porosite = JSON.parse(localStorage.getItem("porosite") || "[]");
    const vendi = document.getElementById("porositeEMia");

    if (porosite.length === 0) {
        vendi.innerHTML = "";
        return;
    }

    let html = "<h2>Porosite e mia</h2><table><tr><th>Numri</th><th>Data</th><th>Artikuj</th><th>Totali</th><th>Statusi</th></tr>";
    for (let i = 0; i < porosite.length; i++) {
        let artikuj = 0;
        for (let j = 0; j < porosite[i].artikujt.length; j++) {
            artikuj = artikuj + porosite[i].artikujt[j].sasia;
        }
        html = html + "<tr><td>" + porosite[i].numri + "</td><td>" + porosite[i].data + "</td><td>" + artikuj +
            "</td><td>" + formatoCmimin(porosite[i].totali) + "</td><td><span class='statusi'>Ne pritje</span></td></tr>";
    }
    html = html + "</table>";
    vendi.innerHTML = html;
}

// Kur shporta ndryshohet nga paneli anesor, rifreskojme permbledhjen
document.getElementById("shportaLista").addEventListener("click", function () {
    setTimeout(shfaqPermbledhjen, 0);
});

shfaqPermbledhjen();
shfaqPorosite();
