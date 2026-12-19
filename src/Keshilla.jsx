import React from "react";

// Nje keshille per kujdesin e ores (props: numri, titulli, teksti)
export default function Keshilla(props) {
  return (
    <div className="keshilla">
      <span className="keshilla-numri">0{props.numri}</span>
      <h3>{props.titulli}</h3>
      <p>{props.teksti}</p>
    </div>
  );
}
