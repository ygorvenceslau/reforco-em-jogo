// =====================================================================================
// TELA 6: SALA AO VIVO (o professor vê, durante a aula, o que a turma mais errou)
// Arquivo real: src/pages/Relatorio.jsx (agrupamento na linha 38; busca na linha 122; relógio na linha 157)
// Este arquivo é uma CÓPIA COMENTADA e resumida para estudo.
// =====================================================================================

// ---------- PARTE A: buscar as respostas da sala ----------
// Consulta à tabela "resposta", trazendo junto o nome de quem respondeu (da tabela "participante").
// "participante!inner(...)" é como o Supabase faz um JOIN (juntar duas tabelas).
const { data } = await sb
  .from("resposta")
  .select("questao_id, escolhida, correta, respondida_em, participante!inner(id, nome, sessao_id)")
  .eq("participante.sessao_id", id);            // .eq = "igual a": só as respostas DESTA sala
// O RLS garante que o professor só recebe respostas das salas DELE.


// ---------- PARTE B: agrupar por questão ----------
// Transforma a lista de respostas num resumo por questão:
// quantos responderam, quantos acertaram, quantos marcaram cada letra e quem errou.
function questoesComErro(respostas, detalhes) {
  const mapa = new Map();                       // Map = um "dicionário": questão → resumo dela
  for (const r of respostas) {                  // "for...of" passa por cada resposta
    let q = mapa.get(r.questao_id);
    if (!q) {                                   // primeira vez que aparece essa questão: cria o resumo
      q = { respondidas: 0, acertos: 0, marcadas: { A: 0, B: 0, C: 0, D: 0 }, erraram: [] };
      mapa.set(r.questao_id, q);
    }
    q.respondidas++;                            // ++ soma 1
    q.marcadas[r.escolhida]++;                  // conta a letra marcada (A, B, C ou D)
    if (r.correta) q.acertos++;
    else q.erraram.push(r.participante.nome);   // push = coloca o nome na lista de quem errou
  }
  return [...mapa.values()]                     // transforma o Map numa lista
    .filter((q) => q.acertos < q.respondidas)   // filter: fica só com as questões que tiveram erro
    .map((q) => ({ ...q, percentual: Math.round((100 * q.acertos) / q.respondidas) }))   // calcula o %
    .sort((a, b) => a.percentual - b.percentual);   // sort: a que mais confundiu fica primeiro
}
// Com "marcadas", a tela pinta de vermelho a ALTERNATIVA ERRADA MAIS MARCADA:
// ela mostra exatamente onde está a confusão da turma.


// ---------- PARTE C: atualizar sozinho a cada 5 segundos ----------
useEffect(() => {
  carregar();                                   // busca agora
  const t = setInterval(() => {
    // só busca de novo se a sala está aberta E a aba está visível (não gasta internet à toa)
    if (salaAberta.current && document.visibilityState === "visible") carregar();
  }, 5000);
  return () => clearInterval(t);                // limpeza: desliga o relógio ao sair da tela
}, [id]);

// -------------------------------------------------------------------------------------
// O QUE FALAR (cerca de 1 minuto):
// 1. "Durante a aula, o professor vê o resumo atualizado a cada 5 segundos."
// 2. "O código agrupa as respostas por questão: quantos acertaram, quem errou e qual letra marcaram."
// 3. "Com isso, aparece a alternativa errada mais marcada, que mostra o erro mais comum da turma."
// 4. "Essa tela não vai para o projetor, porque mostra quem errou."
// -------------------------------------------------------------------------------------
