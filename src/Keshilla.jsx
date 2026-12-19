import React from "react";

export default function Keshilla({ numri, titulli, teksti }) {
  return (
    <div className="keshilla">
      <span className="keshilla-numri">0{numri}</span>
      <h3>{titulli}</h3>
      <p>{teksti}</p>
    </div>
  );
}
