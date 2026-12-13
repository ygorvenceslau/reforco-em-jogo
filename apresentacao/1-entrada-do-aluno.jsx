// =====================================================================================
// TELA 1: ENTRADA DO ALUNO (o aprendiz digita o código da sala e um apelido)
// Arquivo real: src/components/FormAprendiz.jsx
// Este arquivo é uma CÓPIA COMENTADA para estudo. O site usa o arquivo real.
// =====================================================================================

// "import" traz ferramentas de outros arquivos ou bibliotecas para usar aqui.
import { useEffect, useState } from "react";            // ferramentas do React: estado e efeito
import { useNavigate } from "react-router-dom";         // ferramenta para mudar de tela (de página)
import { obterSb } from "../lib/obterSb.js";            // conexão com o Supabase (nosso back-end)
import { apelidoImproprio } from "../lib/apelido.js";   // nosso filtro de palavrões

// Um COMPONENTE é uma função que devolve o que aparece na tela.
// "export default" deixa outras telas usarem este componente (a tela inicial e a /jogar usam).
// codigoInicial e botao são PROPS: dados que quem usa o componente pode passar.
export default function FormAprendiz({ codigoInicial = "", botao = "Entrar" }) {
  const navegar = useNavigate();                         // função para ir para outra tela

  // ESTADO (useState): a "memória" da tela. Quando muda, a tela se redesenha sozinha.
  // Formato: const [valor, funçãoQueMudaOValor] = useState(valorInicial);
  const [codigo, setCodigo] = useState(codigoInicial);  // o que foi digitado no campo "código"
  const [nome, setNome] = useState("");                  // o que foi digitado no campo "apelido"
  const [erro, setErro] = useState("");                  // mensagem de erro (vazia = sem erro)
  const [enviando, setEnviando] = useState(false);       // true enquanto espera o servidor

  // EFEITO (useEffect): roda quando a tela aparece.
  // Aqui ele já começa a baixar a conexão com o banco enquanto o aluno digita (deixa mais rápido).
  useEffect(() => { obterSb().catch(() => {}); }, []);   // o [] no final = "rode só uma vez"

  // Esta função roda quando o aluno clica em "Entrar".
  // "async" = ela vai esperar a resposta do servidor (com "await").
  async function entrar(e) {
    e.preventDefault();                                  // impede a página de recarregar ao enviar o formulário
    setErro("");                                         // limpa o erro anterior

    // Conferências antes de falar com o servidor:
    if (!codigo.trim() || !nome.trim()) return setErro("Preencha o código e o seu nome.");
    //    .trim() tira os espaços das pontas. "!" quer dizer "não": se o campo estiver vazio, mostra o erro.
    if (apelidoImproprio(nome)) return setErro("Esse apelido não pode ser usado. Use seu primeiro nome ou outro apelido.");
    //    O apelido aparece na lousa para a turma toda, então palavrões são barrados aqui.

    setEnviando(true);                                   // desativa o botão e mostra "Entrando..."

    // CHAMADA AO SERVIDOR: o aluno NÃO acessa as tabelas do banco.
    // Ele só pode chamar a função "entrar_na_sessao", que fica no servidor (supabase/schema.sql).
    // sb.rpc("nome_da_funcao", { parâmetros }) = chamar uma função do banco.
    let data, error;
    try {
      const sb = await obterSb();
      ({ data, error } = await sb.rpc("entrar_na_sessao", { p_codigo: codigo.trim(), p_nome: nome.trim() }));
    } catch (falha) {
      error = falha;                                     // sem internet: trata como erro
    }
    setEnviando(false);                                  // reativa o botão

    // Se o servidor recusou, mostramos uma mensagem fácil de entender:
    if (error) {
      const m = error.message || "";
      if (m.includes("encerrada")) setErro("Essa sala já foi encerrada. Fale com o Mestre.");
      else if (m.includes("não encontrado")) setErro("Não encontramos essa sala. Confira o código com o Mestre.");
      else setErro("Sem conexão com o servidor. Tente de novo.");
      return;                                            // "return" para a função aqui
    }

    // Deu certo: guardamos os dados do aluno nesta aba do navegador (sessionStorage).
    // JSON.stringify transforma o objeto em texto, porque o sessionStorage só guarda texto.
    sessionStorage.setItem("participante", JSON.stringify(data));

    // A sala decide o modo de jogo: masmorra solo ou turma contra o chefão.
    // condição ? valorSeSim : valorSeNão  (é um "if" curtinho)
    navegar(data.modo === "turma" ? "/jogar/turma" : "/jogar/masmorra");
  }

  // O que aparece na tela. Isto é JSX: parece HTML, mas fica dentro do JavaScript.
  return (
    <form onSubmit={entrar}>                             {/* ao enviar o formulário, chama a função entrar */}
      <label htmlFor="codigo">Código da sala</label>
      <input
        id="codigo"
        required                                         // o navegador não deixa enviar vazio
        value={codigo}                                   // o campo mostra o valor que está no estado
        onChange={(e) => setCodigo(e.target.value)}      // a cada letra digitada, atualiza o estado
        className="campo-codigo"                         // classe do CSS (letras grandes e maiúsculas)
        placeholder="EX: AB12CD"                         // texto de exemplo, cinza
      />

      <label htmlFor="nome">Seu primeiro nome ou apelido</label>
      <input id="nome" maxLength={30} required value={nome} onChange={(e) => setNome(e.target.value)} />

      {/* "erro && (...)" = só mostra o parágrafo SE houver erro */}
      {erro && <p className="erro" role="alert">{erro}</p>}

      {/* disabled: o botão fica desligado enquanto espera o servidor (evita clique duplo) */}
      <button className="btn" type="submit" disabled={enviando}>
        {enviando ? "Entrando..." : botao}
      </button>
    </form>
  );
}

// -------------------------------------------------------------------------------------
// O QUE FALAR (cerca de 2 minutos):
// 1. "O aluno não cria conta: só digita o código da sala e um apelido. Isso protege os dados das crianças (LGPD)."
// 2. "O useState guarda o que ele digita. A cada letra, a tela se atualiza."
// 3. "Antes de mandar, eu confiro se está preenchido e se o apelido não tem palavrão."
// 4. "O sb.rpc chama uma função do servidor. O aluno não acessa o banco diretamente, só essa função."
// 5. "Se der certo, o site leva o aluno para o modo de jogo da sala: solo ou turma."
// -------------------------------------------------------------------------------------
