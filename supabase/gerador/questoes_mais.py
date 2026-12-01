# Mais matérias no banco padrão: Ciências, História, Geografia e Língua Inglesa (6º ao 9º ano).
# Mesmo formato de questoes.py: (enunciado, [alternativas], índice da certa, explicação).
# Aqui a alternativa certa é sempre escrita PRIMEIRO, para facilitar a revisão; a função
# posicionar() muda a posição dela (A, B, C ou D) de forma fixa, para não ficar tudo na letra A.
# (No jogo as alternativas são embaralhadas de qualquer jeito.)

def posicionar(questoes):
    saida = []
    for enunciado, alts, certa, explicacao in questoes:
        assert certa == 0 and len(alts) == 4, enunciado
        k = sum(ord(c) for c in enunciado) % 4  # posição da certa: sempre a mesma para o mesmo enunciado
        nova = alts[1:]
        nova.insert(k, alts[0])
        saida.append((enunciado, nova, k, explicacao))
    return saida

CIE = "Ciências"
HIS = "História"
GEO = "Geografia"
ING = "Língua Inglesa"

MAIS = {
(CIE, "6º ano"): {
 "Células": [
  ("Qual é a menor unidade viva que forma os seres vivos?", ["Célula", "Órgão", "Tecido", "Sistema"], 0, "A célula é a menor unidade viva. Células formam tecidos, tecidos formam órgãos e órgãos formam sistemas."),
  ("Qual estrutura comanda a célula e guarda o material genético (DNA)?", ["Núcleo", "Membrana", "Citoplasma", "Parede celular"], 0, "O núcleo guarda o DNA e controla o funcionamento da célula."),
  ("Qual estrutura existe na célula vegetal, mas não na célula animal?", ["Parede celular", "Núcleo", "Membrana plasmática", "Citoplasma"], 0, "A parede celular (e também os cloroplastos) aparece nas células das plantas, não nas dos animais."),
  ("Para que servem os cloroplastos das plantas?", ["Fazer fotossíntese", "Guardar os ossos", "Digerir alimentos", "Produzir sangue"], 0, "Nos cloroplastos fica a clorofila, que capta a luz do Sol para a fotossíntese."),
  ("Para enxergar células, que são muito pequenas, usamos o:", ["Microscópio", "Telescópio", "Periscópio", "Estetoscópio"], 0, "O microscópio aumenta muito a imagem. O telescópio serve para ver objetos distantes, como as estrelas."),
 ],
 "A Terra e suas camadas": [
  ("Qual é a camada sólida mais externa da Terra, onde ficam os continentes?", ["Crosta", "Manto", "Núcleo", "Magma"], 0, "A crosta é a camada sólida mais fina e externa: nela estão os continentes e o fundo dos oceanos."),
  ("A camada que fica entre a crosta e o núcleo da Terra é o:", ["Manto", "Litoral", "Relevo", "Horizonte"], 0, "O manto fica abaixo da crosta e tem rochas muito quentes; parte delas está derretida (magma)."),
  ("A camada de gases que envolve a Terra se chama:", ["Atmosfera", "Hidrosfera", "Litosfera", "Biosfera"], 0, "Atmosfera é a camada de gases. Hidrosfera é a água, litosfera são as rochas e biosfera são os seres vivos."),
  ("A lava que sai dos vulcões vem:", ["Do magma do interior da Terra", "Do fundo dos rios", "Do gelo dos polos", "Das nuvens"], 0, "O magma é rocha derretida do interior da Terra. Quando sai pelo vulcão, passa a se chamar lava."),
  ("Qual gás do ar nós usamos na respiração?", ["Oxigênio", "Gás carbônico", "Hélio", "Nitrogênio"], 0, "Respiramos oxigênio e soltamos gás carbônico. O nitrogênio é o gás mais abundante do ar, mas não é usado na nossa respiração."),
 ],
},
(CIE, "7º ano"): {
 "Saúde e vacinas": [
  ("As vacinas protegem o corpo porque:", ["Ensinam o sistema de defesa a reconhecer o micróbio", "Matam todas as bactérias do corpo", "Substituem a alimentação", "Curam qualquer doença na hora"], 0, "A vacina apresenta ao corpo o micróbio enfraquecido ou uma parte dele. Assim o corpo aprende a se defender antes de pegar a doença."),
  ("Qual destas doenças é causada por um vírus?", ["Gripe", "Tuberculose", "Tétano", "Cárie"], 0, "A gripe é causada pelo vírus influenza. Tuberculose, tétano e cárie são causados por bactérias."),
  ("Os antibióticos servem para combater:", ["Bactérias", "Vírus", "Qualquer dor", "Resfriados comuns"], 0, "Antibióticos agem contra bactérias. Eles não funcionam contra vírus, como os da gripe e do resfriado."),
  ("O mosquito Aedes aegypti transmite:", ["Dengue", "Catapora", "Sarampo", "Gripe"], 0, "O Aedes aegypti transmite dengue, zika e chikungunya. Evitar água parada ajuda a combatê-lo."),
  ("Qual atitude ajuda a evitar doenças?", ["Lavar as mãos com água e sabão", "Dividir a escova de dentes", "Deixar água parada em vasos", "Comer frutas sem lavar"], 0, "Lavar as mãos remove micróbios e é uma das formas mais simples de evitar doenças."),
 ],
 "Calor e temperatura": [
  ("O termômetro serve para medir:", ["A temperatura", "O peso", "A distância", "O tempo"], 0, "O termômetro mede a temperatura, que indica quão quente ou frio algo está."),
  ("Qual material é um bom condutor de calor?", ["Metal", "Madeira", "Isopor", "Lã"], 0, "Metais conduzem bem o calor: por isso a panela esquenta rápido. Madeira, isopor e lã são isolantes."),
  ("Por que muitas panelas têm cabo de plástico ou de madeira?", ["Porque são isolantes térmicos e não queimam a mão", "Porque esquentam mais rápido", "Porque são mais pesados", "Porque conduzem eletricidade"], 0, "Plástico e madeira conduzem mal o calor (são isolantes), então o cabo continua frio."),
  ("O calor do Sol chega até a Terra por:", ["Radiação", "Condução", "Convecção", "Atrito"], 0, "Entre o Sol e a Terra há o vácuo do espaço. O calor chega por radiação, que não precisa de matéria para se propagar."),
  ("Ao nível do mar, a água ferve a:", ["100 °C", "0 °C", "37 °C", "200 °C"], 0, "Ao nível do mar a água ferve a 100 °C e congela a 0 °C. 37 °C é a temperatura normal do corpo."),
 ],
},
(CIE, "8º ano"): {
 "Energia e eletricidade": [
  ("Qual é a principal fonte de energia elétrica do Brasil?", ["Usinas hidrelétricas", "Usinas nucleares", "Carvão mineral", "Óleo diesel"], 0, "As hidrelétricas, que usam a força da água dos rios, produzem a maior parte da eletricidade do Brasil."),
  ("Qual destas fontes de energia é renovável?", ["Solar", "Petróleo", "Carvão mineral", "Gás natural"], 0, "A energia solar não se esgota. Petróleo, carvão e gás natural levam milhões de anos para se formar."),
  ("Um material que deixa a corrente elétrica passar com facilidade é um:", ["Condutor", "Isolante", "Ímã", "Espelho"], 0, "Metais como o cobre são condutores. Borracha, plástico e vidro são isolantes."),
  ("Por que os fios elétricos são cobertos de plástico?", ["Porque o plástico é isolante e evita choques", "Para conduzir mais energia", "Para esquentar os fios", "Só para ficarem coloridos"], 0, "O plástico não deixa a corrente passar para quem encosta no fio, evitando choques."),
  ("Na conta de luz, o consumo de energia é medido em:", ["Quilowatt-hora (kWh)", "Litros", "Quilogramas", "Metros"], 0, "O kWh mede a energia usada: um aparelho de 1.000 watts ligado por 1 hora gasta 1 kWh."),
 ],
 "Sol, Terra e Lua": [
  ("O movimento de rotação da Terra causa:", ["Os dias e as noites", "As estações do ano", "As fases da Lua", "Os terremotos"], 0, "Na rotação a Terra gira em torno de si mesma em cerca de 24 horas: o lado virado para o Sol tem dia, o outro tem noite."),
  ("Quanto tempo a Terra leva para dar uma volta completa ao redor do Sol?", ["Cerca de 365 dias", "Cerca de 1 dia", "Cerca de 1 mês", "Cerca de 10 anos"], 0, "Esse movimento é a translação e dura cerca de 365 dias e 6 horas. Por isso existem os anos bissextos."),
  ("As estações do ano acontecem principalmente por causa:", ["Da inclinação do eixo da Terra", "Da Terra ficar muito mais perto ou longe do Sol", "Das nuvens", "Da rotação da Lua"], 0, "Com o eixo inclinado, cada hemisfério recebe mais ou menos luz do Sol ao longo do ano. Não é por causa da distância: a órbita da Terra é quase um círculo."),
  ("A Lua brilha no céu porque:", ["Reflete a luz do Sol", "Tem luz própria", "É feita de fogo", "Tem lâmpadas naturais"], 0, "A Lua não tem luz própria: ela reflete a luz do Sol."),
  ("Quando a Lua aparece totalmente iluminada, a fase é a:", ["Lua cheia", "Lua nova", "Quarto crescente", "Quarto minguante"], 0, "Na Lua cheia vemos toda a face iluminada. Na Lua nova, a face voltada para nós fica escura."),
 ],
},
(CIE, "9º ano"): {
 "Átomos e matéria": [
  ("Toda a matéria é formada por partículas muito pequenas chamadas:", ["Átomos", "Células", "Pixels", "Grãos de areia"], 0, "Átomos formam toda a matéria: o ar, a água, as rochas e os seres vivos."),
  ("A partícula do átomo que tem carga elétrica negativa é o:", ["Elétron", "Próton", "Nêutron", "Núcleo"], 0, "O elétron é negativo e fica na eletrosfera. O próton é positivo e o nêutron não tem carga."),
  ("A fórmula H₂O representa:", ["A água", "O sal de cozinha", "O gás oxigênio", "O açúcar"], 0, "H₂O: dois átomos de hidrogênio e um de oxigênio formam uma molécula de água."),
  ("A passagem da água do estado líquido para o gasoso se chama:", ["Vaporização", "Fusão", "Solidificação", "Condensação"], 0, "Vaporização: líquido para gás. Fusão: sólido para líquido. Condensação: gás para líquido."),
  ("Na tabela periódica, os elementos são organizados pelo:", ["Número atômico (quantidade de prótons)", "Tamanho do nome", "Ano em que foram descobertos", "Preço"], 0, "Cada elemento tem um número atômico, que é a quantidade de prótons no núcleo; a tabela segue essa ordem."),
 ],
 "Genética e evolução": [
  ("As características passadas dos pais para os filhos estão guardadas no:", ["DNA", "Suor", "Estômago", "Cabelo cortado"], 0, "O DNA, dentro do núcleo das células, guarda as informações hereditárias, organizadas em genes."),
  ("Um trecho do DNA que guarda a informação de uma característica se chama:", ["Gene", "Órgão", "Tecido", "Vírus"], 0, "Genes são pedaços do DNA. Eles ficam nos cromossomos."),
  ("Quantos cromossomos há na maioria das células do corpo humano?", ["46", "23", "12", "100"], 0, "São 46 cromossomos, em 23 pares. Óvulos e espermatozoides têm só 23."),
  ("Quem é conhecido como o pai da Genética por estudar ervilhas?", ["Gregor Mendel", "Charles Darwin", "Isaac Newton", "Albert Einstein"], 0, "Mendel cruzou ervilhas e descobriu como as características passam de uma geração para outra."),
  ("A teoria da evolução por seleção natural foi proposta por:", ["Charles Darwin", "Galileu Galilei", "Gregor Mendel", "Louis Pasteur"], 0, "Darwin (e também Alfred Wallace) explicou que os seres mais adaptados ao ambiente deixam mais descendentes."),
 ],
},

(HIS, "6º ano"): {
 "Pré-história": [
  ("O período anterior à invenção da escrita é chamado de:", ["Pré-história", "Idade Média", "Idade Moderna", "Renascimento"], 0, "Pré-história é o período antes da escrita, que surgiu há cerca de 5 mil anos."),
  ("Pinturas feitas pelos primeiros humanos nas paredes das cavernas são chamadas de:", ["Pinturas rupestres", "Mosaicos", "Afrescos renascentistas", "Grafites modernos"], 0, "No Brasil, o Parque Nacional da Serra da Capivara (PI) tem milhares de pinturas rupestres."),
  ("Uma grande mudança do período Neolítico foi:", ["O início da agricultura e da criação de animais", "A invenção da internet", "A construção de fábricas", "As Grandes Navegações"], 0, "Ao plantar e criar animais, muitos grupos deixaram de se mudar o tempo todo e formaram aldeias."),
  ("Grupos humanos que se mudavam de lugar em busca de alimento eram:", ["Nômades", "Sedentários", "Industriais", "Feudais"], 0, "Nômades mudam de lugar. Quando começaram a plantar, muitos grupos se fixaram e se tornaram sedentários."),
  ("Os historiadores estudam o passado principalmente por meio de:", ["Fontes históricas, como objetos, documentos e construções", "Adivinhações", "Filmes de ficção", "Previsões do tempo"], 0, "Fontes históricas são vestígios do passado: ferramentas, cartas, fotos, construções, relatos..."),
 ],
 "Egito, Grécia e Roma": [
  ("Qual rio foi essencial para a vida no Egito Antigo?", ["Nilo", "Amazonas", "Tâmisa", "Mississippi"], 0, "As cheias do Nilo deixavam a terra fértil e permitiam plantar no meio do deserto."),
  ("No Egito Antigo, o governante era chamado de:", ["Faraó", "Presidente", "Rei feudal", "Primeiro-ministro"], 0, "O faraó era visto como um deus vivo e governava todo o Egito."),
  ("A democracia surgiu na cidade grega de:", ["Atenas", "Esparta", "Roma", "Cairo"], 0, "Em Atenas os cidadãos votavam nas decisões. Mas mulheres, estrangeiros e escravizados não eram considerados cidadãos."),
  ("Os Jogos Olímpicos surgiram na:", ["Grécia Antiga", "China Antiga", "Roma medieval", "Inglaterra industrial"], 0, "Os primeiros Jogos Olímpicos aconteceram em Olímpia, na Grécia, há mais de 2.700 anos."),
  ("A língua dos romanos, que deu origem ao português, é o:", ["Latim", "Grego", "Árabe", "Inglês"], 0, "Português, espanhol, francês e italiano vieram do latim; por isso são parecidos."),
 ],
},
(HIS, "7º ano"): {
 "Grandes Navegações": [
  ("Qual país iniciou as Grandes Navegações no século XV?", ["Portugal", "Alemanha", "Rússia", "Japão"], 0, "Portugal tinha saída para o oceano, técnicas de navegação e interesse no comércio com o Oriente."),
  ("Em 1500, a esquadra portuguesa que chegou ao território que hoje é o Brasil era comandada por:", ["Pedro Álvares Cabral", "Cristóvão Colombo", "Vasco da Gama", "Dom Pedro I"], 0, "A esquadra de Cabral chegou em abril de 1500 ao litoral da atual Bahia."),
  ("Cristóvão Colombo chegou à América em:", ["1492", "1500", "1822", "1888"], 0, "Colombo navegava pela Espanha e chegou à América em 1492, achando que estava nas Índias."),
  ("Um dos objetivos das navegações europeias era:", ["Encontrar novas rotas para comprar especiarias do Oriente", "Levar a internet a outros povos", "Construir fábricas", "Fugir dos dinossauros"], 0, "Pimenta, cravo e canela valiam muito na Europa, e os portugueses queriam chegar às Índias pelo mar."),
  ("Um instrumento que ajudava os navegadores a saber a direção era a:", ["Bússola", "Televisão", "Locomotiva", "Calculadora"], 0, "A bússola aponta para o Norte magnético e ajudava a orientar os navios em alto-mar."),
 ],
 "Brasil colonial": [
  ("Quem já vivia no território do Brasil antes da chegada dos portugueses?", ["Povos indígenas", "Romanos", "Vikings", "Gregos"], 0, "Milhões de indígenas, de muitos povos e línguas diferentes, já viviam aqui."),
  ("O primeiro produto explorado pelos portugueses no Brasil foi o:", ["Pau-brasil", "Café", "Petróleo", "Soja"], 0, "A madeira do pau-brasil dava uma tinta vermelha valiosa na Europa e deu nome ao país."),
  ("No período colonial, a produção de açúcar se concentrou principalmente no:", ["Nordeste", "Sul", "Centro-Oeste", "Norte"], 0, "Pernambuco e Bahia tinham muitos engenhos de açúcar, com o trabalho de africanos escravizados."),
  ("Os quilombos eram:", ["Comunidades formadas por pessoas escravizadas que fugiam", "Fazendas de café", "Igrejas portuguesas", "Navios de guerra"], 0, "O mais famoso foi o Quilombo dos Palmares, que teve Zumbi como um de seus líderes."),
  ("No século XVIII, a descoberta de ouro levou muitas pessoas para a região de:", ["Minas Gerais", "Rio Grande do Sul", "Amazonas", "Santa Catarina"], 0, "A mineração fez crescer cidades como Ouro Preto e mudou o centro da colônia para o Sudeste."),
 ],
},
(HIS, "8º ano"): {
 "Independência do Brasil": [
  ("A Independência do Brasil foi proclamada em:", ["7 de setembro de 1822", "15 de novembro de 1889", "22 de abril de 1500", "13 de maio de 1888"], 0, "Em 7 de setembro de 1822, às margens do riacho Ipiranga (SP), Dom Pedro declarou a independência."),
  ("Quem proclamou a Independência do Brasil?", ["Dom Pedro I", "Dom Pedro II", "Tiradentes", "Getúlio Vargas"], 0, "Dom Pedro, filho do rei de Portugal, proclamou a independência e se tornou o primeiro imperador do Brasil."),
  ("Em 1808, a família real portuguesa veio para o Brasil fugindo:", ["Das tropas de Napoleão", "De um terremoto", "Da Primeira Guerra Mundial", "Dos holandeses"], 0, "Napoleão invadiu Portugal, e a corte se mudou para o Rio de Janeiro."),
  ("Tiradentes foi um dos líderes da:", ["Inconfidência Mineira", "Revolução Industrial", "Proclamação da República", "Guerra Fria"], 0, "A Inconfidência Mineira (1789) queria a independência de Minas Gerais. Tiradentes foi executado em 1792."),
  ("Depois da Independência, o Brasil passou a ser:", ["Um império", "Uma república", "Uma colônia da Espanha", "Parte da França"], 0, "O Brasil foi um império, governado por Dom Pedro I e depois por Dom Pedro II, até 1889."),
 ],
 "Revoluções do século XVIII": [
  ("A Revolução Industrial começou na:", ["Inglaterra", "China", "Brasil", "Egito"], 0, "Na Inglaterra do século XVIII surgiram as primeiras fábricas com máquinas."),
  ("Uma máquina muito importante da Revolução Industrial foi a:", ["Máquina a vapor", "Impressora 3D", "Computador", "Celular"], 0, "A máquina a vapor movia fábricas, trens e navios."),
  ("O lema da Revolução Francesa era:", ["Liberdade, Igualdade e Fraternidade", "Ordem e Progresso", "Paz e Amor", "Trabalho e Lucro"], 0, "\"Ordem e Progresso\" é o lema da bandeira do Brasil, não da Revolução Francesa."),
  ("A Revolução Francesa começou em 1789 com a tomada da:", ["Bastilha", "Torre de Londres", "Muralha da China", "Casa Branca"], 0, "A Bastilha era uma prisão em Paris, símbolo do poder do rei."),
  ("A independência dos Estados Unidos foi declarada em:", ["1776", "1822", "1500", "1945"], 0, "Em 4 de julho de 1776 as treze colônias inglesas declararam sua independência."),
 ],
},
(HIS, "9º ano"): {
 "Brasil República": [
  ("A República foi proclamada no Brasil em:", ["15 de novembro de 1889", "7 de setembro de 1822", "1º de janeiro de 1900", "21 de abril de 1960"], 0, "Em 15 de novembro de 1889, o marechal Deodoro da Fonseca proclamou a República e o império acabou."),
  ("A lei que aboliu a escravidão no Brasil, em 1888, foi a:", ["Lei Áurea", "Lei do Ventre Livre", "Constituição de 1988", "Lei Seca"], 0, "A Lei Áurea foi assinada em 13 de maio de 1888. O Brasil foi o último país da América a abolir a escravidão."),
  ("Em 1943, o governo de Getúlio Vargas criou a:", ["CLT (Consolidação das Leis do Trabalho)", "Lei Áurea", "Bandeira do Brasil", "Constituição de 1988"], 0, "A CLT reuniu direitos dos trabalhadores, como férias e salário mínimo."),
  ("O Brasil foi governado por militares no período de:", ["1964 a 1985", "1822 a 1889", "1500 a 1530", "2000 a 2010"], 0, "A ditadura militar começou com o golpe de 1964 e terminou em 1985, com a volta de um presidente civil."),
  ("A Constituição atual do Brasil, chamada de \"Constituição Cidadã\", é de:", ["1988", "1824", "1891", "1964"], 0, "A Constituição de 1988 garantiu direitos como o voto direto, a saúde (SUS) e a educação para todos."),
 ],
 "Guerras Mundiais": [
  ("A Primeira Guerra Mundial aconteceu entre:", ["1914 e 1918", "1939 e 1945", "1789 e 1799", "1500 e 1530"], 0, "A Primeira Guerra Mundial durou de 1914 a 1918. A Segunda foi de 1939 a 1945."),
  ("A Segunda Guerra Mundial terminou em:", ["1945", "1918", "1964", "1989"], 0, "A guerra terminou em 1945, com a derrota da Alemanha e do Japão."),
  ("O ditador que comandou a Alemanha nazista na Segunda Guerra foi:", ["Adolf Hitler", "Winston Churchill", "Franklin Roosevelt", "Getúlio Vargas"], 0, "Hitler comandou o regime nazista, responsável pelo Holocausto. Churchill (Reino Unido) e Roosevelt (EUA) lutaram contra ele."),
  ("Depois da Segunda Guerra, em 1945, foi criada a:", ["ONU (Organização das Nações Unidas)", "OPEP", "FIFA", "Mercosul"], 0, "A ONU foi criada em 1945 para tentar manter a paz entre os países."),
  ("A disputa entre Estados Unidos e União Soviética depois da Segunda Guerra ficou conhecida como:", ["Guerra Fria", "Guerra dos Cem Anos", "Guerra do Paraguai", "Revolução Francesa"], 0, "Foi chamada de \"fria\" porque as duas potências não lutaram diretamente entre si."),
 ],
},

(GEO, "6º ano"): {
 "Orientação e mapas": [
  ("O Sol nasce, aproximadamente, no lado:", ["Leste", "Oeste", "Norte", "Sul"], 0, "O Sol nasce no Leste (nascente) e se põe no Oeste (poente)."),
  ("Quais são os pontos cardeais?", ["Norte, Sul, Leste e Oeste", "Nordeste, Sudeste, Noroeste e Sudoeste", "Direita, esquerda, frente e trás", "Alto, baixo, perto e longe"], 0, "Nordeste, Sudeste, Noroeste e Sudoeste são os pontos colaterais, que ficam entre os cardeais."),
  ("A escala de um mapa serve para:", ["Mostrar quantas vezes o lugar real foi reduzido", "Mostrar a temperatura", "Indicar o nome do autor", "Medir o tempo"], 0, "Na escala 1:100.000, por exemplo, 1 cm no mapa vale 100.000 cm (1 km) no terreno."),
  ("A linha imaginária que divide a Terra nos hemisférios Norte e Sul é a:", ["Linha do Equador", "Linha do Meridiano de Greenwich", "Linha do Trópico de Capricórnio", "Linha da costa"], 0, "O Equador divide Norte e Sul. O Meridiano de Greenwich divide Leste e Oeste."),
  ("A parte do mapa que explica o que significam os símbolos e as cores é a:", ["Legenda", "Escala", "Rosa dos ventos", "Data"], 0, "A legenda traduz os símbolos do mapa: rios, estradas, cidades, cores..."),
 ],
 "Tempo e clima": [
  ("\"Hoje está chovendo e frio\" descreve:", ["O tempo atmosférico", "O clima", "O relevo", "A vegetação"], 0, "Tempo é a condição do momento. Clima é o padrão observado ao longo de muitos anos."),
  ("O instrumento que mede a quantidade de chuva é o:", ["Pluviômetro", "Termômetro", "Barômetro", "Anemômetro"], 0, "O termômetro mede a temperatura, o barômetro mede a pressão do ar e o anemômetro mede o vento."),
  ("Qual tipo de clima predomina na maior parte do Brasil?", ["Tropical", "Polar", "Desértico frio", "Temperado continental"], 0, "A maior parte do Brasil fica entre os trópicos, com temperaturas altas o ano todo. O Sul tem clima subtropical."),
  ("A água que evapora, forma nuvens e cai como chuva faz parte do:", ["Ciclo da água", "Movimento de translação", "Vulcanismo", "Efeito dominó"], 0, "No ciclo da água, ela evapora, condensa nas nuvens e volta como chuva, o tempo todo."),
  ("Em geral, quanto maior a altitude de um lugar, a temperatura:", ["Diminui", "Aumenta", "Não muda", "Chega a 100 °C"], 0, "Por isso faz frio no alto das montanhas, mesmo em regiões quentes."),
 ],
},
(GEO, "7º ano"): {
 "Regiões e população do Brasil": [
  ("Em quantas regiões o IBGE divide o Brasil?", ["5", "3", "7", "27"], 0, "Norte, Nordeste, Centro-Oeste, Sudeste e Sul."),
  ("Qual é a região mais populosa do Brasil?", ["Sudeste", "Norte", "Centro-Oeste", "Sul"], 0, "O Sudeste tem os estados mais populosos, como São Paulo, Minas Gerais e Rio de Janeiro."),
  ("Qual é a capital do Brasil?", ["Brasília", "Rio de Janeiro", "São Paulo", "Salvador"], 0, "Brasília é a capital desde 1960. Antes, a capital foi Salvador e depois o Rio de Janeiro."),
  ("Qual é a maior região do Brasil em área?", ["Norte", "Sudeste", "Sul", "Nordeste"], 0, "A região Norte, onde fica boa parte da Amazônia, ocupa cerca de 45% do território."),
  ("Quantos estados tem o Brasil, sem contar o Distrito Federal?", ["26", "27", "20", "30"], 0, "São 26 estados mais o Distrito Federal: 27 unidades federativas."),
 ],
 "Biomas brasileiros": [
  ("Qual é o maior bioma do Brasil?", ["Amazônia", "Pampa", "Pantanal", "Caatinga"], 0, "A Amazônia ocupa quase metade do território brasileiro."),
  ("O bioma do sertão nordestino, com plantas adaptadas à seca, é a:", ["Caatinga", "Mata Atlântica", "Pampa", "Amazônia"], 0, "Na Caatinga chove pouco; plantas como o mandacaru guardam água."),
  ("Qual bioma, que acompanha o litoral, é o que mais perdeu sua vegetação original?", ["Mata Atlântica", "Amazônia", "Pantanal", "Cerrado"], 0, "Restam pouco mais de 10% da Mata Atlântica original, porque as maiores cidades cresceram nessa área."),
  ("A maior planície alagável do mundo, em MT e MS, é o:", ["Pantanal", "Pampa", "Cerrado", "Sertão"], 0, "No Pantanal, as cheias dos rios cobrem grandes áreas durante parte do ano."),
  ("O bioma de savana do Centro-Oeste, com árvores de troncos tortos, é o:", ["Cerrado", "Pampa", "Mangue", "Caatinga"], 0, "O Cerrado tem árvores baixas e tortas e é chamado de \"berço das águas\", pois nele nascem rios importantes."),
 ],
},
(GEO, "8º ano"): {
 "Continente americano": [
  ("Qual é o maior país da América do Sul?", ["Brasil", "Argentina", "Peru", "Chile"], 0, "O Brasil ocupa quase metade da América do Sul."),
  ("A cordilheira que atravessa o oeste da América do Sul é a dos:", ["Andes", "Alpes", "Himalaias", "Urais"], 0, "Os Andes vão da Venezuela até o sul do Chile e da Argentina. Os Alpes ficam na Europa."),
  ("Além do Brasil, a maioria dos países da América do Sul tem como língua oficial o:", ["Espanhol", "Inglês", "Francês", "Alemão"], 0, "Por causa da colonização espanhola, a maioria dos vizinhos do Brasil fala espanhol."),
  ("O Canal do Panamá liga os oceanos:", ["Atlântico e Pacífico", "Índico e Pacífico", "Atlântico e Índico", "Ártico e Atlântico"], 0, "O canal encurta a viagem dos navios, que não precisam contornar a América do Sul."),
  ("Qual é o maior país da América em área?", ["Canadá", "Estados Unidos", "Brasil", "México"], 0, "O Canadá é o maior, seguido dos Estados Unidos e do Brasil."),
 ],
 "População e migrações": [
  ("Migração é:", ["A mudança de pessoas de um lugar para outro", "O nascimento de pessoas", "Um tipo de clima", "A produção de alimentos"], 0, "Pessoas migram em busca de trabalho, segurança ou estudo, por exemplo."),
  ("O êxodo rural é a saída de pessoas:", ["Do campo para a cidade", "Da cidade para o campo", "De um continente para outro", "Do litoral para as ilhas"], 0, "No Brasil, o êxodo rural foi muito forte entre 1950 e 1980."),
  ("Qual é o país mais populoso do mundo atualmente?", ["Índia", "China", "Estados Unidos", "Brasil"], 0, "Desde 2023 a Índia tem mais habitantes que a China. Os dois passam de 1,4 bilhão de pessoas."),
  ("A densidade demográfica indica:", ["Quantos habitantes há por km²", "O tamanho do país", "A idade média das pessoas", "A altitude"], 0, "Densidade demográfica = população dividida pela área."),
  ("No Brasil, a maior parte da população vive:", ["Nas cidades (área urbana)", "No campo (área rural)", "Em ilhas", "Na floresta amazônica"], 0, "Mais de 80% dos brasileiros vivem em áreas urbanas."),
 ],
},
(GEO, "9º ano"): {
 "Globalização e economia": [
  ("Globalização é:", ["A maior ligação entre os países pelo comércio, pela tecnologia e pela comunicação", "O fim de todas as fronteiras", "A criação de um único idioma no mundo", "O isolamento dos países"], 0, "Com a globalização, produtos, informações e pessoas circulam mais rápido pelo mundo."),
  ("Uma empresa que tem filiais em vários países é chamada de:", ["Multinacional (transnacional)", "Cooperativa local", "Microempresa", "Feira livre"], 0, "Multinacionais têm sede num país e fábricas ou lojas em vários outros."),
  ("O Mercosul é um bloco econômico formado por países da:", ["América do Sul", "Europa", "Ásia", "África"], 0, "Brasil, Argentina, Paraguai e Uruguai fundaram o Mercosul em 1991."),
  ("Exportar significa:", ["Vender produtos para outros países", "Comprar produtos de outros países", "Produzir só para consumo próprio", "Fechar fábricas"], 0, "Exportar é vender para fora. Importar é comprar de fora."),
  ("Qual destes é um dos principais produtos de exportação do Brasil?", ["Soja", "Trigo", "Azeite de oliva", "Salmão"], 0, "O Brasil exporta muita soja, minério de ferro, petróleo, carne e café. Trigo, azeite e salmão o Brasil mais compra do que vende."),
 ],
 "Meio ambiente e sustentabilidade": [
  ("O aumento da temperatura média do planeta, causado pelo excesso de gases como o gás carbônico, é o:", ["Aquecimento global", "Inverno", "Ciclo da água", "Movimento de rotação"], 0, "Queimar combustíveis fósseis e desmatar aumentam os gases que prendem o calor na atmosfera."),
  ("Qual atitude é sustentável?", ["Reciclar e reduzir o desperdício", "Deixar luzes acesas sem necessidade", "Jogar lixo no rio", "Desmatar nascentes"], 0, "Sustentável é usar os recursos sem esgotá-los, pensando nas próximas gerações."),
  ("Desmatamento é:", ["A retirada da vegetação nativa", "O plantio de árvores", "A limpeza de praias", "A criação de parques"], 0, "O desmatamento ameaça animais e plantas, piora o clima e pode secar nascentes."),
  ("A coleta seletiva separa o lixo para:", ["Facilitar a reciclagem", "Misturar tudo", "Queimar mais rápido", "Aumentar o lixo"], 0, "Separando papel, plástico, vidro e metal, esses materiais podem virar produtos novos."),
  ("Qual destas fontes de energia emite menos gases de efeito estufa?", ["Eólica (vento)", "Carvão mineral", "Óleo diesel", "Gasolina"], 0, "A energia eólica usa a força do vento e quase não emite gases. Carvão, diesel e gasolina são combustíveis fósseis."),
 ],
},

(ING, "6º ano"): {
 "Greetings and numbers": [
  ("Como se diz \"Bom dia\" em inglês?", ["Good morning", "Good night", "Goodbye", "Good afternoon"], 0, "Good afternoon = boa tarde; good night = boa noite (ao se despedir); goodbye = tchau."),
  ("\"What's your name?\" significa:", ["Qual é o seu nome?", "Quantos anos você tem?", "Onde você mora?", "Como você está?"], 0, "Name = nome. \"How old are you?\" pergunta a idade."),
  ("Qual número é \"twelve\"?", ["12", "20", "2", "11"], 0, "Twelve = 12. Eleven = 11, twenty = 20 e two = 2."),
  ("Para responder \"How are you?\", podemos dizer:", ["I'm fine, thank you.", "I'm ten years old.", "My name is Ana.", "I live in Brazil."], 0, "\"How are you?\" pergunta como você está. \"I'm fine\" = estou bem."),
  ("\"Fifteen\" é o número:", ["15", "50", "5", "16"], 0, "Fifteen = 15 e fifty = 50. O final -teen aparece nos números de 13 a 19."),
 ],
 "Colors and school objects": [
  ("\"Blue\" é a cor:", ["Azul", "Verde", "Vermelho", "Amarelo"], 0, "Blue = azul, green = verde, red = vermelho, yellow = amarelo."),
  ("Como se diz \"lápis\" em inglês?", ["Pencil", "Pen", "Eraser", "Ruler"], 0, "Pen = caneta, eraser = borracha, ruler = régua."),
  ("\"Book\" significa:", ["Livro", "Mochila", "Caderno", "Mesa"], 0, "Mochila = backpack, caderno = notebook, mesa = desk ou table."),
  ("Qual palavra significa \"verde\"?", ["Green", "Gray", "Brown", "Purple"], 0, "Gray = cinza, brown = marrom, purple = roxo."),
  ("\"Backpack\" significa:", ["Mochila", "Quadro", "Cadeira", "Estojo"], 0, "Estojo = pencil case, quadro = board, cadeira = chair."),
 ],
},
(ING, "7º ano"): {
 "Verb to be": [
  ("Complete: \"She ___ my friend.\"", ["is", "am", "are", "be"], 0, "Com he, she e it, o verbo to be fica \"is\"."),
  ("Complete: \"I ___ a student.\"", ["am", "is", "are", "be"], 0, "Com I usamos \"am\": I am (eu sou/estou)."),
  ("Complete: \"They ___ in the classroom.\"", ["are", "is", "am", "be"], 0, "Com we, you e they usamos \"are\"."),
  ("Qual é a forma negativa de \"He is happy\"?", ["He isn't happy.", "He don't happy.", "He not is happy.", "He aren't happy."], 0, "No verbo to be, a negativa é feita com \"not\" depois do verbo: is not = isn't."),
  ("Como fica a pergunta de \"You are tired\"?", ["Are you tired?", "You tired are?", "Is you tired?", "Do you are tired?"], 0, "Com o verbo to be, a pergunta inverte a ordem: o verbo vem antes da pessoa."),
 ],
 "Daily routine": [
  ("Complete: \"She ___ to school every day.\"", ["goes", "go", "going", "gone"], 0, "No presente simples, com he, she e it o verbo ganha -s ou -es: go vira goes."),
  ("\"I wake up at 7 o'clock\" significa:", ["Eu acordo às 7 horas.", "Eu durmo às 7 horas.", "Eu almoço às 7 horas.", "Eu estudo por 7 horas."], 0, "Wake up = acordar. Go to bed = ir dormir."),
  ("Complete a negativa: \"He ___ like coffee.\"", ["doesn't", "don't", "isn't", "not"], 0, "Com he, she e it a negativa do presente simples usa doesn't (does not)."),
  ("Qual frase está correta?", ["Do you play soccer?", "Does you play soccer?", "Play you soccer?", "Are you play soccer?"], 0, "Com I, you, we e they, a pergunta no presente simples começa com \"Do\"."),
  ("\"Brush my teeth\" significa:", ["Escovar os dentes", "Lavar o rosto", "Tomar banho", "Pentear o cabelo"], 0, "Brush = escovar, teeth = dentes. Tomar banho = take a shower."),
 ],
},
(ING, "8º ano"): {
 "Simple past": [
  ("Qual é o passado de \"play\"?", ["played", "plaied", "plays", "playing"], 0, "Verbos regulares ganham -ed no passado: play vira played."),
  ("Qual é o passado de \"go\"?", ["went", "goed", "goes", "going"], 0, "Go é irregular: o passado é went."),
  ("Complete: \"Yesterday I ___ a movie.\"", ["watched", "watch", "watches", "watching"], 0, "\"Yesterday\" (ontem) pede o passado: watched."),
  ("Qual é a negativa de \"She visited Paris\"?", ["She didn't visit Paris.", "She didn't visited Paris.", "She doesn't visited Paris.", "She not visited Paris."], 0, "Depois de didn't, o verbo volta para a forma básica: visit."),
  ("Qual expressão indica passado?", ["Last week", "Tomorrow", "Next year", "Right now"], 0, "Last week = semana passada. Tomorrow e next year indicam futuro."),
 ],
 "Comparatives": [
  ("Complete: \"An elephant is ___ than a dog.\"", ["bigger", "big", "biggest", "more big"], 0, "Adjetivos curtos ganham -er no comparativo. Em big, a última letra dobra: bigger."),
  ("Complete com \"interessante\": \"This book is ___ than that one.\"", ["more interesting", "interestinger", "most interesting", "interesting more"], 0, "Adjetivos longos usam \"more\" antes: more interesting."),
  ("Qual é o comparativo de \"good\"?", ["better", "gooder", "more good", "best"], 0, "Good é irregular: better (melhor que) e best (o melhor)."),
  ("\"Taller than\" significa:", ["Mais alto que", "Mais baixo que", "Tão alto quanto", "O mais alto"], 0, "Tall = alto. Taller than = mais alto que. Shorter than = mais baixo que."),
  ("Complete com \"quente\": \"Summer is ___ than winter.\"", ["hotter", "hoter", "more hot", "hottest"], 0, "Em adjetivos curtos que terminam em consoante-vogal-consoante, a última letra dobra: hot vira hotter."),
 ],
},
(ING, "9º ano"): {
 "Future": [
  ("Complete: \"I ___ travel tomorrow.\"", ["will", "did", "was", "am"], 0, "Will + verbo indica futuro: I will travel = eu vou viajar."),
  ("\"She is going to study tonight\" significa:", ["Ela vai estudar hoje à noite.", "Ela estudou ontem à noite.", "Ela está estudando agora.", "Ela estuda toda noite."], 0, "Going to + verbo indica um plano para o futuro."),
  ("Qual é a negativa de \"They will come\"?", ["They won't come.", "They willn't come.", "They don't will come.", "They will no come."], 0, "Won't é a forma curta de will not."),
  ("Qual palavra indica futuro?", ["Tomorrow", "Yesterday", "Ago", "Last"], 0, "Tomorrow = amanhã. Yesterday = ontem."),
  ("Complete: \"Look at those dark clouds! It ___ rain.\"", ["is going to", "went to", "was", "rained"], 0, "Usamos going to quando vemos sinais de que algo vai acontecer, como as nuvens escuras."),
 ],
 "Modal verbs": [
  ("\"I can swim\" significa:", ["Eu sei nadar.", "Eu devo nadar.", "Eu nadei.", "Eu nadaria."], 0, "Can indica capacidade (saber, conseguir) ou permissão."),
  ("Complete com uma obrigação: \"You ___ wear a seat belt.\"", ["must", "might", "could", "would"], 0, "Must indica obrigação ou regra: você deve usar o cinto de segurança."),
  ("\"You should sleep early\" é:", ["Um conselho", "Uma proibição", "Uma pergunta", "Um elogio"], 0, "Should é usado para dar conselhos: você deveria dormir cedo."),
  ("Complete o pedido de permissão: \"___ I open the window?\"", ["Can", "Must", "Does", "Am"], 0, "Can I...? = Posso...? É o jeito comum de pedir permissão."),
  ("\"You mustn't run here\" significa:", ["Você não pode correr aqui (é proibido).", "Você precisa correr aqui.", "Você corre aqui.", "Você correu aqui."], 0, "Mustn't (must not) indica proibição."),
 ],
},
}

MAIS = {chave: {assunto: posicionar(lista) for assunto, lista in mapa.items()} for chave, mapa in MAIS.items()}
