import React from "react";

export default function Keshilla({ titulli, teksti }) {
  return (
    <div className="keshilla">
      <h3>{titulli}</h3>
      <p>{teksti}</p>
    </div>
  );
}
