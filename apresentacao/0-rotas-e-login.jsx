// =====================================================================================
// PARTE 0: O MAPA DO SITE (ROTAS) E O LOGIN DO MESTRE
// Arquivos reais:
//   - src/App.jsx                         : rotas, linhas 68–85
//   - src/components/FormLoginMestre.jsx  : login, linha 14
//   - src/components/RequireMestre.jsx    : o "porteiro" das telas do Mestre
// Este arquivo é uma CÓPIA COMENTADA e resumida para estudo. O site usa os arquivos reais.
// =====================================================================================


// ------------------------------- PARTE A: AS ROTAS (App.jsx) -------------------------------
// Cada <Route> liga um ENDEREÇO do site a uma TELA (componente).
<Routes>
  <Route path="/" element={<Inicio />} />                                  {/* tela inicial */}
  <Route path="/mestre/entrar" element={<MestreEntrar />} />               {/* login do professor */}
  <Route path="/mestre" element={<RequireMestre>{(s) => <Painel sessao={s} />}</RequireMestre>} />
  {/*  RequireMestre é o "porteiro": só deixa ver o Painel quem fez login */}
  <Route path="/mestre/sessao/:id" element={<RequireMestre>{() => <Relatorio />}</RequireMestre>} />
  {/*  ":id" é uma parte variável do endereço: o código interno da sala */}
  <Route path="/jogar" element={<AprendizEntrar />} />                     {/* entrada do aluno */}
  <Route path="/jogar/masmorra" element={<JogarMasmorra />} />             {/* jogo solo */}
  <Route path="/jogar/turma" element={<JogarTurma />} />                   {/* modo turma, no celular */}
  <Route path="*" element={<NaoEncontrada />} />                           {/* qualquer outro endereço: 404 */}
</Routes>
// Em App.jsx, as telas também são carregadas "sob demanda" (lazy):
//   const Painel = carregar(() => import("./pages/Painel.jsx"));
// Assim o celular só baixa uma tela quando ela é aberta, e o site abre mais rápido.


// ------------------------------- PARTE B: O LOGIN (FormLoginMestre.jsx) -------------------------------
async function entrar(e) {
  e.preventDefault();                            // não recarregar a página
  setEnviando(true);
  // Quem confere o e-mail e a senha é o Supabase Auth, não o nosso código.
  // A senha nunca é guardada pelo site: vai direto para o Supabase, que guarda criptografada.
  const { error } = await sb.auth.signInWithPassword({ email: email.trim(), password: senha });
  setEnviando(false);
  if (error) {
    // Mensagens fáceis de entender para o professor:
    if (/invalid login credentials/i.test(error.message)) setErro("E-mail ou senha incorretos.");
    else setErro("Não conectou ao servidor. Tente de novo.");
    return;
  }
  navegar("/mestre");                            // deu certo: vai para o painel
}


// ------------------------------- PARTE C: O PORTEIRO (RequireMestre.jsx) -------------------------------
export default function RequireMestre({ children }) {
  const [estado, setEstado] = useState({ carregando: true, sessao: null });

  useEffect(() => {
    // Pergunta ao Supabase se tem alguém logado...
    sb.auth.getSession().then(({ data }) => setEstado({ carregando: false, sessao: data.session }));
    // ...e fica "escutando": se o professor clicar em Sair, a tela reage sozinha.
    const { data } = sb.auth.onAuthStateChange((_evento, sessao) => setEstado({ carregando: false, sessao }));
    return () => data.subscription.unsubscribe();   // limpeza: para de escutar ao sair da tela
  }, []);

  if (estado.carregando) return <p>Carregando...</p>;
  if (!estado.sessao) return <Navigate to="/mestre/entrar" replace />;   // sem login: vai para a tela de entrar
  return children(estado.sessao);                // com login: mostra a tela pedida (ex.: o Painel)
}

// -------------------------------------------------------------------------------------
// O QUE FALAR (cerca de 1 minuto):
// 1. "O App.jsx é o mapa do site: cada endereço mostra uma tela."
// 2. "As telas do professor passam pelo RequireMestre, um porteiro: sem login, ele manda para a tela de entrar."
// 3. "O login é feito pelo Supabase Auth. A senha não fica no meu código: o Supabase guarda criptografada."
// -------------------------------------------------------------------------------------
