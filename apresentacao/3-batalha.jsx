// =====================================================================================
// TELA 3: A BATALHA (a pergunta na tela + as regras do jogo)
// Arquivos reais:
//   - src/masmorra/Questao.jsx   : desenha a pergunta e as alternativas
//   - src/masmorra/Masmorra.jsx  : liga tudo (linhas 297 e 340)
//   - src/masmorra/regras.js     : as regras da batalha (linha 87)
// Este arquivo é uma CÓPIA COMENTADA e resumida para estudo.
// A correção da resposta (anticola) está no arquivo 3-correcao-no-servidor.sql.
// =====================================================================================


// ------------------------------- PARTE A: A PERGUNTA NA TELA -------------------------------
// Componente Questao. Recebe a questão (props) e avisa quando o aluno escolhe uma alternativa.
export function Questao({ questao, resposta, onResponder }) {
  return (
    <div className="pergaminho">                          {/* o pergaminho enrolado (CSS) */}
      <span className="tag-assunto">{questao.assunto}</span>   {/* ex.: "Frações" */}
      <p className="enunciado">{questao.enunciado}</p>          {/* ex.: "Quanto é 3/4 de 20?" */}

      <div className="alternativas">
        {/* .map passa por cada alternativa da lista e cria um botão para cada uma.
            "op" é a alternativa e "i" é a posição dela (0, 1, 2, 3). */}
        {questao.opcoes.map((op, i) => {
          // Depois de responder, pinta de verde a certa e de vermelho a que o aluno marcou errado:
          let classe = "alternativa";
          if (resposta) {
            if (op.letra === resposta.certa) classe += " certa";        // CSS: fundo verde
            else if (resposta.opcao === i) classe += " errada";         // CSS: fundo vermelho
          }
          return (
            <button
              key={op.letra}                              // o React pede uma "chave" única em listas
              className={classe}
              disabled={!!resposta}                       // depois de responder, trava os botões
              onClick={() => onResponder(i)}              // ao clicar, avisa qual foi escolhida
            >
              {"ABCD"[i]} {op.texto}                      {/* mostra "A 12", "B 15"... */}
            </button>
          );
        })}
      </div>
    </div>
  );
}


// ------------------------------- PARTE B: LIGANDO TUDO -------------------------------
// Em Masmorra.jsx, o estado da batalha inteira fica num lugar só:
//
//   const [jogo, despachar] = useReducer(regras, estadoInicial);
//
// useReducer é como um useState "turbinado": em vez de mudar valores soltos,
// a tela manda AÇÕES ("o aluno respondeu", "usou poção") e a função "regras" decide o novo estado.

async function responder(i) {                            // chamada quando o aluno clica numa alternativa
  const questao = jogo.baralho[jogo.indice];             // a questão atual
  setEnviando(true);
  // "fonte" é quem corrige. Na sala real, é o SERVIDOR (ver o arquivo 3-correcao-no-servidor.sql).
  const resultado = await fonte.responder(questao, questao.opcoes[i].letra);
  // Manda a ação para as regras: "o aluno respondeu, e este foi o resultado".
  despachar({ tipo: "RESPONDER", opcao: i, resultado });
  setEnviando(false);
}


// ------------------------------- PARTE C: AS REGRAS (regras.js) -------------------------------
// Uma função PURA: recebe o estado atual + uma ação e DEVOLVE um estado novo.
// Ela não mexe na tela. Por isso dá para testar sem abrir o navegador
// (simulei 1.200 partidas para equilibrar o jogo).
export function regras(jogo, acao) {
  switch (acao.tipo) {                                   // switch = "dependendo do tipo da ação..."
    case "RESPONDER": {
      if (jogo.resposta) return jogo;                    // só vale uma resposta por questão
      const { acertou } = acao.resultado;

      if (acertou) {
        // ACERTO = ATAQUE. Acertos seguidos viram golpe crítico (dano em dobro).
        const sequencia = jogo.sequencia + 1;
        const critico = sequencia % jogo.classe.criticoACada === 0;   // % é o "resto da divisão"
        const dano = (1 + (jogo.heroi.espada ? 1 : 0)) * (critico ? 2 : 1);   // a espada do baú dá +1
        return {
          ...jogo,                                       // copia tudo o que já existia...
          sequencia,                                     // ...e troca só o que mudou
          monstroVida: Math.max(0, jogo.monstroVida - dano),   // a vida nunca fica negativa
          efeito: { tipo: critico ? "critico" : "acerto", valor: dano },   // dispara a animação
        };
      }

      // ERRO = o monstro ataca. Se o escudo estiver ativo, ele bloqueia o golpe.
      const bloqueou = jogo.heroi.escudo;
      return {
        ...jogo,
        sequencia: 0,                                    // errou: a sequência de acertos zera
        heroi: { ...jogo.heroi, escudo: false, vida: bloqueou ? jogo.heroi.vida : jogo.heroi.vida - 1 },
        efeito: { tipo: bloqueou ? "bloqueio" : "erro", valor: 1 },   // animação das garras
      };
    }
    // ... outras ações: "AVANCAR" (próxima questão / baú / vitória), "USAR_POCAO", "ESCOLHER_RECOMPENSA"...
    default:
      return jogo;
  }
}

// -------------------------------------------------------------------------------------
// O QUE FALAR (cerca de 3 minutos, junto com o arquivo .sql):
// 1. "A pergunta é um componente. O .map cria um botão para cada alternativa."
// 2. "Quando o aluno clica, a tela manda a letra para quem corrige, que na sala real é o servidor."
// 3. "O estado da batalha fica no useReducer, e as regras ficam numa função separada da tela:
//     acertou é ataque, acertos seguidos são crítico, errou é o monstro que ataca."
// 4. "Separar as regras da tela deixa o código organizado e fácil de testar."
// -------------------------------------------------------------------------------------
