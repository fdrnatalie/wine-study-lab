/**
 * Conteúdo de estudo (a parte que ensina) das lições de Harmonização e de Queijos e vinhos.
 * Fatos: material de aula (cartões de harmonização e queijos) reescritos com palavras próprias; princípios gerais de fonte aberta
 * (Wikipedia, "Food and wine pairing"). Harmonização é opinião: tudo aqui são clássicos e tendências, não leis.
 */
(function () {
  var FONTE = 'Fonte dos princípios gerais: Wikipedia, verbete Food and wine pairing (reescrito).';

  CourseKit.study({

    'har-1': [
      { t: 'p', x: 'Já aconteceu de um vinho maravilhoso parecer **sumir** ao lado de um prato? Ou o contrário: um prato delicado ser engolido pelo vinho? Harmonizar é evitar isso e, com sorte, fazer os dois ficarem **melhores juntos**.' },
      { t: 'h', x: 'Primeiro filtro: o peso' },
      { t: 'p', x: 'Pense em **peso** como a sensação de leveza ou de riqueza na boca. Um carpaccio é leve; uma lasanha é pesada. O vinho também tem peso: Vinho Verde é leve, Cabernet Sauvignon é robusto. Quando os pesos se parecem, **nenhum ofusca o outro**.' },
      { t: 'p', x: 'Dica de detetive: o peso do prato costuma vir do **sabor dominante**, muitas vezes o molho. Um frango grelhado simples é leve; o mesmo frango com molho cremoso fica bem mais pesado.' },
      { t: 'scale', title: 'Do leve ao encorpado (exemplos de vinhos)', left: 'Mais leve', right: 'Mais encorpado', marks: [['Vinho Verde', 8], ['Chardonnay com barrica', 50], ['Cabernet Sauvignon', 92]], cap: 'Posições ilustrativas, só para dar a ideia de peso. Casar peso com peso é o primeiro passo.' },
      { t: 'h', x: 'Dois caminhos: espelhar ou contrastar' },
      { t: 'compare', a: { title: 'Congruência (espelhar)', items: ['Procura características parecidas entre vinho e prato', 'Exemplo: vinho terroso com prato terroso', 'Resultado: os dois se reforçam'] }, b: { title: 'Contraste (equilibrar)', items: ['Procura características opostas que se equilibram', 'Exemplo: vinho ácido e fresco com prato cremoso', 'Resultado: o frescor limpa a riqueza e a boca fica pronta para o próximo gole'] } },
      { t: 'callout', kind: 'curiosidade', x: 'O mesmo prato pode funcionar pelos dois caminhos. Não existe uma única resposta certa. ' + FONTE },
      { t: 'h', x: 'E o gosto de cada um?' },
      { t: 'p', x: 'Harmonizar também é **preferência pessoal**, e as sugestões mudam com a cozinha de cada lugar e com os vinhos que você tem à mão. As orientações clássicas são um **ponto de partida**: elas deixam a experiência ainda mais especial, mas não são leis. Se você gostou, deu certo.' },
      { t: 'glossary', items: [['Peso', 'Sensação de leveza ou riqueza de um prato ou de um vinho.'], ['Congruência', 'Combinar coisas parecidas, que se espelham.'], ['Contraste', 'Combinar coisas opostas, que se equilibram.']] },
      { t: 'callout', kind: 'lembrar', x: '1) Case o peso do prato com o do vinho. 2) Espelhar ou contrastar: os dois caminhos valem. 3) As regras são ponto de partida; o gosto pessoal manda.' }
    ],

    'har-2': [
      { t: 'p', x: 'Cada característica do vinho faz algo diferente com a comida. Quando você entende o **porquê**, não precisa decorar listas: dá para improvisar com segurança.' },
      { t: 'h', x: 'Acidez: a faxina da boca' },
      { t: 'p', x: 'A acidez do vinho **corta a gordura** e a riqueza do prato, e refresca a boca. Por isso brancos ácidos e espumantes vão tão bem com pratos cremosos ou fritos. Só há um cuidado: o vinho deve ser **pelo menos tão ácido quanto o prato**. Se o prato for muito ácido, um vinho pouco ácido parece fraco e magro.' },
      { t: 'h', x: 'Tanino: precisa de companhia' },
      { t: 'p', x: 'Tanino é aquela sensação de boca seca, típica de tintos jovens. **Proteína e gordura suavizam o tanino**; sem elas, ele parece mais seco e áspero. É a lógica clássica do tinto com carne.' },
      { t: 'callout', kind: 'atencao', x: 'Óleos de peixe podem deixar um vinho muito tânico com gosto metálico. É um dos motivos pelos quais peixes costumam ir melhor com brancos ou tintos de pouco tanino.' },
      { t: 'h', x: 'Doçura, pimenta e álcool' },
      { t: 'p', x: 'A **doçura acalma a pimenta**. Já o **álcool alto reforça a ardência**: pimenta e álcool juntos esquentam a boca. Em pratos picantes, vinhos com menos álcool ou com um toque de doçura costumam ser mais gentis.' },
      { t: 'p', x: 'Com sobremesa, a orientação clássica é: o vinho costuma precisar ser **mais doce do que a sobremesa**. Senão ele tende a parecer azedo e fraco.' },
      { t: 'h', x: 'Sal e doce: o contraste clássico' },
      { t: 'p', x: 'Sal e doçura se contrastam de forma deliciosa. O exemplo mais famoso é **queijo azul salgado com Vinho do Porto**.' },
      { t: 'table', head: ['Componente', 'O que faz com o prato', 'Exemplo'], rows: [['Acidez', 'Corta a gordura, refresca', 'Espumante com prato rico'], ['Tanino', 'Fica mais macio com proteína e gordura', 'Tinto com carne'], ['Doçura', 'Acalma a pimenta; deve superar a da sobremesa', 'Vinho doce com sobremesa'], ['Álcool alto', 'Pode reforçar o ardor', 'Cuidado com pratos picantes'], ['Sal + doce', 'Contraste clássico', 'Queijo azul com Porto']], cap: FONTE },
      { t: 'callout', kind: 'lembrar', x: '1) Acidez corta gordura. 2) Tanino pede proteína ou gordura. 3) Vinho doce precisa ser mais doce que a sobremesa; doçura acalma pimenta e álcool alto a reforça.' }
    ],

    'har-3': [
      { t: 'p', x: 'Branco com peixe é um clássico antigo. Mas por quê? Porque brancos secos, frescos e frutados **respeitam a delicadeza** do peixe, enquanto a acidez acompanha o frescor do prato.' },
      { t: 'h', x: 'Pratos leves e frutos do mar' },
      { t: 'pairs', items: [
        { dish: 'Sushi (Japão)', drink: 'Sauvignon Blanc ou Riesling seco', why: 'Seco e frutado, respeita a delicadeza do peixe.' },
        { dish: 'Ceviche (Peru)', drink: 'Vinho Verde ou Sauvignon Blanc', why: 'Leve e cítrico, acompanha o frescor e a acidez.' },
        { dish: 'Paella (Espanha)', drink: 'Albariño ou Verdejo', why: 'Prato espanhol com branco espanhol.' },
        { dish: 'Camarões grelhados (Caribe)', drink: 'Chenin Blanc ou Viognier', why: 'Frutado, refresca com o toque de pimenta.' },
        { dish: 'Carpaccio (Itália)', drink: 'Pinot Grigio italiano', why: 'Seco e mineral, realça a carne crua e o molho delicado.' },
        { dish: 'Bacalhau à Gomes de Sá (Portugal)', drink: 'Alvarinho de Monção ou Encruzado', why: 'Escolha clássica: prato português, branco português.' }
      ] },
      { t: 'map', title: 'De onde vêm os pratos (cozinha de cada país)', h: 280, pins: [
        { n: 'Peru', lat: -12.05, lon: -77.04, note: 'ceviche' },
        { n: 'Espanha', lat: 39.47, lon: -0.38, note: 'paella' },
        { n: 'Portugal', lat: 38.72, lon: -9.14, note: 'bacalhau à Gomes de Sá' },
        { n: 'Itália', lat: 45.46, lon: 9.19, note: 'carpaccio' },
        { n: 'Japão', lat: 35.68, lon: 139.69, note: 'sushi' }
      ], cap: 'Os pontos marcam o país da cozinha, não o local exato de origem. Pratos regionais costumam ir bem com vinhos da própria região.' },
      { t: 'h', x: 'Pratos ricos e cremosos' },
      { t: 'p', x: 'Aqui o peso muda. Molhos cremosos pedem **brancos de mais corpo**, às vezes com passagem por carvalho (barrica).' },
      { t: 'table', head: ['Prato', 'Branco clássico', 'Por quê'], rows: [['Lagosta à Thermidor (França)', 'Chardonnay com carvalho', 'Corpo à altura da riqueza do molho cremoso'], ['Pasta Alfredo (Itália)', 'Pinot Grigio ou Chardonnay pouco amadeirado', 'Corpo médio e boa acidez'], ['Frango à Califórnia (EUA)', 'Chardonnay californiano com toque amadeirado', 'Frango com frutas tropicais']] },
      { t: 'h', x: 'E o tempero forte?' },
      { t: 'p', x: 'Um **frango ao curry** (Índia) costuma ir bem com Gewürztraminer, que tem um toque de especiarias que acompanha o tempero intenso.' },
      { t: 'callout', kind: 'dica', x: 'Fora de clássicos como estes, o gosto pessoal manda. Se um branco diferente agradou você com o prato, anote!' },
      { t: 'glossary', items: [['Seco', 'Vinho sem açúcar perceptível.'], ['Carvalho / barrica', 'Madeira em que o vinho amadurece, que pode dar sabor amadeirado.']] },
      { t: 'callout', kind: 'lembrar', x: '1) Peixes e frutos do mar: brancos secos, frescos e frutados. 2) Molho cremoso: branco de mais corpo, como Chardonnay com carvalho. 3) Pratos regionais, vinhos da região.' }
    ],

    'har-4': [
      { t: 'p', x: 'Tinto com carne não é mágica: o tanino do tinto se **suaviza** com a proteína e a gordura da carne. E a mesma lógica de peso vale aqui: quanto mais rico o prato, mais estrutura o vinho precisa.' },
      { t: 'h', x: 'Massas, molhos e queijo' },
      { t: 'pairs', items: [
        { dish: 'Bife à parmegiana', drink: 'Chianti ou Barbera', why: 'Corpo médio, vai bem com o molho de tomate e o queijo derretido.' },
        { dish: 'Lasanha (Itália)', drink: 'Sangiovese ou Barolo', why: 'Acompanha as camadas de molho de carne e queijo.' }
      ] },
      { t: 'h', x: 'Pratos tradicionais e rústicos' },
      { t: 'pairs', items: [
        { dish: 'Coq au vin (França)', drink: 'Pinot Noir ou Borgonha', why: 'Realça o frango cozido lentamente com vinho tinto, cogumelos e ervas.' },
        { dish: 'Feijoada (Brasil)', drink: 'Tannat brasileiro', why: 'Encara a riqueza do feijão preto com carne de porco.' },
        { dish: 'Ratatouille (França)', drink: 'Grenache', why: 'Tinto suave e frutado: destaca os legumes assados e o molho de tomate.' }
      ] },
      { t: 'h', x: 'Carnes, churrasco e picantes' },
      { t: 'table', head: ['Prato', 'Tinto clássico', 'Por quê'], rows: [['Hambúrguer clássico (EUA)', 'Merlot', 'Jovem e frutado, combina com a suculência e os condimentos'], ['Curry de cordeiro (Índia)', 'Syrah ou Shiraz', 'Especiarias e corpo médio realçam os sabores intensos'], ['Chili com carne (México/EUA)', 'Zinfandel ou Malbec', 'Equilibram o calor e os sabores robustos'], ['Costelas com barbecue (EUA)', 'Cabernet Sauvignon americano com carvalho', 'Acompanha o defumado e o adocicado do molho']] },
      { t: 'callout', kind: 'atencao', x: 'Em pratos picantes, lembre que o álcool alto pode reforçar o ardor (veja a lição sobre o que o vinho faz com o prato). Os tintos acima são clássicos, não únicos.' },
      { t: 'callout', kind: 'curiosidade', x: 'Uma tendência que aparece nos exemplos: pratos delicados e rústicos (coq au vin, ratatouille) vão com tintos mais macios e frutados; pratos ricos e intensos, com tintos mais estruturados.' },
      { t: 'callout', kind: 'lembrar', x: '1) Proteína e gordura suavizam o tanino. 2) Prato mais rico, tinto com mais estrutura (Barolo, Tannat); prato mais delicado, tinto macio (Pinot Noir, Grenache). 3) Merlot, Zinfandel e Malbec costumam acompanhar pratos suculentos e picantes.' }
    ],

    'har-5': [
      { t: 'p', x: 'Espumante não é só para brindar: a acidez e as bolhas costumam limpar a boca a cada gole, o que o torna uma opção **versátil** à mesa.' },
      { t: 'fig', src: 'harmonizacao/espumante-tacas.jpg', alt: 'Taça de cristal lapidado com espumante amarelo-claro e bolhas', cap: 'As bolhas e a acidez limpam a boca: por isso o espumante equilibra pratos ricos e gordurosos.', credit: 'Jon Sullivan', lic: 'Domínio público', url: 'https://commons.wikimedia.org/wiki/File:Champagne_flutes_glasses_bubbles.jpg' },
      { t: 'h', x: 'Os princípios' },
      { t: 'list', items: ['**Acidez:** equilibra pratos ricos e gordurosos.', '**Corpo:** espumante leve com prato leve; encorpado com prato substancial.', '**Complexidade:** espumantes mais complexos acompanham pratos sofisticados.', '**Doçura:** a doçura do espumante deve combinar com a do prato ou da sobremesa.', '**Textura e temperatura:** a textura do prato influencia a escolha; sirva na temperatura adequada.'] },
      { t: 'compare', a: { title: 'Prosecco (leve)', items: ['Aperitivo e refeições leves', 'Canapés, bruschettas e crostini', 'Ostras, camarões grelhados, ceviche', 'Massas leves e antipastos', 'Saladas cítricas, sushi e frutas frescas'] }, b: { title: 'Champanhe (encorpado)', items: ['Lagosta e camarão', 'Sushi e pato à Pequim', 'Pratos picantes, como a cozinha tailandesa ou indiana', 'Risoto de cogumelos', 'Amêndoas torradas'] } },
      { t: 'p', x: 'No caso dos queijos, o espumante também é coringa: ele aparece entre as opções tanto para queijos de crosta branca quanto para os azuis (veja a lição sobre queijos).' },
      { t: 'callout', kind: 'dica', x: 'Sushi e sashimi com espumante leve é uma escolha que costuma surpreender: realça a delicadeza do peixe.' },
      { t: 'glossary', items: [['Aperitivo', 'O que se serve antes da refeição, para abrir o apetite.'], ['Efervescência', 'As bolhas do espumante.']] },
      { t: 'callout', kind: 'lembrar', x: '1) Acidez e bolhas equilibram a gordura. 2) Leve com leve (Prosecco), encorpado com substancial (champanhe). 3) Alinhe a doçura do espumante à do prato.' }
    ],

    'har-6': [
      { t: 'p', x: 'Sobremesa e vinho doce são parceiros, mas há um detalhe: o vinho costuma precisar ser **mais doce do que a sobremesa**. Senão ele tende a parecer azedo e sem graça.' },
      { t: 'h', x: 'Princípios para os doces' },
      { t: 'list', items: ['**Doçura:** o vinho deve ser mais doce do que a sobremesa.', '**Acidez:** o frescor equilibra a riqueza do doce.', '**Sabores e aromas:** devem se complementar e se alinhar.', '**Texturas:** o contraste pode melhorar a experiência.', '**Intensidade:** vinho e prato com intensidade parecida.', '**Momento:** costuma ser no final da refeição.'] },
      { t: 'table', head: ['Vinho', 'Como é', 'Combina com'], rows: [['Botritizado (ex.: Sauternes)', 'Sabores complexos de mel e frutas secas', 'Queijos azuis, foie gras, sobremesas de frutas e patês'], ['Colheita tardia', 'Equilibra acidez e doçura (ex.: Riesling)', 'Frutas frescas, sobremesas de frutas e queijos de cabra'], ['Ice Wine', 'Uvas congeladas: doçura intensa e sabor frutado', 'Sobremesas de frutas, queijos suaves e frutas frescas'], ['Vin Santo', 'Amendoado, notas de caramelo', 'Biscotti, sobremesas com nozes e queijos curados'], ['Vinho do Porto', 'Fortificado, versátil', 'Queijos duros, chocolate, frutas secas e carnes defumadas']] },
      { t: 'callout', kind: 'curiosidade', x: 'O Vin Santo é muito apreciado na Toscana com os biscoitos cantuccini e também com sobremesas como o tiramisù.' },
      { t: 'p', x: 'Repare no sal contra o doce: **queijo azul** com Sauternes ou com Porto é um clássico de contraste (salgado e doce). O Porto é tão versátil que pode vir **antes, durante ou depois** da refeição. ' + FONTE },
      { t: 'callout', kind: 'lembrar', x: '1) Vinho mais doce que a sobremesa. 2) Botritizado com azuis e patês; colheita tardia com frutas; Vin Santo com cantuccini. 3) Porto com queijo duro e chocolate.' }
    ],

    'que-1': [
      { t: 'p', x: 'Queijo e vinho é uma das duplas mais queridas. E o segredo é o mesmo de sempre: **casar a intensidade**. Queijo de sabor suave pede vinho leve; quanto mais intenso o queijo, mais corpo o vinho pede.' },
      { t: 'h', x: 'Queijos frescos' },
      { t: 'p', x: 'Ricota, minas, cottage, mascarpone e feta são **frescos**: produção simples e rápida, sabores suaves e delicados. O vinho ideal é um **branco leve e fresco**, como Sauvignon Blanc, Albariño ou Vinho Verde.' },
      { t: 'h', x: 'Massa filada' },
      { t: 'p', x: 'Aqui o truque está na produção: depois de separar o soro, a massa é **mergulhada em água quente**, o que a deixa elástica. Mozzarella, caciocavallo e provolone são exemplos.' },
      { t: 'fig', src: 'harmonizacao/mozzarella.jpg', alt: 'Mozzarella branca e macia, cortada ao meio, com duas maçãs ao fundo', cap: 'Mozzarella: queijo de massa filada, branco e de textura macia.', credit: 'Jon Sullivan', lic: 'Domínio público', url: 'https://commons.wikimedia.org/wiki/File:Mozzarella_cheese.jpg' },
      { t: 'table', head: ['Tipo', 'Exemplos', 'Vinhos que costumam combinar'], rows: [['Fresco', 'Minas, ricota, cottage, mascarpone, feta', 'Branco leve e fresco: Sauvignon Blanc, Albariño, Vinho Verde'], ['Massa filada', 'Mozzarella, caciocavallo, provolone', 'Brancos não intensos: Sauvignon Blanc, Chardonnay sem barrica; Pinot Noir (tinto ou rosé)']], cap: 'Clássicos, não leis: o gosto pessoal também vale.' },
      { t: 'callout', kind: 'atencao', x: 'O Chardonnay muda muito com a barrica. Sem barrica, é leve e vai bem com a massa filada; com barrica, é mais encorpado e combina com outros queijos (veja as próximas lições).' },
      { t: 'glossary', items: [['Soro', 'Parte líquida que se separa da coalhada na produção do queijo.'], ['Massa filada', 'Queijo cuja massa é mergulhada em água quente e fica elástica.']] },
      { t: 'callout', kind: 'lembrar', x: '1) Frescos: branco leve e fresco. 2) Massa filada: água quente dá a elasticidade; vai com brancos não intensos. 3) Pinot Noir (tinto ou rosé) também é opção.' }
    ],

    'que-2': [
      { t: 'p', x: 'Crosta branca e veios azuis: dois queijos de **personalidade forte** e dois mundos de vinho.' },
      { t: 'h', x: 'Crosta branca (brie, camembert)' },
      { t: 'p', x: 'A crosta branca vem do fungo **Penicillium camemberti**. São queijos de massa mole e cremosa, como brie, camembert e coulommiers. Pedem **brancos de mais corpo e espumantes**; um Pinot Noir de clima quente, em versão tinta ou rosé, também é opção.' },
      { t: 'fig', src: 'harmonizacao/queijos-crosta-branca.jpg', alt: 'Prato com camembert e brie de crosta branca e, à frente, um queijo de crosta alaranjada', cap: 'Camembert (atrás, à esquerda) e Brie (à direita) com a crosta branca e aveludada; o queijo alaranjado à frente é outro tipo de queijo, o Livarot.', credit: 'Benoît Prieur', lic: 'CC0 (domínio público)', url: 'https://commons.wikimedia.org/wiki/File:Une_assiette_de_fromages,_Brie_de_Meaux,_Livarot_et_Camembert_di_Bufala.jpg' },
      { t: 'h', x: 'Queijos azuis' },
      { t: 'p', x: 'São de massa mole e quebradiça, com **veios de fungos Penicillium** azulados ou esverdeados. O sabor é **salgado bem pronunciado**, às vezes picante. A dupla clássica são os **fortificados**: Porto, Jerez e Madeira. O sal do queijo contra a doçura do vinho é o contraste que funciona.' },
      { t: 'fig', src: 'harmonizacao/queijo-azul.jpg', alt: 'Vitrine de loja com vários queijos azuis cortados, como Roquefort, Stilton e Danish Blue, e patês ao fundo', cap: 'Queijos azuis de vários países, com os veios azulados de Penicillium: Roquefort, Stilton, Danish Blue e outros.', credit: 'Maksym Kozlenko', lic: 'CC BY-SA 4.0', url: 'https://commons.wikimedia.org/wiki/File:Blue_cheese_and_pate_selection.jpg' },
      { t: 'compare', a: { title: 'Crosta branca', items: ['Brie, camembert, coulommiers', 'Fungo: Penicillium camemberti', 'Brancos de mais corpo e espumantes', 'Pinot Noir de clima quente (tinto ou rosé)'] }, b: { title: 'Azuis', items: ['Gorgonzola, roquefort, stilton', 'Veios de Penicillium azulados ou esverdeados', 'Fortificados: Porto, Jerez e Madeira', 'Espumantes e tintos frutados, como Zinfandel e Cabernet Sauvignon'] } },
      { t: 'callout', kind: 'dica', x: 'Na dúvida, o espumante aparece como opção nos dois grupos, tanto para crosta branca quanto para azuis.' },
      { t: 'callout', kind: 'lembrar', x: '1) Crosta branca vem do Penicillium camemberti; pede brancos de corpo e espumantes. 2) Azuis são salgados e às vezes picantes; o clássico é fortificado. 3) Zinfandel e Cabernet são os tintos frutados citados para os azuis.' }
    ],

    'que-3': [
      { t: 'p', x: 'Aqui entram os queijos que **maturam**. Quanto mais tempo de maturação, mais intenso o sabor, e mais estrutura o vinho precisa ter.' },
      { t: 'h', x: 'Pasta semidura' },
      { t: 'p', x: 'Maturam, em geral, de **3 a 12 meses**. A massa é um pouco mais resistente, maleável e elástica. Exemplos: gouda, cheddar inglês, emmental, edam e gruyère (a classificação varia de uma fonte para outra).' },
      { t: 'list', items: ['**Semiduro jovem:** brancos encorpados, como Chardonnay com barrica, ou tintos leves, como Pinot Noir.', '**Semiduro mais maturado:** tintos frutados de corpo médio, como Syrah e Merlot; Cabernet Sauvignon também serve.'] },
      { t: 'h', x: 'Pasta dura' },
      { t: 'p', x: 'A produção é parecida; o que muda é o **tempo de maturação**, maior. Parmigiano-reggiano, pecorino romano, grana padano e manchego são exemplos. Costumam pedir **tintos mais robustos**: Barbera, Sangiovese e Montepulciano d\'Abruzzo; Cabernet Sauvignon e Merlot também aparecem.' },
      { t: 'scale', title: 'Maturação do queijo e corpo do vinho', left: 'Queijo jovem: vinho mais leve', right: 'Queijo maturado: vinho mais robusto', marks: [['Semiduro jovem', 20], ['Semiduro maturado', 55], ['Pasta dura', 88]], cap: 'Ideia geral: mais maturação, mais intensidade e mais corpo no vinho. Posições ilustrativas.' },
      { t: 'table', head: ['Queijo', 'Exemplos', 'Vinhos que costumam combinar'], rows: [['Semiduro jovem', 'Gouda, cheddar, emmental, edam, gruyère', 'Chardonnay com barrica ou Pinot Noir'], ['Semiduro mais maturado', 'Os mesmos queijos, com mais tempo de cura', 'Syrah, Merlot, Cabernet Sauvignon'], ['Pasta dura', 'Parmigiano, pecorino romano, grana padano, manchego', 'Barbera, Sangiovese, Montepulciano d\'Abruzzo']] },
      { t: 'callout', kind: 'curiosidade', x: 'Em geral, o que mais separa semiduros e duros é o tempo de maturação; a classificação varia de uma fonte para outra.' },
      { t: 'callout', kind: 'lembrar', x: '1) Semidura: 3 a 12 meses. 2) Jovem pede Chardonnay de barrica ou Pinot Noir; maturado pede tintos frutados de corpo médio. 3) Pasta dura pede tintos robustos como Barbera e Sangiovese.' }
    ],

    'que-4': [
      { t: 'p', x: 'Hora de juntar tudo: a regra de bolso é **quanto mais intenso e maturado o queijo, mais corpo e estrutura o vinho pede**. Frescos costumam ficar com brancos leves; azuis, com fortificados.' },
      { t: 'table', head: ['Queijo', 'Vinho que costuma combinar'], rows: [['Frescos (ricota, mascarpone)', 'Vinho Verde, Albariño, Sauvignon Blanc'], ['Massa filada (mozzarella)', 'Chardonnay sem barrica; Pinot Noir (tinto ou rosé)'], ['Crosta branca (brie, camembert)', 'Brancos de corpo, espumantes'], ['Azuis (gorgonzola, roquefort)', 'Porto, Jerez, Madeira; espumantes; Zinfandel'], ['Semiduros jovens', 'Chardonnay com barrica, Pinot Noir'], ['Semiduros maturados', 'Syrah, Merlot, Cabernet Sauvignon'], ['Pasta dura (parmigiano, pecorino)', 'Barbera, Sangiovese, Montepulciano d\'Abruzzo']], cap: 'Clássicos, não leis. Teste e anote o que você gostou.' },
      { t: 'p', x: 'Repare que a tabela segue uma lógica, não é uma lista para decorar: da esquerda para a direita, o queijo ganha intensidade e o vinho ganha corpo. Se você esquecer um par, pergunte-se: **qual é o peso desse queijo?**' },
      { t: 'h', x: 'Os coringas' },
      { t: 'compare', a: { title: 'Vinhos que aparecem em mais de um grupo', items: ['**Espumante:** crosta branca e azuis', '**Chardonnay:** sem barrica (massa filada) e com barrica (semiduro jovem)', '**Pinot Noir:** massa filada, crosta branca e semiduro jovem', '**Cabernet Sauvignon:** azuis, semiduros maturados e pasta dura'] }, b: { title: 'Pares fáceis de lembrar', items: ['Ricota com Albariño', 'Pecorino romano com Sangiovese', 'Roquefort com Jerez ou Madeira', 'Gorgonzola com Porto'] } },
      { t: 'callout', kind: 'dica', x: 'Para memorizar: pense em uma escada. Do queijo mais fresco ao mais maturado, o vinho vai de branco leve a branco encorpado, a tinto frutado e a tinto robusto. Os azuis são a exceção: pedem contraste com um fortificado.' },
      { t: 'callout', kind: 'lembrar', x: '1) Fresco: branco leve. 2) Azul: fortificado. 3) Pasta dura: tinto robusto. O resto está entre eles.' }
    ]

  });
})();
