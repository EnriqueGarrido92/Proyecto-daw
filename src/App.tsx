import { useState } from "react";
import "./App.css";

function App() {
  const [contador, setContador] = useState(0); 

  return (
    <div style={{ textAlign: "center", marginTop: "100px" }}>
      <h1>Hola mundo</h1>

      <h2>{contador}</h2>

      <button onClick={() => setContador(contador + 1)}>Sumar</button>
      <button onClick={() => setContador(contador - 1)} style={{ marginLeft: "10px" }}>
        Restar
      </button>
      <button onClick={() => setContador(0)} style={{ marginLeft: "10px" }}>
        Reiniciar
      </button>
      <button onClick={() => setContador(contador * 2)} style={{ marginLeft: "10px" }}>
        Multiplicar ×2
      </button>
      <button onClick={() => setContador(contador / 2)} style={{ marginLeft: "10px" }}>
        Dividir ÷2
      </button>
    </div>
  );
}

export default App;
