# Guia de estudo para a apresentação do código

Este guia é para quem **nunca estudou HTML, CSS, JavaScript nem React**.
Leia na ordem. Cada parte é curta e usa exemplos do próprio projeto.
Depois abra os arquivos numerados desta pasta (`0-...` até `7-...`): são o código das telas
que você vai apresentar, com um comentário explicando cada linha.

---

## Parte 1: Como um site funciona (5 minutos de leitura)

Pense num restaurante:

| No restaurante | No site | No nosso projeto |
|---|---|---|
| O salão, o que o cliente vê | **Front-end**: as telas | React (pasta `src/`) |
| A cozinha, onde as coisas acontecem | **Back-end**: o servidor | Supabase |
| A despensa, onde fica guardado | **Banco de dados** | PostgreSQL (dentro do Supabase) |
| O prédio, o endereço do restaurante | **Hospedagem** | Netlify (`reforcoemjogo.netlify.app`) |

O caminho é sempre este:
1. O aluno abre o site no celular, e o **Netlify** entrega os arquivos do site.
2. O site aparece no celular. Quando o aluno faz algo, como responder uma questão, o site **pede ao Supabase**.
3. O **Supabase** confere, grava no banco e responde. O site mostra o resultado.

> **Frase para a apresentação:** "O front-end é feito em React e fica no Netlify. O back-end é o Supabase, que tem o banco PostgreSQL, o login e as funções que rodam no servidor."

---

## Parte 2: As linguagens, bem por cima

### HTML: o esqueleto da página
O HTML diz **o que existe** na tela: um título, um texto, um botão, um campo para digitar.
Ele usa **etiquetas** (tags) entre `< >`:

```html
<h1>Aprenda jogando</h1>                   <!-- um título -->
<p>O reforço escolar vira uma aventura.</p> <!-- um parágrafo -->
<input placeholder="Código da sala">       <!-- um campo para digitar -->
<button>Entrar</button>                    <!-- um botão -->
```

### CSS: a aparência
O CSS diz **como as coisas aparecem**: cor, tamanho, espaçamento e posição.
No projeto, ele fica em `src/styles.css` e `src/masmorra/masmorra.css`.

```css
.btn {                 /* tudo que tiver a classe "btn"... */
  background: gold;    /* fundo dourado */
  border-radius: 14px; /* cantos arredondados */
  font-weight: 800;    /* letra em negrito */
}
```

O `.btn` é uma **classe**: um "apelido" que a gente coloca nos elementos (`<button class="btn">`) para estilizá-los.

### JavaScript: o comportamento
O JavaScript faz as coisas **acontecerem**: ao clicar, conferir os dados, mandar para o servidor, mudar a tela.

```js
const nome = "Ana";                // const = uma "caixinha" com um valor guardado
if (nome === "") {                 // if = "se"
  alert("Digite seu nome!");
}
function somar(a, b) {             // function = um conjunto de passos com nome
  return a + b;
}
```

Palavras que vão aparecer muito:
- `const` / `let`: criam variáveis, que são caixinhas com nome.
- `function`: uma receita de passos que pode ser usada várias vezes.
- `if` / `else`: "se isso, faça aquilo; senão, outra coisa".
- `async` / `await`: "espere a resposta do servidor antes de continuar".
- `return`: devolve um resultado e encerra a função.
- `{ chave: valor }`: um **objeto**, que guarda vários dados juntos. Exemplo: `{ nome: "Ana", modo: "solo" }`.
- `[1, 2, 3]`: uma **lista** (array).
- `lista.map(...)`: faz algo com cada item da lista (por exemplo, desenhar um botão para cada alternativa).

### SQL: a linguagem do banco de dados
O banco guarda os dados em **tabelas**, parecidas com planilhas. O SQL é a linguagem para conversar com ele:

```sql
select nome from professor;                        -- buscar dados
insert into resposta (questao_id, correta)         -- gravar dados
  values (12, true);
```

---

## Parte 3: React, o que é e por que usei

O React é uma **biblioteca de JavaScript para montar telas**. Ele junta HTML, CSS e JavaScript de um jeito organizado.

### 1) Componentes: a tela é montada como Lego
Cada pedaço da tela é um **componente**: uma função que devolve o que deve aparecer.
Exemplos do projeto: `FormAprendiz` (formulário do aluno), `Questao` (a pergunta), `Monstro` (o desenho do monstro).

```jsx
function Saudacao() {
  return <h1>Olá, aventureiro!</h1>;
}
```

### 2) JSX: o "HTML dentro do JavaScript"
O que está dentro do `return (...)` parece HTML, mas é **JSX**. Diferenças:
- usa `className` em vez de `class`;
- entre `{ }` dá para colocar JavaScript. Por exemplo, `<p>{nome}</p>` mostra o valor da variável `nome`.

### 3) Props: os dados que um componente recebe
Igual aos parâmetros de uma função:
```jsx
<Monstro tipo="dragao" cor="#5ee07a" />   // o componente Monstro recebe "tipo" e "cor"
```

### 4) Estado (`useState`): a memória da tela
O estado é um valor que, quando muda, **faz a tela se redesenhar sozinha**.
```jsx
const [nome, setNome] = useState("");   // nome começa vazio; setNome muda o valor
```
Quando o aluno digita, chamamos `setNome(...)`, e o React atualiza a tela.

### 5) Efeito (`useEffect`): fazer algo quando a tela abre
```jsx
useEffect(() => {
  // roda quando a tela aparece (por exemplo, buscar dados no servidor)
  return () => { /* roda quando a tela fecha (limpeza) */ };
}, []);
```

### 6) Eventos: reagir ao clique e à digitação
```jsx
<button onClick={criarSala}>Criar sala</button>            // ao clicar, chama criarSala
<input onChange={(e) => setNome(e.target.value)} />        // ao digitar, guarda o texto
```

### 7) Rotas: cada endereço, uma tela
O arquivo `src/App.jsx` é o **mapa do site**: `/jogar` abre a entrada do aluno, `/mestre` abre o painel do professor, e assim por diante.

> **Por que React?** O jogo tem muita coisa mudando ao mesmo tempo (vida, poções, ondas, animações). Com componentes e estado, cada parte cuida de si e a tela se atualiza sozinha.

---

## Parte 4: Supabase, o back-end

O Supabase é um serviço pronto que oferece:
- **Banco de dados PostgreSQL**, com as tabelas `professor`, `sessao` (a sala), `participante` (o aluno), `questao`, `resposta`...
- **Login** dos professores, com e-mail e senha.
- **Funções no servidor**, escritas em SQL, no arquivo `supabase/schema.sql`.

No código do site, falamos com ele de 3 jeitos (arquivo `src/lib/supabase.js`):
```js
sb.from("sessao").insert({...})          // mexer numa tabela (aqui: criar uma sala)
sb.rpc("entrar_na_sessao", {...})        // chamar uma função do servidor
sb.auth.signInWithPassword({...})        // fazer login
```

### Duas ideias de segurança que valem pontos na apresentação
1. **RLS (segurança por linha):** o banco só devolve as linhas que aquele usuário pode ver. Um professor **nunca** vê as salas de outro, mesmo que alguém tente burlar o site.
2. **Correção no servidor:** a resposta certa **não vai** para o celular antes de o aluno responder. O celular manda a letra, e o servidor corrige. Assim ninguém cola olhando o código.

---

## Parte 5: As telas que você vai apresentar (8 partes em 10 minutos)

| # | Tela | Arquivo comentado nesta pasta | Arquivo real no projeto |
|---|---|---|---|
| 0 | Mapa do site + login do Mestre | `0-rotas-e-login.jsx` | `src/App.jsx`, `src/components/FormLoginMestre.jsx`, `RequireMestre.jsx` |
| 1 | Entrada do aluno | `1-entrada-do-aluno.jsx` | `src/components/FormAprendiz.jsx` |
| 2 | Painel: criar sala | `2-painel-criar-sala.jsx` | `src/pages/Painel.jsx` |
| 3 | Batalha + correção no servidor | `3-batalha.jsx` e `3-correcao-no-servidor.sql` | `src/masmorra/Questao.jsx`, `Masmorra.jsx`, `regras.js` e `supabase/schema.sql` |
| 4 | Lousa (modo turma) | `4-lousa.jsx` | `src/pages/Lousa.jsx` |
| 5 | Criar personagem | `5-criar-personagem.jsx` | `src/masmorra/CriarPersonagem.jsx` e `Heroi.jsx` |
| 6 | Sala ao vivo | `6-sala-ao-vivo.jsx` | `src/pages/Relatorio.jsx` |
| 7 | Colar várias questões | `7-colar-questoes.js` | `src/lib/importar.js` e `src/components/ImportarQuestoes.jsx` |

### Divisão dos 10 minutos (cerca de 1 minuto por tela; a batalha tem 2)
| Tempo | O que fazer |
|---|---|
| 0:00–0:30 | Parte 1 deste guia: front-end (React no Netlify) + back-end (Supabase) |
| 0:30–1:30 | **0. Rotas e login:** o mapa do site e o "porteiro" das telas do Mestre |
| 1:30–2:30 | **1. Entrada do aluno:** formulário, estado, filtro de apelido, `sb.rpc` |
| 2:30–3:30 | **2. Painel:** `insert` da sala no banco + RLS |
| 3:30–5:30 | **3. Batalha:** alternativas com `map`, a função de regras e a correção no servidor (anticola) |
| 5:30–6:30 | **4. Lousa:** `useEffect` + `setInterval` a cada 2 segundos |
| 6:30–7:30 | **5. Personagem:** abas, `localStorage` e desenho em SVG |
| 7:30–8:30 | **6. Sala ao vivo:** agrupar as respostas e achar o erro mais comum |
| 8:30–9:30 | **7. Colar questões:** expressão regular, prévia e salvar tudo de uma vez |
| 9:30–10:00 | Fechamento: "React organiza as telas, o Supabase guarda e protege os dados." |

**Se o tempo apertar,** encurte as partes 5, 6 e 7: mostre o arquivo e diga só a primeira frase do bloco "O QUE FALAR". As partes 1, 2, 3 e 4 são as mais importantes.

---

## Parte 6: Perguntas prováveis (com respostas curtas)

- **O que é um componente?**
  > Um pedaço da tela feito como função, que pode ser reaproveitado. A pergunta do jogo é o componente `Questao`.
- **O que é estado?**
  > A memória da tela. Quando ele muda, o React redesenha a tela sozinho. Exemplo: `const [nome, setNome] = useState("")`.
- **Para que serve o `useEffect`?**
  > Para fazer algo quando a tela aparece: buscar dados ou ligar um relógio, como na lousa.
- **Onde fica o back-end?**
  > No Supabase. O banco é PostgreSQL, e as funções do servidor estão em `supabase/schema.sql`.
- **O que é `sb.rpc`?**
  > É chamar uma função que está dentro do banco, passando informações para ela, como numa API.
- **O que é RLS?**
  > Uma regra do banco que faz cada professor só enxergar os próprios dados.
- **Como evita cola?**
  > A resposta certa só sai do servidor depois que o aluno responde.
- **Por que não precisa de conta para o aluno?**
  > Para proteger os dados de crianças (LGPD) e não perder tempo de aula. Ele entra só com o código e um apelido.
- **Usou IA?**
  > Sim, o Claude Code como apoio. Estudei e testei cada parte, e consigo explicar o que cada trecho faz.

> **Se não souber responder:** "Essa parte eu deixei pronta com a biblioteca, mas a ideia é..." e explique o objetivo. Ninguém espera que você saiba tudo de cor. Mostrar que entende **o que** cada parte faz e **por quê** já é ótimo.

---

## Parte 7: Plano de estudo (2 a 3 dias)

**Dia 1, entender o básico (cerca de 1 hora):**
1. Leia as partes 1 a 4 deste guia.
2. Abra o site e use cada uma das telas da apresentação, para ligar o código ao que aparece na tela.

**Dia 2, estudar as telas (cerca de 1h30):**
1. Abra o arquivo `1-entrada-do-aluno.jsx` e leia os comentários.
2. Abra o arquivo real (`src/components/FormAprendiz.jsx`) e ache as mesmas linhas.
3. Faça o mesmo com as outras telas (0 a 7).
4. Para cada tela, tente explicar em voz alta em 1 minuto, sem ler (a batalha em 2).

**Dia 3, ensaio (cerca de 1 hora):**
1. Ensaie com cronômetro: tem que caber em 10 minutos.
2. Peça para alguém fazer as perguntas da Parte 6.
3. Deixe os arquivos abertos no VS Code na ordem da apresentação.

### Atalhos do VS Code para o dia
- **Ctrl + P**: abrir um arquivo pelo nome (digite "Painel", por exemplo).
- **Ctrl + G**: ir para uma linha.
- **Ctrl + "+"**: aumentar a fonte, para ficar legível no projetor.
- **Ctrl + B**: esconder ou mostrar a lista de arquivos, para ganhar espaço.
