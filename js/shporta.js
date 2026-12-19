// =====================================================
// SHPORTA (perdoret ne te gjitha faqet)
// Shporta ruhet ne localStorage si liste: [{ id: 3, sasia: 2 }]
// keshtu nuk humbet kur rifreskohet faqja.
// =====================================================
import { gjejOren, cmimiFinal } from "./logic.js";


// Lexon shporten nga localStorage
export function merrShporten() {
    const teDhenat = localStorage.getItem("shporta");
    if (teDhenat === null) {
        return [];
    }
    return JSON.parse(teDhenat);
}

// Ruan shporten dhe perditeson numrin ne header
export function ruajShporten(shporta) {
    localStorage.setItem("shporta", JSON.stringify(shporta));
    perditesoNumrin();
}

// Shton nje ore ne shporte (jo me shume se sa ka ne stok)
export function shtoNeShporte(id) {
    const ora = gjejOren(id);
    const shporta = merrShporten();

    // A eshte kjo ore tashme ne shporte?
    let artikulli = null;
    for (let i = 0; i < shporta.length; i++) {
        if (shporta[i].id === id) {
            artikulli = shporta[i];
        }
    }

    if (artikulli === null) {
        shporta.push({ id: id, sasia: 1 });
        shfaqNjoftimin(ora.marka + " " + ora.emri + " u shtua ne shporte.");
    } else if (artikulli.sasia < ora.stoku) {
        artikulli.sasia = artikulli.sasia + 1;
        shfaqNjoftimin(ora.marka + " " + ora.emri + " u shtua ne shporte.");
    } else {
        shfaqNjoftimin("Kemi vetem " + ora.stoku + " cope nga kjo ore.");
    }

    ruajShporten(shporta);
}

// Llogarit nentotalin, transportin dhe totalin
export function llogaritShporten() {
    const shporta = merrShporten();
    let nentotali = 0;
    let numri = 0;

    for (let i = 0; i < shporta.length; i++) {
        const ora = gjejOren(shporta[i].id);
        nentotali = nentotali + cmimiFinal(ora) * shporta[i].sasia;
        numri = numri + shporta[i].sasia;
    }

    // Transporti: falas mbi €300 (ose kur shporta eshte bosh), perndryshe €5
    let transporti = 5;
    if (nentotali >= 300 || nentotali === 0) {
        transporti = 0;
    }

    return { numri: numri, nentotali: nentotali, transporti: transporti, totali: nentotali + transporti };
}

// Numri i oreve ne butonin "Shporta" lart djathtas
export function perditesoNumrin() {
    document.getElementById("numriShportes").textContent = llogaritShporten().numri;
}

// Mesazh i vogel poshte djathtas qe zhduket pas 2.5 sekondave
export function shfaqNjoftimin(teksti) {
    const njoftimi = document.getElementById("njoftimi");
    njoftimi.textContent = teksti;
    njoftimi.classList.add("shfaqur");

    setTimeout(function () {
        njoftimi.classList.remove("shfaqur");
    }, 2500);
}


// Kur hapet cdo faqe: numri i shportes dhe menuja per telefon
perditesoNumrin();

document.getElementById("menuButoni").addEventListener("click", function () {
    document.getElementById("menu").classList.toggle("hapur");
});
