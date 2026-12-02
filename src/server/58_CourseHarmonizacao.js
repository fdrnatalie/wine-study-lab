/**
 * Curso: Harmonização (princípios, brancos, tintos, espumantes, doces e fortificados).
 * Origem: cartões de harmonização do material de aula (23_SeedStudyHAR.js) + princípios gerais de fonte aberta
 * (Wikipedia, "Food and wine pairing"), sempre reescritos com palavras próprias. Itens "conferir" ficaram de fora.
 * Harmonização é opinião: as perguntas falam de clássicos e tendências ("costuma"), nunca de leis.
 */
(function () {
  var mc = CourseKit.mc, match = CourseKit.match, order = CourseKit.order;

  CourseKit.add([
    { id: 'harmonizacao', title: 'Harmonização', country: 'Harmonização',
      lessons: [

        { id: 'har-1', title: 'Por que e como harmonizar', level: 'medio',
          tip: 'O ponto de partida é o peso: prato leve pede vinho leve, prato rico pede vinho de mais corpo. Dali, você escolhe entre espelhar (congruência) ou contrastar. E o gosto pessoal sempre tem a última palavra.',
          questions: [
            mc('Na harmonização, o que significa buscar peso equivalente?', 'Prato leve com vinho leve, prato rico com vinho de mais corpo', ['Sempre combinar vinho tinto com carne', 'Escolher o vinho mais caro da carta', 'Servir o vinho mais forte com o prato mais delicado'], 'Quando o peso é parecido, nenhum dos dois ofusca o outro. É o primeiro filtro de quase toda harmonização.'),
            mc('O que costuma acontecer com um prato delicado servido com um vinho muito encorpado?', 'O vinho domina e o prato se perde', ['O prato fica ainda mais saboroso', 'Nada muda, o corpo do vinho não importa', 'O vinho perde o álcool'], 'Quando um dos dois é muito mais intenso, ele ofusca o outro. Por isso o peso conta tanto.'),
            mc('O que costuma definir o peso de um prato?', 'O sabor dominante, muitas vezes o molho', ['Só o tipo de carne ou de peixe', 'A cor do prato', 'O tamanho da porção'], 'Um frango pode ser leve ou pesado, dependendo do molho. Olhe para o sabor que domina o prato.'),
            mc('Em uma harmonização por congruência, o que se procura?', 'Características parecidas entre vinho e prato', ['Características opostas entre vinho e prato', 'Um vinho sem nenhum aroma', 'Um prato sem nenhum tempero'], 'Congruência é espelhar: por exemplo, um vinho terroso com um prato terroso.'),
            mc('Qual é um exemplo clássico de harmonização por contraste?', 'Vinho ácido e fresco com um prato cremoso', ['Vinho terroso com prato terroso', 'Vinho doce com sobremesa doce', 'Vinho leve com prato leve'], 'No contraste, o frescor do vinho limpa a cremosidade do prato e deixa a boca pronta para o próximo gole.'),
            mc('Qual é o papel das regras clássicas de harmonização?', 'Ser um ponto de partida, sem tirar o gosto pessoal', ['Valer como lei que não admite exceção', 'Substituir a degustação', 'Valer só para vinhos europeus'], 'As orientações ajudam a viver a experiência de forma mais especial, mas harmonizar também é preferência pessoal.'),
            order('Ordene do vinho mais leve ao mais encorpado', ['Vinho Verde', 'Chardonnay com barrica', 'Cabernet Sauvignon'], 'Vinho Verde é um branco leve; o Chardonnay de barrica é um branco mais encorpado; o Cabernet Sauvignon é um tinto robusto.')
          ] },

        { id: 'har-2', title: 'O que o vinho faz com o prato', level: 'medio',
          tip: 'Cada componente do vinho age sobre o prato: acidez limpa a gordura, tanino se suaviza com proteína, doçura acalma o picante, álcool pode esquentar. Entender o porquê ajuda a escolher sem decorar.',
          questions: [
            mc('O que a acidez do vinho costuma fazer com um prato gorduroso?', 'Corta a gordura e refresca a boca', ['Deixa o prato mais pesado', 'Aumenta a gordura', 'Apaga o sabor de todo o prato'], 'A acidez limpa a boca e equilibra a riqueza do prato, por isso espumantes e brancos ácidos vão bem com pratos ricos.'),
            mc('Em relação à acidez do prato, o vinho costuma funcionar melhor se for...', 'Pelo menos tão ácido quanto o prato', ['Sem nenhuma acidez', 'Bem menos ácido que o prato', 'Sempre doce'], 'Diante de um prato bem ácido, um vinho pouco ácido parece fraco e sem graça.'),
            mc('Por que um tinto tânico costuma ir bem com carne?', 'Proteína e gordura suavizam a sensação seca dos taninos', ['Porque a carne não tem sabor', 'Porque o tanino adoça a carne', 'Porque a carne tem muita acidez'], 'Sem proteína ou gordura, o tanino parece seco e áspero. Com elas, ele fica mais macio.'),
            mc('Um vinho de sobremesa costuma funcionar melhor se for...', 'Mais doce do que a sobremesa', ['Menos doce do que a sobremesa', 'Totalmente seco', 'Sempre tinto'], 'Se a sobremesa for mais doce que o vinho, o vinho tende a parecer azedo e fraco.'),
            mc('O que o álcool alto de um vinho costuma fazer com pratos picantes?', 'Reforça a sensação de ardência', ['Apaga a pimenta', 'Deixa o prato mais frio', 'Não interfere em nada'], 'Pimenta e álcool alto juntos aumentam o calor na boca. Vinhos de menos álcool ou com um toque de doçura costumam acalmar.'),
            mc('Qual é o papel da doçura em um prato picante?', 'Acalma a sensação de ardência', ['Aumenta a ardência', 'Deixa o prato salgado', 'Cancela a acidez do vinho'], 'A doçura suaviza o calor da pimenta.'),
            mc('Qual é um exemplo clássico de contraste entre sal e doçura?', 'Queijo azul salgado com Vinho do Porto', ['Ricota com Vinho Verde', 'Mozzarella com Chardonnay sem barrica', 'Parmigiano com Barbera'], 'O sal do queijo e a doçura do Porto se equilibram. É um clássico de contraste.'),
            match('Ligue o componente ao seu efeito na mesa', [['Acidez', 'Corta gordura e refresca'], ['Tanino', 'Se suaviza com proteína e gordura'], ['Doçura', 'Acalma a pimenta'], ['Álcool alto', 'Pode reforçar o ardor']], 'São quatro ferramentas simples; ao entender o efeito de cada uma, você escolhe com mais segurança.')
          ] },

        { id: 'har-3', title: 'Brancos e a mesa', level: 'medio',
          tip: 'Brancos secos, frescos e frutados acompanham peixes, frutos do mar e pratos leves; brancos de mais corpo, até com passagem por barrica, enfrentam pratos cremosos e ricos.',
          questions: [
            mc('Que branco costuma acompanhar bem sushi?', 'Sauvignon Blanc ou Riesling seco', ['Tinto muito tânico', 'Vinho fortificado doce', 'Chardonnay muito amadeirado'], 'Um branco seco e frutado respeita a delicadeza do peixe.'),
            mc('Qual branco combina com o frescor e a acidez do ceviche?', 'Vinho Verde ou Sauvignon Blanc', ['Porto tawny', 'Barolo', 'Chardonnay com muita barrica'], 'O ceviche é cítrico e leve. Um branco leve e cítrico acompanha esse frescor.'),
            mc('Qual branco espanhol costuma acompanhar uma paella?', 'Albariño ou Verdejo', ['Tempranillo', 'Gewürztraminer', 'Pinot Noir'], 'A paella é uma receita espanhola; brancos da própria Espanha são um clássico com ela.'),
            mc('Qual branco português é escolha clássica para bacalhau à Gomes de Sá?', 'Alvarinho de Monção ou Encruzado', ['Moscatel licoroso', 'Barbera', 'Zinfandel'], 'Prato português com branco português: é a escolha clássica.'),
            mc('Por que a lagosta à Thermidor pede um branco encorpado, como Chardonnay com carvalho?', 'Para acompanhar a riqueza do molho cremoso', ['Porque lagosta pede vinho muito ácido e leve', 'Porque o Chardonnay não tem corpo', 'Porque o carvalho tira o gosto do molho'], 'Molho cremoso é um prato rico e pede um vinho com corpo à altura.'),
            mc('Que branco costuma acompanhar um frango ao curry?', 'Gewürztraminer', ['Vinho Verde muito leve', 'Cabernet Sauvignon', 'Porto vintage'], 'O Gewürztraminer tem um toque de especiarias que acompanha o tempero intenso do prato.'),
            mc('Qual branco seco e mineral costuma acompanhar um carpaccio?', 'Pinot Grigio italiano', ['Sauternes', 'Chardonnay muito amadeirado', 'Syrah'], 'Ele realça a carne crua e o molho delicado, sem pesar.'),
            match('Ligue o prato ao branco clássico', [['Sushi', 'Sauvignon Blanc ou Riesling seco'], ['Paella', 'Albariño ou Verdejo'], ['Camarões grelhados com pimenta', 'Chenin Blanc ou Viognier'], ['Pasta Alfredo', 'Pinot Grigio ou Chardonnay pouco amadeirado']], 'Pratos leves ou de frutos do mar vão com brancos frescos; molhos cremosos aceitam um pouco mais de corpo.')
          ] },

        { id: 'har-4', title: 'Tintos e a mesa', level: 'medio',
          tip: 'Tintos de corpo médio vão bem com molho de tomate e queijo; encorpados encaram carnes e molhos ricos; os mais frutados e macios acompanham pratos suculentos ou condimentados.',
          questions: [
            mc('Que tintos costumam acompanhar o bife à parmegiana?', 'Chianti ou Barbera', ['Sauternes', 'Vinho Verde', 'Gewürztraminer'], 'Tintos italianos de corpo médio vão bem com o molho de tomate e o queijo derretido.'),
            mc('Que tintos costumam acompanhar a lasanha?', 'Sangiovese ou Barolo', ['Vinho Verde', 'Prosecco', 'Riesling seco'], 'As camadas de molho de carne e queijo pedem um tinto com estrutura.'),
            mc('Que vinho costuma acompanhar o coq au vin, o frango cozido com vinho tinto?', 'Pinot Noir ou Borgonha', ['Moscatel', 'Prosecco', 'Sauvignon Blanc'], 'O Pinot Noir realça frango cozido lentamente com vinho tinto, cogumelos e ervas.'),
            mc('Que tinto brasileiro costuma encarar uma feijoada?', 'Tannat', ['Albariño', 'Pinot Grigio', 'Vinho Verde'], 'A feijoada é rica, com feijão preto e carne de porco. O Tannat tem estrutura para encará-la.'),
            mc('Que tinto suave e frutado destaca um ratatouille?', 'Grenache', ['Barolo', 'Tannat', 'Cabernet Sauvignon com carvalho'], 'Legumes assados e molho de tomate pedem um tinto mais macio e frutado.'),
            mc('Qual tinto jovem e frutado combina com um hambúrguer clássico?', 'Merlot', ['Porto vintage', 'Riesling seco', 'Sauternes'], 'A Merlot combina com a suculência e os condimentos do hambúrguer.'),
            mc('Que vinhos costumam acompanhar um chili com carne?', 'Zinfandel ou Malbec', ['Vinho Verde', 'Prosecco', 'Pinot Grigio'], 'Eles equilibram o calor e os sabores robustos do prato.'),
            match('Ligue o prato ao tinto clássico', [['Lasanha', 'Sangiovese ou Barolo'], ['Coq au vin', 'Pinot Noir ou Borgonha'], ['Curry de cordeiro', 'Syrah ou Shiraz'], ['Costelas com barbecue', 'Cabernet Sauvignon com carvalho']], 'Cada prato rico encontra um tinto com estrutura ou com fruta à altura.')
          ] },

        { id: 'har-5', title: 'Espumantes na mesa', level: 'avancado',
          tip: 'A acidez e as bolhas limpam a boca e equilibram pratos ricos e gordurosos. Espumante leve com prato leve; encorpado com prato substancial; e a doçura do vinho deve se alinhar com a do prato.',
          questions: [
            mc('O que a acidez do espumante faz com pratos ricos e gordurosos?', 'Equilibra a riqueza do prato', ['Deixa o prato mais gorduroso', 'Elimina todo o sabor', 'Só funciona com sobremesas'], 'A acidez e a efervescência refrescam a boca, o que equilibra a gordura.'),
            mc('Como combinar o corpo do espumante com o prato?', 'Leve com prato leve, encorpado com prato substancial', ['Sempre o mais encorpado possível', 'Sempre o mais leve possível', 'O corpo do espumante não importa'], 'É o mesmo princípio do peso equivalente, agora com bolhas.'),
            mc('Qual destes é um clássico para o Prosecco?', 'Canapés, bruschettas e crostini', ['Costelas com barbecue', 'Feijoada', 'Chocolate amargo'], 'O Prosecco, leve e fresco, é um aperitivo versátil e acompanha petiscos leves.'),
            mc('Que prato costuma ser realçado pela frescura do Prosecco?', 'Ostras, camarões grelhados ou ceviche', ['Cordeiro assado', 'Lasanha', 'Pudim'], 'Frutos do mar leves e frescos combinam com a frescura do espumante.'),
            mc('Que tipo de champanhe acentua pratos como lagosta e camarão?', 'Champanhe encorpado', ['Champanhe muito leve e sem acidez', 'Vinho do Porto', 'Tinto tânico'], 'Pratos de frutos do mar mais ricos pedem um champanhe com mais corpo.'),
            mc('Que prato costuma ser realçado pela acidez e complexidade do champanhe?', 'Sushi ou pato à Pequim', ['Bife à parmegiana', 'Feijoada', 'Brownie de chocolate'], 'A acidez e a complexidade do champanhe vão bem com a comida asiática.'),
            mc('Qual harmonização clássica do champanhe com frutos secos?', 'Amêndoas torradas', ['Hambúrguer', 'Lasanha', 'Ceviche'], 'Amêndoas torradas com champanhe é uma combinação clássica.'),
            mc('Que cuidado vale para a doçura do espumante?', 'Combinar com a doçura do prato ou da sobremesa', ['Ignorar, pois espumante nunca é doce', 'Servir sempre o mais doce', 'Servir sempre o mais seco'], 'Dos princípios dos espumantes: a doçura do vinho deve combinar com a do prato.')
          ] },

        { id: 'har-6', title: 'Doces e fortificados com sobremesa', level: 'avancado',
          tip: 'O vinho doce precisa ser mais doce do que a sobremesa. A acidez dá frescor, e o contraste entre salgado e doce também funciona. Botritizados vão com queijos azuis e patês; Porto, com queijo duro e chocolate.',
          questions: [
            mc('Qual é um princípio clássico entre vinho doce e sobremesa?', 'O vinho deve ser mais doce que a sobremesa', ['O vinho deve ser seco', 'A sobremesa deve ser mais doce que o vinho', 'A doçura não importa'], 'Senão o vinho tende a parecer azedo e fraco. É um dos princípios clássicos para doces.'),
            mc('Em que momento da refeição costuma acontecer a harmonização com doces?', 'No final da refeição', ['Antes do prato principal, sempre', 'Só no aperitivo', 'Durante a entrada'], 'Os doces costumam vir ao fim do jantar.'),
            mc('Qual destes costuma acompanhar um vinho botritizado, como o Sauternes?', 'Queijo azul, foie gras ou patês', ['Churrasco', 'Sushi', 'Salada cítrica'], 'Vinhos botritizados têm sabores complexos de mel e frutas secas e combinam com queijos azuis, foie gras, sobremesas de frutas e patês.'),
            mc('Que vinho de colheita tardia equilibra acidez e doçura com frutas?', 'Riesling de colheita tardia', ['Barolo', 'Vinho Verde', 'Tannat'], 'Colheita tardia vai com frutas frescas, sobremesas de frutas e queijos de cabra.'),
            mc('O Ice Wine, de uvas congeladas, costuma acompanhar...', 'Sobremesas de frutas, queijos suaves e frutas frescas', ['Carnes defumadas', 'Chili com carne', 'Sushi'], 'As uvas congeladas dão doçura intensa e sabor frutado.'),
            mc('Qual é a combinação clássica do Vin Santo, da Toscana?', 'Biscoitos cantuccini', ['Costelas com barbecue', 'Ostras', 'Queijo fresco'], 'O Vin Santo tem caráter amendoado e notas de caramelo; combina com biscotti, sobremesas com nozes e queijos curados.'),
            mc('Com o que o Vinho do Porto costuma combinar?', 'Queijos duros, chocolate, frutas secas e carnes defumadas', ['Só saladas leves', 'Só frutos do mar', 'Só pratos muito picantes'], 'O Porto é versátil: pode vir antes, durante ou depois da refeição.'),
            match('Ligue o vinho à sua harmonização clássica', [['Sauternes', 'Foie gras e patês'], ['Riesling de colheita tardia', 'Frutas frescas e queijo de cabra'], ['Vin Santo', 'Biscotti e tiramisù'], ['Porto', 'Chocolate e frutas secas']], 'Cada doce tem seu parceiro clássico.')
          ] }
      ] }
  ]);
})();
