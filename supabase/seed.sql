-- Banco padrão de questões do Quizzes & Masmorras (Ensino Fundamental, 1º ao 9º ano).
-- Questões padrão têm professor_id vazio: todo Mestre vê, ninguém edita.
-- Pode rodar de novo sem duplicar: só insere o que ainda não existe e completa explicações vazias.
-- Rode depois do schema.sql.

-- 1) Limpeza: se um seed antigo foi rodado mais de uma vez, junta habilidades e questões repetidas.
do $$
begin
  create temp table hab_dup on commit drop as
    select h.id as velho, k.id as novo
    from habilidade h
    join (select disciplina, serie, nome, min(id) as id from habilidade where professor_id is null group by 1, 2, 3) k
      on k.disciplina = h.disciplina and k.serie = h.serie and k.nome = h.nome
    where h.id <> k.id and h.professor_id is null;
  update questao q set habilidade_id = d.novo from hab_dup d where q.habilidade_id = d.velho;
  update sessao s set habilidade_id = d.novo from hab_dup d where s.habilidade_id = d.velho;
  delete from habilidade h using hab_dup d where h.id = d.velho;

  delete from questao q
  using questao k
  where k.habilidade_id = q.habilidade_id and k.enunciado = q.enunciado and k.alt_a = q.alt_a
    and k.id < q.id and q.professor_id is null and k.professor_id is null
    and not exists (select 1 from resposta r where r.questao_id = q.id);
end $$;

-- 2) Habilidades
insert into habilidade (disciplina, serie, nome)
select v.* from (values
  ('Língua Portuguesa', '1º ano', 'Letras e sons'),
  ('Língua Portuguesa', '1º ano', 'Sílabas'),
  ('Língua Portuguesa', '2º ano', 'Ortografia'),
  ('Língua Portuguesa', '2º ano', 'Leitura e compreensão'),
  ('Língua Portuguesa', '3º ano', 'Pontuação'),
  ('Língua Portuguesa', '3º ano', 'Gêneros textuais'),
  ('Língua Portuguesa', '4º ano', 'Sinônimos e antônimos'),
  ('Língua Portuguesa', '4º ano', 'Ortografia e acentuação'),
  ('Língua Portuguesa', '5º ano', 'Interpretação de texto'),
  ('Língua Portuguesa', '5º ano', 'Classes de palavras'),
  ('Língua Portuguesa', '5º ano', 'Ortografia'),
  ('Língua Portuguesa', '6º ano', 'Concordância'),
  ('Língua Portuguesa', '6º ano', 'Interpretação e inferência'),
  ('Língua Portuguesa', '7º ano', 'Figuras de linguagem'),
  ('Língua Portuguesa', '7º ano', 'Verbos e tempos verbais'),
  ('Língua Portuguesa', '8º ano', 'Sujeito e predicado'),
  ('Língua Portuguesa', '8º ano', 'Argumentação'),
  ('Língua Portuguesa', '9º ano', 'Conectivos e coesão'),
  ('Língua Portuguesa', '9º ano', 'Crase e porquês'),
  ('Matemática', '1º ano', 'Contagem e números'),
  ('Matemática', '1º ano', 'Adição e subtração'),
  ('Matemática', '2º ano', 'Adição e subtração'),
  ('Matemática', '2º ano', 'Medidas e tempo'),
  ('Matemática', '3º ano', 'Multiplicação'),
  ('Matemática', '3º ano', 'Sistema de numeração'),
  ('Matemática', '4º ano', 'Divisão'),
  ('Matemática', '4º ano', 'Frações'),
  ('Matemática', '5º ano', 'Números decimais'),
  ('Matemática', '5º ano', 'Geometria'),
  ('Matemática', '6º ano', 'Operações e expressões'),
  ('Matemática', '6º ano', 'Porcentagem'),
  ('Matemática', '7º ano', 'Números inteiros'),
  ('Matemática', '7º ano', 'Equações do 1º grau'),
  ('Matemática', '8º ano', 'Potências e raízes'),
  ('Matemática', '8º ano', 'Expressões algébricas'),
  ('Matemática', '9º ano', 'Equações do 2º grau'),
  ('Matemática', '9º ano', 'Teorema de Pitágoras'),
  ('Tecnologia e Computação', '5º ano', 'Partes do computador'),
  ('Tecnologia e Computação', '5º ano', 'Segurança na internet'),
  ('Tecnologia e Computação', '6º ano', 'Pensamento computacional'),
  ('Tecnologia e Computação', '6º ano', 'Arquivos e pastas'),
  ('Tecnologia e Computação', '7º ano', 'Internet e redes'),
  ('Tecnologia e Computação', '7º ano', 'Cidadania digital'),
  ('Tecnologia e Computação', '8º ano', 'Lógica e algoritmos'),
  ('Tecnologia e Computação', '8º ano', 'Dados e informação'),
  ('Tecnologia e Computação', '9º ano', 'Segurança da informação'),
  ('Tecnologia e Computação', '9º ano', 'Programação básica'),
  ('Ciências', '6º ano', 'Células'),
  ('Ciências', '6º ano', 'A Terra e suas camadas'),
  ('Ciências', '7º ano', 'Saúde e vacinas'),
  ('Ciências', '7º ano', 'Calor e temperatura'),
  ('Ciências', '8º ano', 'Energia e eletricidade'),
  ('Ciências', '8º ano', 'Sol, Terra e Lua'),
  ('Ciências', '9º ano', 'Átomos e matéria'),
  ('Ciências', '9º ano', 'Genética e evolução'),
  ('História', '6º ano', 'Pré-história'),
  ('História', '6º ano', 'Egito, Grécia e Roma'),
  ('História', '7º ano', 'Grandes Navegações'),
  ('História', '7º ano', 'Brasil colonial'),
  ('História', '8º ano', 'Independência do Brasil'),
  ('História', '8º ano', 'Revoluções do século XVIII'),
  ('História', '9º ano', 'Brasil República'),
  ('História', '9º ano', 'Guerras Mundiais'),
  ('Geografia', '6º ano', 'Orientação e mapas'),
  ('Geografia', '6º ano', 'Tempo e clima'),
  ('Geografia', '7º ano', 'Regiões e população do Brasil'),
  ('Geografia', '7º ano', 'Biomas brasileiros'),
  ('Geografia', '8º ano', 'Continente americano'),
  ('Geografia', '8º ano', 'População e migrações'),
  ('Geografia', '9º ano', 'Globalização e economia'),
  ('Geografia', '9º ano', 'Meio ambiente e sustentabilidade'),
  ('Língua Inglesa', '6º ano', 'Greetings and numbers'),
  ('Língua Inglesa', '6º ano', 'Colors and school objects'),
  ('Língua Inglesa', '7º ano', 'Verb to be'),
  ('Língua Inglesa', '7º ano', 'Daily routine'),
  ('Língua Inglesa', '8º ano', 'Simple past'),
  ('Língua Inglesa', '8º ano', 'Comparatives'),
  ('Língua Inglesa', '9º ano', 'Future'),
  ('Língua Inglesa', '9º ano', 'Modal verbs')
) as v(disciplina, serie, nome)
where not exists (select 1 from habilidade h
  where h.disciplina = v.disciplina and h.serie = v.serie and h.nome = v.nome and h.professor_id is null);

-- 3) Questões (uma instrução por habilidade). Também preenche a explicação de questões antigas sem explicação.

-- Língua Portuguesa · 1º ano · Letras e sons
with v(enunciado, a, b, c, d, correta, explicacao) as (values
  ('Qual palavra começa com a mesma letra de BOLA?', 'Casa', 'Bala', 'Pato', 'Dado', 'B', 'Bola e bala começam com a letra B.'),
  ('Quantas letras tem a palavra GATO?', '3', '4', '5', '6', 'B', 'G-A-T-O: são 4 letras.'),
  ('Qual é a primeira letra da palavra UVA?', 'A', 'O', 'U', 'V', 'C', 'Uva começa com a vogal U.'),
  ('Qual palavra rima com JANELA?', 'Panela', 'Janeiro', 'Sapato', 'Lápis', 'A', 'Janela e panela terminam com -ELA: por isso rimam.'),
  ('Quais destas letras são vogais?', 'B, C, D', 'A, E, I', 'M, N, P', 'R, S, T', 'B', 'As vogais são A, E, I, O e U.')
),
h as (select id from habilidade where disciplina = 'Língua Portuguesa' and serie = '1º ano' and nome = 'Letras e sons' and professor_id is null),
novas as (
  insert into questao (habilidade_id, enunciado, alt_a, alt_b, alt_c, alt_d, correta, explicacao)
  select h.id, v.enunciado, v.a, v.b, v.c, v.d, v.correta, v.explicacao from v, h
  where not exists (select 1 from questao q
    where q.habilidade_id = h.id and q.enunciado = v.enunciado and q.alt_a = v.a and q.professor_id is null)
  returning id
)
update questao q set explicacao = v.explicacao
from v, h
where q.habilidade_id = h.id and q.enunciado = v.enunciado and q.alt_a = v.a
  and q.professor_id is null and q.explicacao is null;

-- Língua Portuguesa · 1º ano · Sílabas
with v(enunciado, a, b, c, d, correta, explicacao) as (values
  ('Quantas sílabas tem a palavra CASA?', '1', '2', '3', '4', 'B', 'CA-SA: são 2 sílabas. Bata palmas a cada pedacinho!'),
  ('Quantas sílabas tem a palavra BORBOLETA?', '2', '3', '4', '5', 'C', 'BOR-BO-LE-TA: são 4 sílabas.'),
  ('Junte as sílabas: MA + CA + CO', 'Macaco', 'Maçaco', 'Macoca', 'Camaco', 'A', 'MA + CA + CO forma MACACO.'),
  ('Qual palavra tem só uma sílaba?', 'Mesa', 'Pé', 'Bola', 'Dado', 'B', 'Pé se fala de uma vez só: tem 1 sílaba.'),
  ('Qual é a primeira sílaba de SAPATO?', 'PA', 'TO', 'SA', 'SAP', 'C', 'SA-PA-TO: a primeira sílaba é SA.')
),
h as (select id from habilidade where disciplina = 'Língua Portuguesa' and serie = '1º ano' and nome = 'Sílabas' and professor_id is null),
novas as (
  insert into questao (habilidade_id, enunciado, alt_a, alt_b, alt_c, alt_d, correta, explicacao)
  select h.id, v.enunciado, v.a, v.b, v.c, v.d, v.correta, v.explicacao from v, h
  where not exists (select 1 from questao q
    where q.habilidade_id = h.id and q.enunciado = v.enunciado and q.alt_a = v.a and q.professor_id is null)
  returning id
)
update questao q set explicacao = v.explicacao
from v, h
where q.habilidade_id = h.id and q.enunciado = v.enunciado and q.alt_a = v.a
  and q.professor_id is null and q.explicacao is null;

-- Língua Portuguesa · 2º ano · Ortografia
with v(enunciado, a, b, c, d, correta, explicacao) as (values
  ('Qual palavra está escrita corretamente?', 'casa', 'kaza', 'caza', 'kasa', 'A', 'Casa se escreve com C e S. O S entre vogais tem som de Z.'),
  ('Qual palavra está escrita corretamente?', 'pasarinho', 'passarinho', 'pacarinho', 'paçarinho', 'B', 'Passarinho tem SS: entre vogais, o SS faz o som de S.'),
  ('Qual palavra tem o som forte do R, como em RATO?', 'caro', 'carro', 'coro', 'pera', 'B', 'Entre vogais, o som forte do R se escreve com RR: carro.'),
  ('Complete com M ou N: CA_PO', 'campo', 'canpo', 'caapo', 'capo', 'A', 'Antes de P e B usamos M: campo.'),
  ('Qual palavra começa com letra maiúscula por ser nome de pessoa?', 'mesa', 'Ana', 'bola', 'rua', 'B', 'Nomes de pessoas começam com letra maiúscula: Ana.')
),
h as (select id from habilidade where disciplina = 'Língua Portuguesa' and serie = '2º ano' and nome = 'Ortografia' and professor_id is null),
novas as (
  insert into questao (habilidade_id, enunciado, alt_a, alt_b, alt_c, alt_d, correta, explicacao)
  select h.id, v.enunciado, v.a, v.b, v.c, v.d, v.correta, v.explicacao from v, h
  where not exists (select 1 from questao q
    where q.habilidade_id = h.id and q.enunciado = v.enunciado and q.alt_a = v.a and q.professor_id is null)
  returning id
)
update questao q set explicacao = v.explicacao
from v, h
where q.habilidade_id = h.id and q.enunciado = v.enunciado and q.alt_a = v.a
  and q.professor_id is null and q.explicacao is null;

-- Língua Portuguesa · 2º ano · Leitura e compreensão
with v(enunciado, a, b, c, d, correta, explicacao) as (values
  ('"O sapo pulou na lagoa." Onde o sapo pulou?', 'Na árvore', 'Na lagoa', 'Na casa', 'No carro', 'B', 'A frase diz: o sapo pulou na lagoa.'),
  ('"Lia comeu uma maçã vermelha." De que cor era a maçã?', 'Verde', 'Amarela', 'Vermelha', 'Azul', 'C', 'O texto diz que a maçã era vermelha.'),
  ('"Tom estava com frio e vestiu o casaco." Por que Tom vestiu o casaco?', 'Porque estava com frio', 'Porque ia a uma festa', 'Porque estava calor', 'Porque ganhou o casaco', 'A', 'O texto conta que Tom estava com frio: esse é o motivo.'),
  ('Qual destas frases é o título de uma história?', 'Era uma vez...', 'O Lobo e os Três Porquinhos', 'Fim', 'E viveram felizes', 'B', 'O título é o nome da história e aparece antes do texto.'),
  ('"Bia regava as flores todos os dias." O que Bia fazia?', 'Plantava árvores', 'Regava as flores', 'Colhia frutas', 'Dormia cedo', 'B', 'O texto diz que Bia regava as flores.')
),
h as (select id from habilidade where disciplina = 'Língua Portuguesa' and serie = '2º ano' and nome = 'Leitura e compreensão' and professor_id is null),
novas as (
  insert into questao (habilidade_id, enunciado, alt_a, alt_b, alt_c, alt_d, correta, explicacao)
  select h.id, v.enunciado, v.a, v.b, v.c, v.d, v.correta, v.explicacao from v, h
  where not exists (select 1 from questao q
    where q.habilidade_id = h.id and q.enunciado = v.enunciado and q.alt_a = v.a and q.professor_id is null)
  returning id
)
update questao q set explicacao = v.explicacao
from v, h
where q.habilidade_id = h.id and q.enunciado = v.enunciado and q.alt_a = v.a
  and q.professor_id is null and q.explicacao is null;

-- Língua Portuguesa · 3º ano · Pontuação
with v(enunciado, a, b, c, d, correta, explicacao) as (values
  ('Qual sinal usamos no fim de uma pergunta?', 'Ponto final (.)', 'Ponto de interrogação (?)', 'Ponto de exclamação (!)', 'Vírgula (,)', 'B', 'Perguntas terminam com ponto de interrogação.'),
  ('"Que dia lindo___" Qual sinal mostra emoção?', '?', '!', ',', ':', 'B', 'O ponto de exclamação mostra emoção, surpresa ou alegria.'),
  ('Em um diálogo, que sinal indica a fala de um personagem?', 'Travessão (—)', 'Vírgula', 'Ponto final', 'Parênteses', 'A', 'O travessão marca o começo da fala de um personagem.'),
  ('Qual pergunta está pontuada corretamente?', 'Você vem amanhã.', 'Você vem amanhã?', 'Você, vem amanhã', 'Você vem? amanhã', 'B', 'Uma pergunta termina com ponto de interrogação, no fim da frase.'),
  ('Para que serve a vírgula em "Comprei arroz, feijão e ovos"?', 'Separar itens de uma lista', 'Fazer uma pergunta', 'Terminar a frase', 'Mostrar emoção', 'A', 'Na lista, a vírgula separa os itens: arroz, feijão e ovos.')
),
h as (select id from habilidade where disciplina = 'Língua Portuguesa' and serie = '3º ano' and nome = 'Pontuação' and professor_id is null),
novas as (
  insert into questao (habilidade_id, enunciado, alt_a, alt_b, alt_c, alt_d, correta, explicacao)
  select h.id, v.enunciado, v.a, v.b, v.c, v.d, v.correta, v.explicacao from v, h
  where not exists (select 1 from questao q
    where q.habilidade_id = h.id and q.enunciado = v.enunciado and q.alt_a = v.a and q.professor_id is null)
  returning id
)
update questao q set explicacao = v.explicacao
from v, h
where q.habilidade_id = h.id and q.enunciado = v.enunciado and q.alt_a = v.a
  and q.professor_id is null and q.explicacao is null;

-- Língua Portuguesa · 3º ano · Gêneros textuais
with v(enunciado, a, b, c, d, correta, explicacao) as (values
  ('Qual texto ensina a preparar um bolo?', 'Receita', 'Poema', 'Bilhete', 'Piada', 'A', 'A receita traz ingredientes e modo de preparo.'),
  ('Qual texto costuma ter versos e rimas?', 'Notícia', 'Poema', 'Receita', 'Lista de compras', 'B', 'O poema é escrito em versos e muitas vezes tem rimas.'),
  ('Para avisar sua mãe que foi à casa da avó, o melhor texto é um:', 'Bilhete', 'Conto', 'Poema', 'Dicionário', 'A', 'O bilhete é um recado curto para alguém.'),
  ('"Era uma vez..." é um começo típico de:', 'Notícia', 'Conto de fadas', 'Receita', 'Convite', 'B', 'Os contos de fadas costumam começar com "Era uma vez".'),
  ('Em um convite de aniversário, o que NÃO pode faltar?', 'A data, a hora e o local', 'A receita do bolo', 'Uma piada', 'O preço dos presentes', 'A', 'Um convite precisa dizer quando e onde a festa vai acontecer.')
),
h as (select id from habilidade where disciplina = 'Língua Portuguesa' and serie = '3º ano' and nome = 'Gêneros textuais' and professor_id is null),
novas as (
  insert into questao (habilidade_id, enunciado, alt_a, alt_b, alt_c, alt_d, correta, explicacao)
  select h.id, v.enunciado, v.a, v.b, v.c, v.d, v.correta, v.explicacao from v, h
  where not exists (select 1 from questao q
    where q.habilidade_id = h.id and q.enunciado = v.enunciado and q.alt_a = v.a and q.professor_id is null)
  returning id
)
update questao q set explicacao = v.explicacao
from v, h
where q.habilidade_id = h.id and q.enunciado = v.enunciado and q.alt_a = v.a
  and q.professor_id is null and q.explicacao is null;

-- Língua Portuguesa · 4º ano · Sinônimos e antônimos
with v(enunciado, a, b, c, d, correta, explicacao) as (values
  ('Qual é o sinônimo de "contente"?', 'triste', 'alegre', 'bravo', 'cansado', 'B', 'Sinônimo tem sentido parecido: contente = alegre.'),
  ('Qual é o antônimo de "alto"?', 'grande', 'comprido', 'baixo', 'forte', 'C', 'Antônimo tem sentido contrário: alto x baixo.'),
  ('Qual é o antônimo de "aberto"?', 'fechado', 'largo', 'limpo', 'novo', 'A', 'O contrário de aberto é fechado.'),
  ('Em "A casa é enorme", a palavra "enorme" pode ser trocada por:', 'pequena', 'gigante', 'velha', 'bonita', 'B', 'Enorme e gigante são sinônimos: querem dizer muito grande.'),
  ('Qual par é de sinônimos?', 'rápido / lento', 'bonito / feio', 'começar / iniciar', 'cheio / vazio', 'C', 'Começar e iniciar têm o mesmo sentido. Os outros pares são antônimos.')
),
h as (select id from habilidade where disciplina = 'Língua Portuguesa' and serie = '4º ano' and nome = 'Sinônimos e antônimos' and professor_id is null),
novas as (
  insert into questao (habilidade_id, enunciado, alt_a, alt_b, alt_c, alt_d, correta, explicacao)
  select h.id, v.enunciado, v.a, v.b, v.c, v.d, v.correta, v.explicacao from v, h
  where not exists (select 1 from questao q
    where q.habilidade_id = h.id and q.enunciado = v.enunciado and q.alt_a = v.a and q.professor_id is null)
  returning id
)
update questao q set explicacao = v.explicacao
from v, h
where q.habilidade_id = h.id and q.enunciado = v.enunciado and q.alt_a = v.a
  and q.professor_id is null and q.explicacao is null;

-- Língua Portuguesa · 4º ano · Ortografia e acentuação
with v(enunciado, a, b, c, d, correta, explicacao) as (values
  ('Qual palavra está escrita corretamente?', 'pássaro', 'passaro', 'páçaro', 'pásaro', 'A', 'Pássaro tem acento agudo no A e SS entre as vogais.'),
  ('Qual palavra tem acento circunflexo (^)?', 'café', 'você', 'sofá', 'pé', 'B', 'Você tem o chapeuzinho no E. As outras têm acento agudo.'),
  ('Complete: "Ontem eu ___ ao parque."', 'fui', 'fuí', 'foi', 'fuy', 'A', 'Com "eu", usamos "fui". "Foi" é para ele ou ela.'),
  ('Qual palavra está escrita corretamente?', 'enchergar', 'enxergar', 'emxergar', 'encherguar', 'B', 'Enxergar se escreve com X. Depois de EN, a maioria das palavras usa X.'),
  ('Qual frase está correta?', 'Nós vai à escola.', 'Nós vamos à escola.', 'Nós vamo à escola.', 'Nós foi à escola.', 'B', 'Com "nós", o verbo termina em -mos: nós vamos.')
),
h as (select id from habilidade where disciplina = 'Língua Portuguesa' and serie = '4º ano' and nome = 'Ortografia e acentuação' and professor_id is null),
novas as (
  insert into questao (habilidade_id, enunciado, alt_a, alt_b, alt_c, alt_d, correta, explicacao)
  select h.id, v.enunciado, v.a, v.b, v.c, v.d, v.correta, v.explicacao from v, h
  where not exists (select 1 from questao q
    where q.habilidade_id = h.id and q.enunciado = v.enunciado and q.alt_a = v.a and q.professor_id is null)
  returning id
)
update questao q set explicacao = v.explicacao
from v, h
where q.habilidade_id = h.id and q.enunciado = v.enunciado and q.alt_a = v.a
  and q.professor_id is null and q.explicacao is null;

-- Língua Portuguesa · 5º ano · Interpretação de texto
with v(enunciado, a, b, c, d, correta, explicacao) as (values
  ('Ana levou o guarda-chuva porque o céu estava cheio de nuvens escuras. Por que Ana levou o guarda-chuva?', 'Porque o céu indicava que poderia chover', 'Porque queria brincar', 'Porque estava com frio', 'Porque ganhou de presente', 'A', 'O texto diz que o céu tinha nuvens escuras: sinal de que podia chover.'),
  ('Pedro acordou tarde, correu para a escola e chegou depois do sinal. Qual é o assunto principal do texto?', 'Pedro chegou atrasado à escola', 'Pedro gosta de correr', 'Pedro perdeu o lanche', 'A escola foi fechada', 'A', 'Todas as ações do texto levam ao fato principal: Pedro chegou atrasado.'),
  ('Em “Maria ficou radiante com a notícia”, a palavra “radiante” mostra que Maria ficou:', 'Muito triste', 'Muito feliz', 'Com sono', 'Com medo', 'B', 'Radiante quer dizer cheia de alegria, como se brilhasse de felicidade.'),
  ('O cachorro de Lia fugiu pelo portão aberto. Lia saiu chamando por ele até encontrá-lo na praça. O que Lia fez depois que o cachorro fugiu?', 'Foi dormir', 'Procurou o cachorro e o encontrou na praça', 'Ganhou outro cachorro', 'Fechou o portão e esperou', 'B', 'O texto diz que Lia procurou o cachorro até encontrá-lo na praça.'),
  ('"Choveu tanto que a rua virou um rio." A frase quer dizer que:', 'Um rio passou pela rua', 'A rua ficou muito alagada', 'A rua foi fechada', 'Parou de chover', 'B', 'É um exagero: a rua ficou com tanta água que parecia um rio.')
),
h as (select id from habilidade where disciplina = 'Língua Portuguesa' and serie = '5º ano' and nome = 'Interpretação de texto' and professor_id is null),
novas as (
  insert into questao (habilidade_id, enunciado, alt_a, alt_b, alt_c, alt_d, correta, explicacao)
  select h.id, v.enunciado, v.a, v.b, v.c, v.d, v.correta, v.explicacao from v, h
  where not exists (select 1 from questao q
    where q.habilidade_id = h.id and q.enunciado = v.enunciado and q.alt_a = v.a and q.professor_id is null)
  returning id
)
update questao q set explicacao = v.explicacao
from v, h
where q.habilidade_id = h.id and q.enunciado = v.enunciado and q.alt_a = v.a
  and q.professor_id is null and q.explicacao is null;

-- Língua Portuguesa · 5º ano · Classes de palavras
with v(enunciado, a, b, c, d, correta, explicacao) as (values
  ('Em “Ela comprou frutas frescas”, qual palavra é o adjetivo?', 'Ela', 'comprou', 'frutas', 'frescas', 'D', 'Adjetivo dá uma característica ao substantivo: frescas diz como são as frutas.'),
  ('Em “Os alunos leram o livro”, qual palavra é o verbo?', 'alunos', 'leram', 'livro', 'Os', 'B', 'Verbo indica ação: leram é o que os alunos fizeram.'),
  ('Qual destas palavras é um substantivo?', 'rapidamente', 'bonito', 'cadeira', 'correr', 'C', 'Substantivo dá nome a seres e objetos: cadeira é o nome de um objeto.'),
  ('Em “O gato preto dorme no sofá”, qual palavra indica uma característica do gato?', 'dorme', 'sofá', 'preto', 'no', 'C', 'Preto é um adjetivo: diz como é o gato.'),
  ('Em "Nós brincamos no parque", a palavra "Nós" é um:', 'pronome', 'verbo', 'adjetivo', 'advérbio', 'A', 'Pronome substitui o nome das pessoas: "nós" é quem fala e mais alguém.'),
  ('Qual é o plural de "pão"?', 'pãos', 'pães', 'pões', 'pãoes', 'B', 'Algumas palavras em -ão fazem o plural em -ães: pão, pães; cão, cães.')
),
h as (select id from habilidade where disciplina = 'Língua Portuguesa' and serie = '5º ano' and nome = 'Classes de palavras' and professor_id is null),
novas as (
  insert into questao (habilidade_id, enunciado, alt_a, alt_b, alt_c, alt_d, correta, explicacao)
  select h.id, v.enunciado, v.a, v.b, v.c, v.d, v.correta, v.explicacao from v, h
  where not exists (select 1 from questao q
    where q.habilidade_id = h.id and q.enunciado = v.enunciado and q.alt_a = v.a and q.professor_id is null)
  returning id
)
update questao q set explicacao = v.explicacao
from v, h
where q.habilidade_id = h.id and q.enunciado = v.enunciado and q.alt_a = v.a
  and q.professor_id is null and q.explicacao is null;

-- Língua Portuguesa · 5º ano · Ortografia
with v(enunciado, a, b, c, d, correta, explicacao) as (values
  ('Qual palavra está escrita corretamente?', 'exceção', 'esceção', 'eceção', 'exessão', 'A', 'Exceção se escreve com X e C. É da mesma família de "exceto".'),
  ('Qual palavra completa corretamente a frase: “A ___ chegou cedo hoje.”?', 'profesora', 'professora', 'proffessora', 'professsora', 'B', 'Professora tem SS: pro-fes-so-ra.'),
  ('Qual palavra está escrita corretamente?', 'caxorro', 'cachorro', 'cachoro', 'cashorro', 'B', 'Cachorro tem CH e RR: ca-chor-ro.'),
  ('Qual palavra completa a frase: “Ele ___ o dever de casa ontem.”?', 'fêz', 'fes', 'fez', 'fés', 'C', 'Fez (do verbo fazer) termina com Z e não tem acento.'),
  ('Qual palavra precisa de acento?', 'mesa', 'lapis', 'casa', 'bola', 'B', 'Lápis é paroxítona terminada em S, por isso leva acento: lá-pis.'),
  ('Em qual frase a palavra entre aspas está certa?', 'Eu vou "mas" tarde.', 'Ele quer "mais" bolo.', 'Não sei "porque" ele saiu.', 'Ela "concerta" o carro.', 'B', '"Mais" indica quantidade. "Mas" indica oposição, como "porém".')
),
h as (select id from habilidade where disciplina = 'Língua Portuguesa' and serie = '5º ano' and nome = 'Ortografia' and professor_id is null),
novas as (
  insert into questao (habilidade_id, enunciado, alt_a, alt_b, alt_c, alt_d, correta, explicacao)
  select h.id, v.enunciado, v.a, v.b, v.c, v.d, v.correta, v.explicacao from v, h
  where not exists (select 1 from questao q
    where q.habilidade_id = h.id and q.enunciado = v.enunciado and q.alt_a = v.a and q.professor_id is null)
  returning id
)
update questao q set explicacao = v.explicacao
from v, h
where q.habilidade_id = h.id and q.enunciado = v.enunciado and q.alt_a = v.a
  and q.professor_id is null and q.explicacao is null;

-- Língua Portuguesa · 6º ano · Concordância
with v(enunciado, a, b, c, d, correta, explicacao) as (values
  ('Qual frase está correta?', 'Os meninos chegou cedo.', 'Os meninos chegaram cedo.', 'O meninos chegaram cedo.', 'Os menino chegaram cedo.', 'B', 'O verbo concorda com o sujeito: os meninos (plural) chegaram.'),
  ('Complete: "As flores ___ lindas."', 'está', 'estão', 'esteve', 'estava', 'B', 'As flores é plural, então o verbo também vai para o plural: estão.'),
  ('Qual frase está correta?', 'Faltou dois alunos.', 'Faltaram dois alunos.', 'Faltou os alunos.', 'Faltaram um aluno.', 'B', 'O sujeito "dois alunos" está no plural: faltaram.'),
  ('Complete: "Ela ficou ___ preocupada."', 'meia', 'meio', 'meios', 'meias', 'B', '"Meio" no sentido de "um pouco" não muda: meio preocupada.'),
  ('Qual frase está correta?', 'A gente fomos ao cinema.', 'A gente foi ao cinema.', 'A gente fui ao cinema.', 'A gente vamos ao cinema.', 'B', '"A gente" pede o verbo no singular, como "ela": a gente foi.')
),
h as (select id from habilidade where disciplina = 'Língua Portuguesa' and serie = '6º ano' and nome = 'Concordância' and professor_id is null),
novas as (
  insert into questao (habilidade_id, enunciado, alt_a, alt_b, alt_c, alt_d, correta, explicacao)
  select h.id, v.enunciado, v.a, v.b, v.c, v.d, v.correta, v.explicacao from v, h
  where not exists (select 1 from questao q
    where q.habilidade_id = h.id and q.enunciado = v.enunciado and q.alt_a = v.a and q.professor_id is null)
  returning id
)
update questao q set explicacao = v.explicacao
from v, h
where q.habilidade_id = h.id and q.enunciado = v.enunciado and q.alt_a = v.a
  and q.professor_id is null and q.explicacao is null;

-- Língua Portuguesa · 6º ano · Interpretação e inferência
with v(enunciado, a, b, c, d, correta, explicacao) as (values
  ('"Paulo olhou o céu escuro e pegou o guarda-chuva." O que podemos concluir?', 'Paulo achou que ia chover', 'Paulo estava com calor', 'Paulo ia dormir', 'Paulo perdeu algo', 'A', 'O céu escuro é uma pista de chuva. Concluir a partir de pistas é fazer uma inferência.'),
  ('Qual é a finalidade de um anúncio publicitário?', 'Convencer o leitor a comprar ou fazer algo', 'Contar um conto de fadas', 'Ensinar uma receita', 'Informar a previsão do tempo', 'A', 'O anúncio quer convencer: vender um produto ou uma ideia.'),
  ('Em "Ele tem um coração de ouro", a expressão quer dizer que ele é:', 'rico', 'muito bondoso', 'doente', 'forte', 'B', 'É linguagem figurada: coração de ouro é uma pessoa muito boa.'),
  ('Uma notícia de jornal deve responder principalmente:', 'O quê, quem, quando, onde, como e por quê', 'Só a opinião do jornalista', 'Uma rima', 'Uma receita', 'A', 'A notícia informa um fato respondendo a essas perguntas.'),
  ('"Ana estudou muito, mas não passou na prova." A palavra "mas" indica:', 'adição', 'oposição', 'tempo', 'lugar', 'B', '"Mas" liga ideias contrárias: estudou, porém não passou.')
),
h as (select id from habilidade where disciplina = 'Língua Portuguesa' and serie = '6º ano' and nome = 'Interpretação e inferência' and professor_id is null),
novas as (
  insert into questao (habilidade_id, enunciado, alt_a, alt_b, alt_c, alt_d, correta, explicacao)
  select h.id, v.enunciado, v.a, v.b, v.c, v.d, v.correta, v.explicacao from v, h
  where not exists (select 1 from questao q
    where q.habilidade_id = h.id and q.enunciado = v.enunciado and q.alt_a = v.a and q.professor_id is null)
  returning id
)
update questao q set explicacao = v.explicacao
from v, h
where q.habilidade_id = h.id and q.enunciado = v.enunciado and q.alt_a = v.a
  and q.professor_id is null and q.explicacao is null;

-- Língua Portuguesa · 7º ano · Figuras de linguagem
with v(enunciado, a, b, c, d, correta, explicacao) as (values
  ('"Seus olhos são como estrelas." Qual figura de linguagem é essa?', 'Comparação', 'Hipérbole', 'Onomatopeia', 'Antítese', 'A', 'O "como" liga duas coisas parecidas: é uma comparação.'),
  ('"Já te falei um milhão de vezes!" é exemplo de:', 'Hipérbole (exagero)', 'Metáfora', 'Ironia', 'Personificação', 'A', 'Ninguém falou um milhão de vezes: é um exagero, a hipérbole.'),
  ('"O vento sussurrava na janela." Qual figura é essa?', 'Personificação', 'Comparação', 'Hipérbole', 'Onomatopeia', 'A', 'Dar ações humanas (sussurrar) a coisas é personificação.'),
  ('Em "Tic-tac, fazia o relógio", "tic-tac" é uma:', 'Onomatopeia', 'Metáfora', 'Antítese', 'Ironia', 'A', 'Onomatopeia é a palavra que imita um som.'),
  ('"Ele é uma fera no futebol." Que figura é essa?', 'Metáfora', 'Onomatopeia', 'Comparação', 'Pleonasmo', 'A', 'Metáfora é uma comparação sem o "como": ele é muito bom, como uma fera.')
),
h as (select id from habilidade where disciplina = 'Língua Portuguesa' and serie = '7º ano' and nome = 'Figuras de linguagem' and professor_id is null),
novas as (
  insert into questao (habilidade_id, enunciado, alt_a, alt_b, alt_c, alt_d, correta, explicacao)
  select h.id, v.enunciado, v.a, v.b, v.c, v.d, v.correta, v.explicacao from v, h
  where not exists (select 1 from questao q
    where q.habilidade_id = h.id and q.enunciado = v.enunciado and q.alt_a = v.a and q.professor_id is null)
  returning id
)
update questao q set explicacao = v.explicacao
from v, h
where q.habilidade_id = h.id and q.enunciado = v.enunciado and q.alt_a = v.a
  and q.professor_id is null and q.explicacao is null;

-- Língua Portuguesa · 7º ano · Verbos e tempos verbais
with v(enunciado, a, b, c, d, correta, explicacao) as (values
  ('Em "Amanhã eu viajarei", o verbo está no:', 'presente', 'passado', 'futuro', 'imperativo', 'C', 'Viajarei indica algo que ainda vai acontecer: futuro.'),
  ('Qual verbo está no pretérito (passado)?', 'corro', 'correrei', 'corri', 'correndo', 'C', 'Corri indica uma ação que já aconteceu.'),
  ('Em "Feche a porta!", o verbo está no modo:', 'imperativo', 'subjuntivo', 'indicativo', 'infinitivo', 'A', 'O imperativo expressa ordem, pedido ou conselho.'),
  ('Qual é o infinitivo de "cantávamos"?', 'cantar', 'cantando', 'cantado', 'canta', 'A', 'O infinitivo é o nome do verbo, terminado em -ar, -er ou -ir: cantar.'),
  ('Complete: "Se eu ___ tempo, iria à festa."', 'tenho', 'tivesse', 'terei', 'tive', 'B', 'Uma hipótese com "se" pede o subjuntivo: se eu tivesse.')
),
h as (select id from habilidade where disciplina = 'Língua Portuguesa' and serie = '7º ano' and nome = 'Verbos e tempos verbais' and professor_id is null),
novas as (
  insert into questao (habilidade_id, enunciado, alt_a, alt_b, alt_c, alt_d, correta, explicacao)
  select h.id, v.enunciado, v.a, v.b, v.c, v.d, v.correta, v.explicacao from v, h
  where not exists (select 1 from questao q
    where q.habilidade_id = h.id and q.enunciado = v.enunciado and q.alt_a = v.a and q.professor_id is null)
  returning id
)
update questao q set explicacao = v.explicacao
from v, h
where q.habilidade_id = h.id and q.enunciado = v.enunciado and q.alt_a = v.a
  and q.professor_id is null and q.explicacao is null;

-- Língua Portuguesa · 8º ano · Sujeito e predicado
with v(enunciado, a, b, c, d, correta, explicacao) as (values
  ('Em "Os alunos fizeram a tarefa", qual é o sujeito?', 'Os alunos', 'fizeram', 'a tarefa', 'fizeram a tarefa', 'A', 'O sujeito é de quem se fala: quem fez a tarefa? Os alunos.'),
  ('Em "Choveu muito ontem", o sujeito é:', 'inexistente (oração sem sujeito)', 'muito', 'ontem', 'oculto: ele', 'A', 'Verbos que indicam fenômenos da natureza não têm sujeito.'),
  ('Em "Chegamos cedo", o sujeito é:', 'oculto (nós)', 'inexistente', 'cedo', 'indeterminado', 'A', 'A terminação -mos mostra que o sujeito é "nós", mesmo sem aparecer.'),
  ('Em "Maria e João dançaram", o sujeito é:', 'simples', 'composto', 'oculto', 'inexistente', 'B', 'Tem dois núcleos (Maria e João): sujeito composto.'),
  ('Em "O cachorro latiu alto", qual é o predicado?', 'O cachorro', 'latiu alto', 'cachorro', 'O', 'B', 'Predicado é o que se diz do sujeito: latiu alto.')
),
h as (select id from habilidade where disciplina = 'Língua Portuguesa' and serie = '8º ano' and nome = 'Sujeito e predicado' and professor_id is null),
novas as (
  insert into questao (habilidade_id, enunciado, alt_a, alt_b, alt_c, alt_d, correta, explicacao)
  select h.id, v.enunciado, v.a, v.b, v.c, v.d, v.correta, v.explicacao from v, h
  where not exists (select 1 from questao q
    where q.habilidade_id = h.id and q.enunciado = v.enunciado and q.alt_a = v.a and q.professor_id is null)
  returning id
)
update questao q set explicacao = v.explicacao
from v, h
where q.habilidade_id = h.id and q.enunciado = v.enunciado and q.alt_a = v.a
  and q.professor_id is null and q.explicacao is null;

-- Língua Portuguesa · 8º ano · Argumentação
with v(enunciado, a, b, c, d, correta, explicacao) as (values
  ('Em um texto argumentativo, o autor procura:', 'defender uma opinião com argumentos', 'contar uma história inventada', 'ensinar uma receita', 'fazer uma lista', 'A', 'O texto argumentativo defende um ponto de vista com razões.'),
  ('Qual frase é uma opinião, e não um fato?', 'O Brasil fica na América do Sul.', 'A água ferve a 100 °C ao nível do mar.', 'O futebol é o melhor esporte do mundo.', 'Um ano tem 12 meses.', 'C', '"Melhor esporte" depende do gosto de cada um: é opinião.'),
  ('Em um texto, a palavra "portanto" indica:', 'conclusão', 'oposição', 'tempo', 'dúvida', 'A', '"Portanto" introduz a conclusão do que foi dito antes.'),
  ('Qual é o melhor argumento para "Devemos economizar água"?', 'A água potável é limitada e essencial à vida.', 'Eu gosto de água.', 'A água é transparente.', 'Meu vizinho economiza.', 'A', 'Um bom argumento traz uma razão forte e verdadeira, não só gosto pessoal.'),
  ('"Embora estivesse cansado, terminou o trabalho." "Embora" indica:', 'concessão (ideia contrária)', 'causa', 'finalidade', 'conclusão', 'A', '"Embora" apresenta um obstáculo que não impediu a ação: é concessão.')
),
h as (select id from habilidade where disciplina = 'Língua Portuguesa' and serie = '8º ano' and nome = 'Argumentação' and professor_id is null),
novas as (
  insert into questao (habilidade_id, enunciado, alt_a, alt_b, alt_c, alt_d, correta, explicacao)
  select h.id, v.enunciado, v.a, v.b, v.c, v.d, v.correta, v.explicacao from v, h
  where not exists (select 1 from questao q
    where q.habilidade_id = h.id and q.enunciado = v.enunciado and q.alt_a = v.a and q.professor_id is null)
  returning id
)
update questao q set explicacao = v.explicacao
from v, h
where q.habilidade_id = h.id and q.enunciado = v.enunciado and q.alt_a = v.a
  and q.professor_id is null and q.explicacao is null;

-- Língua Portuguesa · 9º ano · Conectivos e coesão
with v(enunciado, a, b, c, d, correta, explicacao) as (values
  ('"Estudou bastante; por isso, foi aprovado." "Por isso" indica:', 'consequência', 'oposição', 'condição', 'comparação', 'A', 'A aprovação é consequência de ter estudado.'),
  ('Qual conectivo indica condição?', 'se', 'mas', 'porque', 'e', 'A', '"Se" apresenta uma condição: se chover, não vou.'),
  ('Em "Saí cedo para não pegar trânsito", "para" indica:', 'finalidade', 'causa', 'tempo', 'oposição', 'A', '"Para" mostra o objetivo da ação: finalidade.'),
  ('"Ele não veio, pois estava doente." "Pois" indica:', 'explicação (causa)', 'conclusão', 'oposição', 'adição', 'A', '"Pois" explica o motivo de ele não ter vindo.'),
  ('Em "Marina chegou. Ela trouxe bolo.", qual palavra retoma "Marina"?', 'Ela', 'trouxe', 'bolo', 'chegou', 'A', 'O pronome "ela" retoma Marina e evita repetir o nome: isso é coesão.')
),
h as (select id from habilidade where disciplina = 'Língua Portuguesa' and serie = '9º ano' and nome = 'Conectivos e coesão' and professor_id is null),
novas as (
  insert into questao (habilidade_id, enunciado, alt_a, alt_b, alt_c, alt_d, correta, explicacao)
  select h.id, v.enunciado, v.a, v.b, v.c, v.d, v.correta, v.explicacao from v, h
  where not exists (select 1 from questao q
    where q.habilidade_id = h.id and q.enunciado = v.enunciado and q.alt_a = v.a and q.professor_id is null)
  returning id
)
update questao q set explicacao = v.explicacao
from v, h
where q.habilidade_id = h.id and q.enunciado = v.enunciado and q.alt_a = v.a
  and q.professor_id is null and q.explicacao is null;

-- Língua Portuguesa · 9º ano · Crase e porquês
with v(enunciado, a, b, c, d, correta, explicacao) as (values
  ('Qual frase usa a crase corretamente?', 'Vou à escola.', 'Vou à pé.', 'Comecei à estudar.', 'Entreguei à ele.', 'A', 'Crase é a + a: "ir a" + "a escola" = à escola. Antes de verbo e palavra masculina não há crase.'),
  ('Complete: "Não sei ___ ele faltou."', 'porque', 'por que', 'porquê', 'por quê', 'B', 'No meio da frase, com sentido de "por qual motivo", usamos "por que" separado.'),
  ('Complete: "Faltei ___ estava doente."', 'por que', 'porque', 'por quê', 'porquê', 'B', '"Porque" junto e sem acento explica a causa.'),
  ('Complete: "Você saiu cedo ___?"', 'por que', 'por quê', 'porque', 'porquê', 'B', 'No fim da pergunta, "por quê" é separado e leva acento.'),
  ('Qual frase NÃO deve ter crase?', 'Fui à praia.', 'Dei o livro à professora.', 'Andei a cavalo.', 'Cheguei à noite.', 'C', 'Antes de palavra masculina (cavalo) não há crase.')
),
h as (select id from habilidade where disciplina = 'Língua Portuguesa' and serie = '9º ano' and nome = 'Crase e porquês' and professor_id is null),
novas as (
  insert into questao (habilidade_id, enunciado, alt_a, alt_b, alt_c, alt_d, correta, explicacao)
  select h.id, v.enunciado, v.a, v.b, v.c, v.d, v.correta, v.explicacao from v, h
  where not exists (select 1 from questao q
    where q.habilidade_id = h.id and q.enunciado = v.enunciado and q.alt_a = v.a and q.professor_id is null)
  returning id
)
update questao q set explicacao = v.explicacao
from v, h
where q.habilidade_id = h.id and q.enunciado = v.enunciado and q.alt_a = v.a
  and q.professor_id is null and q.explicacao is null;

-- Matemática · 1º ano · Contagem e números
with v(enunciado, a, b, c, d, correta, explicacao) as (values
  ('Quantas maçãs há aqui? 🍎🍎🍎🍎🍎', '4', '5', '6', '3', 'B', 'Conte apontando: 1, 2, 3, 4, 5. São 5 maçãs.'),
  ('Qual número vem depois do 7?', '6', '8', '9', '5', 'B', 'Contando: 6, 7, 8. Depois do 7 vem o 8.'),
  ('Qual é o maior número?', '3', '9', '5', '1', 'B', 'O 9 é o maior: vem depois de todos os outros na contagem.'),
  ('Quantas patas tem um cachorro?', '2', '3', '4', '6', 'C', 'O cachorro tem 4 patas.'),
  ('Qual número vem antes do 10?', '11', '8', '9', '7', 'C', 'Contando: 8, 9, 10. Antes do 10 vem o 9.')
),
h as (select id from habilidade where disciplina = 'Matemática' and serie = '1º ano' and nome = 'Contagem e números' and professor_id is null),
novas as (
  insert into questao (habilidade_id, enunciado, alt_a, alt_b, alt_c, alt_d, correta, explicacao)
  select h.id, v.enunciado, v.a, v.b, v.c, v.d, v.correta, v.explicacao from v, h
  where not exists (select 1 from questao q
    where q.habilidade_id = h.id and q.enunciado = v.enunciado and q.alt_a = v.a and q.professor_id is null)
  returning id
)
update questao q set explicacao = v.explicacao
from v, h
where q.habilidade_id = h.id and q.enunciado = v.enunciado and q.alt_a = v.a
  and q.professor_id is null and q.explicacao is null;

-- Matemática · 1º ano · Adição e subtração
with v(enunciado, a, b, c, d, correta, explicacao) as (values
  ('Quanto é 2 + 3?', '4', '5', '6', '7', 'B', 'Comece no 2 e conte mais 3: 3, 4, 5. O resultado é 5.'),
  ('Quanto é 5 − 2?', '2', '3', '4', '7', 'B', 'Tinha 5 e tirou 2: sobram 3.'),
  ('Ana tinha 4 balas e ganhou mais 2. Com quantas ficou?', '5', '6', '7', '2', 'B', 'Ganhar é juntar: 4 + 2 = 6.'),
  ('Havia 6 pássaros. 1 voou. Quantos ficaram?', '5', '6', '7', '4', 'A', 'Voar embora é tirar: 6 − 1 = 5.'),
  ('Quanto é 4 + 4?', '6', '7', '8', '9', 'C', '4 + 4 = 8. É o dobro de 4.')
),
h as (select id from habilidade where disciplina = 'Matemática' and serie = '1º ano' and nome = 'Adição e subtração' and professor_id is null),
novas as (
  insert into questao (habilidade_id, enunciado, alt_a, alt_b, alt_c, alt_d, correta, explicacao)
  select h.id, v.enunciado, v.a, v.b, v.c, v.d, v.correta, v.explicacao from v, h
  where not exists (select 1 from questao q
    where q.habilidade_id = h.id and q.enunciado = v.enunciado and q.alt_a = v.a and q.professor_id is null)
  returning id
)
update questao q set explicacao = v.explicacao
from v, h
where q.habilidade_id = h.id and q.enunciado = v.enunciado and q.alt_a = v.a
  and q.professor_id is null and q.explicacao is null;

-- Matemática · 2º ano · Adição e subtração
with v(enunciado, a, b, c, d, correta, explicacao) as (values
  ('Quanto é 15 + 4?', '18', '19', '20', '21', 'B', 'Some as unidades: 5 + 4 = 9. Fica 19.'),
  ('Quanto é 20 − 5?', '14', '15', '16', '25', 'B', 'De 20 tirando 5 sobram 15.'),
  ('Leo tem 12 figurinhas e ganhou 10. Quantas tem agora?', '20', '21', '22', '2', 'C', '12 + 10 = 22.'),
  ('Qual é o dobro de 6?', '8', '10', '12', '3', 'C', 'Dobro é duas vezes o número: 6 + 6 = 12.'),
  ('Quanto é 30 + 20?', '40', '50', '60', '10', 'B', '3 dezenas + 2 dezenas = 5 dezenas = 50.')
),
h as (select id from habilidade where disciplina = 'Matemática' and serie = '2º ano' and nome = 'Adição e subtração' and professor_id is null),
novas as (
  insert into questao (habilidade_id, enunciado, alt_a, alt_b, alt_c, alt_d, correta, explicacao)
  select h.id, v.enunciado, v.a, v.b, v.c, v.d, v.correta, v.explicacao from v, h
  where not exists (select 1 from questao q
    where q.habilidade_id = h.id and q.enunciado = v.enunciado and q.alt_a = v.a and q.professor_id is null)
  returning id
)
update questao q set explicacao = v.explicacao
from v, h
where q.habilidade_id = h.id and q.enunciado = v.enunciado and q.alt_a = v.a
  and q.professor_id is null and q.explicacao is null;

-- Matemática · 2º ano · Medidas e tempo
with v(enunciado, a, b, c, d, correta, explicacao) as (values
  ('Quantos dias tem uma semana?', '5', '6', '7', '10', 'C', 'A semana tem 7 dias, de domingo a sábado.'),
  ('Quantos minutos tem 1 hora?', '30', '60', '100', '24', 'B', 'Uma hora tem 60 minutos.'),
  ('O que usamos para medir o comprimento de uma mesa?', 'Régua ou fita métrica', 'Balança', 'Termômetro', 'Relógio', 'A', 'Comprimento se mede com régua ou fita métrica. A balança mede massa.'),
  ('Que mês vem depois de março?', 'Fevereiro', 'Abril', 'Maio', 'Junho', 'B', 'Janeiro, fevereiro, março, abril...'),
  ('Uma nota de 10 reais e uma de 5 reais somam:', 'R$ 10', 'R$ 15', 'R$ 20', 'R$ 50', 'B', '10 + 5 = 15 reais.')
),
h as (select id from habilidade where disciplina = 'Matemática' and serie = '2º ano' and nome = 'Medidas e tempo' and professor_id is null),
novas as (
  insert into questao (habilidade_id, enunciado, alt_a, alt_b, alt_c, alt_d, correta, explicacao)
  select h.id, v.enunciado, v.a, v.b, v.c, v.d, v.correta, v.explicacao from v, h
  where not exists (select 1 from questao q
    where q.habilidade_id = h.id and q.enunciado = v.enunciado and q.alt_a = v.a and q.professor_id is null)
  returning id
)
update questao q set explicacao = v.explicacao
from v, h
where q.habilidade_id = h.id and q.enunciado = v.enunciado and q.alt_a = v.a
  and q.professor_id is null and q.explicacao is null;

-- Matemática · 3º ano · Multiplicação
with v(enunciado, a, b, c, d, correta, explicacao) as (values
  ('Quanto é 3 × 4?', '7', '10', '12', '14', 'C', '3 × 4 é somar o 4 três vezes: 4 + 4 + 4 = 12.'),
  ('Quanto é 5 × 5?', '10', '20', '25', '30', 'C', '5 + 5 + 5 + 5 + 5 = 25.'),
  ('Uma mesa tem 4 pernas. Quantas pernas têm 3 mesas?', '7', '12', '10', '16', 'B', '3 mesas de 4 pernas: 3 × 4 = 12.'),
  ('Quanto é 2 × 9?', '11', '16', '18', '29', 'C', '2 × 9 é o dobro de 9: 9 + 9 = 18.'),
  ('Qual é o triplo de 3?', '6', '9', '12', '33', 'B', 'Triplo é três vezes: 3 × 3 = 9.')
),
h as (select id from habilidade where disciplina = 'Matemática' and serie = '3º ano' and nome = 'Multiplicação' and professor_id is null),
novas as (
  insert into questao (habilidade_id, enunciado, alt_a, alt_b, alt_c, alt_d, correta, explicacao)
  select h.id, v.enunciado, v.a, v.b, v.c, v.d, v.correta, v.explicacao from v, h
  where not exists (select 1 from questao q
    where q.habilidade_id = h.id and q.enunciado = v.enunciado and q.alt_a = v.a and q.professor_id is null)
  returning id
)
update questao q set explicacao = v.explicacao
from v, h
where q.habilidade_id = h.id and q.enunciado = v.enunciado and q.alt_a = v.a
  and q.professor_id is null and q.explicacao is null;

-- Matemática · 3º ano · Sistema de numeração
with v(enunciado, a, b, c, d, correta, explicacao) as (values
  ('No número 352, quantas centenas há?', '2', '3', '5', '35', 'B', '352 = 3 centenas, 5 dezenas e 2 unidades.'),
  ('Qual número tem 4 centenas, 0 dezenas e 7 unidades?', '47', '407', '470', '4007', 'B', '4 centenas = 400, mais 7 unidades = 407.'),
  ('Qual é o maior número?', '298', '312', '309', '299', 'B', 'Compare as centenas primeiro: 3 é maior que 2. Entre 312 e 309, compare as dezenas: 1 é maior que 0.'),
  ('Como se escreve "cento e cinco" em algarismos?', '15', '105', '150', '1005', 'B', 'Cento = 100, e cinco = 5: 105.'),
  ('Qual número vem logo depois de 199?', '190', '200', '198', '1100', 'B', '199 + 1 = 200.')
),
h as (select id from habilidade where disciplina = 'Matemática' and serie = '3º ano' and nome = 'Sistema de numeração' and professor_id is null),
novas as (
  insert into questao (habilidade_id, enunciado, alt_a, alt_b, alt_c, alt_d, correta, explicacao)
  select h.id, v.enunciado, v.a, v.b, v.c, v.d, v.correta, v.explicacao from v, h
  where not exists (select 1 from questao q
    where q.habilidade_id = h.id and q.enunciado = v.enunciado and q.alt_a = v.a and q.professor_id is null)
  returning id
)
update questao q set explicacao = v.explicacao
from v, h
where q.habilidade_id = h.id and q.enunciado = v.enunciado and q.alt_a = v.a
  and q.professor_id is null and q.explicacao is null;

-- Matemática · 4º ano · Divisão
with v(enunciado, a, b, c, d, correta, explicacao) as (values
  ('Quanto é 12 ÷ 3?', '3', '4', '6', '9', 'B', 'Dividir 12 em 3 grupos iguais dá 4 em cada: 3 × 4 = 12.'),
  ('Dividindo 20 balas igualmente entre 4 crianças, cada uma recebe:', '4', '5', '6', '16', 'B', '20 ÷ 4 = 5, porque 4 × 5 = 20.'),
  ('Qual é a metade de 18?', '6', '8', '9', '36', 'C', 'Metade é dividir por 2: 18 ÷ 2 = 9.'),
  ('Quanto é 35 ÷ 5?', '5', '6', '7', '8', 'C', '5 × 7 = 35, então 35 ÷ 5 = 7.'),
  ('Quantos grupos de 6 cabem em 24?', '3', '4', '5', '6', 'B', '6 × 4 = 24: cabem 4 grupos.')
),
h as (select id from habilidade where disciplina = 'Matemática' and serie = '4º ano' and nome = 'Divisão' and professor_id is null),
novas as (
  insert into questao (habilidade_id, enunciado, alt_a, alt_b, alt_c, alt_d, correta, explicacao)
  select h.id, v.enunciado, v.a, v.b, v.c, v.d, v.correta, v.explicacao from v, h
  where not exists (select 1 from questao q
    where q.habilidade_id = h.id and q.enunciado = v.enunciado and q.alt_a = v.a and q.professor_id is null)
  returning id
)
update questao q set explicacao = v.explicacao
from v, h
where q.habilidade_id = h.id and q.enunciado = v.enunciado and q.alt_a = v.a
  and q.professor_id is null and q.explicacao is null;

-- Matemática · 4º ano · Frações
with v(enunciado, a, b, c, d, correta, explicacao) as (values
  ('Uma pizza foi cortada em 4 pedaços iguais. Cada pedaço é:', '1/2', '1/3', '1/4', '4/1', 'C', 'Um pedaço de quatro iguais é um quarto: 1/4.'),
  ('Qual fração representa a metade?', '1/2', '1/3', '2/3', '1/4', 'A', 'Metade é uma parte de duas iguais: 1/2.'),
  ('O que é maior: 1/2 ou 1/4 da mesma pizza?', '1/2', '1/4', 'São iguais', 'Não dá para saber', 'A', 'Quanto mais partes, menor cada pedaço. Por isso 1/2 é maior que 1/4.'),
  ('Em 3/5, o número 5 indica:', 'em quantas partes o inteiro foi dividido', 'quantas partes foram pegas', 'o resultado da conta', 'nada', 'A', 'O número de baixo (denominador) diz em quantas partes o inteiro foi dividido.'),
  ('Quanto é 1/4 de 12?', '2', '3', '4', '6', 'B', '1/4 de 12 é dividir 12 por 4: 3.')
),
h as (select id from habilidade where disciplina = 'Matemática' and serie = '4º ano' and nome = 'Frações' and professor_id is null),
novas as (
  insert into questao (habilidade_id, enunciado, alt_a, alt_b, alt_c, alt_d, correta, explicacao)
  select h.id, v.enunciado, v.a, v.b, v.c, v.d, v.correta, v.explicacao from v, h
  where not exists (select 1 from questao q
    where q.habilidade_id = h.id and q.enunciado = v.enunciado and q.alt_a = v.a and q.professor_id is null)
  returning id
)
update questao q set explicacao = v.explicacao
from v, h
where q.habilidade_id = h.id and q.enunciado = v.enunciado and q.alt_a = v.a
  and q.professor_id is null and q.explicacao is null;

-- Matemática · 5º ano · Números decimais
with v(enunciado, a, b, c, d, correta, explicacao) as (values
  ('0,5 é o mesmo que:', '1/2', '1/5', '5', '1/50', 'A', '0,5 são 5 décimos, que é a metade: 1/2.'),
  ('Quanto é R$ 2,50 + R$ 1,50?', 'R$ 3,00', 'R$ 4,00', 'R$ 3,50', 'R$ 4,50', 'B', '50 + 50 centavos = 1 real. 2 + 1 + 1 = 4 reais.'),
  ('Qual número é o maior?', '0,7', '0,25', '0,09', '0,5', 'A', 'Compare os décimos (o primeiro número depois da vírgula): 7 é o maior.'),
  ('Quanto é 1,2 + 0,3?', '1,5', '1,23', '4,2', '1,32', 'A', 'Some décimos com décimos: 2 + 3 = 5. Fica 1,5.'),
  ('Quantos centavos há em R$ 1,00?', '10', '100', '1000', '50', 'B', '1 real = 100 centavos.')
),
h as (select id from habilidade where disciplina = 'Matemática' and serie = '5º ano' and nome = 'Números decimais' and professor_id is null),
novas as (
  insert into questao (habilidade_id, enunciado, alt_a, alt_b, alt_c, alt_d, correta, explicacao)
  select h.id, v.enunciado, v.a, v.b, v.c, v.d, v.correta, v.explicacao from v, h
  where not exists (select 1 from questao q
    where q.habilidade_id = h.id and q.enunciado = v.enunciado and q.alt_a = v.a and q.professor_id is null)
  returning id
)
update questao q set explicacao = v.explicacao
from v, h
where q.habilidade_id = h.id and q.enunciado = v.enunciado and q.alt_a = v.a
  and q.professor_id is null and q.explicacao is null;

-- Matemática · 5º ano · Geometria
with v(enunciado, a, b, c, d, correta, explicacao) as (values
  ('Quantos lados tem um triângulo?', '3', '4', '5', '6', 'A', 'Tri quer dizer três: o triângulo tem 3 lados.'),
  ('Qual figura tem 4 lados iguais e 4 ângulos retos?', 'Quadrado', 'Triângulo', 'Círculo', 'Pentágono', 'A', 'O quadrado tem 4 lados iguais e 4 cantos retos.'),
  ('Qual é o perímetro de um quadrado de lado 5 cm?', '10 cm', '20 cm', '25 cm', '15 cm', 'B', 'Perímetro é a soma dos lados: 5 + 5 + 5 + 5 = 20 cm.'),
  ('Quantas faces tem um cubo?', '4', '6', '8', '12', 'B', 'O cubo tem 6 faces, como um dado.'),
  ('Um ângulo reto mede:', '45°', '90°', '180°', '360°', 'B', 'O ângulo reto mede 90°, como o canto de uma folha.')
),
h as (select id from habilidade where disciplina = 'Matemática' and serie = '5º ano' and nome = 'Geometria' and professor_id is null),
novas as (
  insert into questao (habilidade_id, enunciado, alt_a, alt_b, alt_c, alt_d, correta, explicacao)
  select h.id, v.enunciado, v.a, v.b, v.c, v.d, v.correta, v.explicacao from v, h
  where not exists (select 1 from questao q
    where q.habilidade_id = h.id and q.enunciado = v.enunciado and q.alt_a = v.a and q.professor_id is null)
  returning id
)
update questao q set explicacao = v.explicacao
from v, h
where q.habilidade_id = h.id and q.enunciado = v.enunciado and q.alt_a = v.a
  and q.professor_id is null and q.explicacao is null;

-- Matemática · 6º ano · Operações e expressões
with v(enunciado, a, b, c, d, correta, explicacao) as (values
  ('Quanto é 2 + 3 × 4?', '20', '14', '24', '9', 'B', 'Primeiro a multiplicação: 3 × 4 = 12. Depois 2 + 12 = 14.'),
  ('Quanto é (2 + 3) × 4?', '14', '20', '24', '9', 'B', 'Primeiro o que está nos parênteses: 5 × 4 = 20.'),
  ('Quanto é 2³ (dois ao cubo)?', '6', '8', '9', '5', 'B', '2³ = 2 × 2 × 2 = 8.'),
  ('Qual é o MMC de 4 e 6?', '2', '10', '12', '24', 'C', 'Múltiplos de 4: 4, 8, 12... Múltiplos de 6: 6, 12... O menor em comum é 12.'),
  ('Qual destes números é primo?', '9', '15', '13', '21', 'C', '13 só é divisível por 1 e por ele mesmo. Os outros têm mais divisores.')
),
h as (select id from habilidade where disciplina = 'Matemática' and serie = '6º ano' and nome = 'Operações e expressões' and professor_id is null),
novas as (
  insert into questao (habilidade_id, enunciado, alt_a, alt_b, alt_c, alt_d, correta, explicacao)
  select h.id, v.enunciado, v.a, v.b, v.c, v.d, v.correta, v.explicacao from v, h
  where not exists (select 1 from questao q
    where q.habilidade_id = h.id and q.enunciado = v.enunciado and q.alt_a = v.a and q.professor_id is null)
  returning id
)
update questao q set explicacao = v.explicacao
from v, h
where q.habilidade_id = h.id and q.enunciado = v.enunciado and q.alt_a = v.a
  and q.professor_id is null and q.explicacao is null;

-- Matemática · 6º ano · Porcentagem
with v(enunciado, a, b, c, d, correta, explicacao) as (values
  ('Quanto é 50% de 80?', '30', '40', '50', '16', 'B', '50% é a metade: 80 ÷ 2 = 40.'),
  ('Quanto é 10% de 200?', '2', '10', '20', '100', 'C', '10% é dividir por 10: 200 ÷ 10 = 20.'),
  ('25% corresponde a qual fração?', '1/2', '1/4', '1/5', '2/5', 'B', '25 de 100 é um quarto: 1/4.'),
  ('Um produto de R$ 100 teve 20% de desconto. Qual é o novo preço?', 'R$ 20', 'R$ 80', 'R$ 120', 'R$ 98', 'B', '20% de 100 = 20. 100 − 20 = 80 reais.'),
  ('Numa turma de 30 alunos, 15 são meninas. Qual a porcentagem de meninas?', '15%', '30%', '50%', '45%', 'C', '15 é a metade de 30: 50%.')
),
h as (select id from habilidade where disciplina = 'Matemática' and serie = '6º ano' and nome = 'Porcentagem' and professor_id is null),
novas as (
  insert into questao (habilidade_id, enunciado, alt_a, alt_b, alt_c, alt_d, correta, explicacao)
  select h.id, v.enunciado, v.a, v.b, v.c, v.d, v.correta, v.explicacao from v, h
  where not exists (select 1 from questao q
    where q.habilidade_id = h.id and q.enunciado = v.enunciado and q.alt_a = v.a and q.professor_id is null)
  returning id
)
update questao q set explicacao = v.explicacao
from v, h
where q.habilidade_id = h.id and q.enunciado = v.enunciado and q.alt_a = v.a
  and q.professor_id is null and q.explicacao is null;

-- Matemática · 7º ano · Números inteiros
with v(enunciado, a, b, c, d, correta, explicacao) as (values
  ('Quanto é −3 + 5?', '−8', '2', '−2', '8', 'B', 'Na reta numérica, saia do −3 e ande 5 para a direita: chega no 2.'),
  ('Qual número é maior: −2 ou −7?', '−2', '−7', 'São iguais', 'Nenhum', 'A', 'Na reta numérica, −2 está mais à direita, então é maior.'),
  ('Quanto é (−4) × (−3)?', '−12', '12', '−7', '7', 'B', 'Na multiplicação, sinais iguais dão resultado positivo: 12.'),
  ('A temperatura era −2 °C e subiu 6 °C. Qual é a nova temperatura?', '4 °C', '8 °C', '−8 °C', '−4 °C', 'A', '−2 + 6 = 4.'),
  ('Quanto é 7 − 10?', '3', '−3', '17', '−17', 'B', 'Tirar 10 de 7 passa do zero: 7 − 10 = −3.')
),
h as (select id from habilidade where disciplina = 'Matemática' and serie = '7º ano' and nome = 'Números inteiros' and professor_id is null),
novas as (
  insert into questao (habilidade_id, enunciado, alt_a, alt_b, alt_c, alt_d, correta, explicacao)
  select h.id, v.enunciado, v.a, v.b, v.c, v.d, v.correta, v.explicacao from v, h
  where not exists (select 1 from questao q
    where q.habilidade_id = h.id and q.enunciado = v.enunciado and q.alt_a = v.a and q.professor_id is null)
  returning id
)
update questao q set explicacao = v.explicacao
from v, h
where q.habilidade_id = h.id and q.enunciado = v.enunciado and q.alt_a = v.a
  and q.professor_id is null and q.explicacao is null;

-- Matemática · 7º ano · Equações do 1º grau
with v(enunciado, a, b, c, d, correta, explicacao) as (values
  ('Resolva: x + 5 = 12', 'x = 5', 'x = 7', 'x = 17', 'x = 12', 'B', 'Qual número somado a 5 dá 12? x = 12 − 5 = 7.'),
  ('Resolva: 3x = 21', 'x = 7', 'x = 18', 'x = 24', 'x = 3', 'A', 'x = 21 ÷ 3 = 7.'),
  ('Resolva: 2x − 4 = 10', 'x = 3', 'x = 5', 'x = 7', 'x = 14', 'C', '2x = 10 + 4 = 14, então x = 7.'),
  ('O dobro de um número mais 3 é 11. Qual é o número?', '4', '5', '7', '8', 'A', '2x + 3 = 11, então 2x = 8 e x = 4.'),
  ('Resolva: x / 2 = 9', 'x = 4,5', 'x = 11', 'x = 18', 'x = 7', 'C', 'Se a metade de x é 9, então x = 9 × 2 = 18.')
),
h as (select id from habilidade where disciplina = 'Matemática' and serie = '7º ano' and nome = 'Equações do 1º grau' and professor_id is null),
novas as (
  insert into questao (habilidade_id, enunciado, alt_a, alt_b, alt_c, alt_d, correta, explicacao)
  select h.id, v.enunciado, v.a, v.b, v.c, v.d, v.correta, v.explicacao from v, h
  where not exists (select 1 from questao q
    where q.habilidade_id = h.id and q.enunciado = v.enunciado and q.alt_a = v.a and q.professor_id is null)
  returning id
)
update questao q set explicacao = v.explicacao
from v, h
where q.habilidade_id = h.id and q.enunciado = v.enunciado and q.alt_a = v.a
  and q.professor_id is null and q.explicacao is null;

-- Matemática · 8º ano · Potências e raízes
with v(enunciado, a, b, c, d, correta, explicacao) as (values
  ('Quanto é √49?', '6', '7', '8', '9', 'B', '7 × 7 = 49, então √49 = 7.'),
  ('Quanto é 10²?', '20', '100', '1000', '12', 'B', '10² = 10 × 10 = 100.'),
  ('Quanto é 5⁰?', '0', '1', '5', '50', 'B', 'Todo número diferente de zero elevado a 0 é igual a 1.'),
  ('Quanto é 2⁴?', '8', '16', '6', '32', 'B', '2 × 2 × 2 × 2 = 16.'),
  ('Quanto é √81 + √16?', '13', '10', '97', '11', 'A', '√81 = 9 e √16 = 4. 9 + 4 = 13.')
),
h as (select id from habilidade where disciplina = 'Matemática' and serie = '8º ano' and nome = 'Potências e raízes' and professor_id is null),
novas as (
  insert into questao (habilidade_id, enunciado, alt_a, alt_b, alt_c, alt_d, correta, explicacao)
  select h.id, v.enunciado, v.a, v.b, v.c, v.d, v.correta, v.explicacao from v, h
  where not exists (select 1 from questao q
    where q.habilidade_id = h.id and q.enunciado = v.enunciado and q.alt_a = v.a and q.professor_id is null)
  returning id
)
update questao q set explicacao = v.explicacao
from v, h
where q.habilidade_id = h.id and q.enunciado = v.enunciado and q.alt_a = v.a
  and q.professor_id is null and q.explicacao is null;

-- Matemática · 8º ano · Expressões algébricas
with v(enunciado, a, b, c, d, correta, explicacao) as (values
  ('Se x = 3, quanto vale 2x + 1?', '6', '7', '5', '9', 'B', 'Troque x por 3: 2 × 3 + 1 = 7.'),
  ('Simplifique: 3a + 2a', '5a', '6a', '5a²', '32a', 'A', 'Termos semelhantes se somam: 3 + 2 = 5, fica 5a.'),
  ('Qual expressão representa "o triplo de um número menos 4"?', '3x − 4', 'x − 4', '4 − 3x', '3(x − 4)', 'A', 'Triplo do número é 3x. Menos 4: 3x − 4.'),
  ('Se a = 2 e b = 5, quanto vale a × b + a?', '12', '10', '17', '14', 'A', '2 × 5 + 2 = 10 + 2 = 12.'),
  ('Quanto é 4x − x?', '4', '3x', '3', '5x', 'B', '4x − 1x = 3x.')
),
h as (select id from habilidade where disciplina = 'Matemática' and serie = '8º ano' and nome = 'Expressões algébricas' and professor_id is null),
novas as (
  insert into questao (habilidade_id, enunciado, alt_a, alt_b, alt_c, alt_d, correta, explicacao)
  select h.id, v.enunciado, v.a, v.b, v.c, v.d, v.correta, v.explicacao from v, h
  where not exists (select 1 from questao q
    where q.habilidade_id = h.id and q.enunciado = v.enunciado and q.alt_a = v.a and q.professor_id is null)
  returning id
)
update questao q set explicacao = v.explicacao
from v, h
where q.habilidade_id = h.id and q.enunciado = v.enunciado and q.alt_a = v.a
  and q.professor_id is null and q.explicacao is null;

-- Matemática · 9º ano · Equações do 2º grau
with v(enunciado, a, b, c, d, correta, explicacao) as (values
  ('Quais são as soluções de x² = 25?', '5 e −5', '25', '5', '0 e 25', 'A', '5 × 5 = 25 e (−5) × (−5) = 25. As duas servem.'),
  ('Quais são as raízes de x² − 5x + 6 = 0?', '2 e 3', '1 e 6', '−2 e −3', '5 e 6', 'A', 'Procure dois números com soma 5 e produto 6: 2 e 3.'),
  ('Qual é o discriminante (Δ = b² − 4ac) de x² + 2x + 1 = 0?', '0', '4', '8', '−4', 'A', 'Δ = 2² − 4 × 1 × 1 = 4 − 4 = 0.'),
  ('Se Δ < 0, a equação do 2º grau:', 'não tem raízes reais', 'tem duas raízes iguais', 'tem duas raízes diferentes', 'tem infinitas raízes', 'A', 'Não existe raiz quadrada real de número negativo, então não há raízes reais.'),
  ('Resolva: x² − 9 = 0', 'x = 3', 'x = ±3', 'x = 9', 'x = ±9', 'B', 'x² = 9, então x = 3 ou x = −3.')
),
h as (select id from habilidade where disciplina = 'Matemática' and serie = '9º ano' and nome = 'Equações do 2º grau' and professor_id is null),
novas as (
  insert into questao (habilidade_id, enunciado, alt_a, alt_b, alt_c, alt_d, correta, explicacao)
  select h.id, v.enunciado, v.a, v.b, v.c, v.d, v.correta, v.explicacao from v, h
  where not exists (select 1 from questao q
    where q.habilidade_id = h.id and q.enunciado = v.enunciado and q.alt_a = v.a and q.professor_id is null)
  returning id
)
update questao q set explicacao = v.explicacao
from v, h
where q.habilidade_id = h.id and q.enunciado = v.enunciado and q.alt_a = v.a
  and q.professor_id is null and q.explicacao is null;

-- Matemática · 9º ano · Teorema de Pitágoras
with v(enunciado, a, b, c, d, correta, explicacao) as (values
  ('Num triângulo retângulo de catetos 3 e 4, a hipotenusa mede:', '5', '6', '7', '12', 'A', '3² + 4² = 9 + 16 = 25, e √25 = 5.'),
  ('O Teorema de Pitágoras vale para triângulos:', 'retângulos', 'equiláteros', 'quaisquer', 'obtusângulos', 'A', 'Ele só vale para triângulos com um ângulo reto.'),
  ('Num triângulo retângulo de catetos 6 e 8, a hipotenusa mede:', '10', '14', '12', '48', 'A', '36 + 64 = 100, e √100 = 10.'),
  ('A hipotenusa mede 13 e um cateto mede 5. O outro cateto mede:', '8', '12', '18', '10', 'B', '13² − 5² = 169 − 25 = 144, e √144 = 12.'),
  ('Em a² = b² + c², a letra "a" representa:', 'a hipotenusa', 'um cateto', 'um ângulo', 'a altura', 'A', '"a" é a hipotenusa, o lado oposto ao ângulo reto.')
),
h as (select id from habilidade where disciplina = 'Matemática' and serie = '9º ano' and nome = 'Teorema de Pitágoras' and professor_id is null),
novas as (
  insert into questao (habilidade_id, enunciado, alt_a, alt_b, alt_c, alt_d, correta, explicacao)
  select h.id, v.enunciado, v.a, v.b, v.c, v.d, v.correta, v.explicacao from v, h
  where not exists (select 1 from questao q
    where q.habilidade_id = h.id and q.enunciado = v.enunciado and q.alt_a = v.a and q.professor_id is null)
  returning id
)
update questao q set explicacao = v.explicacao
from v, h
where q.habilidade_id = h.id and q.enunciado = v.enunciado and q.alt_a = v.a
  and q.professor_id is null and q.explicacao is null;

-- Tecnologia e Computação · 5º ano · Partes do computador
with v(enunciado, a, b, c, d, correta, explicacao) as (values
  ('Qual parte do computador usamos para digitar letras?', 'Teclado', 'Monitor', 'Caixa de som', 'Impressora', 'A', 'O teclado é um dispositivo de entrada: com ele mandamos letras e números para o computador.'),
  ('Qual destes é um dispositivo de SAÍDA?', 'Mouse', 'Teclado', 'Monitor', 'Microfone', 'C', 'O monitor mostra informações para nós: é saída. Mouse, teclado e microfone mandam informações para o computador: são entrada.'),
  ('Para que serve o mouse?', 'Imprimir folhas', 'Apontar e clicar na tela', 'Guardar arquivos', 'Tocar música', 'B', 'O mouse move a setinha na tela e permite clicar nas coisas.'),
  ('Onde ficam guardados os arquivos mesmo depois de desligar o computador?', 'No armazenamento (HD ou SSD)', 'No monitor', 'No mouse', 'Na tomada', 'A', 'O HD ou SSD guarda arquivos de forma permanente, mesmo com o computador desligado.'),
  ('Qual destes é um programa (software)?', 'Teclado', 'Navegador de internet', 'Cabo USB', 'Monitor', 'B', 'Software é o programa, a parte que não dá para tocar. O navegador é um programa; os outros são peças (hardware).')
),
h as (select id from habilidade where disciplina = 'Tecnologia e Computação' and serie = '5º ano' and nome = 'Partes do computador' and professor_id is null),
novas as (
  insert into questao (habilidade_id, enunciado, alt_a, alt_b, alt_c, alt_d, correta, explicacao)
  select h.id, v.enunciado, v.a, v.b, v.c, v.d, v.correta, v.explicacao from v, h
  where not exists (select 1 from questao q
    where q.habilidade_id = h.id and q.enunciado = v.enunciado and q.alt_a = v.a and q.professor_id is null)
  returning id
)
update questao q set explicacao = v.explicacao
from v, h
where q.habilidade_id = h.id and q.enunciado = v.enunciado and q.alt_a = v.a
  and q.professor_id is null and q.explicacao is null;

-- Tecnologia e Computação · 5º ano · Segurança na internet
with v(enunciado, a, b, c, d, correta, explicacao) as (values
  ('Um desconhecido pede seu endereço num jogo online. O que fazer?', 'Passar o endereço', 'Não passar e avisar um adulto', 'Mandar uma foto da casa', 'Pedir o endereço dele', 'B', 'Dados pessoais não se passam para desconhecidos. Avise um adulto de confiança.'),
  ('Qual é a senha mais segura?', '123456', 'seunome', 'Gato#Azul72!', 'senha', 'C', 'Senhas fortes misturam letras maiúsculas e minúsculas, números e símbolos, e não usam o seu nome.'),
  ('Com quem você pode compartilhar sua senha?', 'Com os amigos da escola', 'Com ninguém, só com seus responsáveis', 'Com quem pedir no chat', 'Com todo mundo', 'B', 'A senha é secreta. No máximo, seus pais ou responsáveis podem saber.'),
  ('Apareceu uma mensagem: "Você ganhou um celular! Clique aqui". O que fazer?', 'Clicar rápido', 'Desconfiar e não clicar', 'Passar seus dados', 'Mandar para todos', 'B', 'Prêmios surpresa costumam ser golpes. Não clique e mostre para um adulto.'),
  ('O que é cyberbullying?', 'Um jogo de computador', 'Ofender ou humilhar alguém pela internet', 'Um tipo de vírus', 'Uma rede social', 'B', 'Cyberbullying é a agressão feita pela internet. Se acontecer com você ou com alguém, conte a um adulto.')
),
h as (select id from habilidade where disciplina = 'Tecnologia e Computação' and serie = '5º ano' and nome = 'Segurança na internet' and professor_id is null),
novas as (
  insert into questao (habilidade_id, enunciado, alt_a, alt_b, alt_c, alt_d, correta, explicacao)
  select h.id, v.enunciado, v.a, v.b, v.c, v.d, v.correta, v.explicacao from v, h
  where not exists (select 1 from questao q
    where q.habilidade_id = h.id and q.enunciado = v.enunciado and q.alt_a = v.a and q.professor_id is null)
  returning id
)
update questao q set explicacao = v.explicacao
from v, h
where q.habilidade_id = h.id and q.enunciado = v.enunciado and q.alt_a = v.a
  and q.professor_id is null and q.explicacao is null;

-- Tecnologia e Computação · 6º ano · Pensamento computacional
with v(enunciado, a, b, c, d, correta, explicacao) as (values
  ('O que é um algoritmo?', 'Um tipo de computador', 'Uma sequência de passos para resolver um problema', 'Um vírus', 'Um jogo', 'B', 'Algoritmo é um passo a passo, como uma receita de bolo.'),
  ('Qual é a ordem certa para escovar os dentes?', 'Enxaguar, escovar, pôr pasta', 'Pôr pasta, escovar, enxaguar', 'Escovar, pôr pasta, enxaguar', 'Enxaguar, pôr pasta, guardar', 'B', 'Num algoritmo a ordem dos passos importa: primeiro a pasta, depois escovar, depois enxaguar.'),
  ('Dividir um problema grande em partes menores se chama:', 'Decomposição', 'Impressão', 'Formatação', 'Download', 'A', 'Decomposição é quebrar um problema em partes menores e mais fáceis de resolver.'),
  ('Perceber que 2, 4, 6, 8 aumenta de 2 em 2 é identificar um:', 'Padrão', 'Vírus', 'Arquivo', 'Cabo', 'A', 'Reconhecer padrões é uma das bases do pensamento computacional.'),
  ('Um robô anda 1 casa a cada comando "frente". Para andar 3 casas, ele precisa de:', '1 comando', '2 comandos', '3 comandos', '4 comandos', 'C', 'Cada comando move 1 casa, então são 3 comandos "frente".')
),
h as (select id from habilidade where disciplina = 'Tecnologia e Computação' and serie = '6º ano' and nome = 'Pensamento computacional' and professor_id is null),
novas as (
  insert into questao (habilidade_id, enunciado, alt_a, alt_b, alt_c, alt_d, correta, explicacao)
  select h.id, v.enunciado, v.a, v.b, v.c, v.d, v.correta, v.explicacao from v, h
  where not exists (select 1 from questao q
    where q.habilidade_id = h.id and q.enunciado = v.enunciado and q.alt_a = v.a and q.professor_id is null)
  returning id
)
update questao q set explicacao = v.explicacao
from v, h
where q.habilidade_id = h.id and q.enunciado = v.enunciado and q.alt_a = v.a
  and q.professor_id is null and q.explicacao is null;

-- Tecnologia e Computação · 6º ano · Arquivos e pastas
with v(enunciado, a, b, c, d, correta, explicacao) as (values
  ('Para que servem as pastas no computador?', 'Organizar arquivos', 'Ligar o computador', 'Limpar a tela', 'Acessar a internet', 'A', 'Pastas organizam os arquivos, como gavetas de um armário.'),
  ('Um arquivo "trabalho.docx" provavelmente é um:', 'Texto', 'Vídeo', 'Música', 'Jogo', 'A', '.docx é a extensão de documentos de texto.'),
  ('Qual extensão costuma ser de uma imagem?', '.mp3', '.jpg', '.docx', '.exe', 'B', '.jpg e .png são imagens. .mp3 é música e .docx é texto.'),
  ('O que acontece com um arquivo enviado para a lixeira?', 'Some para sempre na hora', 'Fica na lixeira até ela ser esvaziada', 'Vai para a internet', 'Vira outro arquivo', 'B', 'Na lixeira o arquivo ainda pode ser recuperado, até ela ser esvaziada.'),
  ('Fazer uma cópia dos arquivos importantes em outro lugar se chama:', 'Backup', 'Download', 'Bug', 'Login', 'A', 'Backup é a cópia de segurança: se o original se perder, você ainda tem a cópia.')
),
h as (select id from habilidade where disciplina = 'Tecnologia e Computação' and serie = '6º ano' and nome = 'Arquivos e pastas' and professor_id is null),
novas as (
  insert into questao (habilidade_id, enunciado, alt_a, alt_b, alt_c, alt_d, correta, explicacao)
  select h.id, v.enunciado, v.a, v.b, v.c, v.d, v.correta, v.explicacao from v, h
  where not exists (select 1 from questao q
    where q.habilidade_id = h.id and q.enunciado = v.enunciado and q.alt_a = v.a and q.professor_id is null)
  returning id
)
update questao q set explicacao = v.explicacao
from v, h
where q.habilidade_id = h.id and q.enunciado = v.enunciado and q.alt_a = v.a
  and q.professor_id is null and q.explicacao is null;

-- Tecnologia e Computação · 7º ano · Internet e redes
with v(enunciado, a, b, c, d, correta, explicacao) as (values
  ('O que é a internet?', 'Um programa de texto', 'Uma rede que liga computadores do mundo todo', 'Um tipo de celular', 'Um antivírus', 'B', 'A internet é uma grande rede que conecta computadores e outros aparelhos no mundo inteiro.'),
  ('Qual destes é um navegador?', 'Google Chrome', 'Teclado', 'Pen drive', 'Windows Paint', 'A', 'Navegador é o programa para acessar sites, como Chrome, Firefox e Edge.'),
  ('O que significa fazer "download"?', 'Enviar um arquivo para a internet', 'Baixar um arquivo da internet para o aparelho', 'Apagar um arquivo', 'Desligar o computador', 'B', 'Download é baixar. O contrário, enviar, é upload.'),
  ('O Wi-Fi permite:', 'Conectar à rede sem fio', 'Imprimir sem papel', 'Carregar a bateria', 'Aumentar a tela', 'A', 'Wi-Fi é uma conexão de rede sem fio, por ondas de rádio.'),
  ('O cadeado ao lado do endereço do site indica que:', 'O site é proibido', 'A conexão é protegida (criptografada)', 'O site está fechado', 'O site é pago', 'B', 'O cadeado (HTTPS) mostra que os dados trocados com o site são protegidos.')
),
h as (select id from habilidade where disciplina = 'Tecnologia e Computação' and serie = '7º ano' and nome = 'Internet e redes' and professor_id is null),
novas as (
  insert into questao (habilidade_id, enunciado, alt_a, alt_b, alt_c, alt_d, correta, explicacao)
  select h.id, v.enunciado, v.a, v.b, v.c, v.d, v.correta, v.explicacao from v, h
  where not exists (select 1 from questao q
    where q.habilidade_id = h.id and q.enunciado = v.enunciado and q.alt_a = v.a and q.professor_id is null)
  returning id
)
update questao q set explicacao = v.explicacao
from v, h
where q.habilidade_id = h.id and q.enunciado = v.enunciado and q.alt_a = v.a
  and q.professor_id is null and q.explicacao is null;

-- Tecnologia e Computação · 7º ano · Cidadania digital
with v(enunciado, a, b, c, d, correta, explicacao) as (values
  ('Antes de compartilhar uma notícia, você deve:', 'Compartilhar logo', 'Verificar se a fonte é confiável', 'Mudar o título', 'Mandar só para os amigos', 'B', 'Conferir a fonte ajuda a não espalhar notícias falsas (fake news).'),
  ('Postar foto de um colega sem permissão é:', 'Normal', 'Falta de respeito com a privacidade dele', 'Obrigatório', 'Um jeito de ajudar', 'B', 'Cada pessoa decide sobre a própria imagem. Sempre peça permissão.'),
  ('O que é "pegada digital"?', 'Um tipo de mouse', 'O rastro do que fazemos e postamos na internet', 'Uma marca na tela', 'Um aplicativo', 'B', 'Tudo o que postamos deixa rastros que podem ficar na internet por muito tempo.'),
  ('Usar o trabalho de outra pessoa como se fosse seu é:', 'Plágio', 'Backup', 'Pesquisa', 'Download', 'A', 'Plágio é copiar sem dar crédito. Ao usar algo de alguém, cite a fonte.'),
  ('Qual atitude é mais saudável com telas?', 'Usar o celular a noite toda', 'Fazer pausas e equilibrar com outras atividades', 'Nunca sair do jogo', 'Comer sempre na frente da tela', 'B', 'Pausas, sono e outras atividades ajudam a usar a tecnologia de forma saudável.')
),
h as (select id from habilidade where disciplina = 'Tecnologia e Computação' and serie = '7º ano' and nome = 'Cidadania digital' and professor_id is null),
novas as (
  insert into questao (habilidade_id, enunciado, alt_a, alt_b, alt_c, alt_d, correta, explicacao)
  select h.id, v.enunciado, v.a, v.b, v.c, v.d, v.correta, v.explicacao from v, h
  where not exists (select 1 from questao q
    where q.habilidade_id = h.id and q.enunciado = v.enunciado and q.alt_a = v.a and q.professor_id is null)
  returning id
)
update questao q set explicacao = v.explicacao
from v, h
where q.habilidade_id = h.id and q.enunciado = v.enunciado and q.alt_a = v.a
  and q.professor_id is null and q.explicacao is null;

-- Tecnologia e Computação · 8º ano · Lógica e algoritmos
with v(enunciado, a, b, c, d, correta, explicacao) as (values
  ('"SE estiver chovendo, ENTÃO leve guarda-chuva" é um exemplo de:', 'Condicional', 'Repetição', 'Variável', 'Arquivo', 'A', 'Uma condicional executa uma ação só se a condição for verdadeira.'),
  ('"REPITA 10 vezes: pule" é um exemplo de:', 'Condicional', 'Laço de repetição', 'Vírus', 'Senha', 'B', 'O laço (loop) repete um comando várias vezes sem precisar escrever cada um.'),
  ('Se x = 5, o que o algoritmo mostra? SE x > 3 mostre "grande" SENÃO mostre "pequeno"', 'grande', 'pequeno', '5', '3', 'A', '5 é maior que 3, então a condição é verdadeira e mostra "grande".'),
  ('Um erro num programa é chamado de:', 'Bug', 'Byte', 'Link', 'Pixel', 'A', 'Bug é um defeito no programa. Corrigir é "depurar" (debug).'),
  ('Para achar o maior número de uma lista, um algoritmo pode:', 'Comparar os números um a um', 'Desligar o computador', 'Apagar a lista', 'Escolher sempre o primeiro', 'A', 'Comparando um a um e guardando o maior até agora, chegamos ao maior de todos.')
),
h as (select id from habilidade where disciplina = 'Tecnologia e Computação' and serie = '8º ano' and nome = 'Lógica e algoritmos' and professor_id is null),
novas as (
  insert into questao (habilidade_id, enunciado, alt_a, alt_b, alt_c, alt_d, correta, explicacao)
  select h.id, v.enunciado, v.a, v.b, v.c, v.d, v.correta, v.explicacao from v, h
  where not exists (select 1 from questao q
    where q.habilidade_id = h.id and q.enunciado = v.enunciado and q.alt_a = v.a and q.professor_id is null)
  returning id
)
update questao q set explicacao = v.explicacao
from v, h
where q.habilidade_id = h.id and q.enunciado = v.enunciado and q.alt_a = v.a
  and q.professor_id is null and q.explicacao is null;

-- Tecnologia e Computação · 8º ano · Dados e informação
with v(enunciado, a, b, c, d, correta, explicacao) as (values
  ('A menor unidade de informação do computador é o:', 'Bit', 'Byte', 'Megabyte', 'Pixel', 'A', 'O bit vale 0 ou 1. Oito bits formam um byte.'),
  ('Quantos bits formam 1 byte?', '2', '4', '8', '10', 'C', '1 byte = 8 bits.'),
  ('Qual é maior?', '1 KB', '1 MB', '1 GB', '1 byte', 'C', 'Em ordem: byte < KB < MB < GB. O gigabyte é o maior.'),
  ('No sistema binário, os computadores usam só os algarismos:', '0 e 1', '1 e 2', '0 a 9', 'A e B', 'A', 'Binário tem só dois algarismos: 0 e 1, como desligado e ligado.'),
  ('Os pequenos pontos que formam uma imagem na tela se chamam:', 'Pixels', 'Bytes', 'Pastas', 'Links', 'A', 'Pixel é cada pontinho colorido que forma a imagem.')
),
h as (select id from habilidade where disciplina = 'Tecnologia e Computação' and serie = '8º ano' and nome = 'Dados e informação' and professor_id is null),
novas as (
  insert into questao (habilidade_id, enunciado, alt_a, alt_b, alt_c, alt_d, correta, explicacao)
  select h.id, v.enunciado, v.a, v.b, v.c, v.d, v.correta, v.explicacao from v, h
  where not exists (select 1 from questao q
    where q.habilidade_id = h.id and q.enunciado = v.enunciado and q.alt_a = v.a and q.professor_id is null)
  returning id
)
update questao q set explicacao = v.explicacao
from v, h
where q.habilidade_id = h.id and q.enunciado = v.enunciado and q.alt_a = v.a
  and q.professor_id is null and q.explicacao is null;

-- Tecnologia e Computação · 9º ano · Segurança da informação
with v(enunciado, a, b, c, d, correta, explicacao) as (values
  ('Phishing é:', 'Um jogo de pescaria', 'Um golpe que tenta roubar dados com mensagens falsas', 'Um antivírus', 'Um tipo de backup', 'B', 'No phishing, o golpista finge ser um banco ou loja para pegar senhas e dados.'),
  ('A verificação em duas etapas serve para:', 'Deixar o celular mais rápido', 'Pedir uma confirmação extra além da senha', 'Apagar arquivos', 'Baixar jogos', 'B', 'Mesmo que descubram sua senha, ainda precisam do código extra para entrar.'),
  ('Qual atitude protege contra vírus?', 'Baixar programas de qualquer site', 'Manter o sistema e o antivírus atualizados', 'Desligar o antivírus', 'Abrir anexos desconhecidos', 'B', 'Atualizações corrigem falhas de segurança, e o antivírus bloqueia ameaças conhecidas.'),
  ('Usar a mesma senha em todos os sites é:', 'Seguro', 'Arriscado: se uma vazar, todas as contas ficam expostas', 'Obrigatório', 'Recomendado pelos bancos', 'B', 'Senhas diferentes evitam que um vazamento abra todas as suas contas.'),
  ('Ao usar um computador público, ao terminar você deve:', 'Deixar a conta aberta', 'Sair da conta (logout)', 'Salvar a senha no navegador', 'Desligar o monitor só', 'B', 'Sair da conta impede que a próxima pessoa use o seu login.')
),
h as (select id from habilidade where disciplina = 'Tecnologia e Computação' and serie = '9º ano' and nome = 'Segurança da informação' and professor_id is null),
novas as (
  insert into questao (habilidade_id, enunciado, alt_a, alt_b, alt_c, alt_d, correta, explicacao)
  select h.id, v.enunciado, v.a, v.b, v.c, v.d, v.correta, v.explicacao from v, h
  where not exists (select 1 from questao q
    where q.habilidade_id = h.id and q.enunciado = v.enunciado and q.alt_a = v.a and q.professor_id is null)
  returning id
)
update questao q set explicacao = v.explicacao
from v, h
where q.habilidade_id = h.id and q.enunciado = v.enunciado and q.alt_a = v.a
  and q.professor_id is null and q.explicacao is null;

-- Tecnologia e Computação · 9º ano · Programação básica
with v(enunciado, a, b, c, d, correta, explicacao) as (values
  ('Em programação, uma variável serve para:', 'Guardar um valor', 'Ligar o computador', 'Desenhar a tela', 'Conectar ao Wi-Fi', 'A', 'Variável é como uma caixa com nome onde guardamos um valor para usar depois.'),
  ('Depois de: pontos = 10; pontos = pontos + 5; quanto vale pontos?', '5', '10', '15', '105', 'C', 'Pontos começa em 10 e recebe ele mesmo mais 5: 15.'),
  ('Um laço "para i de 1 até 3, mostre i" mostra:', '1 2 3', '3', '1', '0 1 2 3', 'A', 'O laço passa por i = 1, 2 e 3 e mostra cada valor.'),
  ('Qual destas é uma linguagem de programação?', 'Python', 'Excel', 'Wi-Fi', 'Pen drive', 'A', 'Python é uma linguagem de programação muito usada para aprender.'),
  ('Um texto entre aspas, como "Olá", no código é um valor do tipo:', 'Texto (string)', 'Número', 'Imagem', 'Pasta', 'A', 'Valores entre aspas são textos, chamados de strings.')
),
h as (select id from habilidade where disciplina = 'Tecnologia e Computação' and serie = '9º ano' and nome = 'Programação básica' and professor_id is null),
novas as (
  insert into questao (habilidade_id, enunciado, alt_a, alt_b, alt_c, alt_d, correta, explicacao)
  select h.id, v.enunciado, v.a, v.b, v.c, v.d, v.correta, v.explicacao from v, h
  where not exists (select 1 from questao q
    where q.habilidade_id = h.id and q.enunciado = v.enunciado and q.alt_a = v.a and q.professor_id is null)
  returning id
)
update questao q set explicacao = v.explicacao
from v, h
where q.habilidade_id = h.id and q.enunciado = v.enunciado and q.alt_a = v.a
  and q.professor_id is null and q.explicacao is null;

-- Ciências · 6º ano · Células
with v(enunciado, a, b, c, d, correta, explicacao) as (values
  ('Qual é a menor unidade viva que forma os seres vivos?', 'Célula', 'Órgão', 'Tecido', 'Sistema', 'A', 'A célula é a menor unidade viva. Células formam tecidos, tecidos formam órgãos e órgãos formam sistemas.'),
  ('Qual estrutura comanda a célula e guarda o material genético (DNA)?', 'Núcleo', 'Membrana', 'Citoplasma', 'Parede celular', 'A', 'O núcleo guarda o DNA e controla o funcionamento da célula.'),
  ('Qual estrutura existe na célula vegetal, mas não na célula animal?', 'Parede celular', 'Núcleo', 'Membrana plasmática', 'Citoplasma', 'A', 'A parede celular (e também os cloroplastos) aparece nas células das plantas, não nas dos animais.'),
  ('Para que servem os cloroplastos das plantas?', 'Guardar os ossos', 'Digerir alimentos', 'Fazer fotossíntese', 'Produzir sangue', 'C', 'Nos cloroplastos fica a clorofila, que capta a luz do Sol para a fotossíntese.'),
  ('Para enxergar células, que são muito pequenas, usamos o:', 'Telescópio', 'Periscópio', 'Microscópio', 'Estetoscópio', 'C', 'O microscópio aumenta muito a imagem. O telescópio serve para ver objetos distantes, como as estrelas.')
),
h as (select id from habilidade where disciplina = 'Ciências' and serie = '6º ano' and nome = 'Células' and professor_id is null),
novas as (
  insert into questao (habilidade_id, enunciado, alt_a, alt_b, alt_c, alt_d, correta, explicacao)
  select h.id, v.enunciado, v.a, v.b, v.c, v.d, v.correta, v.explicacao from v, h
  where not exists (select 1 from questao q
    where q.habilidade_id = h.id and q.enunciado = v.enunciado and q.alt_a = v.a and q.professor_id is null)
  returning id
)
update questao q set explicacao = v.explicacao
from v, h
where q.habilidade_id = h.id and q.enunciado = v.enunciado and q.alt_a = v.a
  and q.professor_id is null and q.explicacao is null;

-- Ciências · 6º ano · A Terra e suas camadas
with v(enunciado, a, b, c, d, correta, explicacao) as (values
  ('Qual é a camada sólida mais externa da Terra, onde ficam os continentes?', 'Manto', 'Crosta', 'Núcleo', 'Magma', 'B', 'A crosta é a camada sólida mais fina e externa: nela estão os continentes e o fundo dos oceanos.'),
  ('A camada que fica entre a crosta e o núcleo da Terra é o:', 'Litoral', 'Manto', 'Relevo', 'Horizonte', 'B', 'O manto fica abaixo da crosta e tem rochas muito quentes; parte delas está derretida (magma).'),
  ('A camada de gases que envolve a Terra se chama:', 'Hidrosfera', 'Atmosfera', 'Litosfera', 'Biosfera', 'B', 'Atmosfera é a camada de gases. Hidrosfera é a água, litosfera são as rochas e biosfera são os seres vivos.'),
  ('A lava que sai dos vulcões vem:', 'Do magma do interior da Terra', 'Do fundo dos rios', 'Do gelo dos polos', 'Das nuvens', 'A', 'O magma é rocha derretida do interior da Terra. Quando sai pelo vulcão, passa a se chamar lava.'),
  ('Qual gás do ar nós usamos na respiração?', 'Gás carbônico', 'Oxigênio', 'Hélio', 'Nitrogênio', 'B', 'Respiramos oxigênio e soltamos gás carbônico. O nitrogênio é o gás mais abundante do ar, mas não é usado na nossa respiração.')
),
h as (select id from habilidade where disciplina = 'Ciências' and serie = '6º ano' and nome = 'A Terra e suas camadas' and professor_id is null),
novas as (
  insert into questao (habilidade_id, enunciado, alt_a, alt_b, alt_c, alt_d, correta, explicacao)
  select h.id, v.enunciado, v.a, v.b, v.c, v.d, v.correta, v.explicacao from v, h
  where not exists (select 1 from questao q
    where q.habilidade_id = h.id and q.enunciado = v.enunciado and q.alt_a = v.a and q.professor_id is null)
  returning id
)
update questao q set explicacao = v.explicacao
from v, h
where q.habilidade_id = h.id and q.enunciado = v.enunciado and q.alt_a = v.a
  and q.professor_id is null and q.explicacao is null;

-- Ciências · 7º ano · Saúde e vacinas
with v(enunciado, a, b, c, d, correta, explicacao) as (values
  ('As vacinas protegem o corpo porque:', 'Ensinam o sistema de defesa a reconhecer o micróbio', 'Matam todas as bactérias do corpo', 'Substituem a alimentação', 'Curam qualquer doença na hora', 'A', 'A vacina apresenta ao corpo o micróbio enfraquecido ou uma parte dele. Assim o corpo aprende a se defender antes de pegar a doença.'),
  ('Qual destas doenças é causada por um vírus?', 'Tuberculose', 'Tétano', 'Gripe', 'Cárie', 'C', 'A gripe é causada pelo vírus influenza. Tuberculose, tétano e cárie são causados por bactérias.'),
  ('Os antibióticos servem para combater:', 'Vírus', 'Qualquer dor', 'Resfriados comuns', 'Bactérias', 'D', 'Antibióticos agem contra bactérias. Eles não funcionam contra vírus, como os da gripe e do resfriado.'),
  ('O mosquito Aedes aegypti transmite:', 'Catapora', 'Sarampo', 'Dengue', 'Gripe', 'C', 'O Aedes aegypti transmite dengue, zika e chikungunya. Evitar água parada ajuda a combatê-lo.'),
  ('Qual atitude ajuda a evitar doenças?', 'Lavar as mãos com água e sabão', 'Dividir a escova de dentes', 'Deixar água parada em vasos', 'Comer frutas sem lavar', 'A', 'Lavar as mãos remove micróbios e é uma das formas mais simples de evitar doenças.')
),
h as (select id from habilidade where disciplina = 'Ciências' and serie = '7º ano' and nome = 'Saúde e vacinas' and professor_id is null),
novas as (
  insert into questao (habilidade_id, enunciado, alt_a, alt_b, alt_c, alt_d, correta, explicacao)
  select h.id, v.enunciado, v.a, v.b, v.c, v.d, v.correta, v.explicacao from v, h
  where not exists (select 1 from questao q
    where q.habilidade_id = h.id and q.enunciado = v.enunciado and q.alt_a = v.a and q.professor_id is null)
  returning id
)
update questao q set explicacao = v.explicacao
from v, h
where q.habilidade_id = h.id and q.enunciado = v.enunciado and q.alt_a = v.a
  and q.professor_id is null and q.explicacao is null;

-- Ciências · 7º ano · Calor e temperatura
with v(enunciado, a, b, c, d, correta, explicacao) as (values
  ('O termômetro serve para medir:', 'O peso', 'A distância', 'A temperatura', 'O tempo', 'C', 'O termômetro mede a temperatura, que indica quão quente ou frio algo está.'),
  ('Qual material é um bom condutor de calor?', 'Madeira', 'Isopor', 'Metal', 'Lã', 'C', 'Metais conduzem bem o calor: por isso a panela esquenta rápido. Madeira, isopor e lã são isolantes.'),
  ('Por que muitas panelas têm cabo de plástico ou de madeira?', 'Porque esquentam mais rápido', 'Porque são mais pesados', 'Porque são isolantes térmicos e não queimam a mão', 'Porque conduzem eletricidade', 'C', 'Plástico e madeira conduzem mal o calor (são isolantes), então o cabo continua frio.'),
  ('O calor do Sol chega até a Terra por:', 'Condução', 'Radiação', 'Convecção', 'Atrito', 'B', 'Entre o Sol e a Terra há o vácuo do espaço. O calor chega por radiação, que não precisa de matéria para se propagar.'),
  ('Ao nível do mar, a água ferve a:', '0 °C', '37 °C', '200 °C', '100 °C', 'D', 'Ao nível do mar a água ferve a 100 °C e congela a 0 °C. 37 °C é a temperatura normal do corpo.')
),
h as (select id from habilidade where disciplina = 'Ciências' and serie = '7º ano' and nome = 'Calor e temperatura' and professor_id is null),
novas as (
  insert into questao (habilidade_id, enunciado, alt_a, alt_b, alt_c, alt_d, correta, explicacao)
  select h.id, v.enunciado, v.a, v.b, v.c, v.d, v.correta, v.explicacao from v, h
  where not exists (select 1 from questao q
    where q.habilidade_id = h.id and q.enunciado = v.enunciado and q.alt_a = v.a and q.professor_id is null)
  returning id
)
update questao q set explicacao = v.explicacao
from v, h
where q.habilidade_id = h.id and q.enunciado = v.enunciado and q.alt_a = v.a
  and q.professor_id is null and q.explicacao is null;

-- Ciências · 8º ano · Energia e eletricidade
with v(enunciado, a, b, c, d, correta, explicacao) as (values
  ('Qual é a principal fonte de energia elétrica do Brasil?', 'Usinas nucleares', 'Carvão mineral', 'Óleo diesel', 'Usinas hidrelétricas', 'D', 'As hidrelétricas, que usam a força da água dos rios, produzem a maior parte da eletricidade do Brasil.'),
  ('Qual destas fontes de energia é renovável?', 'Solar', 'Petróleo', 'Carvão mineral', 'Gás natural', 'A', 'A energia solar não se esgota. Petróleo, carvão e gás natural levam milhões de anos para se formar.'),
  ('Um material que deixa a corrente elétrica passar com facilidade é um:', 'Isolante', 'Ímã', 'Espelho', 'Condutor', 'D', 'Metais como o cobre são condutores. Borracha, plástico e vidro são isolantes.'),
  ('Por que os fios elétricos são cobertos de plástico?', 'Para conduzir mais energia', 'Para esquentar os fios', 'Porque o plástico é isolante e evita choques', 'Só para ficarem coloridos', 'C', 'O plástico não deixa a corrente passar para quem encosta no fio, evitando choques.'),
  ('Na conta de luz, o consumo de energia é medido em:', 'Litros', 'Quilogramas', 'Quilowatt-hora (kWh)', 'Metros', 'C', 'O kWh mede a energia usada: um aparelho de 1.000 watts ligado por 1 hora gasta 1 kWh.')
),
h as (select id from habilidade where disciplina = 'Ciências' and serie = '8º ano' and nome = 'Energia e eletricidade' and professor_id is null),
novas as (
  insert into questao (habilidade_id, enunciado, alt_a, alt_b, alt_c, alt_d, correta, explicacao)
  select h.id, v.enunciado, v.a, v.b, v.c, v.d, v.correta, v.explicacao from v, h
  where not exists (select 1 from questao q
    where q.habilidade_id = h.id and q.enunciado = v.enunciado and q.alt_a = v.a and q.professor_id is null)
  returning id
)
update questao q set explicacao = v.explicacao
from v, h
where q.habilidade_id = h.id and q.enunciado = v.enunciado and q.alt_a = v.a
  and q.professor_id is null and q.explicacao is null;

-- Ciências · 8º ano · Sol, Terra e Lua
with v(enunciado, a, b, c, d, correta, explicacao) as (values
  ('O movimento de rotação da Terra causa:', 'As estações do ano', 'As fases da Lua', 'Os terremotos', 'Os dias e as noites', 'D', 'Na rotação a Terra gira em torno de si mesma em cerca de 24 horas: o lado virado para o Sol tem dia, o outro tem noite.'),
  ('Quanto tempo a Terra leva para dar uma volta completa ao redor do Sol?', 'Cerca de 1 dia', 'Cerca de 365 dias', 'Cerca de 1 mês', 'Cerca de 10 anos', 'B', 'Esse movimento é a translação e dura cerca de 365 dias e 6 horas. Por isso existem os anos bissextos.'),
  ('As estações do ano acontecem principalmente por causa:', 'Da inclinação do eixo da Terra', 'Da Terra ficar muito mais perto ou longe do Sol', 'Das nuvens', 'Da rotação da Lua', 'A', 'Com o eixo inclinado, cada hemisfério recebe mais ou menos luz do Sol ao longo do ano. Não é por causa da distância: a órbita da Terra é quase um círculo.'),
  ('A Lua brilha no céu porque:', 'Tem luz própria', 'Reflete a luz do Sol', 'É feita de fogo', 'Tem lâmpadas naturais', 'B', 'A Lua não tem luz própria: ela reflete a luz do Sol.'),
  ('Quando a Lua aparece totalmente iluminada, a fase é a:', 'Lua nova', 'Lua cheia', 'Quarto crescente', 'Quarto minguante', 'B', 'Na Lua cheia vemos toda a face iluminada. Na Lua nova, a face voltada para nós fica escura.')
),
h as (select id from habilidade where disciplina = 'Ciências' and serie = '8º ano' and nome = 'Sol, Terra e Lua' and professor_id is null),
novas as (
  insert into questao (habilidade_id, enunciado, alt_a, alt_b, alt_c, alt_d, correta, explicacao)
  select h.id, v.enunciado, v.a, v.b, v.c, v.d, v.correta, v.explicacao from v, h
  where not exists (select 1 from questao q
    where q.habilidade_id = h.id and q.enunciado = v.enunciado and q.alt_a = v.a and q.professor_id is null)
  returning id
)
update questao q set explicacao = v.explicacao
from v, h
where q.habilidade_id = h.id and q.enunciado = v.enunciado and q.alt_a = v.a
  and q.professor_id is null and q.explicacao is null;

-- Ciências · 9º ano · Átomos e matéria
with v(enunciado, a, b, c, d, correta, explicacao) as (values
  ('Toda a matéria é formada por partículas muito pequenas chamadas:', 'Átomos', 'Células', 'Pixels', 'Grãos de areia', 'A', 'Átomos formam toda a matéria: o ar, a água, as rochas e os seres vivos.'),
  ('A partícula do átomo que tem carga elétrica negativa é o:', 'Próton', 'Nêutron', 'Elétron', 'Núcleo', 'C', 'O elétron é negativo e fica na eletrosfera. O próton é positivo e o nêutron não tem carga.'),
  ('A fórmula H₂O representa:', 'O sal de cozinha', 'O gás oxigênio', 'O açúcar', 'A água', 'D', 'H₂O: dois átomos de hidrogênio e um de oxigênio formam uma molécula de água.'),
  ('A passagem da água do estado líquido para o gasoso se chama:', 'Fusão', 'Solidificação', 'Vaporização', 'Condensação', 'C', 'Vaporização: líquido para gás. Fusão: sólido para líquido. Condensação: gás para líquido.'),
  ('Na tabela periódica, os elementos são organizados pelo:', 'Tamanho do nome', 'Ano em que foram descobertos', 'Número atômico (quantidade de prótons)', 'Preço', 'C', 'Cada elemento tem um número atômico, que é a quantidade de prótons no núcleo; a tabela segue essa ordem.')
),
h as (select id from habilidade where disciplina = 'Ciências' and serie = '9º ano' and nome = 'Átomos e matéria' and professor_id is null),
novas as (
  insert into questao (habilidade_id, enunciado, alt_a, alt_b, alt_c, alt_d, correta, explicacao)
  select h.id, v.enunciado, v.a, v.b, v.c, v.d, v.correta, v.explicacao from v, h
  where not exists (select 1 from questao q
    where q.habilidade_id = h.id and q.enunciado = v.enunciado and q.alt_a = v.a and q.professor_id is null)
  returning id
)
update questao q set explicacao = v.explicacao
from v, h
where q.habilidade_id = h.id and q.enunciado = v.enunciado and q.alt_a = v.a
  and q.professor_id is null and q.explicacao is null;

-- Ciências · 9º ano · Genética e evolução
with v(enunciado, a, b, c, d, correta, explicacao) as (values
  ('As características passadas dos pais para os filhos estão guardadas no:', 'DNA', 'Suor', 'Estômago', 'Cabelo cortado', 'A', 'O DNA, dentro do núcleo das células, guarda as informações hereditárias, organizadas em genes.'),
  ('Um trecho do DNA que guarda a informação de uma característica se chama:', 'Gene', 'Órgão', 'Tecido', 'Vírus', 'A', 'Genes são pedaços do DNA. Eles ficam nos cromossomos.'),
  ('Quantos cromossomos há na maioria das células do corpo humano?', '23', '12', '100', '46', 'D', 'São 46 cromossomos, em 23 pares. Óvulos e espermatozoides têm só 23.'),
  ('Quem é conhecido como o pai da Genética por estudar ervilhas?', 'Charles Darwin', 'Isaac Newton', 'Albert Einstein', 'Gregor Mendel', 'D', 'Mendel cruzou ervilhas e descobriu como as características passam de uma geração para outra.'),
  ('A teoria da evolução por seleção natural foi proposta por:', 'Galileu Galilei', 'Charles Darwin', 'Gregor Mendel', 'Louis Pasteur', 'B', 'Darwin (e também Alfred Wallace) explicou que os seres mais adaptados ao ambiente deixam mais descendentes.')
),
h as (select id from habilidade where disciplina = 'Ciências' and serie = '9º ano' and nome = 'Genética e evolução' and professor_id is null),
novas as (
  insert into questao (habilidade_id, enunciado, alt_a, alt_b, alt_c, alt_d, correta, explicacao)
  select h.id, v.enunciado, v.a, v.b, v.c, v.d, v.correta, v.explicacao from v, h
  where not exists (select 1 from questao q
    where q.habilidade_id = h.id and q.enunciado = v.enunciado and q.alt_a = v.a and q.professor_id is null)
  returning id
)
update questao q set explicacao = v.explicacao
from v, h
where q.habilidade_id = h.id and q.enunciado = v.enunciado and q.alt_a = v.a
  and q.professor_id is null and q.explicacao is null;

-- História · 6º ano · Pré-história
with v(enunciado, a, b, c, d, correta, explicacao) as (values
  ('O período anterior à invenção da escrita é chamado de:', 'Idade Média', 'Idade Moderna', 'Renascimento', 'Pré-história', 'D', 'Pré-história é o período antes da escrita, que surgiu há cerca de 5 mil anos.'),
  ('Pinturas feitas pelos primeiros humanos nas paredes das cavernas são chamadas de:', 'Mosaicos', 'Pinturas rupestres', 'Afrescos renascentistas', 'Grafites modernos', 'B', 'No Brasil, o Parque Nacional da Serra da Capivara (PI) tem milhares de pinturas rupestres.'),
  ('Uma grande mudança do período Neolítico foi:', 'O início da agricultura e da criação de animais', 'A invenção da internet', 'A construção de fábricas', 'As Grandes Navegações', 'A', 'Ao plantar e criar animais, muitos grupos deixaram de se mudar o tempo todo e formaram aldeias.'),
  ('Grupos humanos que se mudavam de lugar em busca de alimento eram:', 'Sedentários', 'Industriais', 'Nômades', 'Feudais', 'C', 'Nômades mudam de lugar. Quando começaram a plantar, muitos grupos se fixaram e se tornaram sedentários.'),
  ('Os historiadores estudam o passado principalmente por meio de:', 'Fontes históricas, como objetos, documentos e construções', 'Adivinhações', 'Filmes de ficção', 'Previsões do tempo', 'A', 'Fontes históricas são vestígios do passado: ferramentas, cartas, fotos, construções, relatos...')
),
h as (select id from habilidade where disciplina = 'História' and serie = '6º ano' and nome = 'Pré-história' and professor_id is null),
novas as (
  insert into questao (habilidade_id, enunciado, alt_a, alt_b, alt_c, alt_d, correta, explicacao)
  select h.id, v.enunciado, v.a, v.b, v.c, v.d, v.correta, v.explicacao from v, h
  where not exists (select 1 from questao q
    where q.habilidade_id = h.id and q.enunciado = v.enunciado and q.alt_a = v.a and q.professor_id is null)
  returning id
)
update questao q set explicacao = v.explicacao
from v, h
where q.habilidade_id = h.id and q.enunciado = v.enunciado and q.alt_a = v.a
  and q.professor_id is null and q.explicacao is null;

-- História · 6º ano · Egito, Grécia e Roma
with v(enunciado, a, b, c, d, correta, explicacao) as (values
  ('Qual rio foi essencial para a vida no Egito Antigo?', 'Amazonas', 'Nilo', 'Tâmisa', 'Mississippi', 'B', 'As cheias do Nilo deixavam a terra fértil e permitiam plantar no meio do deserto.'),
  ('No Egito Antigo, o governante era chamado de:', 'Presidente', 'Rei feudal', 'Primeiro-ministro', 'Faraó', 'D', 'O faraó era visto como um deus vivo e governava todo o Egito.'),
  ('A democracia surgiu na cidade grega de:', 'Esparta', 'Roma', 'Atenas', 'Cairo', 'C', 'Em Atenas os cidadãos votavam nas decisões. Mas mulheres, estrangeiros e escravizados não eram considerados cidadãos.'),
  ('Os Jogos Olímpicos surgiram na:', 'China Antiga', 'Roma medieval', 'Grécia Antiga', 'Inglaterra industrial', 'C', 'Os primeiros Jogos Olímpicos aconteceram em Olímpia, na Grécia, há mais de 2.700 anos.'),
  ('A língua dos romanos, que deu origem ao português, é o:', 'Grego', 'Árabe', 'Inglês', 'Latim', 'D', 'Português, espanhol, francês e italiano vieram do latim; por isso são parecidos.')
),
h as (select id from habilidade where disciplina = 'História' and serie = '6º ano' and nome = 'Egito, Grécia e Roma' and professor_id is null),
novas as (
  insert into questao (habilidade_id, enunciado, alt_a, alt_b, alt_c, alt_d, correta, explicacao)
  select h.id, v.enunciado, v.a, v.b, v.c, v.d, v.correta, v.explicacao from v, h
  where not exists (select 1 from questao q
    where q.habilidade_id = h.id and q.enunciado = v.enunciado and q.alt_a = v.a and q.professor_id is null)
  returning id
)
update questao q set explicacao = v.explicacao
from v, h
where q.habilidade_id = h.id and q.enunciado = v.enunciado and q.alt_a = v.a
  and q.professor_id is null and q.explicacao is null;

-- História · 7º ano · Grandes Navegações
with v(enunciado, a, b, c, d, correta, explicacao) as (values
  ('Qual país iniciou as Grandes Navegações no século XV?', 'Alemanha', 'Rússia', 'Japão', 'Portugal', 'D', 'Portugal tinha saída para o oceano, técnicas de navegação e interesse no comércio com o Oriente.'),
  ('Em 1500, a esquadra portuguesa que chegou ao território que hoje é o Brasil era comandada por:', 'Pedro Álvares Cabral', 'Cristóvão Colombo', 'Vasco da Gama', 'Dom Pedro I', 'A', 'A esquadra de Cabral chegou em abril de 1500 ao litoral da atual Bahia.'),
  ('Cristóvão Colombo chegou à América em:', '1492', '1500', '1822', '1888', 'A', 'Colombo navegava pela Espanha e chegou à América em 1492, achando que estava nas Índias.'),
  ('Um dos objetivos das navegações europeias era:', 'Levar a internet a outros povos', 'Construir fábricas', 'Encontrar novas rotas para comprar especiarias do Oriente', 'Fugir dos dinossauros', 'C', 'Pimenta, cravo e canela valiam muito na Europa, e os portugueses queriam chegar às Índias pelo mar.'),
  ('Um instrumento que ajudava os navegadores a saber a direção era a:', 'Televisão', 'Bússola', 'Locomotiva', 'Calculadora', 'B', 'A bússola aponta para o Norte magnético e ajudava a orientar os navios em alto-mar.')
),
h as (select id from habilidade where disciplina = 'História' and serie = '7º ano' and nome = 'Grandes Navegações' and professor_id is null),
novas as (
  insert into questao (habilidade_id, enunciado, alt_a, alt_b, alt_c, alt_d, correta, explicacao)
  select h.id, v.enunciado, v.a, v.b, v.c, v.d, v.correta, v.explicacao from v, h
  where not exists (select 1 from questao q
    where q.habilidade_id = h.id and q.enunciado = v.enunciado and q.alt_a = v.a and q.professor_id is null)
  returning id
)
update questao q set explicacao = v.explicacao
from v, h
where q.habilidade_id = h.id and q.enunciado = v.enunciado and q.alt_a = v.a
  and q.professor_id is null and q.explicacao is null;

-- História · 7º ano · Brasil colonial
with v(enunciado, a, b, c, d, correta, explicacao) as (values
  ('Quem já vivia no território do Brasil antes da chegada dos portugueses?', 'Romanos', 'Vikings', 'Povos indígenas', 'Gregos', 'C', 'Milhões de indígenas, de muitos povos e línguas diferentes, já viviam aqui.'),
  ('O primeiro produto explorado pelos portugueses no Brasil foi o:', 'Café', 'Petróleo', 'Soja', 'Pau-brasil', 'D', 'A madeira do pau-brasil dava uma tinta vermelha valiosa na Europa e deu nome ao país.'),
  ('No período colonial, a produção de açúcar se concentrou principalmente no:', 'Sul', 'Centro-Oeste', 'Norte', 'Nordeste', 'D', 'Pernambuco e Bahia tinham muitos engenhos de açúcar, com o trabalho de africanos escravizados.'),
  ('Os quilombos eram:', 'Comunidades formadas por pessoas escravizadas que fugiam', 'Fazendas de café', 'Igrejas portuguesas', 'Navios de guerra', 'A', 'O mais famoso foi o Quilombo dos Palmares, que teve Zumbi como um de seus líderes.'),
  ('No século XVIII, a descoberta de ouro levou muitas pessoas para a região de:', 'Rio Grande do Sul', 'Minas Gerais', 'Amazonas', 'Santa Catarina', 'B', 'A mineração fez crescer cidades como Ouro Preto e mudou o centro da colônia para o Sudeste.')
),
h as (select id from habilidade where disciplina = 'História' and serie = '7º ano' and nome = 'Brasil colonial' and professor_id is null),
novas as (
  insert into questao (habilidade_id, enunciado, alt_a, alt_b, alt_c, alt_d, correta, explicacao)
  select h.id, v.enunciado, v.a, v.b, v.c, v.d, v.correta, v.explicacao from v, h
  where not exists (select 1 from questao q
    where q.habilidade_id = h.id and q.enunciado = v.enunciado and q.alt_a = v.a and q.professor_id is null)
  returning id
)
update questao q set explicacao = v.explicacao
from v, h
where q.habilidade_id = h.id and q.enunciado = v.enunciado and q.alt_a = v.a
  and q.professor_id is null and q.explicacao is null;

-- História · 8º ano · Independência do Brasil
with v(enunciado, a, b, c, d, correta, explicacao) as (values
  ('A Independência do Brasil foi proclamada em:', '15 de novembro de 1889', '22 de abril de 1500', '13 de maio de 1888', '7 de setembro de 1822', 'D', 'Em 7 de setembro de 1822, às margens do riacho Ipiranga (SP), Dom Pedro declarou a independência.'),
  ('Quem proclamou a Independência do Brasil?', 'Dom Pedro II', 'Tiradentes', 'Dom Pedro I', 'Getúlio Vargas', 'C', 'Dom Pedro, filho do rei de Portugal, proclamou a independência e se tornou o primeiro imperador do Brasil.'),
  ('Em 1808, a família real portuguesa veio para o Brasil fugindo:', 'De um terremoto', 'Da Primeira Guerra Mundial', 'Dos holandeses', 'Das tropas de Napoleão', 'D', 'Napoleão invadiu Portugal, e a corte se mudou para o Rio de Janeiro.'),
  ('Tiradentes foi um dos líderes da:', 'Inconfidência Mineira', 'Revolução Industrial', 'Proclamação da República', 'Guerra Fria', 'A', 'A Inconfidência Mineira (1789) queria a independência de Minas Gerais. Tiradentes foi executado em 1792.'),
  ('Depois da Independência, o Brasil passou a ser:', 'Uma república', 'Um império', 'Uma colônia da Espanha', 'Parte da França', 'B', 'O Brasil foi um império, governado por Dom Pedro I e depois por Dom Pedro II, até 1889.')
),
h as (select id from habilidade where disciplina = 'História' and serie = '8º ano' and nome = 'Independência do Brasil' and professor_id is null),
novas as (
  insert into questao (habilidade_id, enunciado, alt_a, alt_b, alt_c, alt_d, correta, explicacao)
  select h.id, v.enunciado, v.a, v.b, v.c, v.d, v.correta, v.explicacao from v, h
  where not exists (select 1 from questao q
    where q.habilidade_id = h.id and q.enunciado = v.enunciado and q.alt_a = v.a and q.professor_id is null)
  returning id
)
update questao q set explicacao = v.explicacao
from v, h
where q.habilidade_id = h.id and q.enunciado = v.enunciado and q.alt_a = v.a
  and q.professor_id is null and q.explicacao is null;

-- História · 8º ano · Revoluções do século XVIII
with v(enunciado, a, b, c, d, correta, explicacao) as (values
  ('A Revolução Industrial começou na:', 'China', 'Brasil', 'Inglaterra', 'Egito', 'C', 'Na Inglaterra do século XVIII surgiram as primeiras fábricas com máquinas.'),
  ('Uma máquina muito importante da Revolução Industrial foi a:', 'Impressora 3D', 'Computador', 'Celular', 'Máquina a vapor', 'D', 'A máquina a vapor movia fábricas, trens e navios.'),
  ('O lema da Revolução Francesa era:', 'Ordem e Progresso', 'Paz e Amor', 'Liberdade, Igualdade e Fraternidade', 'Trabalho e Lucro', 'C', '"Ordem e Progresso" é o lema da bandeira do Brasil, não da Revolução Francesa.'),
  ('A Revolução Francesa começou em 1789 com a tomada da:', 'Torre de Londres', 'Bastilha', 'Muralha da China', 'Casa Branca', 'B', 'A Bastilha era uma prisão em Paris, símbolo do poder do rei.'),
  ('A independência dos Estados Unidos foi declarada em:', '1822', '1500', '1945', '1776', 'D', 'Em 4 de julho de 1776 as treze colônias inglesas declararam sua independência.')
),
h as (select id from habilidade where disciplina = 'História' and serie = '8º ano' and nome = 'Revoluções do século XVIII' and professor_id is null),
novas as (
  insert into questao (habilidade_id, enunciado, alt_a, alt_b, alt_c, alt_d, correta, explicacao)
  select h.id, v.enunciado, v.a, v.b, v.c, v.d, v.correta, v.explicacao from v, h
  where not exists (select 1 from questao q
    where q.habilidade_id = h.id and q.enunciado = v.enunciado and q.alt_a = v.a and q.professor_id is null)
  returning id
)
update questao q set explicacao = v.explicacao
from v, h
where q.habilidade_id = h.id and q.enunciado = v.enunciado and q.alt_a = v.a
  and q.professor_id is null and q.explicacao is null;

-- História · 9º ano · Brasil República
with v(enunciado, a, b, c, d, correta, explicacao) as (values
  ('A República foi proclamada no Brasil em:', '7 de setembro de 1822', '15 de novembro de 1889', '1º de janeiro de 1900', '21 de abril de 1960', 'B', 'Em 15 de novembro de 1889, o marechal Deodoro da Fonseca proclamou a República e o império acabou.'),
  ('A lei que aboliu a escravidão no Brasil, em 1888, foi a:', 'Lei Áurea', 'Lei do Ventre Livre', 'Constituição de 1988', 'Lei Seca', 'A', 'A Lei Áurea foi assinada em 13 de maio de 1888. O Brasil foi o último país da América a abolir a escravidão.'),
  ('Em 1943, o governo de Getúlio Vargas criou a:', 'Lei Áurea', 'Bandeira do Brasil', 'CLT (Consolidação das Leis do Trabalho)', 'Constituição de 1988', 'C', 'A CLT reuniu direitos dos trabalhadores, como férias e salário mínimo.'),
  ('O Brasil foi governado por militares no período de:', '1964 a 1985', '1822 a 1889', '1500 a 1530', '2000 a 2010', 'A', 'A ditadura militar começou com o golpe de 1964 e terminou em 1985, com a volta de um presidente civil.'),
  ('A Constituição atual do Brasil, chamada de "Constituição Cidadã", é de:', '1824', '1891', '1988', '1964', 'C', 'A Constituição de 1988 garantiu direitos como o voto direto, a saúde (SUS) e a educação para todos.')
),
h as (select id from habilidade where disciplina = 'História' and serie = '9º ano' and nome = 'Brasil República' and professor_id is null),
novas as (
  insert into questao (habilidade_id, enunciado, alt_a, alt_b, alt_c, alt_d, correta, explicacao)
  select h.id, v.enunciado, v.a, v.b, v.c, v.d, v.correta, v.explicacao from v, h
  where not exists (select 1 from questao q
    where q.habilidade_id = h.id and q.enunciado = v.enunciado and q.alt_a = v.a and q.professor_id is null)
  returning id
)
update questao q set explicacao = v.explicacao
from v, h
where q.habilidade_id = h.id and q.enunciado = v.enunciado and q.alt_a = v.a
  and q.professor_id is null and q.explicacao is null;

-- História · 9º ano · Guerras Mundiais
with v(enunciado, a, b, c, d, correta, explicacao) as (values
  ('A Primeira Guerra Mundial aconteceu entre:', '1939 e 1945', '1914 e 1918', '1789 e 1799', '1500 e 1530', 'B', 'A Primeira Guerra Mundial durou de 1914 a 1918. A Segunda foi de 1939 a 1945.'),
  ('A Segunda Guerra Mundial terminou em:', '1918', '1964', '1989', '1945', 'D', 'A guerra terminou em 1945, com a derrota da Alemanha e do Japão.'),
  ('O ditador que comandou a Alemanha nazista na Segunda Guerra foi:', 'Winston Churchill', 'Adolf Hitler', 'Franklin Roosevelt', 'Getúlio Vargas', 'B', 'Hitler comandou o regime nazista, responsável pelo Holocausto. Churchill (Reino Unido) e Roosevelt (EUA) lutaram contra ele.'),
  ('Depois da Segunda Guerra, em 1945, foi criada a:', 'ONU (Organização das Nações Unidas)', 'OPEP', 'FIFA', 'Mercosul', 'A', 'A ONU foi criada em 1945 para tentar manter a paz entre os países.'),
  ('A disputa entre Estados Unidos e União Soviética depois da Segunda Guerra ficou conhecida como:', 'Guerra dos Cem Anos', 'Guerra do Paraguai', 'Guerra Fria', 'Revolução Francesa', 'C', 'Foi chamada de "fria" porque as duas potências não lutaram diretamente entre si.')
),
h as (select id from habilidade where disciplina = 'História' and serie = '9º ano' and nome = 'Guerras Mundiais' and professor_id is null),
novas as (
  insert into questao (habilidade_id, enunciado, alt_a, alt_b, alt_c, alt_d, correta, explicacao)
  select h.id, v.enunciado, v.a, v.b, v.c, v.d, v.correta, v.explicacao from v, h
  where not exists (select 1 from questao q
    where q.habilidade_id = h.id and q.enunciado = v.enunciado and q.alt_a = v.a and q.professor_id is null)
  returning id
)
update questao q set explicacao = v.explicacao
from v, h
where q.habilidade_id = h.id and q.enunciado = v.enunciado and q.alt_a = v.a
  and q.professor_id is null and q.explicacao is null;

-- Geografia · 6º ano · Orientação e mapas
with v(enunciado, a, b, c, d, correta, explicacao) as (values
  ('O Sol nasce, aproximadamente, no lado:', 'Oeste', 'Leste', 'Norte', 'Sul', 'B', 'O Sol nasce no Leste (nascente) e se põe no Oeste (poente).'),
  ('Quais são os pontos cardeais?', 'Norte, Sul, Leste e Oeste', 'Nordeste, Sudeste, Noroeste e Sudoeste', 'Direita, esquerda, frente e trás', 'Alto, baixo, perto e longe', 'A', 'Nordeste, Sudeste, Noroeste e Sudoeste são os pontos colaterais, que ficam entre os cardeais.'),
  ('A escala de um mapa serve para:', 'Mostrar a temperatura', 'Indicar o nome do autor', 'Medir o tempo', 'Mostrar quantas vezes o lugar real foi reduzido', 'D', 'Na escala 1:100.000, por exemplo, 1 cm no mapa vale 100.000 cm (1 km) no terreno.'),
  ('A linha imaginária que divide a Terra nos hemisférios Norte e Sul é a:', 'Linha do Meridiano de Greenwich', 'Linha do Equador', 'Linha do Trópico de Capricórnio', 'Linha da costa', 'B', 'O Equador divide Norte e Sul. O Meridiano de Greenwich divide Leste e Oeste.'),
  ('A parte do mapa que explica o que significam os símbolos e as cores é a:', 'Escala', 'Rosa dos ventos', 'Data', 'Legenda', 'D', 'A legenda traduz os símbolos do mapa: rios, estradas, cidades, cores...')
),
h as (select id from habilidade where disciplina = 'Geografia' and serie = '6º ano' and nome = 'Orientação e mapas' and professor_id is null),
novas as (
  insert into questao (habilidade_id, enunciado, alt_a, alt_b, alt_c, alt_d, correta, explicacao)
  select h.id, v.enunciado, v.a, v.b, v.c, v.d, v.correta, v.explicacao from v, h
  where not exists (select 1 from questao q
    where q.habilidade_id = h.id and q.enunciado = v.enunciado and q.alt_a = v.a and q.professor_id is null)
  returning id
)
update questao q set explicacao = v.explicacao
from v, h
where q.habilidade_id = h.id and q.enunciado = v.enunciado and q.alt_a = v.a
  and q.professor_id is null and q.explicacao is null;

-- Geografia · 6º ano · Tempo e clima
with v(enunciado, a, b, c, d, correta, explicacao) as (values
  ('"Hoje está chovendo e frio" descreve:', 'O clima', 'O tempo atmosférico', 'O relevo', 'A vegetação', 'B', 'Tempo é a condição do momento. Clima é o padrão observado ao longo de muitos anos.'),
  ('O instrumento que mede a quantidade de chuva é o:', 'Pluviômetro', 'Termômetro', 'Barômetro', 'Anemômetro', 'A', 'O termômetro mede a temperatura, o barômetro mede a pressão do ar e o anemômetro mede o vento.'),
  ('Qual tipo de clima predomina na maior parte do Brasil?', 'Polar', 'Desértico frio', 'Temperado continental', 'Tropical', 'D', 'A maior parte do Brasil fica entre os trópicos, com temperaturas altas o ano todo. O Sul tem clima subtropical.'),
  ('A água que evapora, forma nuvens e cai como chuva faz parte do:', 'Movimento de translação', 'Ciclo da água', 'Vulcanismo', 'Efeito dominó', 'B', 'No ciclo da água, ela evapora, condensa nas nuvens e volta como chuva, o tempo todo.'),
  ('Em geral, quanto maior a altitude de um lugar, a temperatura:', 'Aumenta', 'Diminui', 'Não muda', 'Chega a 100 °C', 'B', 'Por isso faz frio no alto das montanhas, mesmo em regiões quentes.')
),
h as (select id from habilidade where disciplina = 'Geografia' and serie = '6º ano' and nome = 'Tempo e clima' and professor_id is null),
novas as (
  insert into questao (habilidade_id, enunciado, alt_a, alt_b, alt_c, alt_d, correta, explicacao)
  select h.id, v.enunciado, v.a, v.b, v.c, v.d, v.correta, v.explicacao from v, h
  where not exists (select 1 from questao q
    where q.habilidade_id = h.id and q.enunciado = v.enunciado and q.alt_a = v.a and q.professor_id is null)
  returning id
)
update questao q set explicacao = v.explicacao
from v, h
where q.habilidade_id = h.id and q.enunciado = v.enunciado and q.alt_a = v.a
  and q.professor_id is null and q.explicacao is null;

-- Geografia · 7º ano · Regiões e população do Brasil
with v(enunciado, a, b, c, d, correta, explicacao) as (values
  ('Em quantas regiões o IBGE divide o Brasil?', '3', '5', '7', '27', 'B', 'Norte, Nordeste, Centro-Oeste, Sudeste e Sul.'),
  ('Qual é a região mais populosa do Brasil?', 'Norte', 'Centro-Oeste', 'Sudeste', 'Sul', 'C', 'O Sudeste tem os estados mais populosos, como São Paulo, Minas Gerais e Rio de Janeiro.'),
  ('Qual é a capital do Brasil?', 'Rio de Janeiro', 'São Paulo', 'Brasília', 'Salvador', 'C', 'Brasília é a capital desde 1960. Antes, a capital foi Salvador e depois o Rio de Janeiro.'),
  ('Qual é a maior região do Brasil em área?', 'Norte', 'Sudeste', 'Sul', 'Nordeste', 'A', 'A região Norte, onde fica boa parte da Amazônia, ocupa cerca de 45% do território.'),
  ('Quantos estados tem o Brasil, sem contar o Distrito Federal?', '27', '20', '30', '26', 'D', 'São 26 estados mais o Distrito Federal: 27 unidades federativas.')
),
h as (select id from habilidade where disciplina = 'Geografia' and serie = '7º ano' and nome = 'Regiões e população do Brasil' and professor_id is null),
novas as (
  insert into questao (habilidade_id, enunciado, alt_a, alt_b, alt_c, alt_d, correta, explicacao)
  select h.id, v.enunciado, v.a, v.b, v.c, v.d, v.correta, v.explicacao from v, h
  where not exists (select 1 from questao q
    where q.habilidade_id = h.id and q.enunciado = v.enunciado and q.alt_a = v.a and q.professor_id is null)
  returning id
)
update questao q set explicacao = v.explicacao
from v, h
where q.habilidade_id = h.id and q.enunciado = v.enunciado and q.alt_a = v.a
  and q.professor_id is null and q.explicacao is null;

-- Geografia · 7º ano · Biomas brasileiros
with v(enunciado, a, b, c, d, correta, explicacao) as (values
  ('Qual é o maior bioma do Brasil?', 'Pampa', 'Pantanal', 'Amazônia', 'Caatinga', 'C', 'A Amazônia ocupa quase metade do território brasileiro.'),
  ('O bioma do sertão nordestino, com plantas adaptadas à seca, é a:', 'Caatinga', 'Mata Atlântica', 'Pampa', 'Amazônia', 'A', 'Na Caatinga chove pouco; plantas como o mandacaru guardam água.'),
  ('Qual bioma, que acompanha o litoral, é o que mais perdeu sua vegetação original?', 'Mata Atlântica', 'Amazônia', 'Pantanal', 'Cerrado', 'A', 'Restam pouco mais de 10% da Mata Atlântica original, porque as maiores cidades cresceram nessa área.'),
  ('A maior planície alagável do mundo, em MT e MS, é o:', 'Pampa', 'Cerrado', 'Sertão', 'Pantanal', 'D', 'No Pantanal, as cheias dos rios cobrem grandes áreas durante parte do ano.'),
  ('O bioma de savana do Centro-Oeste, com árvores de troncos tortos, é o:', 'Cerrado', 'Pampa', 'Mangue', 'Caatinga', 'A', 'O Cerrado tem árvores baixas e tortas e é chamado de "berço das águas", pois nele nascem rios importantes.')
),
h as (select id from habilidade where disciplina = 'Geografia' and serie = '7º ano' and nome = 'Biomas brasileiros' and professor_id is null),
novas as (
  insert into questao (habilidade_id, enunciado, alt_a, alt_b, alt_c, alt_d, correta, explicacao)
  select h.id, v.enunciado, v.a, v.b, v.c, v.d, v.correta, v.explicacao from v, h
  where not exists (select 1 from questao q
    where q.habilidade_id = h.id and q.enunciado = v.enunciado and q.alt_a = v.a and q.professor_id is null)
  returning id
)
update questao q set explicacao = v.explicacao
from v, h
where q.habilidade_id = h.id and q.enunciado = v.enunciado and q.alt_a = v.a
  and q.professor_id is null and q.explicacao is null;

-- Geografia · 8º ano · Continente americano
with v(enunciado, a, b, c, d, correta, explicacao) as (values
  ('Qual é o maior país da América do Sul?', 'Argentina', 'Brasil', 'Peru', 'Chile', 'B', 'O Brasil ocupa quase metade da América do Sul.'),
  ('A cordilheira que atravessa o oeste da América do Sul é a dos:', 'Alpes', 'Himalaias', 'Urais', 'Andes', 'D', 'Os Andes vão da Venezuela até o sul do Chile e da Argentina. Os Alpes ficam na Europa.'),
  ('Além do Brasil, a maioria dos países da América do Sul tem como língua oficial o:', 'Inglês', 'Francês', 'Alemão', 'Espanhol', 'D', 'Por causa da colonização espanhola, a maioria dos vizinhos do Brasil fala espanhol.'),
  ('O Canal do Panamá liga os oceanos:', 'Atlântico e Pacífico', 'Índico e Pacífico', 'Atlântico e Índico', 'Ártico e Atlântico', 'A', 'O canal encurta a viagem dos navios, que não precisam contornar a América do Sul.'),
  ('Qual é o maior país da América em área?', 'Estados Unidos', 'Canadá', 'Brasil', 'México', 'B', 'O Canadá é o maior, seguido dos Estados Unidos e do Brasil.')
),
h as (select id from habilidade where disciplina = 'Geografia' and serie = '8º ano' and nome = 'Continente americano' and professor_id is null),
novas as (
  insert into questao (habilidade_id, enunciado, alt_a, alt_b, alt_c, alt_d, correta, explicacao)
  select h.id, v.enunciado, v.a, v.b, v.c, v.d, v.correta, v.explicacao from v, h
  where not exists (select 1 from questao q
    where q.habilidade_id = h.id and q.enunciado = v.enunciado and q.alt_a = v.a and q.professor_id is null)
  returning id
)
update questao q set explicacao = v.explicacao
from v, h
where q.habilidade_id = h.id and q.enunciado = v.enunciado and q.alt_a = v.a
  and q.professor_id is null and q.explicacao is null;

-- Geografia · 8º ano · População e migrações
with v(enunciado, a, b, c, d, correta, explicacao) as (values
  ('Migração é:', 'A mudança de pessoas de um lugar para outro', 'O nascimento de pessoas', 'Um tipo de clima', 'A produção de alimentos', 'A', 'Pessoas migram em busca de trabalho, segurança ou estudo, por exemplo.'),
  ('O êxodo rural é a saída de pessoas:', 'Da cidade para o campo', 'De um continente para outro', 'Do campo para a cidade', 'Do litoral para as ilhas', 'C', 'No Brasil, o êxodo rural foi muito forte entre 1950 e 1980.'),
  ('Qual é o país mais populoso do mundo atualmente?', 'Índia', 'China', 'Estados Unidos', 'Brasil', 'A', 'Desde 2023 a Índia tem mais habitantes que a China. Os dois passam de 1,4 bilhão de pessoas.'),
  ('A densidade demográfica indica:', 'O tamanho do país', 'A idade média das pessoas', 'Quantos habitantes há por km²', 'A altitude', 'C', 'Densidade demográfica = população dividida pela área.'),
  ('No Brasil, a maior parte da população vive:', 'No campo (área rural)', 'Em ilhas', 'Nas cidades (área urbana)', 'Na floresta amazônica', 'C', 'Mais de 80% dos brasileiros vivem em áreas urbanas.')
),
h as (select id from habilidade where disciplina = 'Geografia' and serie = '8º ano' and nome = 'População e migrações' and professor_id is null),
novas as (
  insert into questao (habilidade_id, enunciado, alt_a, alt_b, alt_c, alt_d, correta, explicacao)
  select h.id, v.enunciado, v.a, v.b, v.c, v.d, v.correta, v.explicacao from v, h
  where not exists (select 1 from questao q
    where q.habilidade_id = h.id and q.enunciado = v.enunciado and q.alt_a = v.a and q.professor_id is null)
  returning id
)
update questao q set explicacao = v.explicacao
from v, h
where q.habilidade_id = h.id and q.enunciado = v.enunciado and q.alt_a = v.a
  and q.professor_id is null and q.explicacao is null;

-- Geografia · 9º ano · Globalização e economia
with v(enunciado, a, b, c, d, correta, explicacao) as (values
  ('Globalização é:', 'O fim de todas as fronteiras', 'A maior ligação entre os países pelo comércio, pela tecnologia e pela comunicação', 'A criação de um único idioma no mundo', 'O isolamento dos países', 'B', 'Com a globalização, produtos, informações e pessoas circulam mais rápido pelo mundo.'),
  ('Uma empresa que tem filiais em vários países é chamada de:', 'Multinacional (transnacional)', 'Cooperativa local', 'Microempresa', 'Feira livre', 'A', 'Multinacionais têm sede num país e fábricas ou lojas em vários outros.'),
  ('O Mercosul é um bloco econômico formado por países da:', 'Europa', 'América do Sul', 'Ásia', 'África', 'B', 'Brasil, Argentina, Paraguai e Uruguai fundaram o Mercosul em 1991.'),
  ('Exportar significa:', 'Vender produtos para outros países', 'Comprar produtos de outros países', 'Produzir só para consumo próprio', 'Fechar fábricas', 'A', 'Exportar é vender para fora. Importar é comprar de fora.'),
  ('Qual destes é um dos principais produtos de exportação do Brasil?', 'Trigo', 'Azeite de oliva', 'Soja', 'Salmão', 'C', 'O Brasil exporta muita soja, minério de ferro, petróleo, carne e café. Trigo, azeite e salmão o Brasil mais compra do que vende.')
),
h as (select id from habilidade where disciplina = 'Geografia' and serie = '9º ano' and nome = 'Globalização e economia' and professor_id is null),
novas as (
  insert into questao (habilidade_id, enunciado, alt_a, alt_b, alt_c, alt_d, correta, explicacao)
  select h.id, v.enunciado, v.a, v.b, v.c, v.d, v.correta, v.explicacao from v, h
  where not exists (select 1 from questao q
    where q.habilidade_id = h.id and q.enunciado = v.enunciado and q.alt_a = v.a and q.professor_id is null)
  returning id
)
update questao q set explicacao = v.explicacao
from v, h
where q.habilidade_id = h.id and q.enunciado = v.enunciado and q.alt_a = v.a
  and q.professor_id is null and q.explicacao is null;

-- Geografia · 9º ano · Meio ambiente e sustentabilidade
with v(enunciado, a, b, c, d, correta, explicacao) as (values
  ('O aumento da temperatura média do planeta, causado pelo excesso de gases como o gás carbônico, é o:', 'Aquecimento global', 'Inverno', 'Ciclo da água', 'Movimento de rotação', 'A', 'Queimar combustíveis fósseis e desmatar aumentam os gases que prendem o calor na atmosfera.'),
  ('Qual atitude é sustentável?', 'Deixar luzes acesas sem necessidade', 'Reciclar e reduzir o desperdício', 'Jogar lixo no rio', 'Desmatar nascentes', 'B', 'Sustentável é usar os recursos sem esgotá-los, pensando nas próximas gerações.'),
  ('Desmatamento é:', 'O plantio de árvores', 'A retirada da vegetação nativa', 'A limpeza de praias', 'A criação de parques', 'B', 'O desmatamento ameaça animais e plantas, piora o clima e pode secar nascentes.'),
  ('A coleta seletiva separa o lixo para:', 'Misturar tudo', 'Queimar mais rápido', 'Aumentar o lixo', 'Facilitar a reciclagem', 'D', 'Separando papel, plástico, vidro e metal, esses materiais podem virar produtos novos.'),
  ('Qual destas fontes de energia emite menos gases de efeito estufa?', 'Carvão mineral', 'Óleo diesel', 'Gasolina', 'Eólica (vento)', 'D', 'A energia eólica usa a força do vento e quase não emite gases. Carvão, diesel e gasolina são combustíveis fósseis.')
),
h as (select id from habilidade where disciplina = 'Geografia' and serie = '9º ano' and nome = 'Meio ambiente e sustentabilidade' and professor_id is null),
novas as (
  insert into questao (habilidade_id, enunciado, alt_a, alt_b, alt_c, alt_d, correta, explicacao)
  select h.id, v.enunciado, v.a, v.b, v.c, v.d, v.correta, v.explicacao from v, h
  where not exists (select 1 from questao q
    where q.habilidade_id = h.id and q.enunciado = v.enunciado and q.alt_a = v.a and q.professor_id is null)
  returning id
)
update questao q set explicacao = v.explicacao
from v, h
where q.habilidade_id = h.id and q.enunciado = v.enunciado and q.alt_a = v.a
  and q.professor_id is null and q.explicacao is null;

-- Língua Inglesa · 6º ano · Greetings and numbers
with v(enunciado, a, b, c, d, correta, explicacao) as (values
  ('Como se diz "Bom dia" em inglês?', 'Good night', 'Good morning', 'Goodbye', 'Good afternoon', 'B', 'Good afternoon = boa tarde; good night = boa noite (ao se despedir); goodbye = tchau.'),
  ('"What''s your name?" significa:', 'Qual é o seu nome?', 'Quantos anos você tem?', 'Onde você mora?', 'Como você está?', 'A', 'Name = nome. "How old are you?" pergunta a idade.'),
  ('Qual número é "twelve"?', '20', '12', '2', '11', 'B', 'Twelve = 12. Eleven = 11, twenty = 20 e two = 2.'),
  ('Para responder "How are you?", podemos dizer:', 'I''m ten years old.', 'My name is Ana.', 'I live in Brazil.', 'I''m fine, thank you.', 'D', '"How are you?" pergunta como você está. "I''m fine" = estou bem.'),
  ('"Fifteen" é o número:', '50', '5', '15', '16', 'C', 'Fifteen = 15 e fifty = 50. O final -teen aparece nos números de 13 a 19.')
),
h as (select id from habilidade where disciplina = 'Língua Inglesa' and serie = '6º ano' and nome = 'Greetings and numbers' and professor_id is null),
novas as (
  insert into questao (habilidade_id, enunciado, alt_a, alt_b, alt_c, alt_d, correta, explicacao)
  select h.id, v.enunciado, v.a, v.b, v.c, v.d, v.correta, v.explicacao from v, h
  where not exists (select 1 from questao q
    where q.habilidade_id = h.id and q.enunciado = v.enunciado and q.alt_a = v.a and q.professor_id is null)
  returning id
)
update questao q set explicacao = v.explicacao
from v, h
where q.habilidade_id = h.id and q.enunciado = v.enunciado and q.alt_a = v.a
  and q.professor_id is null and q.explicacao is null;

-- Língua Inglesa · 6º ano · Colors and school objects
with v(enunciado, a, b, c, d, correta, explicacao) as (values
  ('"Blue" é a cor:', 'Azul', 'Verde', 'Vermelho', 'Amarelo', 'A', 'Blue = azul, green = verde, red = vermelho, yellow = amarelo.'),
  ('Como se diz "lápis" em inglês?', 'Pen', 'Eraser', 'Pencil', 'Ruler', 'C', 'Pen = caneta, eraser = borracha, ruler = régua.'),
  ('"Book" significa:', 'Mochila', 'Caderno', 'Livro', 'Mesa', 'C', 'Mochila = backpack, caderno = notebook, mesa = desk ou table.'),
  ('Qual palavra significa "verde"?', 'Green', 'Gray', 'Brown', 'Purple', 'A', 'Gray = cinza, brown = marrom, purple = roxo.'),
  ('"Backpack" significa:', 'Quadro', 'Cadeira', 'Estojo', 'Mochila', 'D', 'Estojo = pencil case, quadro = board, cadeira = chair.')
),
h as (select id from habilidade where disciplina = 'Língua Inglesa' and serie = '6º ano' and nome = 'Colors and school objects' and professor_id is null),
novas as (
  insert into questao (habilidade_id, enunciado, alt_a, alt_b, alt_c, alt_d, correta, explicacao)
  select h.id, v.enunciado, v.a, v.b, v.c, v.d, v.correta, v.explicacao from v, h
  where not exists (select 1 from questao q
    where q.habilidade_id = h.id and q.enunciado = v.enunciado and q.alt_a = v.a and q.professor_id is null)
  returning id
)
update questao q set explicacao = v.explicacao
from v, h
where q.habilidade_id = h.id and q.enunciado = v.enunciado and q.alt_a = v.a
  and q.professor_id is null and q.explicacao is null;

-- Língua Inglesa · 7º ano · Verb to be
with v(enunciado, a, b, c, d, correta, explicacao) as (values
  ('Complete: "She ___ my friend."', 'is', 'am', 'are', 'be', 'A', 'Com he, she e it, o verbo to be fica "is".'),
  ('Complete: "I ___ a student."', 'is', 'are', 'be', 'am', 'D', 'Com I usamos "am": I am (eu sou/estou).'),
  ('Complete: "They ___ in the classroom."', 'is', 'am', 'be', 'are', 'D', 'Com we, you e they usamos "are".'),
  ('Qual é a forma negativa de "He is happy"?', 'He isn''t happy.', 'He don''t happy.', 'He not is happy.', 'He aren''t happy.', 'A', 'No verbo to be, a negativa é feita com "not" depois do verbo: is not = isn''t.'),
  ('Como fica a pergunta de "You are tired"?', 'You tired are?', 'Are you tired?', 'Is you tired?', 'Do you are tired?', 'B', 'Com o verbo to be, a pergunta inverte a ordem: o verbo vem antes da pessoa.')
),
h as (select id from habilidade where disciplina = 'Língua Inglesa' and serie = '7º ano' and nome = 'Verb to be' and professor_id is null),
novas as (
  insert into questao (habilidade_id, enunciado, alt_a, alt_b, alt_c, alt_d, correta, explicacao)
  select h.id, v.enunciado, v.a, v.b, v.c, v.d, v.correta, v.explicacao from v, h
  where not exists (select 1 from questao q
    where q.habilidade_id = h.id and q.enunciado = v.enunciado and q.alt_a = v.a and q.professor_id is null)
  returning id
)
update questao q set explicacao = v.explicacao
from v, h
where q.habilidade_id = h.id and q.enunciado = v.enunciado and q.alt_a = v.a
  and q.professor_id is null and q.explicacao is null;

-- Língua Inglesa · 7º ano · Daily routine
with v(enunciado, a, b, c, d, correta, explicacao) as (values
  ('Complete: "She ___ to school every day."', 'go', 'going', 'goes', 'gone', 'C', 'No presente simples, com he, she e it o verbo ganha -s ou -es: go vira goes.'),
  ('"I wake up at 7 o''clock" significa:', 'Eu durmo às 7 horas.', 'Eu almoço às 7 horas.', 'Eu estudo por 7 horas.', 'Eu acordo às 7 horas.', 'D', 'Wake up = acordar. Go to bed = ir dormir.'),
  ('Complete a negativa: "He ___ like coffee."', 'doesn''t', 'don''t', 'isn''t', 'not', 'A', 'Com he, she e it a negativa do presente simples usa doesn''t (does not).'),
  ('Qual frase está correta?', 'Do you play soccer?', 'Does you play soccer?', 'Play you soccer?', 'Are you play soccer?', 'A', 'Com I, you, we e they, a pergunta no presente simples começa com "Do".'),
  ('"Brush my teeth" significa:', 'Lavar o rosto', 'Tomar banho', 'Pentear o cabelo', 'Escovar os dentes', 'D', 'Brush = escovar, teeth = dentes. Tomar banho = take a shower.')
),
h as (select id from habilidade where disciplina = 'Língua Inglesa' and serie = '7º ano' and nome = 'Daily routine' and professor_id is null),
novas as (
  insert into questao (habilidade_id, enunciado, alt_a, alt_b, alt_c, alt_d, correta, explicacao)
  select h.id, v.enunciado, v.a, v.b, v.c, v.d, v.correta, v.explicacao from v, h
  where not exists (select 1 from questao q
    where q.habilidade_id = h.id and q.enunciado = v.enunciado and q.alt_a = v.a and q.professor_id is null)
  returning id
)
update questao q set explicacao = v.explicacao
from v, h
where q.habilidade_id = h.id and q.enunciado = v.enunciado and q.alt_a = v.a
  and q.professor_id is null and q.explicacao is null;

-- Língua Inglesa · 8º ano · Simple past
with v(enunciado, a, b, c, d, correta, explicacao) as (values
  ('Qual é o passado de "play"?', 'played', 'plaied', 'plays', 'playing', 'A', 'Verbos regulares ganham -ed no passado: play vira played.'),
  ('Qual é o passado de "go"?', 'went', 'goed', 'goes', 'going', 'A', 'Go é irregular: o passado é went.'),
  ('Complete: "Yesterday I ___ a movie."', 'watch', 'watches', 'watched', 'watching', 'C', '"Yesterday" (ontem) pede o passado: watched.'),
  ('Qual é a negativa de "She visited Paris"?', 'She didn''t visited Paris.', 'She doesn''t visited Paris.', 'She not visited Paris.', 'She didn''t visit Paris.', 'D', 'Depois de didn''t, o verbo volta para a forma básica: visit.'),
  ('Qual expressão indica passado?', 'Tomorrow', 'Last week', 'Next year', 'Right now', 'B', 'Last week = semana passada. Tomorrow e next year indicam futuro.')
),
h as (select id from habilidade where disciplina = 'Língua Inglesa' and serie = '8º ano' and nome = 'Simple past' and professor_id is null),
novas as (
  insert into questao (habilidade_id, enunciado, alt_a, alt_b, alt_c, alt_d, correta, explicacao)
  select h.id, v.enunciado, v.a, v.b, v.c, v.d, v.correta, v.explicacao from v, h
  where not exists (select 1 from questao q
    where q.habilidade_id = h.id and q.enunciado = v.enunciado and q.alt_a = v.a and q.professor_id is null)
  returning id
)
update questao q set explicacao = v.explicacao
from v, h
where q.habilidade_id = h.id and q.enunciado = v.enunciado and q.alt_a = v.a
  and q.professor_id is null and q.explicacao is null;

-- Língua Inglesa · 8º ano · Comparatives
with v(enunciado, a, b, c, d, correta, explicacao) as (values
  ('Complete: "An elephant is ___ than a dog."', 'bigger', 'big', 'biggest', 'more big', 'A', 'Adjetivos curtos ganham -er no comparativo. Em big, a última letra dobra: bigger.'),
  ('Complete com "interessante": "This book is ___ than that one."', 'interestinger', 'most interesting', 'interesting more', 'more interesting', 'D', 'Adjetivos longos usam "more" antes: more interesting.'),
  ('Qual é o comparativo de "good"?', 'gooder', 'better', 'more good', 'best', 'B', 'Good é irregular: better (melhor que) e best (o melhor).'),
  ('"Taller than" significa:', 'Mais baixo que', 'Tão alto quanto', 'Mais alto que', 'O mais alto', 'C', 'Tall = alto. Taller than = mais alto que. Shorter than = mais baixo que.'),
  ('Complete com "quente": "Summer is ___ than winter."', 'hotter', 'hoter', 'more hot', 'hottest', 'A', 'Em adjetivos curtos que terminam em consoante-vogal-consoante, a última letra dobra: hot vira hotter.')
),
h as (select id from habilidade where disciplina = 'Língua Inglesa' and serie = '8º ano' and nome = 'Comparatives' and professor_id is null),
novas as (
  insert into questao (habilidade_id, enunciado, alt_a, alt_b, alt_c, alt_d, correta, explicacao)
  select h.id, v.enunciado, v.a, v.b, v.c, v.d, v.correta, v.explicacao from v, h
  where not exists (select 1 from questao q
    where q.habilidade_id = h.id and q.enunciado = v.enunciado and q.alt_a = v.a and q.professor_id is null)
  returning id
)
update questao q set explicacao = v.explicacao
from v, h
where q.habilidade_id = h.id and q.enunciado = v.enunciado and q.alt_a = v.a
  and q.professor_id is null and q.explicacao is null;

-- Língua Inglesa · 9º ano · Future
with v(enunciado, a, b, c, d, correta, explicacao) as (values
  ('Complete: "I ___ travel tomorrow."', 'did', 'was', 'will', 'am', 'C', 'Will + verbo indica futuro: I will travel = eu vou viajar.'),
  ('"She is going to study tonight" significa:', 'Ela vai estudar hoje à noite.', 'Ela estudou ontem à noite.', 'Ela está estudando agora.', 'Ela estuda toda noite.', 'A', 'Going to + verbo indica um plano para o futuro.'),
  ('Qual é a negativa de "They will come"?', 'They willn''t come.', 'They don''t will come.', 'They won''t come.', 'They will no come.', 'C', 'Won''t é a forma curta de will not.'),
  ('Qual palavra indica futuro?', 'Yesterday', 'Ago', 'Tomorrow', 'Last', 'C', 'Tomorrow = amanhã. Yesterday = ontem.'),
  ('Complete: "Look at those dark clouds! It ___ rain."', 'went to', 'was', 'rained', 'is going to', 'D', 'Usamos going to quando vemos sinais de que algo vai acontecer, como as nuvens escuras.')
),
h as (select id from habilidade where disciplina = 'Língua Inglesa' and serie = '9º ano' and nome = 'Future' and professor_id is null),
novas as (
  insert into questao (habilidade_id, enunciado, alt_a, alt_b, alt_c, alt_d, correta, explicacao)
  select h.id, v.enunciado, v.a, v.b, v.c, v.d, v.correta, v.explicacao from v, h
  where not exists (select 1 from questao q
    where q.habilidade_id = h.id and q.enunciado = v.enunciado and q.alt_a = v.a and q.professor_id is null)
  returning id
)
update questao q set explicacao = v.explicacao
from v, h
where q.habilidade_id = h.id and q.enunciado = v.enunciado and q.alt_a = v.a
  and q.professor_id is null and q.explicacao is null;

-- Língua Inglesa · 9º ano · Modal verbs
with v(enunciado, a, b, c, d, correta, explicacao) as (values
  ('"I can swim" significa:', 'Eu devo nadar.', 'Eu nadei.', 'Eu sei nadar.', 'Eu nadaria.', 'C', 'Can indica capacidade (saber, conseguir) ou permissão.'),
  ('Complete com uma obrigação: "You ___ wear a seat belt."', 'might', 'could', 'must', 'would', 'C', 'Must indica obrigação ou regra: você deve usar o cinto de segurança.'),
  ('"You should sleep early" é:', 'Uma proibição', 'Um conselho', 'Uma pergunta', 'Um elogio', 'B', 'Should é usado para dar conselhos: você deveria dormir cedo.'),
  ('Complete o pedido de permissão: "___ I open the window?"', 'Must', 'Can', 'Does', 'Am', 'B', 'Can I...? = Posso...? É o jeito comum de pedir permissão.'),
  ('"You mustn''t run here" significa:', 'Você precisa correr aqui.', 'Você corre aqui.', 'Você correu aqui.', 'Você não pode correr aqui (é proibido).', 'D', 'Mustn''t (must not) indica proibição.')
),
h as (select id from habilidade where disciplina = 'Língua Inglesa' and serie = '9º ano' and nome = 'Modal verbs' and professor_id is null),
novas as (
  insert into questao (habilidade_id, enunciado, alt_a, alt_b, alt_c, alt_d, correta, explicacao)
  select h.id, v.enunciado, v.a, v.b, v.c, v.d, v.correta, v.explicacao from v, h
  where not exists (select 1 from questao q
    where q.habilidade_id = h.id and q.enunciado = v.enunciado and q.alt_a = v.a and q.professor_id is null)
  returning id
)
update questao q set explicacao = v.explicacao
from v, h
where q.habilidade_id = h.id and q.enunciado = v.enunciado and q.alt_a = v.a
  and q.professor_id is null and q.explicacao is null;
