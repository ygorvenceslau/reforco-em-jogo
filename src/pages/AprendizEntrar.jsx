// Página de entrada do aprendiz (/jogar), com o tema da masmorra.
// O link e o QR Code da sala já trazem o código: /jogar?codigo=AB12CD
import { Link, useSearchParams } from "react-router-dom";
import FormAprendiz from "../components/FormAprendiz.jsx";
import "../masmorra/masmorra.css";
import Icone from "../components/Icone.jsx";
import Pergaminho from "../components/Pergaminho.jsx";

export default function AprendizEntrar() {
  const [params] = useSearchParams();
  return (
    <div className="masmorra">
      <div className="tela">
        <p className="marca-masmorra">Quizzes &amp; Masmorras</p>
        <div className="icone-enorme centro" aria-hidden="true"><Icone nome="castelo" /></div>
        <h1 className="titulo-masmorra centro">Entre na masmorra</h1>
        <p className="texto-claro centro">Digite o código que o Mestre mostrou e o seu primeiro nome ou apelido.</p>
        <Pergaminho>
          <FormAprendiz codigoInicial={params.get("codigo") || ""} botao={<><Icone nome="espadas" /> Entrar na masmorra</>} />
        </Pergaminho>
        <p className="texto-claro centro mini-claro">
          Sem e-mail e sem senha. Seu nome aparece só para o Mestre.{" "}
          <Link className="link-claro" to="/privacidade">Saiba mais</Link>
        </p>
        <Link className="link-claro" to="/">‹ Voltar ao início</Link>
      </div>
    </div>
  );
}
