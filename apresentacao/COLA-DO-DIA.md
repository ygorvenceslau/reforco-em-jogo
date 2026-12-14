# Cola do dia: apresentação de Front End (1 página)

**Antes de começar:**
- deixe os arquivos abertos no VS Code;
- aumente a fonte com **Ctrl + "+"**;
- deixe o site aberto em outra janela para mostrar com **Alt + Tab**.

**Abertura:**
> "O projeto é feito em React com Vite. Cada tela é um componente, o visual é CSS com variáveis e o site funciona no computador e no celular."

| # | Tela | Abrir | Palavras-chave | Frase |
|---|---|---|---|---|
| 1 | Tela inicial | `Inicio.jsx` + `masmorra.css` (303 e 600) | **Grid**, **media query**, hierarquia | "Duas colunas no computador, uma no celular: é o design responsivo. O nome em destaque e o slogan como subtítulo." |
| 2 | Tema claro/escuro | `BotaoTema.jsx` + `styles.css` (5 e 36) | **Variáveis CSS**, localStorage | "O botão troca um atributo, e as variáveis mudam todas as cores." |
| 3 | Entrada do aluno | `FormAprendiz.jsx` (18) | **useState**, validação | "O estado guarda o que o aluno digita, e o JavaScript valida antes de enviar." |
| 4 | Rotas e login | `App.jsx` (69) | **React Router**, SPA | "Cada endereço mostra uma tela, sem recarregar a página." |
| 5 | Painel | `Chips.jsx` + `Painel.jsx` (172) | **.map**, classe "ativo" | "O .map transforma a lista em botões, e o CSS destaca o escolhido." |
| 6 | Personagem | `CriarPersonagem.jsx` + `masmorra.css` (460) | **Abas com estado**, style | "Só a aba aberta aparece; cada cor é um botão com a própria cor." |
| 7 | Batalha | `Questao.jsx` (47) + `masmorra.css` (101) | **Classes certa/errada** | "O JavaScript escolhe a classe, e o CSS pinta de verde ou vermelho." |
| 8 | Monstros | `Monstro.jsx` + `masmorra.css` (157) | **SVG**, **@keyframes** | "Desenho em SVG no código e animação com keyframes." |
| 9 | Lousa | `Lousa.jsx` (46) + `Questao.jsx` (75) | **useEffect**, setInterval | "Atualiza a cada 2 segundos; a barra de vida usa a largura em %." |
| 10 | Sala ao vivo | `Relatorio.jsx` (82) + `styles.css` (194) | **Grid responsivo**, barras | "Mostra o erro mais comum da turma: 4 colunas no PC, 2 no celular." |

**Fechamento:**
> "O JSX monta a estrutura, o CSS cuida do visual (variáveis, grid, media queries e animações) e o JavaScript com React cuida do comportamento (estado, eventos e atualização da tela). Obrigado!"

---

## Se o professor perguntar
- **Componente:**
  > "Uma função que devolve um pedaço da tela e pode ser reaproveitada."
- **Estado (useState):**
  > "A memória da tela; quando muda, a tela se redesenha sozinha."
- **useEffect:**
  > "Roda algo quando a tela abre, como buscar dados ou ligar um relógio."
- **Props:**
  > "Os dados que um componente recebe, como `<Monstro tipo="dragao" />`."
- **JSX:**
  > "Uma extensão da sintaxe do JavaScript que parece HTML; o Vite traduz para JavaScript normal."
- **Por que `className`?**
  > "Porque `class` é palavra reservada do JavaScript."
- **Como fica bom no celular?**
  > "Media queries e grid: as colunas se reorganizam."
- **SPA:**
  > "A página não recarrega; o React troca só o conteúdo."
- **Usou framework de CSS?**
  > "Não: CSS próprio, com variáveis de cor."

**Se não souber:** "Não lembro esse detalhe agora, mas a ideia dessa parte é..." e explique **para que** ela serve.
**Se o tempo apertar:** pule a 6, a 8 e a 10 e diga só a frase delas.
