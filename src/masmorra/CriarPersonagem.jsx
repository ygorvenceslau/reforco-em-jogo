// Criação de personagem: o aprendiz escolhe a classe e a aparência do herói.
// O personagem fica guardado no próprio aparelho (localStorage), então na próxima sala
// ele já aparece pronto. Nada disso vai para o banco: não é dado pessoal.
import { useState } from "react";
import Heroi, { PELES, CORES_CABELO, CORES_ROUPA, CABELOS, PERSONAGEM_PADRAO } from "./Heroi.jsx";
import { CLASSES } from "./dados.js";
import Icone from "../components/Icone.jsx";

const CHAVE = "personagem";

export function lerPersonagem() {
  try {
    const salvo = JSON.parse(localStorage.getItem(CHAVE) || "null");
    if (salvo && CLASSES.some((c) => c.id === salvo.classe)) return { ...PERSONAGEM_PADRAO, ...salvo };
  } catch { /* sem localStorage ou dado inválido */ }
  return null;
}

function salvarPersonagem(p) {
  try { localStorage.setItem(CHAVE, JSON.stringify(p)); } catch { /* sem localStorage: vale só nesta tela */ }
}

const sortear = (lista) => lista[Math.floor(Math.random() * lista.length)];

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

// Hook com o personagem atual: começa com o salvo no aparelho (ou um sorteado) e salva a cada mudança.
export function usePersonagem() {
  const [personagem, setPersonagem] = useState(() => lerPersonagem() || {
    classe: sortear(CLASSES).id, pele: sortear(PELES), cabelo: sortear(CABELOS).id,
    corCabelo: sortear(CORES_CABELO), roupa: sortear(CORES_ROUPA),
  });
  function mudar(novo) {
    setPersonagem(novo);
    salvarPersonagem(novo);
  }
  return [personagem, mudar];
}

export default function CriarPersonagem({ personagem, onMudar, nome, mostrarClasses = true }) {
  const mudar = (campo) => (valor) => onMudar({ ...personagem, [campo]: valor });
  const classe = CLASSES.find((c) => c.id === personagem.classe);
  function aleatorio() {
    onMudar({
      ...personagem, pele: sortear(PELES), cabelo: sortear(CABELOS).id,
      corCabelo: sortear(CORES_CABELO), roupa: sortear(CORES_ROUPA),
    });
  }
  return (
    <div className="criar-personagem">
      <div className="vitrine-heroi">
        <Heroi personagem={personagem} nome={nome || "Seu personagem"} tamanho="1em" />
        <p className="nome-heroi">{nome || "Seu personagem"}</p>
        {classe && <p className="classe-heroi"><Icone nome={classe.icone} /> {classe.nome}</p>}
        <button type="button" className="botao-sortear" onClick={aleatorio}>Sortear visual</button>
      </div>

      <div className="opcoes-heroi">
        {mostrarClasses && (
          <fieldset className="escolha-classe">
            <legend>Classe</legend>
            {CLASSES.map((c) => (
              <button key={c.id} type="button" aria-pressed={c.id === personagem.classe}
                className={"carta-classe" + (c.id === personagem.classe ? " escolhida" : "")} onClick={() => mudar("classe")(c.id)}>
                <span className="icone-grande"><Icone nome={c.icone} /></span>
                <strong>{c.nome}</strong>
                <span>{c.descricao}</span>
              </button>
            ))}
          </fieldset>
        )}
        <Cores rotulo="Tom de pele" cores={PELES} valor={personagem.pele} onEscolher={mudar("pele")} />
        <fieldset className="escolha-cabelo">
          <legend>Cabelo</legend>
          {CABELOS.map((c) => (
            <button key={c.id} type="button" aria-pressed={c.id === personagem.cabelo}
              className={"chip-heroi" + (c.id === personagem.cabelo ? " escolhida" : "")} onClick={() => mudar("cabelo")(c.id)}>
              {c.nome}
            </button>
          ))}
        </fieldset>
        <Cores rotulo="Cor do cabelo" cores={CORES_CABELO} valor={personagem.corCabelo} onEscolher={mudar("corCabelo")} />
        <Cores rotulo="Cor da roupa" cores={CORES_ROUPA} valor={personagem.roupa} onEscolher={mudar("roupa")} />
      </div>
    </div>
  );
}
