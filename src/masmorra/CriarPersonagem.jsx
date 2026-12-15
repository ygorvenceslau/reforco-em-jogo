// Criação de personagem, em abas: Classe, Rosto, Cabelo, Roupa, Acessórios e Bichinho.
// O aprendiz escolhe uma das classes do jogo; o Mestre (modo="mestre") também pode ser Sábio(a).
// O personagem do aprendiz fica guardado no próprio aparelho (localStorage); nada vai para o banco.
// O do Mestre é salvo no banco pelo painel (Painel.jsx), para aparecer para a turma.
import { useState } from "react";
import Heroi, {
  PELES, CORES_CABELO, CORES_OLHOS, CORES_ROUPA, CORES_DETALHE, CABELOS, OLHOS, BOCAS, BARBAS, OCULOS, ORELHAS, PETS, ACESSORIOS, ESTAMPAS, CORES_CALCA, MARCAS, ARMAS, CORES_ARMA,
  normalizarPersonagem,
} from "./Heroi.jsx";
import { CLASSES } from "./dados.js";
import Icone from "../components/Icone.jsx";

const sortear = (lista) => lista[Math.floor(Math.random() * lista.length)];
const CLASSES_DO_JOGO = CLASSES.map((c) => c.id);

// Visuais que o Mestre pode escolher (as classes do jogo não valem para ele: é só a aparência).
const VISUAIS_MESTRE = [
  { id: "sabio", nome: "Sábio(a)", icone: "livro", descricao: "Túnica, chapéu estrelado, livro e cajado." },
  { id: "mago", nome: "Mago(a)", icone: "cristal", descricao: "Chapéu pontudo e cajado de cristal." },
  { id: "guerreiro", nome: "Guerreiro(a)", icone: "escudo", descricao: "Elmo, escudo e espada." },
  { id: "arqueiro", nome: "Arqueiro(a)", icone: "arco", descricao: "Capuz, arco e aljava." },
  { id: "curandeiro", nome: "Curandeiro(a)", icone: "pocao", descricao: "Capuz claro, avental, poção e cajado de coração." },
];

export function lerPersonagem(chave = "personagem") {
  try {
    const salvo = JSON.parse(localStorage.getItem(chave) || "null");
    if (salvo && typeof salvo === "object") return normalizarPersonagem(salvo);
  } catch { /* sem localStorage ou dado inválido */ }
  return null;
}

export function salvarPersonagem(p, chave = "personagem") {
  try { localStorage.setItem(chave, JSON.stringify(p)); } catch { /* sem localStorage: vale só nesta tela */ }
}

function visualAleatorio() {
  return {
    pele: sortear(PELES.slice(0, 8)), olhos: sortear(OLHOS).id, corOlhos: sortear(CORES_OLHOS), boca: sortear(BOCAS).id,
    cabelo: sortear(CABELOS).id, corCabelo: sortear(CORES_CABELO), roupa: sortear(CORES_ROUPA), detalhe: sortear(CORES_DETALHE),
    sardas: Math.random() < 0.25, orelhas: Math.random() < 0.15 ? "elfica" : "humana",
    estampa: Math.random() < 0.4 ? sortear(ESTAMPAS).id : "lisa", corCalca: sortear(CORES_CALCA),
  };
}

// Hook com o personagem do aprendiz: começa com o salvo no aparelho (ou um sorteado) e salva a cada mudança.
// A classe precisa ser uma do jogo (guerreiro, mago, arqueiro ou curandeiro), porque ela muda as regras da batalha.
export function usePersonagem() {
  const [personagem, setPersonagem] = useState(() => {
    const salvo = lerPersonagem();
    if (salvo && CLASSES_DO_JOGO.includes(salvo.classe)) return salvo;
    return normalizarPersonagem({ ...salvo, ...(salvo ? {} : visualAleatorio()), classe: sortear(CLASSES_DO_JOGO) });
  });
  function mudar(novo) {
    const n = normalizarPersonagem(novo);
    setPersonagem(n);
    salvarPersonagem(n);
  }
  return [personagem, mudar];
}

function Cores({ rotulo, cores, valor, onEscolher }) {
  return (
    <fieldset className="escolha-cores">
      <legend>{rotulo}</legend>
      {cores.map((c) => (
        <button key={c} type="button" className={"amostra" + (c === valor ? " escolhida" : "")} style={{ background: c }}
          aria-label={rotulo + " " + c} aria-pressed={c === valor} onClick={() => onEscolher(c)} />
      ))}
    </fieldset>
  );
}

function Opcoes({ rotulo, opcoes, valor, onEscolher }) {
  return (
    <fieldset className="escolha-opcoes">
      <legend>{rotulo}</legend>
      {opcoes.map((o) => (
        <button key={o.id} type="button" aria-pressed={o.id === valor}
          className={"chip-heroi" + (o.id === valor ? " escolhida" : "")} onClick={() => onEscolher(o.id)}>
          {o.nome}
        </button>
      ))}
    </fieldset>
  );
}

function SimNao({ rotulo, valor, onEscolher }) {
  return (
    <button type="button" aria-pressed={valor} className={"chip-heroi alternar" + (valor ? " escolhida" : "")} onClick={() => onEscolher(!valor)}>
      <Icone nome={valor ? "certo" : "errado"} /> {rotulo}
    </button>
  );
}

const ABAS = [
  { id: "classe", nome: "Classe" },
  { id: "rosto", nome: "Rosto" },
  { id: "cabelo", nome: "Cabelo" },
  { id: "roupa", nome: "Roupa" },
  { id: "acessorios", nome: "Acessórios" },
  { id: "bichinho", nome: "Bichinho" },
];

const NOME_CHAPEU = { guerreiro: "Usar elmo", arqueiro: "Usar capuz", mago: "Usar chapéu", sabio: "Usar chapéu", curandeiro: "Usar capuz" };

export default function CriarPersonagem({ personagem, onMudar, nome, modo = "aprendiz", className = "" }) {
  const [aba, setAba] = useState("classe");
  const p = normalizarPersonagem(personagem);
  const mudar = (campo) => (valor) => onMudar({ ...p, [campo]: valor });
  const classes = modo === "mestre" ? VISUAIS_MESTRE : CLASSES;
  const classe = classes.find((c) => c.id === p.classe);

  return (
    <div className={"criar-personagem " + className}>
      <div className="vitrine-heroi">
        <Heroi personagem={p} nome={nome || "Seu personagem"} tamanho="1em" />
        <p className="nome-heroi">{nome || "Seu personagem"}</p>
        {classe && <p className="classe-heroi"><Icone nome={classe.icone} /> {classe.nome}</p>}
        <button type="button" className="botao-sortear" onClick={() => onMudar({ ...p, ...visualAleatorio() })}>
          <Icone nome="brilho" /> Sortear visual
        </button>
      </div>

      <div className="opcoes-heroi">
        <div className="abas-heroi" role="tablist" aria-label="Partes do personagem">
          {ABAS.map((a) => (
            <button key={a.id} type="button" role="tab" aria-selected={aba === a.id}
              className={"aba-heroi" + (aba === a.id ? " ativa" : "")} onClick={() => setAba(a.id)}>
              {a.nome}
            </button>
          ))}
        </div>

        <div className="painel-heroi" role="tabpanel">
          {aba === "classe" && (
            <>
            <fieldset className="escolha-classe">
              <legend>{modo === "mestre" ? "Visual do Mestre" : "Classe"}</legend>
              {classes.map((c) => (
                <button key={c.id} type="button" aria-pressed={c.id === p.classe}
                  className={"carta-classe" + (c.id === p.classe ? " escolhida" : "")} onClick={() => mudar("classe")(c.id)}>
                  <span className="icone-grande"><Icone nome={c.icone} /></span>
                  <strong>{c.nome}</strong>
                  <span>{c.descricao}</span>
                </button>
              ))}
            </fieldset>
            {ARMAS[p.classe] && (
              <Opcoes rotulo="Arma" opcoes={ARMAS[p.classe]} valor={ARMAS[p.classe].some((a) => a.id === p.arma) ? p.arma : ARMAS[p.classe][0].id} onEscolher={mudar("arma")} />
            )}
            <fieldset className="escolha-cores">
              <legend>Cor da arma</legend>
              <button type="button" className={"chip-heroi" + (!p.corArma ? " escolhida" : "")} aria-pressed={!p.corArma} onClick={() => mudar("corArma")("")}>Original</button>
              {CORES_ARMA.map((c) => (
                <button key={c} type="button" className={"amostra" + (c === p.corArma ? " escolhida" : "")} style={{ background: c }}
                  aria-label={"Cor da arma " + c} aria-pressed={c === p.corArma} onClick={() => mudar("corArma")(c)} />
              ))}
            </fieldset>
            </>
          )}

          {aba === "rosto" && (
            <>
              <Cores rotulo="Tom de pele" cores={PELES} valor={p.pele} onEscolher={mudar("pele")} />
              <Opcoes rotulo="Olhos" opcoes={OLHOS} valor={p.olhos} onEscolher={mudar("olhos")} />
              <Cores rotulo="Cor dos olhos" cores={CORES_OLHOS} valor={p.corOlhos} onEscolher={mudar("corOlhos")} />
              <Opcoes rotulo="Boca" opcoes={BOCAS} valor={p.boca} onEscolher={mudar("boca")} />
              <Opcoes rotulo="Orelhas" opcoes={ORELHAS} valor={p.orelhas} onEscolher={mudar("orelhas")} />
              <fieldset className="escolha-opcoes">
                <legend>Detalhes</legend>
                <SimNao rotulo="Sardas" valor={p.sardas} onEscolher={mudar("sardas")} />
                <SimNao rotulo="Bochechas rosadas" valor={p.bochechas} onEscolher={mudar("bochechas")} />
              </fieldset>
              <Opcoes rotulo="Marca no rosto" opcoes={MARCAS} valor={p.marca} onEscolher={mudar("marca")} />
            </>
          )}

          {aba === "cabelo" && (
            <>
              <Opcoes rotulo="Estilo" opcoes={CABELOS} valor={p.cabelo} onEscolher={mudar("cabelo")} />
              <Cores rotulo="Cor do cabelo (e da barba)" cores={CORES_CABELO} valor={p.corCabelo} onEscolher={mudar("corCabelo")} />
              <Opcoes rotulo="Barba e bigode" opcoes={BARBAS} valor={p.barba} onEscolher={mudar("barba")} />
            </>
          )}

          {aba === "roupa" && (
            <>
              <Cores rotulo="Cor da roupa" cores={CORES_ROUPA} valor={p.roupa} onEscolher={mudar("roupa")} />
              <Opcoes rotulo="Estampa" opcoes={ESTAMPAS} valor={p.estampa} onEscolher={mudar("estampa")} />
              {p.classe !== "sabio" && <Cores rotulo="Cor da calça" cores={CORES_CALCA} valor={p.corCalca} onEscolher={mudar("corCalca")} />}
              <Cores rotulo="Cor dos detalhes (e da capa)" cores={CORES_DETALHE} valor={p.detalhe} onEscolher={mudar("detalhe")} />
              <fieldset className="escolha-opcoes">
                <legend>Extras</legend>
                <SimNao rotulo="Usar capa" valor={p.capa} onEscolher={mudar("capa")} />
              </fieldset>
            </>
          )}

          {aba === "acessorios" && (
            <>
              <fieldset className="escolha-opcoes">
                <legend>Na cabeça</legend>
                <SimNao rotulo={NOME_CHAPEU[p.classe]} valor={p.chapeu} onEscolher={mudar("chapeu")} />
              </fieldset>
              {p.chapeu
                ? <p className="dica-heroi">Desligue o chapéu para usar coroa, laço, flor, faixa, fones, chifrinhos ou auréola.</p>
                : <Opcoes rotulo="Enfeite" opcoes={ACESSORIOS} valor={p.acessorio} onEscolher={mudar("acessorio")} />}
              <Opcoes rotulo="Óculos" opcoes={OCULOS} valor={p.oculos} onEscolher={mudar("oculos")} />
            </>
          )}

          {aba === "bichinho" && (
            <Opcoes rotulo="Companheiro de aventura" opcoes={PETS} valor={p.pet} onEscolher={mudar("pet")} />
          )}
        </div>
      </div>
    </div>
  );
}
