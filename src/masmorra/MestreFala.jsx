// O Mestre (personagem do professor) falando com a turma: desenho + balão de pergaminho.
// Aparece na preparação da masmorra, nas dicas depois de um erro, na espera do modo turma e na lousa.
// O personagem e a frase vêm do banco (professor.avatar), devolvidos por entrar_na_sessao.
import Heroi, { normalizarPersonagem } from "./Heroi.jsx";

export const FRASE_PADRAO = "Coragem, aventureiros! Cada erro é uma pista para acertar a próxima.";

// Visual do Mestre quando ele ainda não criou o próprio personagem.
export const MESTRE_PADRAO = {
  classe: "sabio", pele: "#e9b48a", cabelo: "curto", corCabelo: "#e9e4f0", barba: "longa", roupa: "#8a5cff",
  detalhe: "#e9b949", oculos: "redondos", olhos: "felizes", pet: "coruja",
};

// A frase é escrita pelo Mestre: fica limitada a 140 caracteres e o React mostra como texto puro.
export function fraseDoMestre(avatar) {
  const f = avatar && typeof avatar.frase === "string" ? avatar.frase.trim().slice(0, 140) : "";
  return f || FRASE_PADRAO;
}

export default function MestreFala({ mestre, texto, titulo, compacto = false }) {
  const nome = (mestre?.nome || "Mestre").slice(0, 60);
  const avatar = mestre?.avatar && typeof mestre.avatar === "object" ? mestre.avatar : MESTRE_PADRAO;
  return (
    <div className={"mestre-fala" + (compacto ? " compacto" : "")}>
      <div className="mestre-fala-heroi">
        <Heroi personagem={normalizarPersonagem(avatar)} tamanho="1em" nome={"Personagem do Mestre " + nome} />
      </div>
      <div className="mestre-fala-balao">
        <strong>{titulo || nome}</strong>
        <p>{texto ?? fraseDoMestre(avatar)}</p>
      </div>
    </div>
  );
}
