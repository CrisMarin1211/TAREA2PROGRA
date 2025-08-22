import { useState, useEffect } from "react";
import "./ColorCard.css";

function ColorCard() {
  const [count, setCount] = useState(0);
  const [color, setColor] = useState("black");

  const colors = ["#5c0000ff","#1399caff", "#11b08bff", "#a4055aff", "#a20fe1ff", "#05029aff","#e36f11ff","#0599a4ff","#05a415ff","#cac005ff","#da27a7ff"];

  useEffect(() => {
    setColor(colors[count % colors.length]);
  }, [count]);

  return (
    <div className="card" style={{ backgroundColor: color }}>
      <h1 className="title-color">Contador de Colores</h1>
      <h2 className="clicks">Clicks: {count}</h2>
      <button className="btn" onClick={() => setCount(count + 1)}>
        Cambiar color
      </button>
    </div>
  );
}

export default ColorCard;