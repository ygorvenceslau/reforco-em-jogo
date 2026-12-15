# Apresentação de Front End: 10 telas do Quizzes & Masmorras

Foco: **HTML (JSX), CSS e JavaScript, com um pouco de React**.
Cada tela tem 3 pedacinhos curtos de código, um de cada tipo, e uma frase para dizer:
- **Estrutura** (JSX): o "HTML" da tela.
- **Estilo** (CSS): a aparência.
- **Comportamento** (JavaScript/React): o que acontece.

**Tempo:** cerca de 1 minuto por tela. Se a apresentação for mais longa (15 a 20 minutos), fale com mais calma e mostre a tela funcionando no site depois do código.

> **Lembrete rápido:**
> - **HTML** = o que existe na tela.
> - **CSS** = como aparece.
> - **JavaScript** = o que acontece.
> - **React** = uma biblioteca de JavaScript que monta a tela em **componentes**.
> - **JSX** = uma extensão da sintaxe do JavaScript para escrever a tela parecendo HTML; o Vite traduz tudo para JavaScript normal.

---

## Abertura (30 s)
> "O projeto é feito em React com Vite. Cada tela é um componente, o estilo fica em arquivos CSS com variáveis de cor e o site funciona no computador e no celular. Vou mostrar 10 telas, com um pouco de estrutura, de estilo e de comportamento em cada uma."

---

## 1. Tela inicial
**Arquivos:** `src/pages/Inicio.jsx` (linha 53) e `src/masmorra/masmorra.css` (linhas 303 e 600)

**Estrutura (JSX):**
```jsx
<div className="inicio-grade">
  <section className="inicio-hero">
    <p className="marca-inicio">Quizzes &amp; Masmorras</p>   {/* o nome do projeto, em destaque */}
    <h1 className="titulo-inicio">Aprenda jogando</h1>        {/* o slogan, como subtítulo */}
    <Pergaminho><p>O reforço escolar vira uma aventura...</p></Pergaminho>
  </section>
  <section className="inicio-acesso">...</section>
</div>
```

**Estilo (CSS):** layout em **grid** e **responsivo**:
```css
.inicio-grade { display: grid; grid-template-columns: 1.15fr 1fr; }      /* duas colunas */
@media (max-width: 860px) {                                               /* tela pequena (celular) */
  .inicio-grade { grid-template-columns: 1fr; }                           /* uma coluna só */
}
.marca-inicio { font-size: 46px; background: var(--titulo); background-clip: text; color: transparent; }  /* nome dourado em degradê */
.inicio .titulo-inicio { font-size: 30px; color: var(--m-texto-suave); }                                   /* slogan menor, em lilás */
```

> **Para dizer:** "A tela usa CSS Grid com duas colunas. Com o media query, no celular ela vira uma coluna só: isso é design responsivo. O nome do projeto é o destaque: um degradê dourado recortado no formato das letras. O slogan vem menor, como subtítulo, para criar hierarquia visual."

---

## 2. Tema escuro e claro
**Arquivos:** `src/components/BotaoTema.jsx` (linha 11) e `src/styles.css` (linhas 5 e 36)

**Comportamento (JavaScript):**
```js
function trocar() {
  const novo = tema === "escuro" ? "claro" : "escuro";
  document.documentElement.dataset.tema = novo;     // coloca data-tema="claro" na tag <html>
  localStorage.setItem("tema", novo);               // lembra a escolha no navegador
  setTema(novo);
}
```

**Estilo (CSS):** **variáveis de cor**:
```css
:root { --ink: #f6f1ff; --fundo: ...roxo...; }                  /* tema escuro (padrão) */
:root[data-tema="claro"] { --ink: #261d3d; --fundo: ...claro...; }   /* tema claro: troca só os valores */
body { color: var(--ink); background: var(--fundo); }           /* o resto do CSS usa as variáveis */
```

> **Para dizer:** "As cores ficam em variáveis CSS. O botão só troca um atributo na tag html, e o CSS troca todas as cores de uma vez. A escolha fica salva no localStorage."

---

## 3. Entrada do aluno
**Arquivo:** `src/components/FormAprendiz.jsx` (linha 18)

**Estrutura (JSX):** um formulário:
```jsx
<form onSubmit={entrar}>
  <label htmlFor="codigo">Código da sala</label>
  <input id="codigo" value={codigo} onChange={(e) => setCodigo(e.target.value)} placeholder="EX: AB12CD" />
  {erro && <p className="erro">{erro}</p>}
  <button className="btn" disabled={enviando}>{enviando ? "Entrando..." : "Entrar"}</button>
</form>
```

**Comportamento (React + JavaScript):**
```js
const [codigo, setCodigo] = useState("");    // estado: guarda o que foi digitado
function entrar(e) {
  e.preventDefault();                        // não recarrega a página
  if (!codigo.trim()) return setErro("Preencha o código e o seu nome.");   // validação
  ...
}
```

> **Para dizer:** "O useState guarda o que o aluno digita. Antes de enviar, o JavaScript valida os campos, e a mensagem de erro só aparece se houver erro. Enquanto espera o servidor, o botão fica desativado e mostra Entrando."

---

## 4. Login do Mestre e navegação
**Arquivos:** `src/App.jsx` (linha 69) e `src/components/RequireMestre.jsx`

**Estrutura (JSX):** as **rotas**, o mapa do site:
```jsx
<Route path="/" element={<Inicio />} />
<Route path="/jogar" element={<AprendizEntrar />} />
<Route path="/mestre" element={<RequireMestre>{(s) => <Painel sessao={s} />}</RequireMestre>} />
```

**Comportamento:**
```jsx
if (!estado.sessao) return <Navigate to="/mestre/entrar" />;   // sem login: vai para a tela de entrar
```

> **Para dizer:** "Cada endereço mostra uma tela: isso é o React Router. Os botões só mudam o endereço, e a tela troca sem recarregar a página (SPA). As telas do professor passam por um porteiro, que manda para o login quem não entrou."

---

## 5. Painel do Mestre: chips para escolher
**Arquivos:** `src/components/Chips.jsx` e `src/pages/Painel.jsx` (linha 172)

**Estrutura (JSX):** **uma lista vira botões** com `.map`:
```jsx
{opcoes.map((o) => (
  <button key={o.valor} className={"chip" + (o.valor === valor ? " ativo" : "")}
    onClick={() => onEscolher(o.valor)}>
    {o.rotulo}
  </button>
))}
```

**Estilo (CSS):**
```css
.chip { border-radius: 99px; padding: 8px 14px; border: 2px solid var(--borda-campo); }   /* formato de pílula */
.chip.ativo { border-color: var(--teal); background: var(--tint); }                        /* o escolhido fica destacado */
```

> **Para dizer:** "No lugar de listas suspensas, usei chips: o .map transforma a lista de séries em botões. A classe 'ativo' entra no escolhido, e o CSS destaca ele. O componente Chips é reaproveitado em várias telas."

---

## 6. Criar personagem
**Arquivos:** `src/masmorra/CriarPersonagem.jsx` e `src/masmorra/masmorra.css` (linha 460)

**Estrutura e comportamento:** **abas** com estado:
```jsx
const [aba, setAba] = useState("classe");          // qual aba está aberta
<button onClick={() => setAba("rosto")}>Rosto</button>
{aba === "rosto" && <Cores rotulo="Tom de pele" cores={PELES} ... />}   // só mostra a aba aberta
```
```jsx
<button className="amostra" style={{ background: cor }} onClick={() => onEscolher(cor)} />   // bolinha de cor
```

**Estilo (CSS):**
```css
.amostra { width: 36px; height: 36px; border-radius: 50%; }          /* círculo */
.amostra.escolhida { box-shadow: 0 0 0 3px var(--ouro); transform: scale(1.08); }   /* a escolhida cresce */
```

> **Para dizer:** "As abas são um estado: só a aba aberta aparece. Cada cor é um botão redondo com a própria cor de fundo. O personagem fica salvo no localStorage do celular."

---

## 7. Batalha: a pergunta
**Arquivo:** `src/masmorra/Questao.jsx` (linha 47) e `masmorra.css` (linha 101)

**Estrutura (JSX):** uma alternativa para cada opção:
```jsx
{questao.opcoes.map((op, i) => {
  let classe = "alternativa";
  if (resposta && op.letra === resposta.certa) classe += " certa";
  else if (resposta && resposta.opcao === i) classe += " errada";
  return <button className={classe} onClick={() => onResponder(i)}>{op.texto}</button>;
})}
```

**Estilo (CSS):**
```css
.alternativa { display: flex; padding: 12px; border-radius: 12px; border: 2px solid #d9c08a; }
.alternativa.certa  { background: #def5e6; border-color: var(--verde); }     /* verde */
.alternativa.errada { background: #fbe1e1; border-color: var(--vermelho); }  /* vermelho */
```

> **Para dizer:** "O JavaScript decide a classe de cada alternativa depois da resposta, e o CSS pinta a certa de verde e a errada de vermelho. A pergunta fica num pergaminho feito só com CSS."

---

## 8. Monstros e animações
**Arquivos:** `src/masmorra/Monstro.jsx`, `Heroi.jsx` e `masmorra.css` (linha 157)

**Estrutura:** desenho em **SVG** (imagem feita de formas):
```jsx
<svg viewBox="0 0 120 120">
  <circle cx="60" cy="48" r="24" fill={pele} />    {/* a cabeça, na cor escolhida */}
  <ellipse cx="51" cy="50" rx="3.4" ry="4.4" />    {/* um olho */}
</svg>
```

**Estilo (CSS):** **animações** com `@keyframes`:
```css
@keyframes flutuar { 0%, 100% { transform: translateY(0); } 50% { transform: translateY(-8px); } }  /* sobe e desce */
.monstro { animation: flutuar 2.4s ease-in-out infinite; }
.monstro.levou-golpe { animation: golpe .45s ease-out; }       /* treme e pisca quando leva um golpe */
```

> **Para dizer:** "Os monstros e heróis são SVG desenhados no código: ficam nítidos em qualquer tamanho e a cor muda pelo JavaScript. As animações são CSS com keyframes: quando o aluno acerta, o JavaScript coloca a classe levou-golpe e o monstro treme."

---

## 9. Lousa (modo turma)
**Arquivos:** `src/pages/Lousa.jsx` (linha 46) e `src/masmorra/Questao.jsx` (linha 75)

**Comportamento (React):** atualiza sozinha:
```js
useEffect(() => {
  const t = setInterval(atualizar, 2000);   // a cada 2 segundos busca a vida do chefão
  return () => clearInterval(t);            // ao sair da tela, desliga o relógio
}, [id]);
```

**Estrutura + estilo:** a **barra de vida**:
```jsx
<div className="barra-vida">
  <div style={{ width: (atual / max) * 100 + "%" }} />    {/* a largura é a % de vida */}
</div>
```
```css
.barra-vida > div { background: linear-gradient(#ff8a8a, var(--vermelho)); transition: width .4s ease; }  /* diminui suave */
```

> **Para dizer:** "O useEffect liga um relógio que atualiza a lousa a cada 2 segundos. A barra de vida é uma div cuja largura é a porcentagem de vida, e o transition do CSS faz ela diminuir suavemente."

---

## 10. Sala ao vivo (relatório)
**Arquivos:** `src/pages/Relatorio.jsx` (linha 82) e `src/styles.css` (linha 194)

**Estrutura (JSX):** barras de quantos marcaram cada letra:
```jsx
<li className={certa ? "certa" : confusao ? "confusao" : ""}>
  <span>{letra}</span> <span>{texto}</span>
  <span className="barra"><i style={{ width: (100 * n) / total + "%" }} /></span>
</li>
```

**Estilo (CSS):** grid responsivo:
```css
.resumo-vivo { display: grid; grid-template-columns: repeat(4, 1fr); }                 /* 4 caixas lado a lado */
@media (max-width: 640px) { .resumo-vivo { grid-template-columns: repeat(2, 1fr); } }  /* no celular, 2 */
.distribuicao li.confusao { background: var(--bad-tint); color: var(--bad); }          /* erro mais comum em vermelho */
```

> **Para dizer:** "O professor vê em barras quantos alunos marcaram cada alternativa. A errada mais marcada fica em vermelho, para mostrar a dúvida da turma. O resumo usa grid: 4 caixas no computador e 2 no celular."

---

## Fechamento (30 s)
> "Em resumo: o HTML, aqui escrito em JSX, monta a estrutura; o CSS cuida do visual, com variáveis para os temas, grid e media queries para o celular e keyframes para as animações; e o JavaScript, com React, cuida do comportamento: estado, eventos e atualização da tela. Obrigado!"

---

## Perguntas prováveis do professor de Front End
- **O que é um componente?**
  > Uma função que devolve um pedaço da tela e pode ser reaproveitada, como `Chips`, `Questao` e `Monstro`.
- **O que é estado (`useState`)?**
  > A memória da tela. Quando muda, o React redesenha sozinho.
- **Para que serve o `useEffect`?**
  > Para fazer algo quando a tela abre, como buscar dados ou ligar um relógio.
- **O que é `props`?**
  > Os dados que um componente recebe, como `<Monstro tipo="dragao" />`.
- **Por que `className` e não `class`?**
  > Porque `class` é uma palavra reservada do JavaScript, e o JSX é JavaScript.
- **Como o site fica bom no celular?**
  > Com media queries e grid/flex: as colunas se reorganizam conforme o tamanho da tela.
- **Usou framework de CSS?**
  > Não: CSS próprio, com variáveis para as cores. Os ícones vêm da biblioteca react-icons.
- **O que é SPA?**
  > Single Page Application: a página não recarrega; o React troca só o conteúdo.
- **Acessibilidade?**
  > `label` nos campos, botão "Ouvir" que lê a questão em voz alta, tema claro e respeito à opção de reduzir animações.
