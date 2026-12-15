import React from "react";
import { kategorite } from "./data.js";

export default function FilterBar({ kerkimi, onKerkimiChange, kategoria, onKategoriaChange }) {
  return (
    <div className="mjetet">
      <label className="fusha" htmlFor="kerkimiReact">
        Kerko
        <input
          id="kerkimiReact"
          type="text"
          value={kerkimi}
          onChange={(e) => onKerkimiChange(e.target.value)}
          placeholder="p.sh. Rolex"
        />
      </label>

      <div className="kategorite">
        {kategorite.map((kat) => (
          <button
            key={kat}
            className={kategoria === kat ? "aktive" : ""}
            onClick={() => onKategoriaChange(kat)}
          >
            {kat}
          </button>
        ))}
      </div>
    </div>
  );
}
