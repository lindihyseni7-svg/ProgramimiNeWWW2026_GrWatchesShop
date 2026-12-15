// =====================================================
// 1. ELEMENTET QE I MARRIM NGA HTML
// =====================================================
const menuButoni = document.getElementById("menuButoni");
const menu = document.getElementById("menu");

const kerkimi = document.getElementById("kerkimi");
const zgjedhjaMarkes = document.getElementById("zgjedhjaMarkes");
const tekstiRezultatit = document.getElementById("tekstiRezultatit");
const mesazhiBosh = document.getElementById("mesazhiBosh");

const kartat = document.querySelectorAll(".karta");
const butonatShto = document.querySelectorAll(".butoni-shto");
const butonatFavorit = document.querySelectorAll(".favorit");
const numriFavoriteve = document.getElementById("numriFavoriteve");

const butoniShporte = document.getElementById("butoniShporte");
const numriShportes = document.getElementById("numriShportes");
const mbulesa = document.getElementById("mbulesa");
const mbyllShporten = document.getElementById("mbyllShporten");
const shportaLista = document.getElementById("shportaLista");
const totali = document.getElementById("totali");
const butoniPorosise = document.getElementById("butoniPorosise");

const njoftimi = document.getElementById("njoftimi");

const formaKontaktit = document.getElementById("formaKontaktit");
const emriInput = document.getElementById("emriInput");
const pergjigja = document.getElementById("pergjigja");


// =====================================================
// 2. VARIABLAT
// =====================================================
let shporta = [];        // lista e produkteve ne shporte
let favoritet = 0;       // sa produkte jane te preferuara
let kohaENjoftimit;      // per ta fshehur njoftimin pas disa sekondash


// =====================================================
// 3. FUNKSIONET NDIHMESE
// =====================================================

// Kthen numrin ne format cmimi: 8500 -> €8,500
function formatoCmimin(numri) {
    return "€" + numri.toLocaleString("en-US");
}

// Shfaq njoftimin e gjelber per 2 sekonda
function shfaqNjoftimin(teksti) {
    njoftimi.textContent = teksti;
    njoftimi.classList.add("shfaqur");

    clearTimeout(kohaENjoftimit);
    kohaENjoftimit = setTimeout(function () {
        njoftimi.classList.remove("shfaqur");
    }, 2000);
}

// Vizaton shporten ne ekran sipas listes "shporta"
function shfaqShporten() {
    let html = "";
    let shuma = 0;
    let numriArtikujve = 0;

    if (shporta.length === 0) {
        html = "<p class='shporta-bosh'>Shporta eshte bosh.</p>";
    }

    for (let i = 0; i < shporta.length; i++) {
        const artikulli = shporta[i];
        shuma = shuma + artikulli.cmimi * artikulli.sasia;
        numriArtikujve = numriArtikujve + artikulli.sasia;

        html = html +
            "<div class='artikull'>" +
                "<img src='" + artikulli.foto + "' alt='" + artikulli.emri + "'>" +
                "<div class='artikull-info'>" +
                    "<strong>" + artikulli.emri + "</strong>" +
                    "<span>" + formatoCmimin(artikulli.cmimi) + "</span>" +
                    "<div class='sasia'>" +
                        "<button data-veprimi='minus' data-vendi='" + i + "'>-</button>" +
                        "<span>" + artikulli.sasia + "</span>" +
                        "<button data-veprimi='plus' data-vendi='" + i + "'>+</button>" +
                    "</div>" +
                "</div>" +
                "<button class='hiq' data-veprimi='hiq' data-vendi='" + i + "'>Hiq</button>" +
            "</div>";
    }

    shportaLista.innerHTML = html;
    totali.textContent = formatoCmimin(shuma);
    numriShportes.textContent = numriArtikujve;
}


// =====================================================
// 4. MENUJA PER TELEFON
// =====================================================
menuButoni.addEventListener("click", function () {
    menu.classList.toggle("hapur");
});

// Kur klikojme nje link, menuja mbyllet
menu.addEventListener("click", function () {
    menu.classList.remove("hapur");
});


// =====================================================
// 5. SHTIMI NE SHPORTE
// =====================================================
for (let i = 0; i < butonatShto.length; i++) {
    butonatShto[i].addEventListener("click", function () {
        // Gjejme kartën ku ndodhet ky buton
        const karta = butonatShto[i].closest(".karta");

        // Marrim te dhenat e oresë nga karta
        const emri = karta.dataset.marka + " " + karta.querySelector("h3").textContent;
        const cmimi = Number(karta.dataset.cmimi);
        const foto = karta.querySelector("img").getAttribute("src");

        // Nese ora ekziston ne shporte, rrisim vetem sasine
        let gjetur = false;
        for (let j = 0; j < shporta.length; j++) {
            if (shporta[j].emri === emri) {
                shporta[j].sasia = shporta[j].sasia + 1;
                gjetur = true;
            }
        }

        // Perndryshe e shtojme si produkt te ri
        if (gjetur === false) {
            shporta.push({ emri: emri, cmimi: cmimi, foto: foto, sasia: 1 });
        }

        shfaqShporten();
        shfaqNjoftimin(emri + " u shtua ne shporte.");
    });
}


// =====================================================
// 6. PANELI I SHPORTES (hapje, mbyllje, +, -, hiq)
// =====================================================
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
    const vendi = Number(event.target.dataset.vendi);

    if (veprimi === "plus") {
        shporta[vendi].sasia = shporta[vendi].sasia + 1;
    }

    if (veprimi === "minus") {
        shporta[vendi].sasia = shporta[vendi].sasia - 1;
        if (shporta[vendi].sasia === 0) {
            shporta.splice(vendi, 1);
        }
    }

    if (veprimi === "hiq") {
        shporta.splice(vendi, 1);
    }

    shfaqShporten();
});

butoniPorosise.addEventListener("click", function () {
    if (shporta.length === 0) {
        shfaqNjoftimin("Shporta eshte bosh.");
    } else {
        alert("Faleminderit per porosine!");
        shporta = [];
        shfaqShporten();
        mbulesa.classList.remove("hapur");
    }
});


// =====================================================
// 7. FAVORITET (zemra)
// =====================================================
for (let i = 0; i < butonatFavorit.length; i++) {
    butonatFavorit[i].addEventListener("click", function () {
        butonatFavorit[i].classList.toggle("aktiv");

        if (butonatFavorit[i].classList.contains("aktiv")) {
            butonatFavorit[i].textContent = "♥";
            favoritet = favoritet + 1;
        } else {
            butonatFavorit[i].textContent = "♡";
            favoritet = favoritet - 1;
        }

        numriFavoriteve.textContent = favoritet;
    });
}


// =====================================================
// 8. KERKIMI DHE FILTRIMI SIPAS MARKES
// =====================================================
function filtroOret() {
    const teksti = kerkimi.value.toLowerCase();
    const marka = zgjedhjaMarkes.value;
    let tePamura = 0;

    for (let i = 0; i < kartat.length; i++) {
        const emriIPlote = kartat[i].dataset.marka + " " + kartat[i].querySelector("h3").textContent;

        const perputhetKerkimi = emriIPlote.toLowerCase().includes(teksti);
        const perputhetMarka = (marka === "" || kartat[i].dataset.marka === marka);

        if (perputhetKerkimi && perputhetMarka) {
            kartat[i].style.display = "block";
            tePamura = tePamura + 1;
        } else {
            kartat[i].style.display = "none";
        }
    }

    tekstiRezultatit.textContent = tePamura + " produkte u gjeten";

    if (tePamura === 0) {
        mesazhiBosh.style.display = "block";
    } else {
        mesazhiBosh.style.display = "none";
    }
}

kerkimi.addEventListener("input", filtroOret);
zgjedhjaMarkes.addEventListener("change", filtroOret);


// =====================================================
// 9. FORMA E KONTAKTIT
// =====================================================
formaKontaktit.addEventListener("submit", function (event) {
    event.preventDefault();   // nuk lejon faqen te rifreskohet

    pergjigja.textContent = "Faleminderit " + emriInput.value + ". Mesazhi u pranua!";
    formaKontaktit.reset();
});


// Shfaq shporten bosh sapo hapet faqja
shfaqShporten();