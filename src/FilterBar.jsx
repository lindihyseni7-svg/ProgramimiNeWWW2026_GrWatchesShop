import React from "react";
import { kategorite } from "../js/data.js";

// Butonat e kategorive. Kategoria e zgjedhur vjen nga App (props).
export default function FilterBar(props) {
  return (
    <div className="kategorite">
      {kategorite.map(function (kat) {
        let klasa = "";
        if (props.kategoria === kat) {
          klasa = "aktive";
        }
        return (
          <button key={kat} className={klasa} onClick={function () { props.ndryshoKategorine(kat); }}>
            {kat}
          </button>
        );
      })}
    </div>
  );
}
