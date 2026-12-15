import React from "react";

export default function OraCard({ ora }) {
  return (
    <article className="karta">
      {ora.eRe ? <span className="etiketa">E re</span> : null}
      <img src={ora.foto} alt={ora.marka + " " + ora.emri} />
      <div className="karta-info">
        <p className="marka">{ora.marka}</p>
        <h3>{ora.emri}</h3>
        <p className="cmimi">€{ora.cmimi.toLocaleString("en-US")}</p>
        <p className="kategoria-ores">Kategoria: {ora.kategoria}</p>
      </div>
    </article>
  );
}
