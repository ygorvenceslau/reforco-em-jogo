// Botão de tema: escuro (padrão, roxo da masmorra) ou claro (papel claro).
// A escolha fica guardada neste navegador; o index.html aplica o tema antes de desenhar a página.
// "flutuante": fixo no canto (telas do Mestre e de entrada); sem ele, fica ao lado do botão de som do jogo.
import { useState } from "react";
import Icone from "./Icone.jsx";

const temaAtual = () => (document.documentElement.dataset.tema === "claro" ? "claro" : "escuro");

export default function BotaoTema({ flutuante = false }) {
  const [tema, setTema] = useState(temaAtual);
  function trocar() {
    const novo = tema === "escuro" ? "claro" : "escuro";
    document.documentElement.dataset.tema = novo;
    try {
      localStorage.setItem("tema", novo);
    } catch {
      // Sem armazenamento (aba anônima): vale só nesta visita.
    }
    setTema(novo);
  }
  const texto = tema === "escuro" ? "Usar tema claro" : "Usar tema escuro";
  return (
    <button type="button" className={flutuante ? "botao-tema" : "botao-icone"} onClick={trocar} aria-label={texto} title={texto}>
      <Icone nome={tema === "escuro" ? "sol" : "lua"} />
    </button>
  );
}
