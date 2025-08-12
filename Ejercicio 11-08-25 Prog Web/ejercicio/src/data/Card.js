import React, { useState, useMemo } from "react";
import Card from "../Components/Card/Card.jsx";
import "./App.css";

// Arreglo de conciertos con imágenes
const CONCIERTOS = [
  {
    id: 1,
    concierto: "Bad Bunny – Residencia: No Me Quiero Ir de Aquí",
    valor: 230000,
    imagen: "https://www.semana.com/resizer/v2/HU4UHPZ37VAXDBKXRP4PGPPBBI.jpg?auth=b74819bd47955efd2b3cdaa034b23f5201d562a0710eae92eab05b1750885319&smart=true&quality=75&width=1280&height=720",
  },
  {
    id: 2,
    concierto: "Rauw Alejandro – Cosa Nuestra World Tour",
    valor: 520000,
    imagen: "https://www.billboard.com/wp-content/uploads/2023/03/rauw-alejandro-saturno-tour-03112023-billboard-1548.jpg",
  },
  {
    id: 3,
    concierto: "Karol G – Mañana Será Bonito",
    valor: 450000,
    imagen: "https://www.elcorilloinc.com/wp-content/uploads/2021/11/Karol-G-arranca-con-su-gira-Bichota-Tour-a-todo-furor-con-4-espectaculos-scaled-1.jpg",
  },
  {
    id: 4,
    concierto: "J Balvin – Back To The Rayo Tour",
    valor: 310000,
    imagen: "https://estaticos.elcolombiano.com/binrepository/843x562/6c0/780d565/none/11101/UWHU/j-balvin-en-concierto_40332698_20220718151940.jpg",
  },
  {
    id: 5,
    concierto: "Feid – Nitro Jam",
    valor: 380000,
    imagen: "https://www.teleantioquia.co/wp-content/uploads/2024/12/%C2%A1Ferxxocalipsis-de-Feid-llega-a-Medellin-Tres-conciertos-sold-out-en-diciembre-1-1024x529.jpg",
  },
];

export default function App() {
  const [comprados, setComprados] = useState([]);

  const handleSelect = (id) => {
    setComprados((prev) => (prev.includes(id) ? prev : [...prev, id]));
  };

  const compradosDetalles = useMemo(
    () => CONCIERTOS.filter((c) => comprados.includes(c.id)),
    [comprados]
  );

  return (
    <div className="app">
      <section>
        <h2>Comprados:</h2>
        {compradosDetalles.length === 0 ? (
          <p>Empieza a comprar para que veas tus boletos aquí!</p>
        ) : (
          <div className="grid">
            {compradosDetalles.map((c) => (
              <Card key={c.id} {...c} onSelect={handleSelect} comprado={true} />
            ))}
          </div>
        )}
      </section>

      <section>
        <h2>Todos los conciertos</h2>
        <div className="grid">
          {CONCIERTOS.map((c) => (
            <Card
              key={c.id}
              {...c}
              onSelect={handleSelect}
              comprado={comprados.includes(c.id)}
            />
          ))}
        </div>
      </section>
    </div>
  );
}
