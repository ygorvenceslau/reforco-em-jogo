// =====================================================================================
// TELA 4: A LOUSA (modo turma: a turma toda contra o chefão, projetado na sala)
// Arquivo real: src/pages/Lousa.jsx (atualização nas linhas 46–60; começar na linha 93)
// Este arquivo é uma CÓPIA COMENTADA e resumida para estudo. O site usa o arquivo real.
// =====================================================================================

import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";     // lê a parte variável do endereço (o id da sala)
import { sb } from "../lib/supabase.js";
import Monstro from "../masmorra/Monstro.jsx";   // o desenho do monstro (SVG feito no código)

export default function Lousa() {
  const { id } = useParams();                    // endereço /mestre/sessao/:id/lousa, onde id é a sala
  const [estado, setEstado] = useState(null);    // dados da batalha que vêm do servidor
  const [erro, setErro] = useState("");

  // ---------- ATUALIZAÇÃO AUTOMÁTICA, A CADA 2 SEGUNDOS ----------
  // useEffect roda quando a tela abre. Aqui ele liga um "relógio" (setInterval).
  useEffect(() => {
    let ativo = true;                            // vira false quando a tela fecha

    async function atualizar() {
      // Pergunta ao servidor: quantos alunos entraram, quanto dano o chefão já levou
      // e quem acertou por último. (estado_turma_mestre é uma função no supabase/schema.sql)
      const { data, error } = await sb.rpc("estado_turma_mestre", { p_sessao: id });
      if (!ativo) return;                        // se a tela já fechou, ignora a resposta
      if (error) setErro("Sem conexão com o servidor.");
      else if (data) { setErro(""); setEstado(data); }   // guardar no estado redesenha a lousa
    }

    atualizar();                                 // busca uma vez agora...
    const t = setInterval(atualizar, 2000);      // ...e depois a cada 2000 ms (2 segundos)

    // LIMPEZA: o que o useEffect devolve roda quando o professor sai da tela.
    // Desliga o relógio, para não ficar consultando o servidor à toa.
    return () => {
      ativo = false;
      clearInterval(t);
    };
  }, [id]);                                      // [id] = rode de novo se mudar de sala

  // ---------- COMEÇAR A BATALHA ----------
  async function comecar() {
    // A vida do chefão depende de quantos alunos entraram (5 por aluno, no mínimo 10).
    const vida = Math.max(10, (estado?.aprendizes || 0) * 5);
    // iniciar_turma grava no banco a vida do chefão e a hora de início (pelo relógio do servidor).
    const { error } = await sb.rpc("iniciar_turma", { p_sessao: id, p_vida: vida });
    if (error) return setErro("Não deu para começar a batalha.");
  }

  if (!estado) return <p>Abrindo a lousa...</p>;  // enquanto a primeira resposta não chega

  // Cada acerto de um aluno grava um "golpe" no banco. Vida restante = vida total − golpes.
  const vida = Math.max(0, estado.vida_max - estado.dano);
  const vencida = estado.iniciada && vida <= 0;

  return (
    <section className="lousa">
      <Monstro tipo="dragao" cor="#5ee07a" />    {/* o chefão desenhado em SVG */}
      <p>Vida do chefão: {vida} / {estado.vida_max}</p>

      {!estado.iniciada && (                     // antes de começar: mostra o botão
        <button className="botao-ouro" onClick={comecar}>Começar a batalha</button>
      )}

      {/* Lista de golpes: SÓ OS ACERTOS aparecem. Quem erra não é exposto na frente da turma. */}
      <ul className="feed">
        {estado.golpes.map((g) => <li key={g.id}>{g.nome} acertou! −1</li>)}
      </ul>

      {vencida && <p className="titulo-masmorra">A turma venceu!</p>}
    </section>
  );
}

// -------------------------------------------------------------------------------------
// O QUE FALAR (cerca de 1 minuto e meio):
// 1. "A lousa é projetada na sala, e os alunos entram pelo QR Code."
// 2. "O useEffect liga um relógio: a cada 2 segundos a lousa pergunta ao servidor
//     como está a batalha, e a tela se redesenha com a vida nova do chefão."
// 3. "Quando o professor sai da tela, a função de limpeza desliga o relógio."
// 4. "Cada acerto no celular vira um golpe no banco. A lousa mostra só os acertos:
//     ninguém é exposto por errar."
// -------------------------------------------------------------------------------------
