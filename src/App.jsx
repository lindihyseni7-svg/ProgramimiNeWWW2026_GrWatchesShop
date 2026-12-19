import React, { useState } from "react";
import { oret, keshillat } from "../js/data.js";
import OraCard from "./OraCard.jsx";
import FilterBar from "./FilterBar.jsx";
import Keshilla from "./Keshilla.jsx";

export default function App() {
  // State: kategoria e zgjedhur te "Te rejat"
  const [kategoria, setKategoria] = useState("Te gjitha");

  // Te rejat jane oret e koleksionit qe kane eRe: true
  const oretERe = oret.filter(function (ora) {
    if (kategoria === "Te gjitha") {
      return ora.eRe;
    }
    return ora.eRe && ora.kategoria === kategoria;
  });

  return (
    <div>
      {/* SEKSIONI: TE REJAT */}
      <section className="te-rejat kontejner seksion" id="terejat">
        <div className="seksioni-kreu qender">
          <p className="titull-i-vogel">Te rejat</p>
          <h2>Sapo arriten</h2>
          <p>Oret me te reja te koleksionit. Zgjidh kategorine.</p>
        </div>

        <FilterBar kategoria={kategoria} ndryshoKategorine={setKategoria} />

        <p className="numri-react">{oretERe.length} ora te reja</p>

        <div className="produktet produktet-4">
          {oretERe.map(function (ora) {
            return <OraCard key={ora.id} ora={ora} />;
          })}
        </div>

        <p className="qender">
          <a className="butoni-dyte-erret" href="index.html?te-reja=1#koleksioni">Shiko te rejat ne koleksion →</a>
        </p>
      </section>

      {/* SEKSIONI: KUJDESI PER OREN */}
      <section className="kujdesi kontejner seksion">
        <div className="seksioni-kreu qender">
          <p className="titull-i-vogel">Keshilla</p>
          <h2>Kujdesi per oren</h2>
        </div>

        <div className="keshillat">
          {keshillat.map(function (k) {
            return <Keshilla key={k.id} numri={k.id} titulli={k.titulli} teksti={k.teksti} />;
          })}
        </div>
      </section>
    </div>
  );
}
