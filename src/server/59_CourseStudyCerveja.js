/**
 * Conteúdo de estudo (parte que ensina) das lições de CERVEJA (cer-1 a cer-6).
 * Textos próprios. Fatos da aula (apostila do Módulo 5) e de fontes abertas (BJCP 2021, Wikimedia Commons), indicados onde aparecem.
 * Imagens em src/media/cerveja/ (Wikimedia Commons, licenças livres, com crédito em cada bloco).
 */
CourseKit.study({

  /* ========================= cer-1 · O que é cerveja ========================= */
  'cer-1': [
    { t: 'p', x: 'Cerveja é, no fundo, uma sopa de grãos que um fungo minúsculo transforma em bebida. Vamos ver como, ingrediente por ingrediente. Se algo parecer novo, tudo bem: é assim mesmo no começo.' },
    { t: 'h', x: 'Os quatro ingredientes' },
    { t: 'list', items: [
      '**Malte de cevada**: fornece o açúcar (fermentável), a cor e boa parte do sabor.',
      '**Água**: de 90 a 95% da cerveja é água. Ela influencia sabor, cor e amargor, e os cervejeiros ajustam sais, minerais e pH conforme o estilo.',
      '**Lúpulo**: o tempero. Dá amargor e aroma e ajuda na conservação.',
      '**Levedura**: o fungo que come o açúcar e produz álcool e gás carbônico.'
    ] },
    { t: 'bars', title: 'De que é feita uma cerveja (ordem de grandeza)', data: [['Água', 92.5, '90 a 95%'], ['Todo o resto somado (álcool, malte, lúpulo...)', 7.5, 'o que sobra']], max: 100, cap: 'A barra mostra o meio da faixa de 90 a 95% de água, só para visualizar o tamanho. Por isso a água importa tanto.' },
    { t: 'h', x: 'O que é malte?' },
    { t: 'p', x: '**Malte** é o grão de cevada (ou de outro cereal) que foi **germinado de forma controlada e depois seco**. Ao germinar, o grão ativa enzimas e deixa o amido acessível; a secagem interrompe o processo e define cor e sabor.' },
    { t: 'fig', src: 'cerveja/malte-cevada.jpg', alt: 'Grãos de malte de cevada de cor dourada, alguns com pequenas raízes secas', cap: 'Malte: grãos de cevada germinados e secos. Os fiozinhos são as raízes da germinação.', credit: 'Y. Kohno (Wikimedia Commons)', lic: 'CC BY-SA 3.0', url: 'https://commons.wikimedia.org/wiki/File:Malt.JPG' },
    { t: 'callout', kind: 'dica', x: 'Quanto mais o malte é tostado na secagem, mais escura a cor e mais notas de pão, caramelo, cacau e café.' },
    { t: 'h', x: 'Por que a cevada?' },
    { t: 'p', x: 'Outros cereais servem, mas a cevada é a escolha clássica porque reúne **amido** (a matéria-prima do açúcar), **enzimas** (que quebram o amido), proteínas, pouca gordura e sabor agradável. Tem ainda uma **casca dura**, que funciona como filtro natural do mosto (o líquido doce da mistura de malte e água).' },
    { t: 'h', x: 'Adjuntos' },
    { t: 'p', x: '**Adjuntos** são cereais, amidos e açúcares vegetais (milho, arroz, trigo, por exemplo) que substituem parte do malte. O regulamento brasileiro que vigorou por anos (Decreto 6.871/2009) fixava esse teto em **45% do extrato primitivo** (o extrato do mosto de origem, antes de fermentar). Mudanças recentes na norma retiraram esse número do texto, então vale conferir sempre a regra em vigor. Em qualquer caso, o malte de cevada segue sendo a base.' },
    { t: 'steps', items: [
      '**Maltagem**: a cevada germina e é seca (vira malte).',
      '**Moagem e mosturação**: o malte moído é misturado à água morna; as enzimas transformam o amido em açúcares.',
      '**Filtração**: separa o mosto doce dos restos de casca.',
      '**Fervura com lúpulo**: o amargor e o aroma entram; a fervura também higieniza o mosto.',
      '**Fermentação**: a levedura transforma açúcar em álcool e gás carbônico.',
      '**Maturação e envase**: a cerveja repousa, clareia e é engarrafada ou embarrilada.'
    ] },
    { t: 'fig', src: 'cerveja/caldeiras-cobre.jpg', alt: 'Grandes caldeiras de cobre com chaminés numa sala de cervejaria', cap: 'Caldeiras de cobre de uma cervejaria em Munique: é nelas que o mosto é preparado e fervido com o lúpulo.', credit: 'Jorge Royan (Wikimedia Commons)', lic: 'CC BY-SA 3.0', url: 'https://commons.wikimedia.org/wiki/File:Munich_-_Copper_containers_in_a_beer_factory_-_7945.jpg' },
    { t: 'compare', a: { title: 'Ales', items: ['Levedura de alta fermentação', 'Costuma ser mais frutada e complexa'] }, b: { title: 'Lagers', items: ['Levedura de baixa fermentação', 'Perfil limpo e fresco, maturação fria'] } },
    { t: 'p', x: 'Existe ainda uma terceira família, as **Lambics**, de fermentação espontânea. No curso, a divisão em **Ales, Lagers e Lambics** se baseia sobretudo no tipo de levedura e na forma de fermentar. Na lição 3 vamos mergulhar nisso.' },
    { t: 'glossary', items: [['Mosto', 'Líquido doce obtido do malte e da água, antes de fermentar.'], ['Malte', 'Grão germinado de forma controlada e depois seco.'], ['Adjunto', 'Cereal, amido ou açúcar vegetal que substitui parte do malte.'], ['Extrato primitivo', 'O extrato (substâncias dissolvidas, sobretudo açúcares) do mosto de origem, antes da fermentação.']] },
    { t: 'callout', kind: 'lembrar', x: '1) Cerveja = malte de cevada + água + lúpulo + levedura. 2) De 90 a 95% é água. 3) Adjuntos podem trocar parte do malte; o decreto brasileiro que vigorou por anos usava o teto de 45% do extrato primitivo. 4) Famílias usadas no curso: Ales, Lagers e Lambics.' }
  ],

  /* ========================= cer-2 · Lúpulo e levedura ========================= */
  'cer-2': [
    { t: 'p', x: 'Imagine uma cerveja sem lúpulo: doce, sem graça e mais fácil de estragar. O lúpulo é o tempero que faz a diferença, e a levedura é a cozinheira invisível. Vamos conhecer os dois.' },
    { t: 'fig', src: 'cerveja/lupulo-cones.jpg', alt: 'Cachos de cones verdes de lúpulo com folhas serrilhadas', cap: 'Cones de lúpulo (Humulus lupulus), as flores da planta usadas na cerveja.', credit: 'Magdalena Šajinovićová (Wikimedia Commons)', lic: 'CC BY-SA 3.0', url: 'https://commons.wikimedia.org/wiki/File:Humulus_lupulus_cones.jpg' },
    { t: 'p', x: 'O lúpulo é uma planta trepadeira; usam-se as suas flores em forma de cone. Ele dá **amargor e aroma** à cerveja, como um tempero.' },
    { t: 'h', x: 'Duas substâncias, dois efeitos' },
    { t: 'compare', a: { title: 'Alfa-ácidos', items: ['Trazem o **amargor**', 'Muito presentes no lúpulo de amargor'] }, b: { title: 'Óleos essenciais', items: ['Trazem o **aroma**', 'Muito presentes no lúpulo de aroma'] } },
    { t: 'table', head: ['Tipo de lúpulo', 'Alfa-ácidos', 'Óleos essenciais', 'Serve para'], rows: [['De amargor', 'Muitos', 'Poucos', 'Amargor'], ['De aroma', 'Poucos', 'Muitos', 'Aroma']], cap: 'Um é o oposto do outro. Dica: o nome já diz o que cada lúpulo entrega.' },
    { t: 'callout', kind: 'dica', x: 'Truque de memória: **Ó**leo = **Ó**dor (aroma). **Alfa-ácido** = **A**margor.' },
    { t: 'h', x: 'Além do sabor' },
    { t: 'list', items: [
      '**Efeito bacteriostático**: inibe o crescimento de bactérias sem matá-las de imediato. Por isso é um conservante natural, e aparece em registros medievais europeus.',
      '**Estabilidade coloidal**: contribui para o brilho da cerveja e para a qualidade da espuma.'
    ] },
    { t: 'h', x: 'A levedura' },
    { t: 'p', x: 'A levedura é um **microrganismo unicelular do Reino Fungi**, ou seja, um fungo (não é planta, nem bactéria). Ela consome os açúcares do mosto e produz **álcool e gás carbônico**. É também a levedura que separa as grandes famílias: as de **baixa fermentação** formam as **Lagers**; as de **alta fermentação** formam as **Ales**.' },
    { t: 'glossary', items: [['Alfa-ácidos', 'Substâncias do lúpulo que causam o amargor.'], ['Óleos essenciais', 'Substâncias aromáticas do lúpulo.'], ['Bacteriostático', 'Que freia as bactérias sem matá-las de imediato.'], ['Estabilidade coloidal', 'Ajuda a manter o brilho e a espuma da cerveja.'], ['Fungo', 'Reino da levedura (e dos cogumelos).']] },
    { t: 'callout', kind: 'curiosidade', x: 'A palavra estranha "Aspergillus" que aparece nas questões é o fungo do saquê, não da cerveja. Cada bebida tem o seu microrganismo.' },
    { t: 'callout', kind: 'lembrar', x: '1) Lúpulo = tempero: alfa-ácidos dão amargor, óleos essenciais dão aroma. 2) Também conserva (bacteriostático) e dá brilho e espuma. 3) A levedura é um fungo que faz álcool e gás; define Ales e Lagers.' }
  ],

  /* ========================= cer-3 · Ales, Lagers e Lambics ========================= */
  'cer-3': [
    { t: 'p', x: 'Duas cervejas com os mesmos ingredientes podem ser muito diferentes só pela levedura e pelo jeito de fermentar. Essa é a chave das três grandes famílias.' },
    { t: 'compare', a: { title: 'Ale (alta fermentação)', items: ['Levedura **Saccharomyces cerevisiae**', 'A levedura trabalha subindo, formando camada na superfície', 'Perfil **mais frutado e complexo**, em geral'] }, b: { title: 'Lager (baixa fermentação)', items: ['A levedura se **deposita no fundo** ao fim da fermentação', 'Perfil **limpo e fresco**', 'Maturação por semanas ou meses em temperatura bem baixa'] } },
    { t: 'p', x: 'Por que as Ales costumam ser mais frutadas? Elas fermentam em temperaturas mais altas (em geral entre 15 e 25 °C), o que favorece ésteres, aromas que lembram frutas.' },
    { t: 'h', x: 'Lager: a cerveja guardada' },
    { t: 'p', x: 'O nome vem do alemão **lagern** (armazenar): a cerveja é guardada fria para amadurecer. Guardar a cerveja em local frio já era prática medieval; a **Pilsen**, lager clara de enorme influência, nasceu em **Plzeň**, na República Tcheca, em 1842.' },
    { t: 'fig', src: 'cerveja/tanques-lager.jpg', alt: 'Corredor de pedra com grandes tanques horizontais claros empilhados', cap: 'Tanques de maturação de uma cervejaria em Třeboň (República Tcheca): é aqui que a Lager repousa, fria, por semanas.', credit: 'Czeva (Wikimedia Commons)', lic: 'CC BY-SA 3.0', url: 'https://commons.wikimedia.org/wiki/File:Lager_tanks_-_T%C5%99ebo%C5%88_brewery.jpg' },
    { t: 'h', x: 'Lambic: a fermentação espontânea' },
    { t: 'p', x: 'A **Lambic** é a cerveja típica de **Bruxelas, na Bélgica, e arredores**. É uma cerveja ácida. Em vez de uma levedura escolhida, a fermentação é **espontânea**: bactérias e leveduras selvagens do ambiente (da própria cervejaria e do entorno) fazem o trabalho. É uma tradição de séculos, muito anterior a Pasteur.' },
    { t: 'fig', src: 'cerveja/barris-lambic.jpg', alt: 'Corredor de uma cervejaria com fileiras de barris de madeira empilhados', cap: 'Barris de madeira na cervejaria Cantillon, em Bruxelas, produtora de Lambic.', credit: 'Ekrem Canli (Wikimedia Commons)', lic: 'CC BY-SA 4.0', url: 'https://commons.wikimedia.org/wiki/File:Brasserie_Cantillon%E2%80%99s_wooden_casks.jpg' },
    { t: 'table', head: ['Família', 'Fermentação', 'Perfil', 'Pista de origem'], rows: [['Ale', 'Alta: levedura sobe', 'Frutado e complexo', 'Muitos países'], ['Lager', 'Baixa: levedura decanta; maturação fria', 'Limpo e fresco', 'A Pilsen nasceu em Plzeň (Rep. Tcheca)'], ['Lambic', 'Espontânea, microrganismos do ambiente', 'Ácido', 'Bruxelas (Bélgica)']] },
    { t: 'glossary', items: [['Alta fermentação', 'Levedura que forma camada espessa na superfície.'], ['Baixa fermentação', 'Levedura que decanta no fim da fermentação.'], ['Fermentação espontânea', 'Sem levedura escolhida: microrganismos do ambiente fermentam.'], ['Lagern', 'Armazenar, em alemão: origem do nome Lager.']] },
    { t: 'callout', kind: 'lembrar', x: '1) Ale: levedura Saccharomyces cerevisiae, sobe, frutada. 2) Lager: levedura decanta, maturação fria, limpa; a Pilsen nasceu em Plzeň. 3) Lambic: fermentação espontânea, ácida, de Bruxelas.' }
  ],

  /* ========================= cer-4 · História da cerveja ========================= */
  'cer-4': [
    { t: 'p', x: 'A cerveja acompanha a humanidade há milhares de anos. Vamos viajar na linha do tempo, da Babilônia aos laboratórios do século XIX.' },
    { t: 'table', head: ['Época', 'O que aconteceu'], rows: [
      ['Antiguidade (Babilônia)', 'O **Código de Hamurabi**, um dos primeiros códigos de leis escritos, trazia regras sobre a cerveja.'],
      ['Antiguidade (Roma)', 'Os romanos conheciam a cerveja, mas preferiam o **vinho**. Ela era apreciada sobretudo entre gauleses e germanos.'],
      ['Idade Média', 'A água nem sempre era segura e a cerveja, por ser fervida, era uma opção mais segura. Os **monges** guardaram o conhecimento e criaram muitas receitas. O **lúpulo** aparece nos registros europeus e se espalha.'],
      ['Século XIX', 'Na República Tcheca nasce a **Pilsen**. **Pasteur** estuda as leveduras.']
    ], cap: 'Linha do tempo resumida, conferida em fontes abertas (como a Wikipedia).' },
    { t: 'callout', kind: 'curiosidade', x: 'As cervejas antigas ainda **não usavam lúpulo**. Para dar sabor, usavam-se ervas, frutos e raízes.' },
    { t: 'h', x: 'Por que tanta cerveja na Idade Média?' },
    { t: 'p', x: 'Não é que a cerveja fosse "melhor que água": a água nem sempre era segura, e a cerveja passava por **fervura**, o que a deixava mais segura. Os monges, que detinham o conhecimento, aperfeiçoaram as receitas.' },
    { t: 'h', x: 'Burton-on-Trent: a água rica em sulfatos' },
    { t: 'p', x: 'A água de Burton-on-Trent é dura e rica em **sulfato de cálcio (gipsita)**, e os cervejeiros da cidade ficaram famosos por isso. Sulfatos costumam ser associados a um amargor mais seco e marcado, por isso essa água combina com cervejas lupuladas.' },
    { t: 'steps', items: ['**Código de Hamurabi** regula a cerveja (Antiguidade).', '**Lúpulo** aparece nos registros europeus (Idade Média).', '**Pasteur** estuda as leveduras (século XIX).'], },
    { t: 'callout', kind: 'dica', x: 'Para ordenar eventos nas questões, pense em três saltos: lei antiga, lúpulo medieval, ciência moderna.' },
    { t: 'glossary', items: [['Código de Hamurabi', 'Conjunto de leis da Babilônia, um dos primeiros códigos escritos.'], ['Sulfatos', 'Sais da água de Burton, associados a um amargor mais seco e marcado.'], ['Pasteur', 'Cientista do século XIX que estudou as leveduras.']] },
    { t: 'callout', kind: 'lembrar', x: '1) O Código de Hamurabi já trazia regras sobre a cerveja. 2) Cerveja antiga não tinha lúpulo; o lúpulo aparece na Idade Média. 3) No século XIX: Pilsen (Tchéquia) e os estudos de Pasteur.' }
  ],

  /* ========================= cer-5 · Escolas cervejeiras e Brasil ========================= */
  'cer-5': [
    { t: 'p', x: 'Uma **escola cervejeira** é um país ou região reconhecido por uma tradição e por influenciar o mundo. Quatro escolas marcam a cerveja que bebemos hoje.' },
    { t: 'table', head: ['Escola', 'Marca principal'], rows: [
      ['Alemanha (com a República Tcheca)', 'Tradição das Lagers. No esquema do curso, a República Tcheca, berço da Pilsen, está na área da escola alemã.'],
      ['Bélgica', 'Tradição de cervejas de mosteiro, com destaque para as trapistas. Símbolo de diversidade e ousadia.'],
      ['Inglaterra', 'O **pub** é parte central da cultura cervejeira. O movimento **CAMRA** (Campaign for Real Ale) defende as Ales tradicionais.'],
      ['Estados Unidos', 'Forte movimento contemporâneo de cervejeiros caseiros e microcervejarias, que reinterpretou a cultura cervejeira.']
    ], cap: 'Resumo didático da divisão usada no curso; existem outras formas de classificar.' },
    { t: 'map', title: 'Berços de estilos clássicos', h: 320, pins: [
      { n: 'Plzeň', lat: 49.7475, lon: 13.3776, note: 'Pilsen (Lager)' },
      { n: 'Burton-on-Trent', lat: 52.8019, lon: -1.6416, note: 'água rica em sulfatos' },
      { n: 'Bruxelas', lat: 50.8503, lon: 4.3517, note: 'Lambic' },
      { n: 'Munique', lat: 48.1351, lon: 11.5820, note: 'Helles' },
      { n: 'Dublin', lat: 53.3498, lon: -6.2603, note: 'Stout irlandesa' },
      { n: 'Bamberg', lat: 49.8917, lon: 10.8918, note: 'Rauchbier (malte defumado)' },
      { n: 'Colônia', lat: 50.9375, lon: 6.9603, note: 'Kölsch' },
      { n: 'Düsseldorf', lat: 51.2277, lon: 6.7735, note: 'Altbier' }
    ], cap: 'Plzeň, Burton e Bruxelas seguem o curso; os demais estilos são conhecimento geral de fontes abertas (BJCP, Wikipedia).' },
    { t: 'h', x: 'E no Brasil?' },
    { t: 'p', x: 'No Brasil, a cerveja **chegou com os europeus**. No fim do século XIX surgiram duas grandes marcas, **Brahma** (Rio de Janeiro) e **Antarctica** (São Paulo). Em 1999 elas se uniram e formaram a **AmBev**, que depois se juntou à belga Interbrew (2004) e, mais tarde, ao grupo **AB InBev**.' },
    { t: 'fig', src: 'cerveja/cervejaria-manaus.jpg', alt: 'Prédio branco antigo de cervejaria com chaminé, visto do rio, em Manaus', cap: 'A antiga cervejaria Miranda Corrêa, em Manaus, vista do rio Negro.', credit: 'Porto Neto (Wikimedia Commons)', lic: 'CC BY-SA 4.0', url: 'https://commons.wikimedia.org/wiki/File:Antiga_cervejaria_vista_do_rio_Negro.JPG' },
    { t: 'compare', a: { title: 'Cerveja industrial', items: ['Grande escala', 'Foco em padrão e volume'] }, b: { title: 'Cerveja artesanal', items: ['Escala menor', 'Em geral, foco em ingredientes selecionados, produtos regionais e receitas autorais'] } },
    { t: 'glossary', items: [['Escola cervejeira', 'Tradição de um país, reconhecida e influente.'], ['Trapista', 'Cerveja produzida em mosteiro trapista; a Bélgica é um dos países com esses mosteiros.'], ['CAMRA', 'Movimento inglês (Campaign for Real Ale) de defesa das Ales tradicionais.'], ['AmBev', 'Empresa criada em 1999 pela união de Brahma e Antarctica; hoje parte do grupo AB InBev.']] },
    { t: 'callout', kind: 'lembrar', x: '1) Alemanha (com a Tchéquia), Bélgica, Inglaterra e EUA são as escolas. 2) Inglaterra: pubs e CAMRA; EUA: caseiros e microcervejarias. 3) No Brasil: Brahma + Antarctica = AmBev (1999), hoje parte do grupo AB InBev.' }
  ],

  /* ========================= cer-6 · Harmonizar com cerveja ========================= */
  'cer-6': [
    { t: 'p', x: 'Harmonizar é achar o **terceiro produto**: o resultado, na boca, que fica melhor do que a comida sozinha e a cerveja sozinha. Para isso, comida e cerveja precisam estar juntas na boca. Vamos aos quatro pilares.' },
    { t: 'list', items: [
      '**Equilíbrio de forças** (o pilar principal, segundo o curso): cerveja leve com prato leve; cerveja intensa com prato potente. Nenhum lado deve se sobrepor ao outro.',
      '**Semelhança**: aromas parecidos se espelham. A **reação de Maillard** (dourar e tostar) dá notas caramelizadas e tostadas no prato, e o mesmo ocorre nos maltes da cerveja.',
      '**Contraste**: o oposto equilibra. A **gordura** do prato é contrabalançada por amargor, álcool, acidez ou carbonatação.',
      '**Complementação**: a cerveja traz algo que o prato não tem (e vice-versa), formando um sabor novo.'
    ] },
    { t: 'callout', kind: 'dica', x: 'Os pilares funcionam **juntos**. Comece pelo equilíbrio de forças e use os outros para refinar.' },
    { t: 'h', x: 'A cor engana' },
    { t: 'p', x: 'Cerveja escura é sempre pesada? Não. A cor vem da secagem, caramelização e tosta dos maltes, e **não indica corpo por si só**. Veja os números do guia BJCP 2021 (intervalos oficiais):' },
    { t: 'bars', title: 'Teor alcoólico máximo do estilo (BJCP 2021)', data: [['Irish Stout (escura, SRM 25 a 40)', 5, '3,8 a 5%'], ['Munich Helles (clara, SRM 3 a 5)', 5.4, '4,7 a 5,4%'], ['Imperial Stout (escura, SRM 30 a 40)', 12, '8 a 12%']], max: 12, cap: 'Fonte: BJCP 2021. A barra vai até o limite superior do intervalo. Irish Stout é bem mais escura que a Helles e, mesmo assim, tem teor alcoólico parecido.' },
    { t: 'fig', src: 'cerveja/copos-estilos.jpg', alt: 'Seis copos de cerveja de cores diferentes, do dourado ao preto, com garrafas ao fundo', cap: 'Da cerveja dourada à quase preta: a cor mostra o malte, não necessariamente o corpo.', credit: 'Personal Creations (Wikimedia Commons)', lic: 'CC BY 2.0', url: 'https://commons.wikimedia.org/wiki/File:Beer_in_glasses_and_steins.jpg' },
    { t: 'h', x: 'Perfis e ideias de combinação' },
    { t: 'pairs', items: [
      { dish: 'Prato frito ou gorduroso', drink: 'Cerveja leve e bem carbonatada', why: 'Contraste: a carbonatação (e o amargor) limpam a gordura.' },
      { dish: 'Prato intenso e untuoso', drink: 'Cerveja lupulada e amarga', why: 'Equilíbrio de forças: nela o lúpulo é o protagonista e pede comida de maior intensidade.' },
      { dish: 'Sobremesa com cacau ou café', drink: 'Cerveja tostada', why: 'Semelhança: notas de cacau e café se espelham.' },
      { dish: 'Prato gorduroso de sabor marcante', drink: 'Cerveja ácida e rústica', why: 'Contraste: a acidez refresca; o perfil é terroso, vinoso e balsâmico.' }
    ] },
    { t: 'table', head: ['Perfil da cerveja', 'Como é'], rows: [['Leves e refrescantes', 'Neutras, limpas e de final seco'], ['Tostadas', 'Notas de cacau e café'], ['Ácidas e rústicas', 'Notas terrosas, vinosas e balsâmicas'], ['Frutadas e condimentadas', 'Aromas vindos da fermentação ou de adições']], cap: 'Cada perfil orienta a escolha do prato. Os exemplos de pratos são sugestões para experimentar.' },
    { t: 'callout', kind: 'lembrar', x: '1) O principal pilar é o equilíbrio de forças; os quatro são equilíbrio, semelhança, contraste e complementação. 2) Gordura pede amargor, álcool, acidez ou carbonatação. 3) Cor não é corpo: cerveja escura nem sempre é pesada.' }
  ]

});
