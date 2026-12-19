import React, { useState } from "react";
import { oret, keshillat } from "./data.js";
import OraCard from "./OraCard.jsx";
import FilterBar from "./FilterBar.jsx";
import Keshilla from "./Keshilla.jsx";

export default function App() {
  const [kerkimi, setKerkimi] = useState("");
  const [kategoria, setKategoria] = useState("Te gjitha");

  // Te rejat jane oret qe kane eRe: true
  const oretERe = oret.filter(function (ora) {
    return ora.eRe;
  });

  // Filtro oret sipas tekstit dhe kategorise
  const oretEFiltruara = oretERe.filter(function (ora) {
    const emri = (ora.marka + " " + ora.emri).toLowerCase();
    const perputhetTeksti = emri.includes(kerkimi.trim().toLowerCase());
    const perputhetKategoria = kategoria === "Te gjitha" || ora.kategoria === kategoria;
    return perputhetTeksti && perputhetKategoria;
  });

  return (
    <div>
      {/* SEKSIONI: TE REJAT */}
      <section className="te-rejat kontejner seksion" id="terejat">
        <div className="seksioni-kreu qender">
          <p className="titull-i-vogel">Te rejat (React)</p>
          <h2>Sapo arriten</h2>
          <p>Kerko oren ose zgjidh kategorine.</p>
        </div>

        <FilterBar
          kerkimi={kerkimi}
          onKerkimiChange={setKerkimi}
          kategoria={kategoria}
          onKategoriaChange={setKategoria}
        />

        <p className="numri-react">Numri i rezultateve: {oretEFiltruara.length}</p>

        {oretEFiltruara.length > 0 ? (
          <div className="produktet produktet-4">
            {oretEFiltruara.map((ora) => (
              <OraCard key={ora.id} ora={ora} />
            ))}
          </div>
        ) : (
          <p className="bosh-react">Nuk u gjet asnje ore.</p>
        )}
      </section>

      {/* SEKSIONI: KUJDESI PER OREN */}
      <section className="kujdesi kontejner seksion">
        <div className="seksioni-kreu qender">
          <p className="titull-i-vogel">Keshilla (React)</p>
          <h2>Kujdesi per oren</h2>
        </div>

        <div className="keshillat">
          {keshillat.map((k) => (
            <Keshilla key={k.id} numri={k.id} titulli={k.titulli} teksti={k.teksti} />
          ))}
        </div>
      </section>
    </div>
  );
}
