-- Reforço em Jogo: esquema do banco (PostgreSQL / Supabase)
-- Como usar: Supabase > SQL Editor > colar este arquivo inteiro > Run. Depois rodar seed.sql.
-- Pode rodar de novo sem problema: nada é apagado e o que já existe é mantido ou atualizado.

-- Tabelas
-- professor -> sessao -> participante -> resposta      habilidade -> questao

-- Professora. O id é o mesmo do usuário de login (auth.users), por isso é PK e FK ao mesmo tempo.
create table if not exists professor (
  id uuid primary key references auth.users(id) on delete cascade,
  nome text not null,
  escola text
);

-- Assunto/habilidade trabalhada (ex.: Ortografia), por disciplina e série.
create table if not exists habilidade (
  id serial primary key,
  disciplina text not null,
  serie text not null,
  nome text not null
);

-- Questão de múltipla escolha. "correta" guarda a letra certa e nunca é enviada ao aluno.
-- O CHECK garante que só existam as letras A, B, C ou D.
create table if not exists questao (
  id serial primary key,
  habilidade_id int not null references habilidade(id),
  enunciado text not null,
  alt_a text not null,
  alt_b text not null,
  alt_c text not null,
  alt_d text not null,
  correta char(1) not null check (correta in ('A','B','C','D'))
);

-- Gera o código da sessão: 6 caracteres aleatórios em maiúsculas (ex.: 3F9A1C).
create or replace function gerar_codigo() returns text
language sql as $$
  select upper(substr(md5(random()::text || clock_timestamp()::text), 1, 6));
$$;

-- Sessão de jogo criada pela professora. habilidade_id nulo = todas as habilidades misturadas.
-- "ativa" = false significa sessão encerrada (ninguém mais entra nem responde).
create table if not exists sessao (
  id uuid primary key default gen_random_uuid(),
  codigo text not null unique default gerar_codigo(),
  professor_id uuid not null references professor(id),
  habilidade_id int references habilidade(id),
  disciplina text not null,
  serie text not null,
  ativa boolean not null default true,
  criada_em timestamptz not null default now()
);

-- Aluno dentro de uma sessão. Sem conta: só o apelido (1 a 30 caracteres).
-- "on delete cascade": se a sessão for apagada, os participantes vão junto.
create table if not exists participante (
  id uuid primary key default gen_random_uuid(),
  sessao_id uuid not null references sessao(id) on delete cascade,
  nome text not null check (char_length(nome) between 1 and 30),
  entrou_em timestamptz not null default now()
);

-- Cada resposta do aluno. O UNIQUE (participante_id, questao_id) impede responder
-- a mesma questão duas vezes: só a primeira resposta vale.
create table if not exists resposta (
  id serial primary key,
  participante_id uuid not null references participante(id) on delete cascade,
  questao_id int not null references questao(id),
  escolhida char(1) not null check (escolhida in ('A','B','C','D')),
  correta boolean not null,
  respondida_em timestamptz not null default now(),
  unique (participante_id, questao_id)
);

-- Colunas novas (Quizzes & Masmorras). "add column if not exists" funciona em banco novo e antigo.
-- professor.avatar = personagem do Mestre (aparência e frase para a turma), mostrado aos aprendizes.
alter table professor add column if not exists avatar jsonb;
do $$ begin
  alter table professor add constraint professor_avatar_pequeno
    check (avatar is null or (jsonb_typeof(avatar) = 'object' and length(avatar::text) <= 1500));
exception when duplicate_object then null;
end $$;
-- Tamanho do nome e da escola ("not valid" = vale para as próximas alterações, sem travar dados antigos).
do $$ begin
  alter table professor add constraint professor_nome_valido check (char_length(trim(nome)) between 1 and 60) not valid;
exception when duplicate_object then null;
end $$;
do $$ begin
  alter table professor add constraint professor_escola_tamanho check (escola is null or char_length(escola) <= 80) not valid;
exception when duplicate_object then null;
end $$;
-- questao.professor_id vazio = questão padrão (todo Mestre vê); preenchido = questão daquele Mestre.
alter table questao add column if not exists professor_id uuid references professor(id) on delete cascade;
alter table questao add column if not exists explicacao text;
alter table questao add column if not exists criada_em timestamptz not null default now();
-- sessao.fonte: de onde vêm as questões. sessao.modo: masmorra solo ou turma contra o chefão.
alter table sessao add column if not exists fonte text not null default 'todas';
alter table sessao add column if not exists modo text not null default 'solo';
alter table sessao add column if not exists chefao_vida int;
alter table sessao add column if not exists turma_iniciada_em timestamptz;
do $$ begin
  if not exists (select 1 from pg_constraint where conname = 'sessao_fonte_valida') then
    alter table sessao add constraint sessao_fonte_valida check (fonte in ('padrao', 'minhas', 'todas'));
  end if;
  if not exists (select 1 from pg_constraint where conname = 'sessao_modo_valido') then
    alter table sessao add constraint sessao_modo_valido check (modo in ('solo', 'turma'));
  end if;
end $$;

-- Séries, disciplinas e assuntos criados pelo Mestre (qualquer nível: Fundamental, Médio, curso livre...).
-- habilidade.professor_id vazio = padrão (todos veem); preenchido = criado por aquele Mestre (só ele vê).
alter table habilidade add column if not exists professor_id uuid references professor(id) on delete cascade;
-- A regra "sem repetidos" passa a valer por dono: dois Mestres podem ter o mesmo assunto.
alter table habilidade drop constraint if exists habilidade_unica;
create unique index if not exists habilidade_unica_idx on habilidade
  (lower(disciplina), lower(serie), lower(nome), coalesce(professor_id, '00000000-0000-0000-0000-000000000000'::uuid));

-- Índices para deixar os relatórios rápidos (buscas por sessão e por participante).
create index if not exists participante_sessao_idx on participante (sessao_id);
create index if not exists resposta_participante_idx on resposta (participante_id);
create index if not exists questao_professor_idx on questao (professor_id);

-- Segurança (RLS = Row Level Security, segurança por linha)
-- Com o RLS ligado, o PostgreSQL só devolve as linhas permitidas pelas "policies".
-- auth.uid() = id da professora logada. Sem policy = ninguém acessa.
-- O aluno (papel "anon") não acessa tabelas direto; só chama as funções mais abaixo.
alter table professor enable row level security;
alter table habilidade enable row level security;
alter table questao enable row level security;
alter table sessao enable row level security;
alter table participante enable row level security;
alter table resposta enable row level security;

drop policy if exists "professor ve a si mesmo" on professor;
create policy "professor ve a si mesmo" on professor
  for select to authenticated using (id = auth.uid());
-- O Mestre pode mudar o próprio nome, escola e personagem (só essas colunas: ver o grant mais abaixo).
drop policy if exists "professor edita a si mesmo" on professor;
create policy "professor edita a si mesmo" on professor
  for update to authenticated using (id = auth.uid()) with check (id = auth.uid());

-- Habilidades (série + disciplina + assunto): as padrão são públicas; cada Mestre vê e gerencia as próprias.
drop policy if exists "habilidades sao publicas" on habilidade;
create policy "habilidades sao publicas" on habilidade
  for select to anon using (professor_id is null);
drop policy if exists "mestre ve habilidades" on habilidade;
create policy "mestre ve habilidades" on habilidade
  for select to authenticated using (professor_id is null or professor_id = auth.uid());
drop policy if exists "mestre cria suas habilidades" on habilidade;
create policy "mestre cria suas habilidades" on habilidade
  for insert to authenticated with check (professor_id = auth.uid());
drop policy if exists "mestre edita suas habilidades" on habilidade;
create policy "mestre edita suas habilidades" on habilidade
  for update to authenticated using (professor_id = auth.uid()) with check (professor_id = auth.uid());
drop policy if exists "mestre apaga suas habilidades" on habilidade;
create policy "mestre apaga suas habilidades" on habilidade
  for delete to authenticated using (professor_id = auth.uid());

-- Questões: todo Mestre vê as padrão (professor_id vazio) e as próprias.
-- Só pode criar, editar e apagar as próprias.
drop policy if exists "professor ve questoes" on questao;
create policy "professor ve questoes" on questao
  for select to authenticated using (professor_id is null or professor_id = auth.uid());
drop policy if exists "professor cria suas questoes" on questao;
create policy "professor cria suas questoes" on questao
  for insert to authenticated with check (professor_id = auth.uid());
drop policy if exists "professor edita suas questoes" on questao;
create policy "professor edita suas questoes" on questao
  for update to authenticated using (professor_id = auth.uid()) with check (professor_id = auth.uid());
drop policy if exists "professor apaga suas questoes" on questao;
create policy "professor apaga suas questoes" on questao
  for delete to authenticated using (professor_id = auth.uid());

drop policy if exists "professor gerencia suas sessoes" on sessao;
-- Regra principal: a professora só vê, cria, altera e apaga sessões em que ela é a dona.
create policy "professor gerencia suas sessoes" on sessao
  for all to authenticated
  using (professor_id = auth.uid()) with check (professor_id = auth.uid());

drop policy if exists "professor ve participantes das suas sessoes" on participante;
-- Participantes e respostas: só os que pertencem a uma sessão da professora logada.
create policy "professor ve participantes das suas sessoes" on participante
  for select to authenticated
  using (exists (select 1 from sessao s where s.id = sessao_id and s.professor_id = auth.uid()));

drop policy if exists "professor ve respostas das suas sessoes" on resposta;
create policy "professor ve respostas das suas sessoes" on resposta
  for select to authenticated
  using (exists (
    select 1 from participante p join sessao s on s.id = p.sessao_id
    where p.id = participante_id and s.professor_id = auth.uid()));

-- Funções do aluno (chamadas pelo site com sb.rpc, sem login)
-- "security definer": rodam com permissão do dono do banco, mas só fazem o que está escrito aqui.
-- É assim que o aluno consegue jogar sem enxergar nenhuma tabela.

-- Entrar: valida o nome, procura a sessão pelo código, recusa sessão encerrada
-- e cria o participante. Devolve o id do participante para o site guardar.
create or replace function entrar_na_sessao(p_codigo text, p_nome text)
returns json language plpgsql security definer set search_path = public as $$
declare
  v_sessao sessao%rowtype;
  v_id uuid;
  v_mestre professor%rowtype;
begin
  if char_length(trim(coalesce(p_nome, ''))) not between 1 and 30 then
    raise exception 'Nome inválido';
  end if;
  select * into v_sessao from sessao where codigo = upper(trim(p_codigo));
  if not found then
    raise exception 'Código de sessão não encontrado';
  end if;
  if not v_sessao.ativa then
    raise exception 'Sessão encerrada';
  end if;
  insert into participante (sessao_id, nome)
  values (v_sessao.id, trim(p_nome)) returning id into v_id;
  -- Também devolve o nome e o personagem do Mestre da sala (só isso: nada de e-mail).
  select * into v_mestre from professor where id = v_sessao.professor_id;
  return json_build_object('participante_id', v_id, 'sessao_id', v_sessao.id, 'nome', trim(p_nome),
    'modo', v_sessao.modo, 'disciplina', v_sessao.disciplina, 'serie', v_sessao.serie,
    'mestre', json_build_object('nome', v_mestre.nome, 'avatar', v_mestre.avatar));
end $$;

-- Sorteia questões da disciplina/série da sessão (e da habilidade, se escolhida),
-- respeitando a fonte: questões padrão, só as do Mestre da sala, ou todas.
-- Devolve as questões sem a coluna "correta": a resposta certa nunca sai do banco.
create or replace function buscar_questoes(p_participante uuid, p_limite int default 8)
returns table (id int, enunciado text, alt_a text, alt_b text, alt_c text, alt_d text, assunto text)
language sql security definer set search_path = public as $$
  select q.id, q.enunciado, q.alt_a, q.alt_b, q.alt_c, q.alt_d, h.nome
  from participante p
  join sessao s on s.id = p.sessao_id
  join habilidade h on h.disciplina = s.disciplina and h.serie = s.serie
  join questao q on q.habilidade_id = h.id
  where p.id = p_participante
    and (h.professor_id is null or h.professor_id = s.professor_id)
    and (s.habilidade_id is null or h.id = s.habilidade_id)
    and (
      (q.professor_id is null and s.fonte in ('padrao', 'todas'))
      or (q.professor_id = s.professor_id and s.fonte in ('minhas', 'todas'))
    )
  order by random()
  limit p_limite;
$$;

-- Responder: compara a letra escolhida com a correta aqui no servidor, grava na tabela
-- resposta e devolve só true (acertou) ou false (errou).
-- "on conflict do nothing": se já respondeu essa questão, a segunda resposta é ignorada.
create or replace function responder(p_participante uuid, p_questao int, p_escolhida text)
returns boolean language plpgsql security definer set search_path = public as $$
declare
  v_correta char(1);
  v_ok boolean;
begin
  select correta into v_correta from questao where id = p_questao;
  if not found then
    raise exception 'Questão inexistente';
  end if;
  if not exists (select 1 from participante where id = p_participante) then
    raise exception 'Participante inexistente';
  end if;
  if not exists (select 1 from participante p join sessao s on s.id = p.sessao_id
                 where p.id = p_participante and s.ativa) then
    raise exception 'Sessão encerrada';
  end if;
  v_ok := (upper(p_escolhida) = v_correta);
  insert into resposta (participante_id, questao_id, escolhida, correta)
  values (p_participante, p_questao, upper(p_escolhida), v_ok)
  on conflict (participante_id, questao_id) do nothing;
  return v_ok;
end $$;

-- Golpes do modo turma. Ficam separados das respostas porque:
-- - a tabela resposta guarda só a PRIMEIRA resposta de cada questão (é o que vale no relatório);
-- - na batalha, todo acerto conta, mesmo numa questão repetida ou numa nova batalha.
create table if not exists golpe (
  id bigserial primary key,
  sessao_id uuid not null references sessao(id) on delete cascade,
  participante_id uuid not null references participante(id) on delete cascade,
  criado_em timestamptz not null default now()
);
create index if not exists golpe_sessao_idx on golpe (sessao_id, criado_em);
alter table golpe enable row level security;
drop policy if exists "professor ve golpes das suas sessoes" on golpe;
create policy "professor ve golpes das suas sessoes" on golpe
  for select to authenticated
  using (exists (select 1 from sessao s where s.id = sessao_id and s.professor_id = auth.uid()));
grant select on golpe to authenticated;

-- Responder (versão da masmorra): corrige no servidor, grava e devolve se acertou,
-- qual era a letra certa e a explicação. Só depois de responder o aprendiz vê a certa.
create or replace function responder_questao(p_participante uuid, p_questao int, p_escolhida text)
returns json language plpgsql security definer set search_path = public as $$
declare
  v_q questao%rowtype;
  v_ok boolean;
begin
  v_ok := responder(p_participante, p_questao, p_escolhida);
  -- No modo turma, com a batalha em andamento, cada acerto vira um golpe no chefão.
  if v_ok then
    insert into golpe (sessao_id, participante_id)
    select s.id, p_participante from participante p join sessao s on s.id = p.sessao_id
    where p.id = p_participante and s.modo = 'turma' and s.turma_iniciada_em is not null;
  end if;
  select * into v_q from questao where id = p_questao;
  return json_build_object('correta', v_ok, 'certa', v_q.correta, 'explicacao', v_q.explicacao);
end $$;

-- Poção de Visão: devolve 2 letras erradas sorteadas, sem revelar a certa.
create or replace function eliminar_alternativas(p_participante uuid, p_questao int)
returns text[] language plpgsql security definer set search_path = public as $$
declare
  v_correta char(1);
begin
  if not exists (select 1 from participante where id = p_participante) then
    raise exception 'Participante inexistente';
  end if;
  select correta into v_correta from questao where id = p_questao;
  return array(
    select l from unnest(array['A','B','C','D']) as l
    where l <> v_correta order by random() limit 2
  );
end $$;

-- Modo turma, visto pelo celular do aprendiz: vida do chefão e se a batalha começou.
-- O dano é o total de golpes (acertos) da turma desde que o Mestre começou a batalha.
create or replace function estado_turma(p_participante uuid)
returns json language sql security definer set search_path = public as $$
  select json_build_object(
    'iniciada', s.turma_iniciada_em is not null,
    'vida_max', coalesce(s.chefao_vida, 0),
    'ativa', s.ativa,
    'dano', (select count(*) from golpe g where g.sessao_id = s.id and g.criado_em >= s.turma_iniciada_em)
  )
  from participante p join sessao s on s.id = p.sessao_id
  where p.id = p_participante;
$$;

-- Modo turma, visto pela lousa do Mestre: o mesmo estado + aprendizes e últimos golpes.
-- "security invoker": roda com a permissão do Mestre, então o RLS continua valendo.
create or replace function estado_turma_mestre(p_sessao uuid)
returns json language sql security invoker set search_path = public as $$
  select json_build_object(
    'iniciada', s.turma_iniciada_em is not null,
    'vida_max', coalesce(s.chefao_vida, 0),
    'aprendizes', (select count(*) from participante where sessao_id = s.id),
    'dano', (select count(*) from golpe g where g.sessao_id = s.id and g.criado_em >= s.turma_iniciada_em),
    'golpes', coalesce((
      select json_agg(x) from (
        select g.id, p.nome from golpe g join participante p on p.id = g.participante_id
        where g.sessao_id = s.id and g.criado_em >= s.turma_iniciada_em
        order by g.criado_em desc limit 8
      ) x
    ), '[]'::json)
  )
  from sessao s where s.id = p_sessao;
$$;

-- Mestre começa (ou recomeça) a batalha da turma. Usa o relógio do servidor (now()),
-- o mesmo das respostas, para que nenhum golpe se perca. O RLS garante que só o dono da sala consegue.
create or replace function iniciar_turma(p_sessao uuid, p_vida int)
returns void language sql security invoker set search_path = public as $$
  update sessao set chefao_vida = greatest(p_vida, 1), turma_iniciada_em = now()
  where id = p_sessao;
$$;

-- Libera as funções para o aprendiz (anon) e para o Mestre (authenticated).
grant execute on function responder_questao(uuid, int, text) to anon, authenticated;
grant execute on function eliminar_alternativas(uuid, int) to anon, authenticated;
grant execute on function estado_turma(uuid) to anon, authenticated;
grant execute on function estado_turma_mestre(uuid) to authenticated;
grant execute on function iniciar_turma(uuid, int) to authenticated;
grant execute on function entrar_na_sessao(text, text) to anon, authenticated;
grant execute on function buscar_questoes(uuid, int) to anon, authenticated;
grant execute on function responder(uuid, int, text) to anon, authenticated;

-- Relatórios (views = consultas salvas, usadas pelo relatorio.js)
-- security_invoker = true: a view usa as permissões de quem consulta,
-- então o RLS continua valendo e a professora só vê os próprios alunos.
-- percentual = 100 * acertos / respondidas (nullif evita divisão por zero).

-- Acertos de cada aluno (left join: aluno que ainda não respondeu aparece com 0).
create or replace view v_acertos_por_aluno with (security_invoker = true) as
select p.sessao_id, p.id as participante_id, p.nome,
       count(r.id) as respondidas,
       count(*) filter (where r.correta) as acertos,
       round(100.0 * count(*) filter (where r.correta) / nullif(count(r.id), 0)) as percentual
from participante p
left join resposta r on r.participante_id = p.id
group by p.sessao_id, p.id, p.nome;

-- Acertos de cada assunto (habilidade) na sessão: mostra o que a turma precisa reforçar.
create or replace view v_acertos_por_assunto with (security_invoker = true) as
select p.sessao_id, h.nome as assunto,
       count(r.id) as respondidas,
       count(*) filter (where r.correta) as acertos,
       round(100.0 * count(*) filter (where r.correta) / nullif(count(r.id), 0)) as percentual
from resposta r
join participante p on p.id = r.participante_id
join questao q on q.id = r.questao_id
join habilidade h on h.id = q.habilidade_id
group by p.sessao_id, h.nome;

-- Acertos por questão: mostra ao Mestre quais questões mais confundiram a turma,
-- com a resposta certa e a explicação, para retomar na aula.
create or replace view v_acertos_por_questao with (security_invoker = true) as
select p.sessao_id, q.id as questao_id, q.enunciado, h.nome as assunto, q.explicacao,
       case q.correta when 'A' then q.alt_a when 'B' then q.alt_b when 'C' then q.alt_c else q.alt_d end as resposta_certa,
       count(r.id) as respondidas,
       count(*) filter (where r.correta) as acertos,
       round(100.0 * count(*) filter (where r.correta) / nullif(count(r.id), 0)) as percentual
from resposta r
join participante p on p.id = r.participante_id
join questao q on q.id = r.questao_id
join habilidade h on h.id = q.habilidade_id
group by p.sessao_id, q.id, q.enunciado, h.nome, q.explicacao, q.correta, q.alt_a, q.alt_b, q.alt_c, q.alt_d;

-- Permissões de acesso pela API (o RLS acima continua decidindo quais linhas cada um vê).
-- Explícitas para funcionar mesmo em projetos que não liberam tabelas novas automaticamente.
grant usage on schema public to anon, authenticated;
grant select on habilidade to anon, authenticated;
grant select on professor, questao, participante, resposta to authenticated;
grant update (avatar, nome, escola) on professor to authenticated;
grant select, insert, update, delete on sessao to authenticated;
grant insert, update, delete on questao to authenticated;
grant insert, update, delete on habilidade to authenticated;
grant usage on sequence habilidade_id_seq to authenticated;
grant usage on sequence questao_id_seq to authenticated;
grant select on v_acertos_por_aluno, v_acertos_por_assunto, v_acertos_por_questao to authenticated;

-- Cadastro de Mestre pela tela: quando uma conta nova é criada no Supabase Auth,
-- este gatilho cria a linha na tabela professor com o nome e a escola do formulário.
-- (Os dados chegam em raw_user_meta_data, enviados pelo signUp do site.)
create or replace function criar_mestre_ao_cadastrar() returns trigger
language plpgsql security definer set search_path = public as $$
begin
  insert into professor (id, nome, escola)
  values (
    new.id,
    left(coalesce(nullif(trim(new.raw_user_meta_data->>'nome'), ''), split_part(new.email, '@', 1)), 60),
    left(nullif(trim(new.raw_user_meta_data->>'escola'), ''), 80)
  )
  on conflict (id) do nothing;
  return new;
end $$;

drop trigger if exists ao_criar_conta on auth.users;
create trigger ao_criar_conta after insert on auth.users
  for each row execute function criar_mestre_ao_cadastrar();

-- Contas criadas antes do gatilho também viram Mestre (sem mexer em quem já existe).
insert into professor (id, nome, escola)
select u.id, left(split_part(u.email, '@', 1), 60), null
from auth.users u
where not exists (select 1 from professor p where p.id = u.id);
