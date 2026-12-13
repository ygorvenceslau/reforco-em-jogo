-- =====================================================================================
-- TELA 3 (continuação): A CORREÇÃO NO SERVIDOR, O "ANTICOLA"
-- Arquivo real: supabase/schema.sql (função responder, perto da linha 242)
-- Este arquivo é uma CÓPIA COMENTADA para estudo. Em SQL, comentários começam com "--".
-- =====================================================================================
--
-- A IDEIA: as questões chegam ao celular SEM a resposta certa.
-- O celular manda só a letra escolhida, e quem corrige é esta função, que roda no servidor.
-- Assim, mesmo que o aluno abra o código do site no navegador, ele não encontra a resposta.

create or replace function responder(p_participante uuid, p_questao int, p_escolhida text)
-- "create function" cria uma função DENTRO DO BANCO. Os "p_" são os parâmetros que o site manda:
--   p_participante = quem respondeu, p_questao = qual questão, p_escolhida = a letra (A, B, C ou D)
returns boolean                                  -- devolve true (acertou) ou false (errou)
language plpgsql security definer set search_path = public as $$
-- "security definer": a função roda com permissão do dono do banco.
-- O aluno não pode ler a tabela de questões, mas pode chamar ESTA função, que só faz o que está escrito aqui.
declare
  v_correta char(1);                             -- variável para guardar a letra certa
  v_ok boolean;                                  -- variável para guardar se acertou
begin
  -- 1) Busca a letra certa da questão, AQUI no servidor.
  select correta into v_correta from questao where id = p_questao;
  if not found then
    raise exception 'Questão inexistente';       -- "raise exception" = dá erro e para
  end if;

  -- 2) Confere se a sala ainda está aberta (o professor pode ter encerrado).
  if not exists (select 1 from participante p join sessao s on s.id = p.sessao_id
                 where p.id = p_participante and s.ativa) then
    raise exception 'Sessão encerrada';
  end if;

  -- 3) Compara a letra escolhida com a certa. upper() deixa em maiúscula.
  v_ok := (upper(p_escolhida) = v_correta);

  -- 4) Grava a resposta para o relatório do professor.
  --    "on conflict ... do nothing": se o aluno já respondeu essa questão, não grava de novo
  --    (cada questão conta UMA vez por aluno no relatório).
  insert into resposta (participante_id, questao_id, escolhida, correta)
  values (p_participante, p_questao, upper(p_escolhida), v_ok)
  on conflict (participante_id, questao_id) do nothing;

  return v_ok;                                   -- devolve se acertou
end $$;

-- No site (src/masmorra/fontes.js), quem chama isso é:
--   sb.rpc("responder_questao", { p_participante, p_questao, p_escolhida })
-- A função responder_questao chama esta aqui e, SÓ DEPOIS de gravar, devolve qual era a letra certa
-- e a explicação. Ela também registra o "golpe" no chefão no modo turma.

-- -------------------------------------------------------------------------------------
-- O QUE FALAR (cerca de 1 minuto):
-- "A resposta certa nunca vai para o celular antes de o aluno responder. O celular manda a letra,
--  o banco confere, grava no relatório e só então devolve se acertou. E cada questão conta uma vez só."
-- -------------------------------------------------------------------------------------
