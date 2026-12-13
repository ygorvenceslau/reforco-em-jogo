// Lê várias questões coladas de uma vez (tela Questões → "Colar várias questões").
// Formato (uma linha em branco separa as questões):
//
//   Quanto é 3/4 de 20?
//   a) 12
//   *b) 15            ← o asterisco marca a certa
//   c) 16
//   d) 5
//   Explicação: 20 ÷ 4 = 5 e 5 × 3 = 15.   ← opcional
//
// Devolve { questoes: [...], erros: ["Questão 2: ..."] }. Questões com erro não entram.
const ALTERNATIVA = /^(\*)?\s*([a-dA-D])\s*[)\].:-]\s*(.+?)\s*(\*)?$/;
const EXPLICACAO = /^explica[cç][aã]o\s*:\s*/i;

export function lerQuestoesColadas(texto) {
  const blocos = (texto || "").replace(/\r/g, "").split(/\n\s*\n/).map((b) => b.trim()).filter(Boolean);
  const questoes = [];
  const erros = [];
  blocos.forEach((bloco, i) => {
    const n = i + 1;
    const enunciado = [];
    const alts = {};
    let correta = null;
    let explicacao = "";
    for (const linha of bloco.split("\n").map((l) => l.trim()).filter(Boolean)) {
      const alt = linha.match(ALTERNATIVA);
      if (EXPLICACAO.test(linha)) explicacao = linha.replace(EXPLICACAO, "");
      else if (alt && (Object.keys(alts).length || enunciado.length)) {
        const letra = alt[2].toUpperCase();
        alts[letra] = alt[3];
        if (alt[1] || alt[4]) correta = correta ? "duas" : letra;
      } else if (Object.keys(alts).length === 0) enunciado.push(linha);
      else explicacao = (explicacao + " " + linha).trim(); // texto depois das alternativas vira explicação
    }
    const problema =
      !enunciado.length ? "faltou o enunciado" :
      ["A", "B", "C", "D"].some((l) => !alts[l]) ? "precisa das 4 alternativas (a, b, c e d)" :
      !correta ? "faltou marcar a certa com * (ex.: *b) 15)" :
      correta === "duas" ? "marque só uma alternativa certa" : "";
    if (problema) return erros.push(`Questão ${n}: ${problema}.`);
    questoes.push({
      enunciado: enunciado.join(" ").slice(0, 400),
      alt_a: alts.A.slice(0, 150), alt_b: alts.B.slice(0, 150), alt_c: alts.C.slice(0, 150), alt_d: alts.D.slice(0, 150),
      correta, explicacao: explicacao.slice(0, 300),
    });
  });
  return { questoes, erros };
}
