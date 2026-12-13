# Ficha técnica: Quizzes & Masmorras

Resumo para ficar por dentro da parte técnica e responder às perguntas. Leia antes de apresentar.

---

## 1. Em uma frase
Plataforma de reforço escolar gamificada: o aluno cria um herói e derrota monstros respondendo questões, e o professor (Mestre) acompanha em tempo real o que a turma mais errou.

## 2. Tecnologias (o "stack")

| Parte | Tecnologia | Para que serve |
|---|---|---|
| Linguagem das telas | **JavaScript** + **JSX** | Lógica e telas |
| Biblioteca de telas | **React 19** | Monta a tela em componentes |
| Ferramenta de build | **Vite 8** | Junta e otimiza os arquivos para publicar (`npm run build`) |
| Navegação entre telas | **React Router 7** | Cada endereço abre uma tela (`src/App.jsx`) |
| Back-end | **Supabase** | Banco de dados, login e funções no servidor |
| Banco de dados | **PostgreSQL** (com SQL e PL/pgSQL) | Guarda tudo; as regras de segurança ficam nele |
| Hospedagem | **Netlify** | Publica o site a cada atualização do GitHub |
| Código-fonte | **GitHub** | Versões do código (`ygorvenceslau/reforco-em-jogo`) |
| Outras bibliotecas | `supabase-js`, `qrcode`, `react-icons` | Falar com o Supabase, gerar o QR Code, ícones |
| Gerador de questões | **Python** | Gera o `seed.sql` com as 397 questões |

- **Front-end** = o que roda no navegador (React).
- **Back-end** = o que roda no servidor (Supabase).
- Não tem servidor próprio em Node: o Supabase faz esse papel.

## 3. Como as partes conversam
```
Celular / notebook  ──(baixa o site)──►  Netlify
        │
        └──(consultas, login, funções)──►  Supabase  ──►  PostgreSQL
```
No código, tudo passa por `src/lib/supabase.js`, de três jeitos:
- `sb.from("tabela")`: ler e gravar em tabelas (usado nas telas do professor);
- `sb.rpc("funcao")`: chamar uma função do servidor (é o que o aluno usa);
- `sb.auth`: login do professor.

## 4. Banco de dados

**7 tabelas:**
| Tabela | O que guarda |
|---|---|
| `professor` | O Mestre: nome, escola e personagem |
| `habilidade` | Série + matéria + assunto (ex.: 6º ano · Matemática · Frações) |
| `questao` | Enunciado, 4 alternativas, a certa e a explicação |
| `sessao` | A sala: código, modo (solo/turma), se está aberta |
| `participante` | O aluno na sala (só o apelido) |
| `resposta` | Cada resposta do aluno (para o relatório) |
| `golpe` | Cada acerto no modo turma (para tirar vida do chefão) |

- **3 views** (consultas prontas para o relatório): acertos por aluno, por assunto e por questão.
- **Funções no servidor** (as principais):
  - `entrar_na_sessao`: o aluno entra na sala;
  - `buscar_questoes`: manda as questões **sem** a resposta;
  - `responder_questao`: corrige no servidor;
  - `estado_turma` e `estado_turma_mestre`: a situação da batalha no modo turma.
- **Arquivos:** `supabase/schema.sql` (estrutura e segurança) e `supabase/seed.sql` (397 questões padrão em 7 matérias).

## 5. Segurança e privacidade (vale pontos)
1. **RLS (Row Level Security, segurança por linha):** o banco só entrega a cada professor as linhas dele. Ninguém vê as salas, os alunos ou o relatório de outro professor.
2. **Anticola:** as questões chegam ao celular **sem** a resposta certa. O banco corrige e só depois diz qual era a certa. Cada questão conta uma vez por aluno.
3. **O aluno não acessa tabelas:** ele só chama funções específicas (`security definer`), que fazem apenas o que está escrito nelas.
4. **LGPD:** o aluno não tem conta, só um apelido. Nada de e-mail, foto ou telefone.
5. **Senha forte** para o professor (8+ caracteres, com maiúscula, minúscula e número). O login é do Supabase Auth, que guarda a senha criptografada.
6. **Filtro de apelidos:** palavrões são recusados na entrada, e o Mestre pode esconder um nome da lousa.
7. **A chave no código é pública** (`publishable`). A chave secreta nunca vai para o site.

## 6. Funcionalidades (para citar)
- Masmorra solo: 3 ondas de monstros + chefão, classes, poções, baú e explicação a cada erro.
- Turma contra o chefão: a lousa projetada, todos atacam pelo celular, e só os acertos aparecem.
- Criação de personagem (aluno e Mestre), com muitas opções; o Mestre dá as dicas.
- Sala ao vivo: questões que mais confundiram e a alternativa errada mais marcada.
- 397 questões em 7 matérias. O professor cria qualquer matéria ou série, inclusive colando várias de uma vez.
- QR Code para entrar, leitura em voz alta, tema claro e escuro, funciona no celular.

## 7. Números rápidos
- **7** tabelas, **3** views, **10** funções no banco.
- **397** questões padrão em **7** matérias, do 1º ao 9º ano.
- O modo turma atualiza a cada **2 s**; a sala ao vivo, a cada **5 s**.
- Até **40** questões sorteadas por partida.

---

## 8. Perguntas prováveis e respostas curtas

**Sobre as tecnologias**
- **Por que React?**
  > O jogo tem muita coisa mudando ao mesmo tempo (vida, poções, animações). O React organiza isso em componentes, e a tela se atualiza sozinha quando o estado muda.
- **Qual a diferença entre React e JavaScript?**
  > O JavaScript é a linguagem. O React é uma biblioteca feita em JavaScript para montar telas.
- **O que é JSX?**
  > É escrever a tela num formato parecido com HTML dentro do JavaScript.
- **O que é o Vite?**
  > A ferramenta que prepara o projeto para publicar. Ela junta e compacta os arquivos.
- **Por que não usou Node ou PHP no back-end?**
  > O Supabase já entrega banco, login e funções no servidor. Não precisei manter um servidor próprio.
- **O site é estático?**
  > Os arquivos do site são estáticos, e o Netlify só os entrega. A parte dinâmica (dados, login, correção) acontece no Supabase.

**Sobre React (se pedirem detalhes)**
- **Componente:**
  > Um pedaço da tela feito como função. Exemplos: `Questao`, `Monstro`, `FormAprendiz`.
- **Props:**
  > Os dados que um componente recebe. Exemplo: `<Monstro tipo="dragao" />`.
- **`useState`:**
  > A memória da tela. Quando muda, a tela se redesenha.
- **`useEffect`:**
  > Roda algo quando a tela abre, como buscar dados ou ligar o relógio da lousa.
- **`useReducer`:**
  > Usei no jogo para deixar todas as regras numa função só (`regras.js`).

**Sobre o banco e a segurança**
- **O que é RLS?**
  > Uma regra do PostgreSQL que filtra as linhas por usuário: cada professor só vê o que é dele.
- **Como o aluno joga sem conta?**
  > Ele chama funções do servidor que só fazem o necessário (entrar, buscar questões, responder).
- **Dá para colar?**
  > Não pelo código: a resposta certa só sai do servidor depois da resposta.
- **Como a lousa fica sincronizada com os celulares?**
  > A cada acerto, o banco grava um "golpe". A lousa consulta o banco a cada 2 segundos.

**Sobre o projeto**
- **Funciona em qualquer celular?**
  > Sim, é um site. Não precisa instalar nada, só ter internet.
- **E se a internet cair?**
  > O jogo depende do servidor para corrigir. A tela mostra "sem conexão" e o aluno tenta de novo.
- **Quanto custa manter?**
  > O plano grátis do Supabase e do Netlify atende o projeto. O Supabase pausa o projeto depois de uma semana sem uso; é só reativar no painel.
- **O que faria a seguir?**
  > Turmas fixas com histórico, uma tela para o professor editar os próprios dados e um banco de questões compartilhado entre professores, com moderação.
- **Usou IA?**
  > Sim, o Claude Code como ferramenta de apoio. Testei cada parte e sei explicar o que cada arquivo faz.

> **Se não souber:** "Não lembro esse detalhe agora, mas a ideia dessa parte é..." e explique o objetivo. Mostrar que entende **o que** cada parte faz e **por quê** é o que mais conta.
