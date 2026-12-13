// =====================================================================================
// TELA 2: PAINEL DO MESTRE, CRIAR A SALA
// Arquivo real: src/pages/Painel.jsx (função criarSala na linha 97; botão na linha 231)
// Este arquivo é uma CÓPIA COMENTADA e resumida para estudo. O site usa o arquivo real.
// =====================================================================================

import { useState } from "react";
import { sb } from "../lib/supabase.js";        // conexão com o Supabase (banco + login)
import Chips from "../components/Chips.jsx";   // nosso componente de "botões para marcar"

// "sessao" vem do login: tem os dados do professor conectado (sessao.user.id é o id dele).
export default function Painel({ sessao }) {
  const usuario = sessao.user;

  // ESTADO: as escolhas do professor na tela.
  const [ano, setAno] = useState("");                    // série escolhida (ex.: "6º ano")
  const [disciplina, setDisciplina] = useState("");      // matéria escolhida (ex.: "Matemática")
  const [habilidadeId, setHabilidadeId] = useState("");  // assunto ("" = todos misturados)
  const [fonte, setFonte] = useState("todas");           // questões: padrão, minhas ou todas
  const [modo, setModo] = useState("solo");              // masmorra solo ou turma contra o chefão
  const [nova, setNova] = useState(null);                // a sala recém-criada (para mostrar o código)
  const [erro, setErro] = useState("");
  const [criando, setCriando] = useState(false);         // true enquanto salva no banco

  // Roda quando o professor clica em "Criar sala".
  async function criarSala() {
    setErro("");
    if (!ano || !disciplina) return setErro("Escolha a série e a disciplina.");   // conferência
    setCriando(true);                                    // desativa o botão (evita criar duas salas)

    // GRAVAR NO BANCO: sb.from("tabela").insert({ ... }) cria uma linha na tabela.
    // A tabela "sessao" é a sala. Cada informação vira uma coluna.
    const { data, error } = await sb
      .from("sessao")
      .insert({
        professor_id: usuario.id,                        // dono da sala = o professor conectado
        habilidade_id: habilidadeId ? Number(habilidadeId) : null,   // assunto (ou null = todos)
        disciplina,                                      // igual a disciplina: disciplina
        serie: ano,
        fonte,
        modo,
      })
      .select("id, codigo, modo")                        // pede de volta: id, código e modo da sala criada
      .single();                                         // é uma linha só

    // O CÓDIGO DE 6 LETRAS (ex.: FRA123) é criado pelo PRÓPRIO BANCO (valor padrão gerar_codigo()).
    setCriando(false);
    if (error) return setErro("Não deu para criar a sala. Tente de novo.");

    // Mostra o código e monta o link que vira QR Code: https://.../jogar?codigo=FRA123
    // "...data" copia todos os dados da sala para o objeto novo (o "..." se chama spread).
    setNova({ ...data, link: location.origin + "/jogar?codigo=" + data.codigo });
  }

  // O que aparece na tela (resumido).
  return (
    <main className="painel">
      <h1>Painel do Mestre</h1>
      <div className="card">                             {/* "card" = o cartão de pergaminho (CSS) */}
        <h2>Criar sala</h2>

        {/* Chips = botões para marcar. "opcoes" é a lista; .map transforma cada série num botão. */}
        <Chips rotulo="Série / ano" valor={ano} onEscolher={setAno}
          opcoes={["6º ano", "7º ano"].map((a) => ({ valor: a, rotulo: a }))} />
        {/* No arquivo real, a lista de séries e matérias vem do banco (tabela "habilidade"). */}

        <button className="btn" type="button" onClick={criarSala} disabled={criando}>
          {criando ? "Criando..." : "Criar sala"}
        </button>
        {erro && <p className="erro" role="alert">{erro}</p>}

        {/* Depois de criar, mostra o código grande para os alunos */}
        {nova && <p className="codigo">{nova.codigo}</p>}
      </div>
    </main>
  );
}

// -------------------------------------------------------------------------------------
// E A SEGURANÇA? Fica no BANCO, não no site. Em supabase/schema.sql (perto da linha 166):
//
//   create policy "professor gerencia suas sessoes" on sessao
//     for all to authenticated
//     using (professor_id = auth.uid()) with check (professor_id = auth.uid());
//
// Tradução: "na tabela sessao, cada professor logado só pode ver, criar, alterar e apagar
// as linhas em que ele é o dono". Isso se chama RLS (Row Level Security, segurança por linha).
// Mesmo que alguém tente burlar o site, o banco não entrega as salas de outro professor.
// -------------------------------------------------------------------------------------
// O QUE FALAR (cerca de 2 minutos):
// 1. "O professor escolhe a série, a matéria, o assunto e o modo de jogo, que ficam no estado da tela."
// 2. "Ao clicar em Criar sala, o insert grava uma linha na tabela sessao do banco."
// 3. "O código da sala é gerado pelo próprio banco, e o site monta o link e o QR Code."
// 4. "Quem garante que um professor não mexe na sala do outro é o RLS, uma regra do próprio banco."
// -------------------------------------------------------------------------------------
