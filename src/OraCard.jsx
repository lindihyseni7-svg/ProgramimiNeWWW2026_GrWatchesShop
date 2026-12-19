import React from "react";
import { cmimiFinal, formatoCmimin, yjet, fotoRezerve } from "./data.js";
import { shtoNeShporte } from "../js/shporta.js";

// Karta e nje ore. Klikimi te foto ose te emri te con te faqja e detajeve.
export default function OraCard({ ora }) {
  const lidhja = "ora.html?id=" + ora.id;

  return (
    <article className="karta">
      <div className="etiketat">
        {ora.eRe ? <span className="etiketa">E re</span> : null}
        {ora.zbritja > 0 ? <span className="etiketa etiketa-zbritje">-{ora.zbritja}%</span> : null}
      </div>

      <a className="karta-foto" href={lidhja}>
        <img src={ora.foto} alt={ora.marka + " " + ora.emri} loading="lazy" onError={(e) => (e.target.src = fotoRezerve)} />
        <img className="foto-dyte" src={ora.galeria[1]} alt="" loading="lazy" onError={(e) => (e.target.src = fotoRezerve)} />
        <span className="shiko-detajet">Shiko detajet</span>
      </a>

      <div className="karta-info">
        <p className="marka">{ora.marka}</p>
        <h3>
          <a href={lidhja}>{ora.emri}</a>
        </h3>
        <p className="yjet">
          {yjet(ora.vleresimi)} <span>{ora.vleresimi}</span>
        </p>
        <div className="karta-fund">
          <p className="cmimi">
            {formatoCmimin(cmimiFinal(ora))}{" "}
            {ora.zbritja > 0 ? <s>{formatoCmimin(ora.cmimi)}</s> : null}
          </p>
          {ora.stoku > 0 ? (
            <button className="butoni-shto" onClick={() => shtoNeShporte(ora.id, 1)}>
              + Shporte
            </button>
          ) : (
            <button className="butoni-shto" disabled>
              Pa stok
            </button>
          )}
        </div>
      </div>
    </article>
  );
}
