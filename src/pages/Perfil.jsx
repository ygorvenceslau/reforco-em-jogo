// Meus dados (/mestre/perfil): o Mestre muda o próprio nome, a escola e a senha.
// O nome é o que a turma vê junto do personagem do Mestre.
// No banco, cada Mestre só pode alterar a própria linha e só estas colunas (RLS + grant no schema.sql).
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { sb } from "../lib/supabase.js";
import { problemaNaSenha, REGRA_SENHA } from "../lib/util.js";
import Pergaminho from "../components/Pergaminho.jsx";
import Icone from "../components/Icone.jsx";

const limpo = (t) => (t || "").trim().replace(/\s+/g, " ");

export default function Perfil({ sessao }) {
  const usuario = sessao.user;
  const [dados, setDados] = useState({ nome: "", escola: "" });
  const [carregado, setCarregado] = useState(false);
  const [msgDados, setMsgDados] = useState({ tipo: "", texto: "" });
  const [salvandoDados, setSalvandoDados] = useState(false);
  const [senha, setSenha] = useState({ nova: "", repetir: "" });
  const [msgSenha, setMsgSenha] = useState({ tipo: "", texto: "" });
  const [salvandoSenha, setSalvandoSenha] = useState(false);

  useEffect(() => {
    sb.from("professor").select("nome, escola").eq("id", usuario.id).maybeSingle().then(({ data }) => {
      setDados({ nome: data?.nome || "", escola: data?.escola || "" });
      setCarregado(true);
    });
  }, [usuario.id]);

  async function salvarDados(e) {
    e.preventDefault();
    const nome = limpo(dados.nome);
    const escola = limpo(dados.escola);
    if (!nome) return setMsgDados({ tipo: "erro", texto: "O nome não pode ficar vazio." });
    setSalvandoDados(true);
    // .select("id") devolve a linha alterada: lista vazia = o banco não deixou salvar.
    const { data, error } = await sb.from("professor").update({ nome, escola: escola || null }).eq("id", usuario.id).select("id");
    setSalvandoDados(false);
    if (error || !data?.length) {
      return setMsgDados({ tipo: "erro", texto: "Não deu para salvar. Se continuar, rode o schema.sql atualizado no Supabase." });
    }
    setDados({ nome, escola });
    setMsgDados({ tipo: "ok", texto: "Dados salvos!" });
  }

  async function trocarSenha(e) {
    e.preventDefault();
    const problema = problemaNaSenha(senha.nova);
    if (problema) return setMsgSenha({ tipo: "erro", texto: problema });
    if (senha.nova !== senha.repetir) return setMsgSenha({ tipo: "erro", texto: "As duas senhas não são iguais." });
    setSalvandoSenha(true);
    // A senha é trocada pelo Supabase Auth (ela nunca fica guardada no nosso banco).
    const { error } = await sb.auth.updateUser({ password: senha.nova });
    setSalvandoSenha(false);
    if (error) {
      const m = error.message || "";
      return setMsgSenha({ tipo: "erro", texto: /different from the old/i.test(m) ? "A senha nova precisa ser diferente da atual." : "Não deu para trocar a senha. Tente de novo." });
    }
    setSenha({ nova: "", repetir: "" });
    setMsgSenha({ tipo: "ok", texto: "Senha trocada!" });
  }

  const Mensagem = ({ m }) => (m.texto ? <p className={m.tipo === "ok" ? "aviso-ok" : "erro"} role={m.tipo === "ok" ? "status" : "alert"}>{m.texto}</p> : null);

  return (
    <main>
      <Link to="/mestre">‹ Painel</Link>
      <h1>Meus dados</h1>
      <p className="muted">E-mail da conta: <b>{usuario.email}</b></p>

      <Pergaminho>
        <form onSubmit={salvarDados}>
          <h2><Icone nome="mestre" /> Perfil</h2>
          <label htmlFor="p-nome">Seu nome (é o que a turma vê)</label>
          <input id="p-nome" required maxLength={60} autoComplete="name" disabled={!carregado}
            value={dados.nome} onChange={(e) => setDados({ ...dados, nome: e.target.value })} placeholder="Ex.: Professora Maria" />
          <label htmlFor="p-escola">Escola ou grupo (opcional)</label>
          <input id="p-escola" maxLength={80} disabled={!carregado}
            value={dados.escola} onChange={(e) => setDados({ ...dados, escola: e.target.value })} />
          <Mensagem m={msgDados} />
          <button className="btn" type="submit" disabled={salvandoDados || !carregado}>{salvandoDados ? "Salvando..." : "Salvar dados"}</button>
        </form>
      </Pergaminho>

      <Pergaminho>
        <form onSubmit={trocarSenha}>
          <h2><Icone nome="escudo" /> Trocar a senha</h2>
          <label htmlFor="p-senha">Senha nova</label>
          <input id="p-senha" type="password" autoComplete="new-password" value={senha.nova}
            onChange={(e) => setSenha({ ...senha, nova: e.target.value })} aria-describedby="p-regra" />
          <p id="p-regra" className="muted dica">{REGRA_SENHA}</p>
          <label htmlFor="p-senha2">Repita a senha nova</label>
          <input id="p-senha2" type="password" autoComplete="new-password" value={senha.repetir}
            onChange={(e) => setSenha({ ...senha, repetir: e.target.value })} />
          <Mensagem m={msgSenha} />
          <button className="btn" type="submit" disabled={salvandoSenha}>{salvandoSenha ? "Trocando..." : "Trocar senha"}</button>
        </form>
      </Pergaminho>

      <p className="muted dica">
        Seu personagem de Mestre fica no <Link to="/mestre">painel</Link>. Para apagar uma disciplina ou um assunto que você criou,
        vá em <Link to="/mestre/questoes">Questões</Link>.
      </p>
    </main>
  );
}
