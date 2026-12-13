// Colar várias questões de uma vez (tela Questões). Bom para montar uma matéria ou série nova rápido:
// o Mestre escreve no Word ou no bloco de notas, cola aqui, confere a prévia e salva tudo junto.
// O formato está explicado em lib/importar.js e na própria tela.
import { useState } from "react";
import { sb } from "../lib/supabase.js";
import { ordenarAnos } from "../lib/util.js";
import { lerQuestoesColadas } from "../lib/importar.js";
import Icone from "./Icone.jsx";

const EXEMPLO = `Quanto é 3/4 de 20?
a) 12
*b) 15
c) 16
d) 5
Explicação: 20 ÷ 4 = 5 e 5 × 3 = 15.

Qual é a capital do Brasil?
a) Rio de Janeiro
b) São Paulo
*c) Brasília
d) Salvador`;

const unicos = (lista) => [...new Set(lista.filter(Boolean))].sort((a, b) => a.localeCompare(b, "pt-BR"));

export default function ImportarQuestoes({ habilidades, habilidadePara, usuarioId, inicial = {}, onConcluido, onCancelar }) {
  const [alvo, setAlvo] = useState({ serie: inicial.serie || "", disciplina: inicial.disciplina || "", assunto: "" });
  const [texto, setTexto] = useState("");
  const [erro, setErro] = useState("");
  const [salvando, setSalvando] = useState(false);
  const { questoes, erros } = lerQuestoesColadas(texto);
  const mudar = (campo) => (e) => setAlvo({ ...alvo, [campo]: e.target.value });

  async function salvar() {
    setErro("");
    if (!alvo.serie.trim() || !alvo.disciplina.trim() || !alvo.assunto.trim()) return setErro("Preencha série, disciplina e assunto.");
    if (!questoes.length) return setErro("Nenhuma questão pronta para salvar. Confira o formato.");
    setSalvando(true);
    const h = await habilidadePara(alvo);
    if (!h) {
      setSalvando(false);
      return setErro("Não deu para criar o assunto. Tente de novo.");
    }
    const linhas = questoes.map((q) => ({ ...q, explicacao: q.explicacao || null, habilidade_id: h.id, professor_id: usuarioId }));
    const { error } = await sb.from("questao").insert(linhas);
    setSalvando(false);
    if (error) return setErro("Não deu para salvar as questões. Tente de novo.");
    onConcluido(h, linhas.length);
  }

  return (
    <div className="card importar">
      <h2><Icone nome="lista" /> Colar várias questões</h2>
      <p className="muted dica">
        Escreva no Word ou no bloco de notas e cole aqui. Uma linha em branco separa as questões; marque a certa com <b>*</b>.
        A linha "Explicação:" é opcional.
      </p>
      <div className="filtros">
        <div>
          <label htmlFor="imp-serie">Série / ano / turma</label>
          <input id="imp-serie" list="imp-series" maxLength={40} value={alvo.serie} onChange={mudar("serie")} placeholder="Ex.: 2º ano (Ensino Médio)" />
          <datalist id="imp-series">{ordenarAnos(new Set(habilidades.map((h) => h.serie))).map((x) => <option key={x} value={x} />)}</datalist>
        </div>
        <div>
          <label htmlFor="imp-disc">Disciplina</label>
          <input id="imp-disc" list="imp-discs" maxLength={40} value={alvo.disciplina} onChange={mudar("disciplina")} placeholder="Ex.: Física" />
          <datalist id="imp-discs">{unicos(habilidades.map((h) => h.disciplina)).map((x) => <option key={x} value={x} />)}</datalist>
        </div>
      </div>
      <label htmlFor="imp-assunto">Assunto</label>
      <input id="imp-assunto" list="imp-assuntos" maxLength={60} value={alvo.assunto} onChange={mudar("assunto")} placeholder="Ex.: Leis de Newton" />
      <datalist id="imp-assuntos">{unicos(habilidades.map((h) => h.nome)).map((x) => <option key={x} value={x} />)}</datalist>

      <label htmlFor="imp-texto">Questões</label>
      <textarea id="imp-texto" rows={12} value={texto} onChange={(e) => setTexto(e.target.value)} placeholder={EXEMPLO} />
      {!texto && (
        <button className="btn pequeno outline" type="button" onClick={() => setTexto(EXEMPLO)}>Ver um exemplo preenchido</button>
      )}

      {texto && (
        <div className="previa" aria-live="polite">
          <strong><Icone nome={erros.length ? "aviso" : "certo"} /> {questoes.length} questão(ões) pronta(s){erros.length ? `, ${erros.length} com problema` : ""}</strong>
          {erros.length > 0 && <ul className="lista-erros">{erros.map((e) => <li key={e}>{e}</li>)}</ul>}
          {questoes.length > 0 && (
            <ol className="previa-lista">
              {questoes.map((q, i) => (
                <li key={i}>{q.enunciado}<small>Certa: <span className="certa">{q["alt_" + q.correta.toLowerCase()]}</span></small></li>
              ))}
            </ol>
          )}
        </div>
      )}
      {erro && <p className="erro" role="alert">{erro}</p>}
      <div className="linha">
        <button className="btn pequeno" type="button" onClick={salvar} disabled={salvando || !questoes.length}>
          {salvando ? "Salvando..." : `Salvar ${questoes.length || ""} questão(ões)`}
        </button>
        <button className="btn pequeno outline" type="button" onClick={onCancelar}>Cancelar</button>
      </div>
    </div>
  );
}
