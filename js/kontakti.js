// =====================================================
// FAQJA E KONTAKTIT (JavaScript me DOM)
// Kontrollon formen dhe shfaq nje permbledhje (demonstrim, asgje nuk dergohet).
// =====================================================
import { kontrolloFushen } from "./logic.js";
import "./shporta.js";   // numri i shportes dhe menuja per telefon

document.getElementById("formaKontaktit").addEventListener("submit", function (event) {
    event.preventDefault();   // faqja nuk rifreskohet

    const emri = document.getElementById("emri").value.trim();
    const email = document.getElementById("email").value.trim();
    const tema = document.getElementById("tema").value;
    const mesazhi = document.getElementById("mesazhi").value.trim();
    const pergjigja = document.getElementById("pergjigja");
    pergjigja.textContent = "";

    // HTML kontrollon fushat bosh dhe email-in; ketu kontrollojme gjatesine pas trim()
    const ok1 = kontrolloFushen("emri", emri.length >= 3, "Emri duhet te kete te pakten 3 karaktere.");
    const ok2 = kontrolloFushen("mesazhi", mesazhi.length >= 10, "Mesazhi duhet te kete te pakten 10 karaktere.");
    if (!ok1 || !ok2) {
        return;
    }

    pergjigja.textContent = "Faleminderit, " + emri + "! Tema: " + tema + ". Email: " + email +
        ". Ky eshte demonstrim: mesazhi nuk u dergua dhe nuk u ruajt askund.";
    event.target.reset();
    numeruesi.textContent = "0 karaktere (minimumi 10)";
});

// Numeruesi i karaktereve perditesohet gjate shkrimit
const fushaMesazhit = document.getElementById("mesazhi");
const numeruesi = document.getElementById("numeruesi");

fushaMesazhit.addEventListener("input", function () {
    const gjatesia = fushaMesazhit.value.trim().length;
    numeruesi.textContent = gjatesia + " karaktere (minimumi 10)";
    if (gjatesia >= 10) {
        numeruesi.style.color = "#2e7d4f";
    } else {
        numeruesi.style.color = "#4f535a";
    }
});
