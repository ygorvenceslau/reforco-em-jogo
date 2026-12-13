// Personagem do Mestre, no topo do painel: mostra o Mestre falando e abre o editor.
// Salva em professor.avatar (o RLS deixa cada Mestre mudar só a própria linha, e só essa coluna).
// Se o banco ainda não tiver a coluna (schema.sql antigo), guarda neste aparelho e avisa.
import { useState } from "react";
import { sb } from "../lib/supabase.js";
import CriarPersonagem, { salvarPersonagem } from "../masmorra/CriarPersonagem.jsx";
import MestreFala, { MESTRE_PADRAO, FRASE_PADRAO } from "../masmorra/MestreFala.jsx";
import { normalizarPersonagem } from "../masmorra/Heroi.jsx";
import Icone from "./Icone.jsx";

export const CHAVE_LOCAL = "personagem-mestre";

// Personagem do Mestre guardado neste aparelho (com a frase), ou null.
export function lerMestreLocal() {
  try {
    const salvo = JSON.parse(localStorage.getItem(CHAVE_LOCAL) || "null");
    return salvo && typeof salvo === "object" ? { ...normalizarPersonagem(salvo), frase: typeof salvo.frase === "string" ? salvo.frase : "" } : null;
  } catch {
    return null;
  }
}

export default function PersonagemMestre({ usuarioId, nome, avatar, onSalvo }) {
  const [rascunho, setRascunho] = useState(null); // null = editor fechado
  const [frase, setFrase] = useState("");
  const [aviso, setAviso] = useState("");
  const [salvando, setSalvando] = useState(false);
  const atual = avatar || MESTRE_PADRAO;

  function abrir() {
    setAviso("");
    setRascunho(normalizarPersonagem(atual));
    setFrase(typeof atual.frase === "string" ? atual.frase : "");
  }

  async function salvar() {
    setSalvando(true);
    const novo = { ...normalizarPersonagem(rascunho), frase: frase.trim().slice(0, 140) };
    salvarPersonagem(novo, CHAVE_LOCAL);
    // .select("id") devolve a linha alterada: lista vazia = nada foi salvo no banco.
    const { data, error } = await sb.from("professor").update({ avatar: novo }).eq("id", usuarioId).select("id");
    setSalvando(false);
    setAviso(error || !data?.length
      ? "Salvo só neste aparelho. Para a turma ver o seu personagem, rode o schema.sql atualizado no Supabase."
      : "Personagem salvo! A turma vai ver você nas salas.");
    onSalvo(novo);
    setRascunho(null);
  }

  if (!rascunho) {
    return (
      <section className="mestre-topo">
        <MestreFala mestre={{ nome: nome || "Mestre", avatar: atual }} titulo={"Olá, " + (nome || "Mestre") + "!"} />
        <div className="mestre-topo-acoes">
          <button className="btn pequeno" type="button" onClick={abrir}><Icone nome="lapis" /> Editar meu personagem</button>
          {aviso && <p className="muted dica" role="status">{aviso}</p>}
        </div>
      </section>
    );
  }

  return (
    <section className="mestre-editor">
      <h2>Seu personagem de Mestre</h2>
      <p className="muted">Ele aparece para a turma: na entrada da masmorra, dando as dicas quando alguém erra e na lousa.</p>
      <CriarPersonagem modo="mestre" className="lado-a-lado" personagem={rascunho} onMudar={setRascunho} nome={nome} />
      <label htmlFor="frase-mestre">Sua frase para a turma</label>
      <input id="frase-mestre" maxLength={140} value={frase} placeholder={FRASE_PADRAO} onChange={(e) => setFrase(e.target.value)} />
      <div className="linha">
        <button className="btn pequeno" type="button" onClick={salvar} disabled={salvando}>{salvando ? "Salvando..." : "Salvar personagem"}</button>
        <button className="btn pequeno outline" type="button" onClick={() => setRascunho(null)}>Cancelar</button>
      </div>
    </section>
  );
}
