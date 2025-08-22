import { useState } from "react";
import "./App.css";

function App() {
  const [loading, setLoading] = useState(false);
  const [showPopup, setShowPopup] = useState(false);

  function handleClick() {
    setLoading(true);

    setTimeout(() => {
      setLoading(false);
      setShowPopup(true);

      // Oculta o popup após 3 segundos
      setTimeout(() => setShowPopup(false), 3000);
    }, 2000);
  }

  return (
    <div className="container">
      <h1>Exercício: Botão de Carregamento</h1>
      <p>Esse código simula uma operação de envio de dados que demora 2 segundos.</p>

      <button
        className="btn"
        onClick={handleClick}
        disabled={loading}
      >
        {loading ? "⏳ Enviando, aguarde..." : "Enviar"}
      </button>

      {showPopup && <div className="popup">✅ Ação concluída com sucesso!</div>}
    </div>
  );
}

export default App;
