// =====================================================================================
// TELA 7: QUESTÕES, COLAR VÁRIAS DE UMA VEZ (o professor cola questões escritas no Word)
// Arquivos reais:
//   - src/lib/importar.js                  : lê o texto colado (linha 15)
//   - src/components/ImportarQuestoes.jsx  : a tela, com prévia e botão salvar (linha 33)
// Este arquivo é uma CÓPIA COMENTADA e resumida para estudo.
// =====================================================================================
//
// O professor escreve assim (uma linha em branco separa as questões; o * marca a certa):
//
//   Quanto é 3/4 de 20?
//   a) 12
//   *b) 15
//   c) 16
//   d) 5
//   Explicação: 20 ÷ 4 = 5 e 5 × 3 = 15.

// EXPRESSÃO REGULAR (regex): um "molde" para reconhecer um padrão de texto.
// Este reconhece linhas como "*b) 15", "C. Paris *" ou "a - azul":
//   (\*)?        → um asterisco opcional no começo
//   ([a-dA-D])   → a letra da alternativa
//   [)\].:-]     → depois da letra: ")" ou "." ou ":" ou "-"
//   (.+?)        → o texto da alternativa
//   (\*)?$       → um asterisco opcional no fim
const ALTERNATIVA = /^(\*)?\s*([a-dA-D])\s*[)\].:-]\s*(.+?)\s*(\*)?$/;

export function lerQuestoesColadas(texto) {
  // 1) Separa o texto em blocos, um por questão, usando as linhas em branco.
  const blocos = texto.split(/\n\s*\n/).map((b) => b.trim()).filter(Boolean);
  const questoes = [];
  const erros = [];

  blocos.forEach((bloco, i) => {                // para cada bloco (questão)...
    const enunciado = [];
    const alts = {};                            // { A: "12", B: "15", ... }
    let correta = null;

    // 2) Lê linha por linha: o que é enunciado, o que é alternativa, o que é explicação.
    for (const linha of bloco.split("\n")) {
      const alt = linha.match(ALTERNATIVA);     // tenta encaixar a linha no molde de alternativa
      if (alt && enunciado.length) {            // é uma alternativa (e já temos o enunciado)
        const letra = alt[2].toUpperCase();
        alts[letra] = alt[3];
        if (alt[1] || alt[4]) correta = letra;  // tinha asterisco: é a certa
      } else if (!Object.keys(alts).length) {
        enunciado.push(linha);                  // antes das alternativas: é o enunciado
      }
    }

    // 3) Confere se a questão está completa. Se não, explica o que falta e NÃO salva.
    if (["A", "B", "C", "D"].some((l) => !alts[l])) return erros.push(`Questão ${i + 1}: precisa das 4 alternativas.`);
    if (!correta) return erros.push(`Questão ${i + 1}: faltou marcar a certa com *.`);

    questoes.push({ enunciado: enunciado.join(" "), alt_a: alts.A, alt_b: alts.B, alt_c: alts.C, alt_d: alts.D, correta });
  });

  return { questoes, erros };                   // a tela mostra a prévia e os erros antes de salvar
}

// 4) Na tela (ImportarQuestoes.jsx), o botão "Salvar" grava TODAS de uma vez no banco:
//      await sb.from("questao").insert(linhas);   // linhas = a lista de questões prontas
//    Se a matéria ou a série forem novas, elas são criadas antes ("habilidadePara").
//    É assim que o professor abre uma matéria nova, como Física ou Arte, em poucos minutos.

// -------------------------------------------------------------------------------------
// O QUE FALAR (cerca de 1 minuto):
// 1. "O professor pode colar várias questões escritas no Word. O * marca a certa."
// 2. "O código separa as questões pelas linhas em branco e usa uma expressão regular para reconhecer as alternativas."
// 3. "Ele mostra uma prévia, avisa o que está errado e salva tudo de uma vez no banco."
// 4. "Assim o professor cria qualquer matéria ou série, não só as que já vêm prontas."
// -------------------------------------------------------------------------------------
