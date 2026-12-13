// Lousa do Mestre no modo turma: para projetar na sala.
// Mostra o código para os aprendizes entrarem, o chefão com a vida da turma e os golpes.
// A cada 2 segundos pergunta ao servidor o estado da batalha (estado_turma_mestre).
// Só os acertos aparecem: ninguém é exposto por errar.
import { useEffect, useRef, useState } from "react";
import QRCode from "qrcode";
import { Link, useParams } from "react-router-dom";
import { sb } from "../lib/supabase.js";
import { ondasDe } from "../masmorra/dados.js";
import { BarraVida } from "../masmorra/Questao.jsx";
import { EfeitoAtaque } from "../masmorra/Efeitos.jsx";
import Monstro from "../masmorra/Monstro.jsx";
import MestreFala from "../masmorra/MestreFala.jsx";
import { lerMestreLocal } from "../components/PersonagemMestre.jsx";
import Icone from "../components/Icone.jsx";
import { apelidoImproprio } from "../lib/apelido.js";
import { som, BotaoSom } from "../masmorra/sons.jsx";
import "../masmorra/masmorra.css";

// Vida do chefão: 5 golpes por aprendiz (mínimo 10), para a batalha durar alguns minutos.
const vidaPara = (aprendizes) => Math.max(10, aprendizes * 5);

export default function Lousa() {
  const { id } = useParams();
  const [sala, setSala] = useState(null);
  const [estado, setEstado] = useState(null);
  const [erro, setErro] = useState("");
  const [qr, setQr] = useState("");
  // Apelidos que o Mestre escondeu da lousa (só nesta tela; o relatório continua com o nome).
  const [ocultos, setOcultos] = useState([]);
  const [mestre, setMestre] = useState(null); // nome e personagem do Mestre (o RLS devolve só a própria linha)
  const danoAnterior = useRef(null);

  useEffect(() => {
    sb.from("professor").select("nome, avatar").maybeSingle().then(async ({ data, error }) => {
      if (error) ({ data } = await sb.from("professor").select("nome").maybeSingle());
      setMestre({ nome: data?.nome || "Mestre", avatar: data?.avatar || lerMestreLocal() });
    });
  }, []);

  useEffect(() => {
    sb.from("sessao").select("codigo, disciplina, serie, ativa, modo").eq("id", id).maybeSingle()
      .then(({ data, error }) => (error || !data ? setErro("Sala não encontrada.") : setSala(data)));
  }, [id]);

  useEffect(() => {
    let ativo = true;
    async function atualizar() {
      const { data, error } = await sb.rpc("estado_turma_mestre", { p_sessao: id });
      if (!ativo) return;
      if (error) setErro("Sem conexão com o servidor.");
      else if (data) { setErro(""); setEstado(data); }
    }
    atualizar();
    const t = setInterval(atualizar, 2000);
    return () => {
      ativo = false;
      clearInterval(t);
    };
  }, [id]);

  // QR Code com o link da sala: a turma entra apontando a câmera do celular.
  useEffect(() => {
    if (!sala) return;
    // Gerado como SVG (texto), e não com canvas: navegadores como o Brave bloqueiam o canvas por privacidade.
    QRCode.toString(location.origin + "/jogar?codigo=" + sala.codigo, { type: "svg", margin: 1 })
      .then((svg) => setQr("data:image/svg+xml;charset=utf-8," + encodeURIComponent(svg)))
      .catch(() => setQr(""));
  }, [sala?.codigo]);

  // Som a cada golpe novo e fanfarra quando a turma vence.
  useEffect(() => {
    if (!estado?.iniciada) return;
    const anterior = danoAnterior.current;
    danoAnterior.current = estado.dano;
    if (anterior === null || estado.dano <= anterior) return;
    if (estado.dano >= estado.vida_max) som.vitoria();
    else som.acerto();
  }, [estado?.dano, estado?.iniciada]);

  function telaCheia() {
    if (document.fullscreenElement) document.exitFullscreen?.();
    else document.documentElement.requestFullscreen?.();
  }

  async function encerrar() {
    if (!window.confirm("Encerrar a sala? Ninguém mais consegue entrar nem responder.")) return;
    const { error } = await sb.from("sessao").update({ ativa: false }).eq("id", id);
    if (error) return setErro("Não deu para encerrar a sala.");
    setSala({ ...sala, ativa: false });
  }

  async function comecar() {
    danoAnterior.current = null;
    const { error } = await sb.rpc("iniciar_turma", { p_sessao: id, p_vida: vidaPara(estado?.aprendizes || 0) });
    if (error) return setErro("Não deu para começar a batalha.");
    const { data } = await sb.rpc("estado_turma_mestre", { p_sessao: id });
    if (data) setEstado(data);
  }

  if (!sala || !estado) {
    return <div className="masmorra"><div className="tela"><p className="texto-claro">{erro || "Abrindo a lousa..."}</p></div></div>;
  }

  const chefao = ondasDe(sala.disciplina)[2];
  const link = location.origin + "/jogar?codigo=" + sala.codigo;
  const vida = Math.max(0, estado.vida_max - estado.dano);
  const vencida = estado.iniciada && vida <= 0;

  return (
    <div className="masmorra">
      <div className="tela larga">
        <div className="topo-batalha">
          <Link className="link-claro" to="/mestre">‹ Painel</Link>
          <span className="acoes-lousa">
            <span className="onda">{sala.serie} · {sala.disciplina}{sala.ativa ? "" : " · encerrada"}</span>
            <BotaoSom />
            <button type="button" className="botao-icone" onClick={telaCheia} title="Tela cheia" aria-label="Tela cheia"><Icone nome="tela-cheia" /></button>
            {sala.ativa && <button type="button" className="botao-icone" onClick={encerrar} title="Encerrar sala">Encerrar</button>}
          </span>
        </div>

        {!estado.iniciada && (
          <div className="lousa centro">
            <div className="entrada-lousa">
              <div>
                <p className="rotulo">Entre pelo celular</p>
                <p className="codigo-lousa">{sala.codigo}</p>
                <p className="texto-claro">{link.replace(/^https?:\/\//, "")}</p>
              </div>
              {qr && (
                <div>
                  <div className="qr-lousa"><img src={qr} alt={"QR Code para entrar na sala " + sala.codigo} /></div>
                  <p className="mini claro">Aponte a câmera</p>
                </div>
              )}
            </div>
            <div className="duelo-lousa">
              {mestre && <MestreFala mestre={mestre} />}
              <div>
                <div className="monstro chefao-grande" style={{ "--cor": chefao.cor }}><Monstro tipo={chefao.tipo} cor={chefao.cor} nome={chefao.nome} /></div>
                <p className="nome-monstro">{chefao.nome}</p>
              </div>
            </div>
            <p className="titulo-masmorra">{estado.aprendizes} aprendiz(es) na sala</p>
            <button className="botao-ouro" type="button" onClick={comecar} disabled={!sala.ativa}>
              <Icone nome="espadas" /> Começar a batalha
            </button>
            <p className="mini claro">A vida do chefão é calculada pelo número de aprendizes: {vidaPara(estado.aprendizes)} de vida agora.</p>
          </div>
        )}

        {estado.iniciada && (
          <div className="duas-telas">
            <section className="lousa" style={{ "--cor": chefao.cor }}>
              <p className="rotulo">Código {sala.codigo} · {estado.aprendizes} aprendiz(es)</p>
              <div className="palco">
                <div className={"monstro chefao-grande" + (vencida ? " desencantado" : estado.dano ? " levou-golpe" : "")} key={estado.dano}>
                  {vencida ? <Icone nome="brilho" /> : <Monstro tipo={chefao.tipo} cor={chefao.cor} nome={chefao.nome} />}
                </div>
                <div className="sombra" />
                {estado.dano > 0 && !vencida && <EfeitoAtaque key={"fx" + estado.dano} classe="guerreiro" />}
              </div>
              <p className="nome-monstro">{chefao.nome}</p>
              <BarraVida atual={vida} max={estado.vida_max} grande />
              {vencida && <p className="titulo-masmorra"><Icone nome="trofeu" /> A turma venceu!</p>}
              {vencida && mestre && <MestreFala mestre={mestre} compacto texto="Muito bem, turma! Vocês desencantaram o chefão juntos." />}
            </section>
            <section className="celular">
              {qr && sala.ativa && !vencida && (
                <div className="qr-batalha">
                  <img src={qr} alt={"QR Code para entrar na sala " + sala.codigo} />
                  <span>Chegou agora? Aponte a câmera ou use o código <b>{sala.codigo}</b></span>
                </div>
              )}
              <p className="rotulo"><Icone nome="espadas" /> Golpes da turma</p>
              <ul className="feed">
                {estado.golpes.map((g) => {
                  // Apelido escondido pelo Mestre (ou impróprio) aparece como "Um aprendiz".
                  const escondido = ocultos.includes(g.nome) || apelidoImproprio(g.nome);
                  return (
                    <li key={g.id}>
                      <Icone nome="espadas" /> {escondido ? "Um aprendiz" : g.nome} acertou! −1
                      {!escondido && (
                        <button type="button" className="ocultar-nome" onClick={() => setOcultos((o) => [...o, g.nome])}
                          title="Esconder este apelido da lousa"><Icone nome="esconder" /> esconder</button>
                      )}
                    </li>
                  );
                })}
                {estado.golpes.length === 0 && <li className="vazio">A batalha começou! Respondam no celular…</li>}
              </ul>
              <p className="mini claro">Total de acertos: {estado.dano} · Algum apelido inadequado? Clique em “esconder”.</p>
              {vencida && (
                <>
                  <button className="botao-ouro" type="button" onClick={comecar}>Nova batalha</button>
                  <Link className="link-claro" to={"/mestre/sessao/" + id}>Ver relatório da sala →</Link>
                </>
              )}
            </section>
          </div>
        )}
        {erro && <p className="aviso-batalha ruim">{erro}</p>}
      </div>
    </div>
  );
}
