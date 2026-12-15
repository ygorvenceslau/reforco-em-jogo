// Painel do Mestre: criar salas (sessões), ver o código/link e gerenciar as salas anteriores.
// O Mestre só enxerga as próprias salas: quem garante isso é o RLS do banco.
import { useEffect, useMemo, useRef, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import QRCode from "qrcode";
import { sb } from "../lib/supabase.js";
import { formatarData, ordenarAnos } from "../lib/util.js";
import Chips from "../components/Chips.jsx";
import Icone from "../components/Icone.jsx";
import PersonagemMestre, { lerMestreLocal } from "../components/PersonagemMestre.jsx";

// Valor especial dos chips "+ Nova série" e "+ Nova matéria".
const NOVA = "__nova__";

export default function Painel({ sessao }) {
  const navegar = useNavigate();
  const usuario = sessao.user;

  const [nome, setNome] = useState("");
  const [avatar, setAvatar] = useState(null); // personagem do Mestre
  const [habilidades, setHabilidades] = useState([]);
  const [ano, setAno] = useState("");
  const [disciplina, setDisciplina] = useState("");
  const [habilidadeId, setHabilidadeId] = useState(""); // "" = todas as habilidades
  const [fonte, setFonte] = useState("todas"); // de onde vêm as questões: padrao, minhas ou todas
  const [modo, setModo] = useState("solo"); // masmorra solo ou turma contra o chefão
  const [salas, setSalas] = useState(null);
  const [nova, setNova] = useState(null);
  const [qr, setQr] = useState(""); // QR Code da sala recém-criada
  const refNova = useRef(null); // quadro "Sala criada!", para rolar até ele no celular
  const [erro, setErro] = useState("");
  const [criando, setCriando] = useState(false);
  const [copiado, setCopiado] = useState(false);
  const [previa, setPrevia] = useState(null); // questões que a sala vai usar
  const [verPrevia, setVerPrevia] = useState(false);

  // Ao abrir a tela: nome do Mestre, habilidades disponíveis e salas.
  useEffect(() => {
    // Nome e personagem do Mestre. Se o banco ainda não tiver a coluna avatar (schema antigo),
    // busca só o nome e usa o personagem guardado neste aparelho.
    sb.from("professor").select("nome, avatar").eq("id", usuario.id).maybeSingle().then(async ({ data, error }) => {
      if (error) ({ data } = await sb.from("professor").select("nome").eq("id", usuario.id).maybeSingle());
      setNome(data ? data.nome : "");
      setAvatar(data?.avatar || lerMestreLocal());
    });
    sb.from("habilidade").select("*").order("id").then(({ data, error }) => {
      if (error) return setErro("Não foi possível carregar os assuntos.");
      setHabilidades(data);
      if (data.length) setAno(ordenarAnos(new Set(data.map((h) => h.serie)))[0]);
    });
    carregarSalas();
  }, []);

  // Listas dos filtros: anos → disciplinas daquele ano → habilidades daquele ano e disciplina.
  const anos = useMemo(() => ordenarAnos(new Set(habilidades.map((h) => h.serie))), [habilidades]);
  const disciplinas = useMemo(
    () => [...new Set(habilidades.filter((h) => h.serie === ano).map((h) => h.disciplina))].sort(),
    [habilidades, ano]
  );
  const opcoes = habilidades.filter((h) => h.serie === ano && h.disciplina === disciplina);

  // Quando muda o ano, escolhe a primeira disciplina dele.
  useEffect(() => {
    setDisciplina(disciplinas[0] || "");
    setHabilidadeId("");
  }, [ano, disciplinas.join("|")]);

  // Prévia: as mesmas questões que o banco vai sortear para a sala (mesma série, disciplina,
  // assunto e fonte). O RLS já limita às padrão e às deste Mestre.
  useEffect(() => {
    const ids = (habilidadeId ? opcoes.filter((h) => String(h.id) === String(habilidadeId)) : opcoes).map((h) => h.id);
    if (!ids.length) return setPrevia([]);
    let consulta = sb.from("questao")
      .select("id, habilidade_id, enunciado, alt_a, alt_b, alt_c, alt_d, correta, explicacao, professor_id")
      .in("habilidade_id", ids).order("id");
    if (fonte === "padrao") consulta = consulta.is("professor_id", null);
    if (fonte === "minhas") consulta = consulta.eq("professor_id", usuario.id);
    setPrevia(null);
    // "valida" descarta a resposta de uma busca antiga, se os filtros mudaram nesse meio-tempo.
    let valida = true;
    consulta.then(({ data, error }) => {
      if (valida) setPrevia(error ? [] : data);
    });
    return () => {
      valida = false;
    };
  }, [ano, disciplina, habilidadeId, fonte, habilidades.length]);

  async function carregarSalas() {
    // Não filtramos por Mestre aqui: o RLS já devolve só as salas dele.
    // participante(count) conta quantos aprendizes entraram.
    const { data, error } = await sb
      .from("sessao")
      .select("id, codigo, habilidade_id, disciplina, serie, ativa, criada_em, modo, participante(count)")
      .order("criada_em", { ascending: false });
    if (error) return setErro("Não foi possível carregar as salas.");
    setSalas(data);
  }

  async function criarSala() {
    setErro("");
    if (!ano || !disciplina) return setErro("Escolha a série e a disciplina.");
    if (previa && previa.length === 0) return setErro("Não há questões com essas escolhas. Crie as suas em Questões.");
    setCriando(true);
    // O código de 6 caracteres é gerado pelo próprio banco (default gerar_codigo()).
    const { data, error } = await sb
      .from("sessao")
      .insert({
        professor_id: usuario.id,
        habilidade_id: habilidadeId ? Number(habilidadeId) : null,
        disciplina,
        serie: ano,
        fonte,
        modo,
      })
      .select("id, codigo, modo")
      .single();
    setCriando(false);
    if (error) return setErro("Não deu para criar a sala. Tente de novo.");
    mostrarSala(data, true);
    carregarSalas();
  }

  // Mostra o quadro da sala (código, QR Code e botões): ao criar ou ao clicar em "QR Code" numa sala aberta.
  function mostrarSala(sala, criada = false) {
    setCopiado(false);
    setNova({ id: sala.id, codigo: sala.codigo, modo: sala.modo, criada, link: location.origin + "/jogar?codigo=" + sala.codigo });
  }

  // QR Code com o link da sala (nos dois modos): o aluno aponta a câmera e só digita o apelido.
  useEffect(() => {
    if (!nova) return setQr("");
    QRCode.toString(nova.link, { type: "svg", margin: 1 })
      .then((svg) => setQr("data:image/svg+xml;charset=utf-8," + encodeURIComponent(svg)))
      .catch(() => setQr(""));
    // No celular o quadro fica abaixo do formulário: rola até ele. No computador ele já aparece ao lado.
    setTimeout(() => refNova.current?.scrollIntoView({ behavior: "smooth", block: "nearest" }), 50);
  }, [nova?.link]);

  async function copiarLink() {
    try {
      await navigator.clipboard.writeText(nova.link);
      setCopiado(true);
      setTimeout(() => setCopiado(false), 2000);
    } catch {
      setErro("Não deu para copiar. Selecione o link e copie.");
    }
  }

  // Encerrar/Reabrir: com ativa = false, ninguém mais entra nem responde.
  async function alternar(sala) {
    const { error } = await sb.from("sessao").update({ ativa: !sala.ativa }).eq("id", sala.id);
    if (error) return setErro("Não deu para mudar a sala.");
    if (sala.ativa && nova && nova.id === sala.id) setNova(null); // sala encerrada: esconde o QR Code
    carregarSalas();
  }

  // Excluir apaga a sala, os aprendizes e as respostas dela ("on delete cascade" no banco).
  async function excluir(sala) {
    const ok = window.confirm(
      "Excluir a sala " + sala.codigo + "? Os aprendizes e as respostas dela serão apagados. Não dá para desfazer."
    );
    if (!ok) return;
    const { error } = await sb.from("sessao").delete().eq("id", sala.id);
    if (error) return setErro("Não deu para excluir a sala.");
    if (nova && nova.id === sala.id) setNova(null);
    carregarSalas();
  }

  async function sair() {
    await sb.auth.signOut();
    navegar("/");
  }

  const nomeHabilidade = (id) => (habilidades.find((h) => h.id === id) || {}).nome || "Todos os assuntos";

  return (
    <main className="painel">
      <p className="marca">Quizzes &amp; Masmorras</p>
      <h1>Painel do Mestre</h1>
      <p className="muted">{usuario.email}</p>
      <PersonagemMestre usuarioId={usuario.id} nome={nome} avatar={avatar} onSalvo={setAvatar} />
      <div className="atalhos-painel">
        <Link className="btn outline botao-questoes" to="/mestre/questoes"><Icone nome="questoes" /> Questões (padrão e minhas)</Link>
        <Link className="btn outline" to="/mestre/perfil"><Icone nome="mestre" /> Meus dados</Link>
      </div>

      <div className="painel-grade">
      <div className="card">
        <h2>Criar sala</h2>
        {/* "+ Nova série" e "+ Nova matéria" levam para criar questões: a série ou matéria nova aparece aqui em seguida. */}
        <Chips rotulo="Série / ano" valor={ano}
          onEscolher={(a) => (a === NOVA ? navegar("/mestre/questoes?nova=1") : setAno(a))}
          opcoes={[...anos.map((a) => ({ valor: a, rotulo: a })), { valor: NOVA, rotulo: "+ Nova série" }]} />
        <Chips rotulo="Disciplina" valor={disciplina}
          onEscolher={(d) => (d === NOVA ? navegar("/mestre/questoes?nova=1&serie=" + encodeURIComponent(ano)) : (setDisciplina(d), setHabilidadeId("")))}
          opcoes={[...disciplinas.map((d) => ({ valor: d, rotulo: d })), { valor: NOVA, rotulo: "+ Nova matéria" }]} />
        <p className="muted dica outra-materia">
          Qualquer matéria e qualquer nível (Ensino Médio, cursos, pré-vestibular...): crie as questões uma a uma ou{" "}
          <Link to={"/mestre/questoes?colar=1&serie=" + encodeURIComponent(ano)}>cole várias de uma vez</Link>.
        </p>
        <Chips rotulo="Assunto" valor={String(habilidadeId)} onEscolher={(v) => setHabilidadeId(v)}
          opcoes={[{ valor: "", rotulo: "Todos (misturar)" }, ...opcoes.map((h) => ({ valor: String(h.id), rotulo: h.nome + (h.professor_id ? " (sua)" : "") }))]} />
        <Chips rotulo="Questões" valor={fonte} onEscolher={setFonte}
          opcoes={[{ valor: "todas", rotulo: "Padrão + minhas" }, { valor: "padrao", rotulo: "Só as padrão" }, { valor: "minhas", rotulo: "Só as minhas" }]} />

        <div className="previa" aria-live="polite">
          <div className="previa-topo">
            <strong>
              {previa === null ? "Contando questões..." : previa.length === 0
                ? <><Icone nome="aviso" /> Nenhuma questão com essas escolhas</>
                : <><Icone nome="lista" /> {previa.length} questão(ões) nesta sala</>}
            </strong>
            {previa && previa.length > 0 && (
              <button className="btn pequeno outline" type="button" onClick={() => setVerPrevia(!verPrevia)}>
                {verPrevia ? "Esconder" : "Ver as questões"}
              </button>
            )}
          </div>
          {previa && previa.length === 0 && (
            <p className="muted dica">Escolha outro assunto ou <Link to="/mestre/questoes">crie as suas questões</Link>.</p>
          )}
          {previa && previa.length > 0 && previa.length < 13 && (
            <p className="muted dica">Com poucas questões, os monstros ficam com menos vida: quem acerta tudo não repete nenhuma.</p>
          )}
          {verPrevia && previa && (
            <ol className="previa-lista">
              {previa.map((q) => (
                <li key={q.id}>
                  {q.enunciado}
                  <small>
                    Certa: <span className="certa">{q["alt_" + q.correta.toLowerCase()]}</span>
                    {" · "}{q.professor_id ? "sua" : "padrão"}
                    {" · "}{(opcoes.find((h) => h.id === q.habilidade_id) || {}).nome}
                  </small>
                </li>
              ))}
            </ol>
          )}
        </div>

        <label>Modo de jogo</label>
        <div className="grupo-opcoes" role="radiogroup">
          {[
            ["solo", <><Icone nome="espada" /> Masmorra solo</>, "Cada aprendiz cria o personagem e enfrenta 3 ondas e um chefão no próprio ritmo."],
            ["turma", <><Icone nome="dragao" /> Turma contra o chefão</>, "Todos atacam o mesmo chefão, projetado na lousa. A turma vence junta."],
          ].map(([valor, titulo, texto]) => (
            <label key={valor} className={"opcao-radio" + (modo === valor ? " marcada" : "")}>
              <input type="radio" name="modo" value={valor} checked={modo === valor} onChange={() => setModo(valor)} />
              <span><strong>{titulo}</strong><small>{texto}</small></span>
            </label>
          ))}
        </div>
        <button className="btn" type="button" onClick={criarSala} disabled={criando || !habilidades.length || (previa && previa.length === 0)}>
          {criando ? "Criando..." : "Criar sala"}
        </button>
        {erro && <p className="erro" role="alert">{erro}</p>}

      </div>

      <div className="coluna-painel">
      {nova && (
        <div className="card sala-criada" ref={refNova}>
          <div className="linha">
            <h2>{nova.criada ? "Sala criada!" : "Sala " + nova.codigo}</h2>
            <button className="btn pequeno outline" type="button" onClick={() => setNova(null)}>Fechar</button>
          </div>
          <div className="sala-criada-grade">
            <div>
              <p className="muted">Código para os aprendizes:</p>
              <p className="codigo">{nova.codigo}</p>
              <p className="muted">{nova.modo === "turma" ? "Modo turma contra o chefão" : "Modo masmorra solo"}</p>
            </div>
            {qr && (
              <div className="qr-painel">
                <img src={qr} alt={"QR Code para entrar na sala " + nova.codigo} />
                <p className="muted">Aponte a câmera do celular: o aluno só digita o nome.</p>
              </div>
            )}
          </div>
          <p className="muted">Link direto: <a className="quebra" href={nova.link} target="_blank" rel="noopener">{nova.link}</a></p>
          <div className="botoes-sala-criada">
            <button className="btn outline" type="button" onClick={copiarLink}>{copiado ? "Link copiado!" : "Copiar link"}</button>
            {nova.modo === "turma" && (
              <Link className="btn" to={"/mestre/sessao/" + nova.id + "/lousa"}><Icone nome="dragao" /> Abrir a lousa</Link>
            )}
            <Link className="btn outline" to={"/mestre/sessao/" + nova.id}><Icone nome="ao-vivo" /> Acompanhar ao vivo</Link>
          </div>
        </div>
      )}

      <div className="card">
        <h2>Minhas salas</h2>
        {salas === null && <p className="muted">Carregando...</p>}
        {salas && salas.length === 0 && <p className="muted">Nenhuma sala ainda. Crie a primeira em "Criar sala".</p>}
        {salas && salas.map((s) => (
          <div className="sessao-item" key={s.id}>
            <div className="linha">
              <strong>{s.codigo}</strong>
              <span className={"selo " + (s.ativa ? "ok" : "fechada")}>{s.ativa ? "Aberta" : "Encerrada"}</span>
            </div>
            <p className="muted">
              {s.modo === "turma" ? <><Icone nome="dragao" /> Turma</> : <><Icone nome="espada" /> Solo</>} · {s.serie} · {s.disciplina} · {nomeHabilidade(s.habilidade_id)}<br />
              {formatarData(s.criada_em)} · {(s.participante[0] || {}).count || 0} aprendiz(es)
            </p>
            <div className="linha">
              <span style={{ display: "flex", gap: 8 }}>
                <Link className="btn pequeno" to={"/mestre/sessao/" + s.id}>{s.ativa ? <><Icone nome="ao-vivo" /> Ao vivo</> : "Relatório"}</Link>
                {s.modo === "turma" && <Link className="btn pequeno" to={"/mestre/sessao/" + s.id + "/lousa"}>Lousa</Link>}
                {s.ativa && (
                  <button className="btn pequeno outline" type="button" onClick={() => mostrarSala(s)}>QR Code</button>
                )}
              </span>
              <span style={{ display: "flex", gap: 8 }}>
                <button className="btn pequeno outline" type="button" onClick={() => alternar(s)}>
                  {s.ativa ? "Encerrar" : "Reabrir"}
                </button>
                <button className="btn pequeno perigo" type="button" onClick={() => excluir(s)}>Excluir</button>
              </span>
            </div>
          </div>
        ))}
      </div>
      </div>
      </div>

      <button className="btn outline botao-sair" type="button" onClick={sair}>Sair</button>
    </main>
  );
}
