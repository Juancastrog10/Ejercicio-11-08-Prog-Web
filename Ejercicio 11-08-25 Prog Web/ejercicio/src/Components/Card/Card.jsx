// Card.jsx
import React from "react";
import "./Card.css";

export default function Card({ id, concierto, valor, imagen, onSelect, comprado }) {
  const currency = new Intl.NumberFormat("es-CO", {
    style: "currency",
    currency: "COP",
    maximumFractionDigits: 0,
  });

  const handleSelect = () => {
    if (!comprado) onSelect(id);
  };

  const handleKeyDown = (e) => {
    if ((e.key === "Enter" || e.key === " ") && !comprado) {
      e.preventDefault();
      onSelect(id);
    }
  };

  return (
    <div
      className={`card${comprado ? " is-bought" : ""}`}
      tabIndex={0}
      onKeyDown={handleKeyDown}
      aria-label={`${concierto}, precio ${currency.format(valor)}${comprado ? ", ya comprado" : ""}`}
    >
      {/* Badge/Chip de estado */}
      {comprado && <span className="card-chip">Comprado</span>}

      <img
        src={imagen}
        alt={concierto}
        className="card-img"
        loading="lazy"
        decoding="async"
      />

      <h3 title={concierto}>{concierto}</h3>
      <p>Precio: {currency.format(valor)}</p>

      <button
        type="button"
        onClick={handleSelect}
        disabled={comprado}
        aria-pressed={comprado}
      >
        {comprado ? "Comprado" : "Seleccionar"}
      </button>
    </div>
  );
}
