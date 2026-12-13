// Masmorra solo: criar o personagem → 3 ondas (a última é o chefão) → vitória.
// Acertar = atacar. Errar = levar dano e ver a explicação. Entre as ondas, um baú com recompensas.
// A "fonte" (fontes.js) decide de onde vêm as questões e quem corrige:
// no protótipo é o próprio navegador; na sala do Mestre é o servidor.
import { useEffect, useReducer, useState } from "react";
import { Link } from "react-router-dom";
import { POCOES, medalha, ondasDe } from "./dados.js";
import { regras, estadoInicial, resumoPorAssunto } from "./regras.js";
import Questao, { BarraVida } from "./Questao.jsx";
import { EfeitoAtaque, EfeitoEscudo, EfeitoGarras } from "./Efeitos.jsx";
import { som, BotaoSom } from "./sons.jsx";
import Monstro from "./Monstro.jsx";
import Heroi from "./Heroi.jsx";
import MestreFala from "./MestreFala.jsx";
import CriarPersonagem, { usePersonagem } from "./CriarPersonagem.jsx";
import Icone from "../components/Icone.jsx";
import Pergaminho from "../components/Pergaminho.jsx";
import "./masmorra.css";

// Frasco de poção desenhado em CSS (cor do líquido por tipo: cura, visão, escudo).
function Frasco({ tipo, grande = false }) {
  return (
    <span className={"frasco frasco-" + tipo + (grande ? " grande" : "")} aria-hidden="true">
      <span className="liquido"><i /><i /><i /></span>
    </span>
  );
}

function Coracoes({ vida, max, escudo }) {
  return (
    <span className="coracoes" aria-label={`${vida} de ${max} corações`}>
      {Array.from({ length: max }, (_, i) => (
        <Icone key={i} nome="coracao" className={i < vida ? "" : "vazio"} />
      ))}
      {escudo && <Icone nome="escudo" className="escudo-ativo" titulo="Escudo ativo" />}
    </span>
  );
}

function Preparacao({ ondas, titulo, marca, prototipo, personagem, onMudarPersonagem, nome, mestre, onComecar }) {
  const chefao = ondas[ondas.length - 1];
  return (
    <div className="tela">
      <div className="topo-batalha">
        <p className="marca-masmorra">{marca}</p>
        <BotaoSom />
      </div>
      <h1 className="titulo-masmorra">{titulo}</h1>
      <MestreFala mestre={mestre} />
      <Pergaminho>
        <h2>Sua missão</h2>
        <div className="fila-monstros">
          {ondas.map((o, i) => (
            <figure key={i} style={{ "--cor": o.cor }}>
              <Monstro tipo={o.tipo} cor={o.cor} nome={o.nome} />
              <figcaption>{o.chefao ? "Chefão" : "Onda " + (i + 1)}<br /><b>{o.nome}</b></figcaption>
            </figure>
          ))}
        </div>
        <ul className="lista-regras">
          <li><Icone nome="espadas" /> <span><b>Acertou?</b> Você ataca o monstro.</span></li>
          <li><Icone nome="critico" /> <span><b>Acertos seguidos</b> viram golpe crítico (dano em dobro).</span></li>
          <li><Icone nome="coracao-partido" /> <span><b>Errou?</b> O monstro te acerta, e você vê a explicação da resposta.</span></li>
          <li><Icone nome="pocao" /> <span><b>Poções</b> ajudam: cura, visão (tira 2 alternativas erradas) e escudo.</span></li>
          <li><Icone nome="bau" /> <span>Entre as ondas, abra o <b>baú</b> e escolha uma recompensa.</span></li>
          <li><Icone nome="coroa" /> <span>Vença {ondas.length} ondas e desencante o <b>{chefao.nome}</b>!</span></li>
        </ul>
      </Pergaminho>
      <h2 className="subtitulo">Crie seu personagem</h2>
      <CriarPersonagem personagem={personagem} onMudar={onMudarPersonagem} nome={nome} />
      <button className="botao-ouro" type="button" onClick={() => onComecar(personagem.classe)}>
        <Icone nome="espadas" /> Começar a aventura
      </button>
      {prototipo && <Link className="link-claro" to="/masmorra/turma">Ver o modo turma (demonstração) →</Link>}
      <Link className="link-claro" to="/">‹ Voltar ao início</Link>
    </div>
  );
}

function Batalha({ jogo, ondas, personagem, nome, mestre, enviando, erro, onResponder, onPocao, onContinuar }) {
  const onda = ondas[jogo.onda];
  const questao = jogo.baralho[jogo.indice];
  const { resposta, efeito, heroi } = jogo;
  const derrotado = jogo.monstroVida <= 0;
  const faltaParaCritico = jogo.classe.criticoACada - (jogo.sequencia % jogo.classe.criticoACada);
  const atacou = efeito?.tipo === "acerto" || efeito?.tipo === "critico";

  return (
    <div className="tela">
      <div className="topo-batalha">
        <span className="onda">{onda.chefao ? "Chefão!" : `Onda ${jogo.onda + 1} de ${ondas.length}`}</span>
        <span className="heroi-info">
          <Icone nome={jogo.classe.icone} titulo={jogo.classe.nome} />
          {heroi.espada && <Icone nome="espada" titulo="Espada afiada (+1 de dano)" />}
          <Coracoes vida={heroi.vida} max={heroi.vidaMax} escudo={heroi.escudo} />
          <BotaoSom />
        </span>
      </div>

      <div className={"arena cenario-" + onda.cenario + (onda.chefao ? " chefao" : "")} style={{ "--cor": onda.cor }}>
        <span className="tocha esquerda" aria-hidden="true"><Icone nome="fogo" /></span>
        <span className="tocha direita" aria-hidden="true"><Icone nome="fogo" /></span>
        <div key={"h" + efeito?.id} className={"heroi-arena" + (atacou ? " heroi-ataca" : "") + (efeito?.tipo === "erro" ? " heroi-ferido" : "")}>
          <Heroi personagem={personagem} nome={nome || "Você"} tamanho="1em" />
        </div>
        <p className="lugar">{onda.lugar}</p>
        {jogo.respostasNaOnda === 0 && <div className="fala">“{onda.fala}”</div>}
        <div key={"p" + efeito?.id} className={"palco" + (efeito?.tipo === "critico" ? " tremer" : "")}>
          <div
            key={efeito?.id}
            className={
              "monstro" +
              (derrotado ? " desencantado" : "") +
              (efeito?.tipo === "acerto" || efeito?.tipo === "critico" ? " levou-golpe" : "") +
              (efeito?.tipo === "erro" ? " atacou" : "")
            }
          >
            {derrotado ? <Icone nome="brilho" className="brilho-desencantado" /> : <Monstro tipo={onda.tipo} cor={onda.cor} nome={onda.nome} />}
          </div>
          <div className="sombra" />
          {(efeito?.tipo === "acerto" || efeito?.tipo === "critico") && (
            <EfeitoAtaque key={"fx" + efeito.id} classe={jogo.classe.id} critico={efeito.tipo === "critico"} />
          )}
          {efeito?.tipo === "bloqueio" && <EfeitoEscudo key={"fx" + efeito.id} />}
        </div>
        {efeito && (efeito.tipo === "acerto" || efeito.tipo === "critico") && (
          <div key={"d" + efeito.id} className={"dano" + (efeito.tipo === "critico" ? " critico" : "")}>
            {efeito.tipo === "critico" ? "CRÍTICO! " : ""}-{efeito.valor}
          </div>
        )}
        <p className="nome-monstro">{onda.nome}</p>
        <BarraVida atual={jogo.monstroVida} max={jogo.vidas[jogo.onda]} />
      </div>

      {efeito?.tipo === "erro" && (
        <>
          <div key={"t" + efeito.id} className="tela-treme" />
          <EfeitoGarras key={"g" + efeito.id} />
        </>
      )}

      <Questao
        questao={questao}
        resposta={resposta}
        eliminadas={jogo.eliminadas}
        revisao={jogo.revisao}
        desativada={enviando}
        onResponder={onResponder}
      />

      <div aria-live="polite">
        {erro && <p className="aviso-batalha ruim">{erro}</p>}
        {resposta?.acertou && (
          <p className="aviso-batalha bom">
            {derrotado
              ? <><Icone nome="brilho" /> {onda.nome} foi desencantado!</>
              : resposta.critico
                ? <><Icone nome="critico" /> Golpe crítico! {resposta.dano} de dano.</>
                : <><Icone nome="espadas" /> Acertou! {resposta.dano} de dano.</>}
          </p>
        )}
        {resposta && !resposta.acertou && (
          <div className="explicacao">
            <p className="aviso-batalha ruim">
              {resposta.bloqueou
                ? <><Icone nome="escudo" /> Seu escudo bloqueou o golpe!</>
                : <><Icone nome="garras" /> O monstro te acertou! −1 <Icone nome="coracao" /></>}
            </p>
            {resposta.explicacao && <MestreFala mestre={mestre} compacto titulo={"Dica do Mestre · " + (mestre?.nome || "Mestre")} texto={resposta.explicacao} />}
            <button className="botao-ouro" type="button" onClick={onContinuar}>Continuar</button>
          </div>
        )}
      </div>

      {!resposta && (
        <>
          <p className="sequencia">
            {jogo.sequencia > 0 && <><Icone nome="fogo" /> {jogo.sequencia} seguido(s) · </>}
            crítico em {faltaParaCritico} acerto(s)
          </p>
          <div className="cinto">
            {Object.entries(POCOES).map(([id, p]) => {
              const qtd = heroi.pocoes[id] || 0;
              const inutil =
                (id === "cura" && heroi.vida >= heroi.vidaMax) ||
                (id === "escudo" && heroi.escudo) ||
                (id === "visao" && jogo.eliminadas.length > 0);
              return (
                <button
                  key={id}
                  type="button"
                  className="pocao"
                  disabled={!qtd || inutil || enviando}
                  title={p.efeito}
                  onClick={() => onPocao(id)}
                >
                  <Frasco tipo={id} />
                  <span>{p.nome.replace("Poção de ", "")}</span>
                  <span className="qtd">×{qtd}</span>
                </button>
              );
            })}
          </div>
        </>
      )}
    </div>
  );
}

function Bau({ jogo, ondas, despachar }) {
  const proxima = ondas[jogo.onda + 1];
  return (
    <div className="tela">
      <h1 className="titulo-masmorra"><Icone nome="bau" /> Você encontrou um baú!</h1>
      <div className="monstro proximo-monstro" style={{ "--cor": proxima.cor }}><Monstro tipo={proxima.tipo} cor={proxima.cor} nome={proxima.nome} /></div>
      <p className="texto-claro">Escolha uma recompensa antes de enfrentar {proxima.chefao ? "o chefão" : "a próxima onda"}: <b>{proxima.nome}</b></p>
      <div className="classes">
        {jogo.bau.map((r) => (
          <button key={r.id} type="button" className="carta-classe" onClick={() => despachar({ tipo: "ESCOLHER_RECOMPENSA", recompensa: r })}>
            <span className="icone-grande">{r.tipo === "pocao" ? <Frasco tipo={r.id} grande /> : <Icone nome={r.icone} />}</span>
            <strong>{r.nome} <span className="tipo-recompensa">{r.tipo === "pocao" ? "poção" : "equipamento"}</span></strong>
            <span>{r.efeito}</span>
          </button>
        ))}
      </div>
    </div>
  );
}

function Derrota({ jogo, ondas, personagem, despachar }) {
  return (
    <div className="tela centro">
      <div className="heroi-desmaio">
        <Icone nome="tonto" className="estrelas-tonto" />
        <Heroi personagem={personagem} tamanho="1em" nome="Seu personagem desmaiado" />
      </div>
      <h1 className="titulo-masmorra">Você desmaiou!</h1>
      <p className="texto-claro">Calma, aprendiz: errar faz parte. Respire, revise as explicações e tente de novo.</p>
      <p className="texto-claro">Você volta com os corações cheios, e o {ondas[jogo.onda].nome} também se recupera.</p>
      <button className="botao-ouro" type="button" onClick={() => despachar({ tipo: "TENTAR_DE_NOVO" })}>Tentar de novo</button>
    </div>
  );
}

const CONFETE = ["#e9b949", "#ff6fb0", "#7be0a0", "#8fd3ff", "#b07cff", "#ff9f5e", "#e9b949", "#ff6fb0", "#7be0a0", "#8fd3ff", "#b07cff", "#ff9f5e", "#e9b949", "#7be0a0"];

function Vitoria({ jogo, ondas, personagem, nome, mestre, prototipo, despachar }) {
  const total = jogo.historico.length;
  const acertos = jogo.historico.filter((h) => h.acertou).length;
  const m = medalha(acertos, total, total - acertos);
  const assuntos = resumoPorAssunto(jogo.historico);
  const chefao = ondas[ondas.length - 1];
  return (
    <div className="tela">
      <div className="confete" aria-hidden="true">
        {CONFETE.map((cor, i) => <span key={i} className="papel" style={{ left: i * 7 + 2 + "%", background: cor, animationDelay: (i % 7) * 0.15 + "s" }} />)}
      </div>
      <div className="dupla-vitoria">
        <div className="heroi-vitoria"><Heroi personagem={personagem} tamanho="1em" nome="Seu personagem" /></div>
        <div className="monstro vitoria-monstro" style={{ "--cor": chefao.cor }}><Monstro tipo={chefao.tipo} cor={chefao.cor} nome={chefao.nome} /></div>
      </div>
      <h1 className="titulo-masmorra centro">O {chefao.nome} foi desencantado!</h1>
      <MestreFala mestre={mestre} compacto texto={"Parabéns" + (nome ? ", " + nome : "") + "! Você desencantou o chefão. Estou orgulhoso(a) da sua coragem."} />
      <div className="pergaminho centro">
        <div className="icone-enorme"><Icone nome={m.icone} /></div>
        <h2>{m.nome}</h2>
        <p>{m.texto}</p>
        <p className="placar">{acertos} acertos em {total} questões</p>
      </div>
      <div className="pergaminho">
        <h2>Seu desempenho por assunto</h2>
        <p className="mini">
          {prototipo
            ? "É isto que o Mestre vê no relatório (abaixo de 60% aparece “Reforçar”)."
            : "Suas respostas já foram enviadas para o relatório do Mestre."}
        </p>
        <table className="tabela-masmorra">
          <tbody>
            {assuntos.map((a) => (
              <tr key={a.assunto}>
                <td>{a.assunto}</td>
                <td>{a.acertos}/{a.total}</td>
                <td><span className={"selo " + (a.percentual < 60 ? "reforcar" : "ok")}>{a.percentual < 60 ? "Reforçar" : `${a.percentual}%`}</span></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <button className="botao-ouro" type="button" onClick={() => despachar({ tipo: "REINICIAR" })}>Jogar de novo</button>
      {prototipo && <Link className="link-claro" to="/masmorra/turma">Ver o modo turma (demonstração) →</Link>}
    </div>
  );
}

// mestre = { nome, avatar } do professor da sala (vem de entrar_na_sessao); sem ele, aparece um Mestre padrão.
export default function Masmorra({ fonte, disciplina = "Língua Portuguesa", nome = "", mestre = null, prototipo = false }) {
  const [jogo, despachar] = useReducer(regras, estadoInicial);
  const [personagem, setPersonagem] = usePersonagem(); // aparência do herói (salva no aparelho)
  const [questoes, setQuestoes] = useState(null);
  const [erro, setErro] = useState("");
  const [enviando, setEnviando] = useState(false);
  // Sorteia os monstros da partida (de novo a cada "Jogar de novo").
  const [ondas, setOndas] = useState(() => ondasDe(disciplina, true));
  useEffect(() => {
    if (jogo.fase === "escolha") setOndas(ondasDe(disciplina, true));
  }, [jogo.fase, disciplina]);
  const titulo = "Masmorra de " + disciplina;
  const marca = prototipo ? "Quizzes & Masmorras · protótipo" : "Quizzes & Masmorras";

  // Carrega as questões uma vez, ao abrir a masmorra.
  useEffect(() => {
    fonte.carregar().then(setQuestoes).catch((e) => setErro(e.message));
  }, [fonte]);

  // Depois de um acerto, avança sozinho (o erro espera o "Continuar", para ler a explicação).
  useEffect(() => {
    if (jogo.fase === "batalha" && jogo.resposta?.acertou) {
      const t = setTimeout(() => despachar({ tipo: "AVANCAR" }), 1300);
      return () => clearTimeout(t);
    }
  }, [jogo.fase, jogo.resposta]);

  // Sons: um para cada golpe e um para cada tela (baú, vitória, derrota).
  useEffect(() => {
    const tocar = { acerto: som.acerto, critico: som.critico, erro: som.erro, bloqueio: som.bloqueio }[jogo.efeito?.tipo];
    if (tocar) tocar();
  }, [jogo.efeito?.id]);
  useEffect(() => {
    if (jogo.fase === "bau") som.bau();
    if (jogo.fase === "vitoria") som.vitoria();
    if (jogo.fase === "derrota") som.derrota();
  }, [jogo.fase]);

  // Volta ao topo a cada tela nova.
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [jogo.fase, jogo.onda]);

  // Responder: a fonte corrige (no servidor, na sala real) e devolve o resultado para as regras.
  async function responder(i) {
    if (jogo.resposta || enviando) return;
    const questao = jogo.baralho[jogo.indice];
    setEnviando(true);
    setErro("");
    try {
      const resultado = await fonte.responder(questao, questao.opcoes[i].letra);
      despachar({ tipo: "RESPONDER", opcao: i, resultado });
    } catch (e) {
      setErro(e.message);
    }
    setEnviando(false);
  }

  async function usarPocao(id) {
    som.pocao();
    if (id !== "visao") return despachar({ tipo: "USAR_POCAO", pocao: id });
    setEnviando(true);
    try {
      const eliminar = await fonte.eliminar(jogo.baralho[jogo.indice]);
      despachar({ tipo: "USAR_POCAO", pocao: "visao", eliminar });
    } catch (e) {
      setErro(e.message);
    }
    setEnviando(false);
  }

  if (!questoes) {
    return (
      <div className="masmorra">
        <div className="tela centro">
          <p className="marca-masmorra">{marca}</p>
          <p className="texto-claro">{erro || "Abrindo a masmorra..."}</p>
        </div>
      </div>
    );
  }
  if (questoes.length === 0) {
    return (
      <div className="masmorra">
        <div className="tela centro">
          <h1 className="titulo-masmorra">Masmorra vazia!</h1>
          <p className="texto-claro">Não há questões para esta sala. Avise o Mestre.</p>
        </div>
      </div>
    );
  }

  return (
    <div className="masmorra">
      {jogo.fase === "escolha" && (
        <Preparacao
          ondas={ondas}
          titulo={titulo}
          marca={marca}
          prototipo={prototipo}
          personagem={personagem}
          onMudarPersonagem={setPersonagem}
          nome={nome}
          mestre={mestre}
          onComecar={(c) => despachar({ tipo: "ESCOLHER_CLASSE", classe: c, questoes })}
        />
      )}
      {jogo.fase === "batalha" && (
        <Batalha
          jogo={jogo}
          ondas={ondas}
          personagem={personagem}
          nome={nome}
          mestre={mestre}
          enviando={enviando}
          erro={erro}
          onResponder={responder}
          onPocao={usarPocao}
          onContinuar={() => despachar({ tipo: "AVANCAR" })}
        />
      )}
      {jogo.fase === "bau" && <Bau jogo={jogo} ondas={ondas} despachar={despachar} />}
      {jogo.fase === "derrota" && <Derrota jogo={jogo} ondas={ondas} personagem={personagem} despachar={despachar} />}
      {jogo.fase === "vitoria" && <Vitoria jogo={jogo} ondas={ondas} personagem={personagem} nome={nome} mestre={mestre} prototipo={prototipo} despachar={despachar} />}
    </div>
  );
}
