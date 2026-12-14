// Tela inicial: apresenta o jogo ("Aprenda jogando"), explica como funciona
// e já traz a entrada do Aprendiz e o login/cadastro do Mestre.
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { obterSb } from "../lib/obterSb.js";
import FormAprendiz from "../components/FormAprendiz.jsx";
import FormLoginMestre from "../components/FormLoginMestre.jsx";
import Monstro from "../masmorra/Monstro.jsx";
import Heroi from "../masmorra/Heroi.jsx";
import Icone from "../components/Icone.jsx";
import Pergaminho from "../components/Pergaminho.jsx";
import "../masmorra/masmorra.css";

// Desfile de monstros da tela inicial (desenhos de Monstro.jsx).
const DESFILE = [
  ["geleca", "#b07cff"], ["morcego", "#8f7cff"], ["sapo", "#6bdc7a"],
  ["robo", "#8fd3ff"], ["polvo", "#ff8ad1"], ["dragao", "#ff9f5e"],
];

const PASSOS = [
  {
    icone: "mestre",
    titulo: "O Mestre cria a sala",
    texto: "Escolhe a série, a matéria (qualquer uma) e o assunto, vê as questões antes e decide o modo: masmorra solo ou a turma toda contra um chefão na lousa.",
  },
  {
    icone: "espadas",
    titulo: "Os aprendizes criam o herói e entram na aventura",
    texto: "Pelo celular, com o código ou o QR Code. Cada um monta o seu personagem; cada acerto é um ataque, e cada erro traz uma explicação curta.",
  },
  {
    icone: "pergaminho",
    titulo: "O Mestre acompanha ao vivo",
    texto: "Vê, durante a aula, as questões que mais confundiram a turma, quem precisa de ajuda e em qual assunto.",
  },
];

export default function Inicio() {
  const [mestre, setMestre] = useState(null);

  // Se o Mestre já está conectado, a tela mostra um atalho para o painel em vez do login.
  useEffect(() => {
    let ativo = true;
    obterSb()
      .then((sb) => sb.auth.getSession())
      .then(({ data }) => ativo && setMestre(data.session?.user || null))
      .catch(() => {}); // sem internet: a tela continua com o login
    return () => { ativo = false; };
  }, []);

  return (
    <div className="masmorra inicio">
      <div className="inicio-grade">
        <section className="inicio-hero">
          <p className="marca-masmorra">Quizzes &amp; Masmorras</p>
          <h1 className="titulo-inicio">Aprenda jogando</h1>
          <Pergaminho className="intro-rolo">
            <p className="subtitulo-inicio">
              O reforço escolar vira uma aventura: crie seu herói e responda questões para desencantar monstros,
              sozinho ou com a turma toda.
            </p>
          </Pergaminho>
          <div className="desfile" aria-hidden="true">
            <span><Heroi tamanho="1.55em" /></span>
            {DESFILE.map((m, i) => (
              <span key={m[0]} style={{ animationDelay: i * 0.25 + "s" }}><Monstro tipo={m[0]} cor={m[1]} tamanho="1.55em" /></span>
            ))}
          </div>
          <Link className="botao-ouro" to="/masmorra"><Icone nome="espadas" /> Experimentar agora (sem cadastro)</Link>
          <div className="selos-inicio">
            <span><Icone nome="livro" /> 397 questões prontas em 7 matérias</span>
            <span><Icone nome="lapis" /> Crie para qualquer matéria, série ou assunto</span>
            <span><Icone nome="som" /> Questões lidas em voz alta</span>
            <span><Icone nome="escudo" /> Grátis, sem anúncios</span>
          </div>
        </section>

        <section className="inicio-acesso">
          <div className="painel-form">
            <h2><Icone nome="aprendiz" /> Sou Aprendiz</h2>
            <p className="mini">Tenho um código e quero jogar. Não precisa de e-mail nem senha.</p>
            <FormAprendiz botao="Entrar na masmorra" />
          </div>

          <div className="painel-form">
            <h2><Icone nome="mestre" /> Sou Mestre</h2>
            {mestre ? (
              <>
                <p className="mini">Você está conectado como {mestre.email}.</p>
                <Link className="btn" to="/mestre">Ir para o painel</Link>
              </>
            ) : (
              <>
                <p className="mini">Para docentes, monitores ou quem quer reunir amigos para estudar.</p>
                <FormLoginMestre />
                <Link className="btn outline" style={{ marginTop: 10 }} to="/mestre/cadastro">Criar conta de Mestre</Link>
              </>
            )}
          </div>
        </section>

        <section className="inicio-passos">
          <Pergaminho>
          <h2>Como funciona</h2>
          <div className="passos">
            {PASSOS.map((p, i) => (
              <div className="passo" key={i}>
                <span className="passo-icone"><Icone nome={p.icone} /></span>
                <div>
                  <strong>{i + 1}. {p.titulo}</strong>
                  <p>{p.texto}</p>
                </div>
              </div>
            ))}
          </div>
          </Pergaminho>
          <p className="rodape-inicio">
            <Link className="link-claro" to="/privacidade">Privacidade e créditos</Link> · Projeto acadêmico de reforço escolar
          </p>
        </section>
      </div>
    </div>
  );
}
