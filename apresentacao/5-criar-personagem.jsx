// =====================================================================================
// TELA 5: CRIAR PERSONAGEM (o aluno monta o herói: classe, pele, cabelo, roupa, bichinho)
// Arquivos reais:
//   - src/masmorra/CriarPersonagem.jsx : a tela com as abas (usePersonagem na linha 46)
//   - src/masmorra/Heroi.jsx           : o desenho do herói em SVG (normalizarPersonagem na linha 66)
// Este arquivo é uma CÓPIA COMENTADA e resumida para estudo.
// =====================================================================================

// ---------- PARTE A: guardar o personagem NO CELULAR (localStorage) ----------
// O localStorage é uma "gavetinha" do navegador que continua lá mesmo depois de fechar o site.
// Assim, na próxima sala, o herói do aluno já vem pronto. Nada disso vai para o banco: não é dado pessoal.
export function salvarPersonagem(p) {
  try { localStorage.setItem("personagem", JSON.stringify(p)); }   // JSON.stringify: objeto → texto
  catch { /* em aba anônima pode não funcionar: tudo bem, vale só nesta tela */ }
}

// Um "hook" nosso: começa com o personagem salvo (ou um sorteado) e salva a cada mudança.
// Hooks são funções do React que começam com "use" (useState, useEffect, usePersonagem...).
export function usePersonagem() {
  const [personagem, setPersonagem] = useState(() => lerPersonagem() || sortearPersonagem());
  function mudar(novo) {
    setPersonagem(novo);                         // atualiza a tela...
    salvarPersonagem(novo);                      // ...e guarda no celular
  }
  return [personagem, mudar];
}

// ---------- PARTE B: a tela com abas e as amostras de cor ----------
function Cores({ rotulo, cores, valor, onEscolher }) {
  return (
    <fieldset>
      <legend>{rotulo}</legend>                  {/* ex.: "Tom de pele" */}
      {cores.map((c) => (                        // uma bolinha de cor para cada cor da lista
        <button
          key={c}
          className={"amostra" + (c === valor ? " escolhida" : "")}   // a escolhida ganha uma borda dourada
          style={{ background: c }}              // a cor de fundo é a própria cor
          onClick={() => onEscolher(c)}          // ao clicar, escolhe essa cor
        />
      ))}
    </fieldset>
  );
}

export default function CriarPersonagem({ personagem, onMudar }) {
  const [aba, setAba] = useState("classe");      // qual aba está aberta
  // Função que cria outra função: mudar("pele")("#e9b48a") troca só a pele, mantendo o resto.
  const mudar = (campo) => (valor) => onMudar({ ...personagem, [campo]: valor });

  return (
    <div className="criar-personagem">
      <Heroi personagem={personagem} />          {/* o desenho muda na hora, a cada escolha */}

      {/* As abas: um botão para cada parte do personagem */}
      {["classe", "rosto", "cabelo", "roupa", "bichinho"].map((a) => (
        <button key={a} className={aba === a ? "aba-heroi ativa" : "aba-heroi"} onClick={() => setAba(a)}>{a}</button>
      ))}

      {/* "aba === 'rosto' && (...)" = só mostra este pedaço se a aba "rosto" estiver aberta */}
      {aba === "rosto" && <Cores rotulo="Tom de pele" cores={PELES} valor={personagem.pele} onEscolher={mudar("pele")} />}
      {aba === "cabelo" && <Cores rotulo="Cor do cabelo" cores={CORES_CABELO} valor={personagem.corCabelo} onEscolher={mudar("corCabelo")} />}
    </div>
  );
}

// ---------- PARTE C: o desenho é SVG, feito no código ----------
// Em Heroi.jsx, o herói é desenhado com formas de SVG (círculos, elipses, caminhos):
//   <circle cx="60" cy="48" r="24" fill={pele} />          // a cabeça, com a cor de pele escolhida
//   <ellipse cx="51" cy="50" rx="3.4" ry="4.4" fill={...} /> // um olho
// SVG é uma imagem feita de "desenho por coordenadas": fica nítida em qualquer tamanho e
// dá para mudar as cores pelo código. Os monstros (Monstro.jsx) são feitos do mesmo jeito.
//
// SEGURANÇA: normalizarPersonagem() aceita só valores conhecidos (cores no formato #rrggbb e
// opções da lista). O personagem do MESTRE vem do banco e aparece no celular dos alunos,
// então nada fora das listas é desenhado.

// -------------------------------------------------------------------------------------
// O QUE FALAR (cerca de 1 minuto):
// 1. "O aluno monta o herói em abas. Cada escolha muda o estado, e o desenho se atualiza na hora."
// 2. "O personagem fica guardado no próprio celular (localStorage), sem ir para o banco."
// 3. "Os heróis e monstros são SVG, desenhados no código: leves, nítidos e com cores que o código troca."
// -------------------------------------------------------------------------------------
