window.QuimicaApp = window.QuimicaApp || { data: {}, labs: {}, games: {}, ui: {} };

window.QuimicaApp.data.questoes = {
  /* ======================================================================
     BANCO DO SIMULADO (36 QUESTÕES COMENTADAS — LIGAÇÕES, ELETRO, ESTEQ)
     ====================================================================== */
  simulado: [
    // --- LIGAÇÕES QUÍMICAS (16 questões) ---
    {
      id: 'q1', topic: 'ligacoes', subtopic: 'Ligação Iônica & Born-Haber', colaId: 'cola-tipos-lig',
      q: 'Segundo o Ciclo de Born-Haber, qual é a causa real que explica a formação estável de um composto iônico como o LiF(s)?',
      opts: [
        'A energia de ionização do lítio ser negativa, liberando calor espontaneamente.',
        'A diminuição global de energia do sistema (ΔH°total < 0), dominada pela grande energia de rede liberada na organização do cristal.',
        'O compartilhamento de um par de elétrons entre Li e F com sobreposição de orbitais p.',
        'A ausência total de forças repulsivas entre os núcleos do lítio e do flúor.'
      ],
      ans: 1,
      exp: 'Arrancar o elétron do Li consome energia (+520 kJ), mas a formação do retículo cristalino libera −1017 kJ (energia de rede), deixando o balanço total altamente exotérmico (ΔH°total = −594,1 kJ).'
    },
    {
      id: 'q2', topic: 'ligacoes', subtopic: 'Energia de Rede', colaId: 'cola-tipos-lig',
      q: 'Comparando os compostos iônicos NaCl, CsI e MgO, qual deles apresenta a MAIOR energia de rede (mais difícil de romper o cristal) e por quê?',
      opts: [
        'CsI, pois seus íons possuem maior massa molar e maior raio atômico.',
        'NaCl, pois sódio e cloro estão exatamente na mesma linha da tabela periódica.',
        'MgO, pois seus íons possuem cargas maiores (+2 e −2) e raios pequenos, intensificando a atração eletrostática.',
        'Todos possuem a mesma energia de rede porque todos formam retículos cúbicos.'
      ],
      ans: 2,
      exp: 'A energia de rede cresce com o produto das cargas (q₁·q₂) e diminui com a distância entre os íons. MgO (+2/−2) tem ~3795 kJ/mol contra 788 kJ/mol do NaCl e 600 kJ/mol do CsI.'
    },
    {
      id: 'q3', topic: 'ligacoes', subtopic: 'Metais de Transição (Exceções)', colaId: 'cola-excecoes',
      q: 'Na distribuição eletrônica dos metais de transição do 4º período, quais dois elementos são exceções famosas por promoverem um elétron do orbital 4s para o 3d em busca de maior estabilidade?',
      opts: [
        'Ferro (Fe) e Níquel (Ni).',
        'Cromo (Cr: [Ar]3d⁵4s¹) e Cobre (Cu: [Ar]3d¹⁰4s¹).',
        'Zinco (Zn) e Escândio (Sc).',
        'Manganês (Mn) e Cobalto (Co).'
      ],
      ans: 1,
      exp: 'Como visto no slide 11, orbitais d semipreenchidos (3d⁵ no Cr) ou totalmente preenchidos (3d¹⁰ no Cu) conferem estabilidade extra superior à do orbital 4s completo.'
    },
    {
      id: 'q4', topic: 'ligacoes', subtopic: 'Curva de Energia do H₂', colaId: 'cola-covalente',
      q: 'Na curva de energia potencial para a formação da molécula de H₂ (mínimo em 74 pm e −436 kJ/mol), o que acontece se tentarmos aproximar os dois núcleos a uma distância muito menor que 74 pm?',
      opts: [
        'A energia potencial continua caindo infinitamente e a ligação fica ainda mais forte.',
        'A energia sobe abruptamente devido à forte repulsão eletrostática entre os dois núcleos positivos.',
        'Os átomos se tornam íons H⁺ e H⁻ formando uma ligação iônica.',
        'A molécula se torna diamagnética e muda para hibridização sp².'
      ],
      ans: 1,
      exp: '74 pm é o ponto de equilíbrio entre atração núcleo–elétron e repulsão núcleo–núcleo. Abaixo dessa distância, a repulsão entre os núcleos positivos domina e dispara a energia.'
    },
    {
      id: 'q5', topic: 'ligacoes', subtopic: 'Ordem e Comprimento de Ligação', colaId: 'cola-covalente',
      q: 'Comparando as ligações carbono–carbono C–C, C=C e C≡C, qual afirmação está CORRETA?',
      opts: [
        'C≡C é a mais longa e a mais fraca das três.',
        'C–C é a mais curta e possui a maior energia de ligação.',
        'À medida que a ordem de ligação aumenta (1 → 2 → 3), o comprimento diminui e a energia de ligação aumenta.',
        'As três possuem exatamente o mesmo comprimento (154 pm), variando apenas o ângulo.'
      ],
      ans: 2,
      exp: 'Mais pares de elétrons entre os núcleos puxam os átomos para mais perto e exigem mais energia para quebrar: C–C (154 pm / 370 kJ/mol), C=C (137 pm / 699), C≡C (120 pm / 960).'
    },
    {
      id: 'q6', topic: 'ligacoes', subtopic: 'Hibridização & σ/π', colaId: 'cola-covalente',
      q: 'Por que um átomo de carbono que faz uma ligação dupla (como no eteno, H₂C=CH₂) precisa ter hibridização sp² em vez de sp³?',
      opts: [
        'Porque a ligação dupla exige 1 ligação σ e 1 ligação π, e a ligação π só pode ser formada por um orbital p NÃO-hibridizado.',
        'Porque o orbital sp³ não consegue fazer ligação com hidrogênio.',
        'Porque na hibridização sp² o carbono passa a ter 10 elétrons na valência.',
        'Porque ligações duplas só ocorrem em geometria linear de 180°.'
      ],
      ans: 0,
      exp: 'Uma dupla = 1σ + 1π. A ligação π exige sobreposição lateral de orbitais p puros (não-hibridizados). No sp² sobra exatamente 1 orbital p livre; no sp sobram 2 (para tripla ou duas duplas).'
    },
    {
      id: 'q7', topic: 'ligacoes', subtopic: 'Hibridização & Ângulos do Carbono', colaId: 'cola-hibrid',
      q: 'Qual é a hibridização, a geometria e o ângulo de ligação do átomo de carbono na molécula de dióxido de carbono (O=C=O)?',
      opts: [
        'sp³, tetraédrica, 109,5°',
        'sp², trigonal plana, 120°',
        'sp, linear, 180°',
        'sp³d, bipiramidal trigonal, 90° e 120°'
      ],
      ans: 2,
      exp: 'No CO₂ (O=C=O), o carbono faz 2 ligações duplas (= 2 ligações σ e 2 ligações π, sem pares livres). Precisa de 2 orbitais p puros para as duas ligações π, logo é sp, linear e 180°.'
    },
    {
      id: 'q8', topic: 'ligacoes', subtopic: 'Exceções ao Octeto', colaId: 'cola-excecoes',
      q: 'As moléculas PCl₅ e SF₆ violam a regra do octeto por expansão da camada de valência. Quais são suas respectivas hibridizações e geometrias VSEPR?',
      opts: [
        'PCl₅: sp³d (bipiramidal trigonal) | SF₆: sp³d² (octaédrica).',
        'PCl₅: sp³ (tetraédrica) | SF₆: sp³d (bipiramidal trigonal).',
        'PCl₅: sp² (trigonal plana) | SF₆: sp³ (tetraédrica).',
        'PCl₅: sp³d² (octaédrica) | SF₆: sp³d (linear).'
      ],
      ans: 0,
      exp: 'P forma 5 orbitais híbridos sp³d (5 ligações σ → bipirâmide trigonal, 90°/120°) e S forma 6 orbitais sp³d² (6 ligações σ → octaédrica, 90°), usando orbitais 3d vazios.'
    },
    {
      id: 'q9', topic: 'ligacoes', subtopic: 'Ressonância', colaId: 'cola-covalente',
      q: 'Sobre o fenômeno da ressonância (como no SO₃ ou em anéis aromáticos), é CORRETO afirmar que:',
      opts: [
        'Os núcleos dos átomos mudam rapidamente de posição uns com os outros.',
        'A molécula fica alternando fisicamente entre uma ligação simples e uma dupla a cada segundo.',
        'Os núcleos permanecem nas mesmas posições, enquanto os elétrons π ficam deslocalizados por toda a estrutura conjugada.',
        'Só ocorre em compostos iônicos com retículo cristalino cúbico.'
      ],
      ans: 2,
      exp: 'Na ressonância, as posições nucleares são idênticas e os elétrons π têm livre trânsito sobre as ligações alternadas, tornando a estrutura real um híbrido mais estável.'
    },
    {
      id: 'q10', topic: 'ligacoes', subtopic: 'VSEPR (Pares Isolados)', colaId: 'cola-hibrid',
      q: 'Por que a água (H₂O) possui geometria ANGULAR (~104,5°) mesmo tendo 4 domínios eletrônicos ao redor do oxigênio (hibridização sp³), enquanto o CH₄ é tetraédrico (109,5°)?',
      opts: [
        'Porque o oxigênio não possui orbitais p.',
        'Porque os 2 pares de elétrons isolados (não-ligantes) no oxigênio exercem maior repulsão eletrostática e comprimem o ângulo entre os hidrogênios.',
        'Porque a ligação O–H é iônica e não covalente.',
        'Porque a molécula de água é linear a 180° na fase líquida.'
      ],
      ans: 1,
      exp: 'Pares isolados ficam mais próximos do núcleo central e repelem mais fortemente que pares ligantes, fechando o ângulo tetraédrico de 109,5° para ~107° no NH₃ (1 par) e ~104,5° na H₂O (2 pares).'
    },
    {
      id: 'q11', topic: 'ligacoes', subtopic: 'TOM — Existência do He₂', colaId: 'cola-tom',
      q: 'Usando a Teoria do Orbital Molecular (TOM), por que a molécula diatômica de hélio (He₂) NÃO existe em condições normais?',
      opts: [
        'Porque o hélio não possui elétrons no orbital 1s.',
        'Porque os 4 elétrons preenchem igualmente o orbital ligante (σ₁s)² e o antiligante (σ*₁s)², resultando em Ordem de Ligação = (2 − 2)/2 = 0.',
        'Porque o hélio possui band gap maior que 500 kJ/mol.',
        'Porque o He₂ tem Ordem de Ligação igual a 2, o que causa explosão imediata.'
      ],
      ans: 1,
      exp: 'Na TOM, o efeito desestabilizador dos 2 elétrons em σ*₁s cancela completamente o efeito estabilizador dos 2 elétrons em σ₁s. OL = (2−2)/2 = 0 → sem ligação estável.'
    },
    {
      id: 'q12', topic: 'ligacoes', subtopic: 'TOM — Oxigênio (O₂) & Magnetismo', colaId: 'cola-tom',
      q: 'Um grande triunfo da TOM sobre a estrutura de Lewis é explicar o comportamento magnético do gás oxigênio (O₂). Pela TOM, o O₂ tem:',
      opts: [
        'Ordem de ligação 1 e é diamagnético.',
        'Ordem de ligação 2 e é diamagnético (todos os spins emparelhados).',
        'Ordem de ligação 2 e é PARAMAGNÉTICO, pois possui 2 elétrons desemparelhados nos orbitais antiligantes π*2p.',
        'Ordem de ligação 3 e é um metal condutor.'
      ],
      ans: 2,
      exp: 'Pela regra de Hund no diagrama de OMs do O₂ (slide 39), os 2 últimos elétrons entram em orbitais π*2p degenerados com spins paralelos (desemparelhados), tornando o O₂ paramagnético com OL = 2.'
    },
    {
      id: 'q13', topic: 'ligacoes', subtopic: 'TOM — Ligante vs Antiligante', colaId: 'cola-tom',
      q: 'Na Combinação Linear de Orbitais Atômicos (CLOA), um orbital molecular ANTILIGANTE (σ*) resulta de:',
      opts: [
        'Interferência construtiva das funções de onda, aumentando a densidade eletrônica entre os núcleos.',
        'Interferência destrutiva (subtração das funções de onda), eliminando densidade eletrônica entre os núcleos e elevando a energia.',
        'Transferência completa de prótons entre os átomos vizinhos.',
        'Hibridização entre um orbital 1s e um orbital 3d.'
      ],
      ans: 1,
      exp: 'Adição (construtiva) = OM ligante (menor energia, concentra elétrons entre núcleos). Subtração (destrutiva) = OM antiligante (maior energia, gera plano nodal entre núcleos).'
    },
    {
      id: 'q14', topic: 'ligacoes', subtopic: 'Teoria de Bandas', colaId: 'cola-bandas',
      q: 'Pela Teoria de Bandas, por que os metais (como cobre e lítio) são excelentes condutores de eletricidade mesmo a baixas temperaturas?',
      opts: [
        'Porque possuem uma banda proibida (band gap) acima de 500 kJ/mol.',
        'Porque a banda de valência e a banda de condução estão sobrepostas (ou a banda está semipreenchida), sem barreira energética para o movimento dos elétrons.',
        'Porque seus átomos só fazem ligações iônicas em solução aquosa.',
        'Porque a 0 K todos os elétrons estão na banda de condução.'
      ],
      ans: 1,
      exp: 'Nos metais há sobreposição entre a banda de valência e a de condução (band gap = 0), permitindo que os elétrons migrem livremente com mínima energia aplicada.'
    },
    {
      id: 'q15', topic: 'ligacoes', subtopic: 'Semicondutores vs Metais (Temperatura)', colaId: 'cola-bandas',
      q: 'O que acontece com a condutividade elétrica de um SEMICONDUTOR (como Silício ou Germânio, band gap ≤ 3 eV) em comparação a um METAL quando aumentamos a temperatura?',
      opts: [
        'Ambos diminuem a condutividade igualmente.',
        'No semicondutor a condutividade AUMENTA (mais elétrons saltam o band gap para a banda de condução); no metal a condutividade DIMINUI.',
        'No semicondutor a condutividade zera, pois o band gap some; no metal ela dobra.',
        'A temperatura não afeta a condutividade de nenhum sólido.'
      ],
      ans: 1,
      exp: 'Veja o gráfico do slide 48! No semicondutor, aquecer fornece energia para vencer o band gap (Si: 106 kJ/mol; Ge: 64 kJ/mol), aumentando a condutividade. No metal, a vibração térmica espalha os elétrons, diminuindo-a.'
    },
    {
      id: 'q16', topic: 'ligacoes', subtopic: 'Band Gap (Isolante vs Semicondutor)', colaId: 'cola-bandas',
      q: 'Considerando os valores de band gap dos slides: Diamante (530 kJ/mol), Silício (106 kJ/mol) e Germânio (64 kJ/mol). Qual classificação está correta?',
      opts: [
        'Todos os três são metais alcalinos.',
        'Diamante é isolante (band gap alto); Silício e Germânio são semicondutores (band gap pequeno, ≤ 3 eV).',
        'Diamante é supercondutor e Silício é isolante.',
        'Germânio é o maior isolante por ter o menor band gap.'
      ],
      ans: 1,
      exp: 'Quanto menor o band gap, mais fácil promover elétrons para a banda de condução. Diamante (530 kJ/mol ≈ 5,5 eV) é isolante; Si (~1,1 eV) e Ge (~0,66 eV) são semicondutores clássicos.'
    },

    // --- ELETROQUÍMICA (15 questões) ---
    {
      id: 'q17', topic: 'eletroquimica', subtopic: 'Cálculo de NOX (Slide 8)', colaId: 'cola-nox',
      q: '[Slide 8] Determine o número de oxidação (NOX) dos elementos destacados em: H₃(P)O₄ e (Cr)₂O₇²⁻, respectivamente.',
      opts: [
        'P = +3 e Cr = +7',
        'P = +5 e Cr = +6',
        'P = +5 e Cr = +12',
        'P = −3 e Cr = +6'
      ],
      ans: 1,
      exp: 'Em H₃PO₄: 3(+1) + x + 4(−2) = 0 ⇒ x = +5. Em Cr₂O₇²⁻: 2x + 7(−2) = −2 ⇒ 2x = +12 ⇒ x = +6 (atenção: sempre divida pelo índice 2!).'
    },
    {
      id: 'q18', topic: 'eletroquimica', subtopic: 'Agente Oxidante e Redutor', colaId: 'cola-nox',
      q: 'Na reação espontânea 2 Ag⁺(aq) + Cu(s) → 2 Ag(s) + Cu²⁺(aq), qual espécie sofre OXIDAÇÃO e qual é o AGENTE OXIDANTE?',
      opts: [
        'Cu sofre oxidação; Ag⁺ é o agente oxidante.',
        'Ag⁺ sofre oxidação; Cu é o agente oxidante.',
        'Cu sofre oxidação e também é o agente oxidante.',
        'Ag(s) sofre oxidação; Cu²⁺ é o agente redutor.'
      ],
      ans: 0,
      exp: 'Cu vai de 0 → +2 (perde 2e⁻ = oxida = agente redutor). Ag⁺ vai de +1 → 0 (ganha e⁻ = reduz = agente oxidante, pois provoca a oxidação do cobre).'
    },
    {
      id: 'q19', topic: 'eletroquimica', subtopic: 'Exceções de NOX', colaId: 'cola-nox',
      q: 'Qual é o NOX do oxigênio no fluoreto de oxigênio (OF₂) e o NOX do hidrogênio no hidreto de sódio (NaH), respectivamente?',
      opts: [
        'O = −2 e H = +1',
        'O = +2 e H = −1',
        'O = −1 e H = −1',
        'O = +1 e H = +1'
      ],
      ans: 1,
      exp: 'O Flúor é sempre −1, logo em OF₂ temos x + 2(−1) = 0 ⇒ O = +2. Em NaH, o sódio (família 1A) é fixo +1, logo H = −1.'
    },
    {
      id: 'q20', topic: 'eletroquimica', subtopic: 'Pilha de Daniell & Ponte Salina', colaId: 'cola-pilha-elet',
      q: 'Na Pilha de Daniell — Zn(s) | Zn²⁺(aq) || Cu²⁺(aq) | Cu(s) — durante o funcionamento, observa-se corretamente que:',
      opts: [
        'A placa de cobre sofre corrosão e os elétrons vão do Cu para o Zn.',
        'A placa de zinco perde massa (ânodo, polo −), a placa de cobre ganha massa (cátodo, polo +), e os elétrons fluem do Zn para o Cu pelo fio externo.',
        'Os elétrons atravessam a ponte salina do cátodo para o ânodo.',
        'A solução de Cu²⁺ fica cada vez mais azul intensa.'
      ],
      ans: 1,
      exp: 'No ânodo (−) o Zn oxida (corrói), enviando e⁻ pelo fio ao cátodo (+) onde Cu²⁺ reduz e se deposita (cor azul diminui). Pela ponte salina migram ÍONS, nunca elétrons!'
    },
    {
      id: 'q21', topic: 'eletroquimica', subtopic: 'Função da Ponte Salina', colaId: 'cola-pilha-elet',
      q: 'O que acontece imediatamente se retirarmos a ponte salina de uma pilha de Daniell em funcionamento, e qual é sua função?',
      opts: [
        'A voltagem dobra, pois a ponte salina gera resistência interna.',
        'A pilha para de gerar corrente, pois a ponte salina mantém a neutralidade elétrica (equilíbrio de cargas) migrando íons entre as duas soluções.',
        'Os cátions Zn²⁺ saltam pelo ar até o béquer do cobre.',
        'A reação se inverte e vira eletrólise espontânea.'
      ],
      ans: 1,
      exp: 'Sem ponte salina, acumula-se excesso de carga positiva no ânodo e negativa no cátodo, travando a saída de novos elétrons. A ponte salina fecha o circuito iônico.'
    },
    {
      id: 'q22', topic: 'eletroquimica', subtopic: 'Cálculo de fem — Slide 20a', colaId: 'cola-tabela-pot',
      q: '[Slide 20] Dados E°red(Sn²⁺/Sn) = −0,13 V e E°red(Cr³⁺/Cr) = −0,74 V, qual é o potencial-padrão (E°cel) da pilha formada por cromo e estanho e quem é o cátodo?',
      opts: [
        'E°cel = +0,61 V; Estanho (Sn) é o cátodo.',
        'E°cel = −0,87 V; Cromo (Cr) é o cátodo.',
        'E°cel = +0,87 V; Cromo (Cr) é o cátodo.',
        'E°cel = +1,09 V; Estanho (Sn) é o cátodo.'
      ],
      ans: 0,
      exp: 'Maior E°red reduz: −0,13 > −0,74 ⇒ Sn é o cátodo e Cr é o ânodo. E°cel = E°red(cátodo) − E°red(ânodo) = (−0,13) − (−0,74) = +0,61 V. (Nunca multiplique E° ao balancear!)'
    },
    {
      id: 'q23', topic: 'eletroquimica', subtopic: 'Cálculo de fem — Slide 20b', colaId: 'cola-tabela-pot',
      q: '[Slide 20] Dados E°red(Au³⁺/Au) = +1,50 V e E°red(Li⁺/Li) = −3,05 V, calcule o E°cel da pilha ouro/lítio e indique sua notação IUPAC correta.',
      opts: [
        'E°cel = +1,55 V | Au | Au³⁺ || Li⁺ | Li',
        'E°cel = +4,55 V | Li(s) | Li⁺(aq) || Au³⁺(aq) | Au(s)',
        'E°cel = −4,55 V | Li(s) | Li⁺(aq) || Au³⁺(aq) | Au(s)',
        'E°cel = +4,55 V | Au(s) | Au³⁺(aq) || Li⁺(aq) | Li(s)'
      ],
      ans: 1,
      exp: 'Au (+1,50 V) tem maior E°red → Cátodo (direita na IUPAC). Li (−3,05 V) → Ânodo (esquerda na IUPAC). E°cel = (+1,50) − (−3,05) = +4,55 V!'
    },
    {
      id: 'q24', topic: 'eletroquimica', subtopic: 'Baterias Aplicadas', colaId: 'cola-corrosao',
      q: 'Sobre as baterias estudadas nos slides (automotiva, íon-lítio e célula a combustível), qual afirmação está CORRETA?',
      opts: [
        'A bateria automotiva possui 6 células de ~2 V ligadas em série (totalizando 12 V), com ânodo de Pb e cátodo de PbO₂.',
        'A célula a combustível de hidrogênio gera grande volume de CO₂ como subproduto.',
        'Na bateria automotiva, as 6 células são ligadas em paralelo para multiplicar a voltagem até 12 V.',
        'Baterias de Ni-Cd não podem ser recarregadas.'
      ],
      ans: 0,
      exp: 'Bateria de carro: 6 pilhas em série × 2 V = 12 V (ligação em série soma voltagens!). A célula a combustível H₂/O₂ gera apenas água como produto.'
    },
    {
      id: 'q25', topic: 'eletroquimica', subtopic: 'Pilha vs Eletrólise (Pegadinha dos Polos)', colaId: 'cola-pilha-elet',
      q: 'Qual é a diferença fundamental de sinais elétricos entre uma PILHA e uma ELETRÓLISE, mantendo sempre a regra CRAO?',
      opts: [
        'Na eletrólise a redução passa a acontecer no ânodo.',
        'Em ambas, Cátodo = Redução e Ânodo = Oxidação; porém na Pilha o Cátodo é (+) e o Ânodo é (−), enquanto na Eletrólise o Cátodo é (−) e o Ânodo é (+).',
        'Na eletrólise os elétrons passam a fluir do cátodo para o ânodo pelo fio externo.',
        'Na pilha o processo é não-espontâneo e exige fonte de corrente contínua.'
      ],
      ans: 1,
      exp: 'CRAO nunca muda! O que inverte é a polaridade (+/−): na eletrólise o polo negativo da fonte liga ao cátodo para atrair cátions (+) e forçá-los a reduzir.'
    },
    {
      id: 'q26', topic: 'eletroquimica', subtopic: 'Eletrólise Ígnea vs Aquosa do NaCl', colaId: 'cola-eletrolise',
      q: 'Qual é a principal diferença nos produtos obtidos no CÁTODO (−) ao realizar a eletrólise do NaCl ÍGNEO (fundido) versus NaCl AQUOSO (em água)?',
      opts: [
        'Em ambos os casos obtém-se sódio metálico puro (Na) no cátodo.',
        'Na ígnea obtém-se sódio metálico (Na); na aquosa a água tem prioridade sobre Na⁺ e libera gás hidrogênio (H₂) + OH⁻ no cátodo.',
        'Na ígnea obtém-se gás cloro (Cl₂) no cátodo; na aquosa obtém-se O₂.',
        'Não há nenhuma diferença, pois a água não participa de reações redox.'
      ],
      ans: 1,
      exp: 'Na ígnea só há Na⁺ e Cl⁻ → cátodo produz Na(s). Na aquosa, metais da família 1A (como Na⁺) perdem na fila de descarga para o H⁺ da água → cátodo produz H₂(g) e deixa o meio básico (NaOH)!'
    },
    {
      id: 'q27', topic: 'eletroquimica', subtopic: 'Leis de Faraday — Slide 27 (Q1)', colaId: 'cola-faraday',
      q: '[Slide 27] A quantidade de eletricidade, expressa em Faradays, necessária para eletrodepositar 28 g de Fe²⁺ (Dado: Fe = 56 g/mol) é igual a:',
      opts: ['1 F', '2 F', '22,4 F', '28 F'],
      ans: 0,
      exp: 'Fe²⁺ + 2e⁻ → Fe: 56 g (1 mol) exigem 2 F. Logo 28 g (0,5 mol) exigem exatamente 1 F!'
    },
    {
      id: 'q28', topic: 'eletroquimica', subtopic: 'Leis de Faraday — Slide 27 (Q2)', colaId: 'cola-faraday',
      q: '[Slide 27] Sabendo que 1 F = 96.500 C, o tempo (em segundos) necessário para eletrodepositar 6,3 g de Cu²⁺ (Cu ≈ 63 g/mol) usando uma corrente de 2 A é de:',
      opts: ['4.825 s', '9.650 s', '19.300 s', '12,6 s'],
      ans: 1,
      exp: '6,3 g de Cu = 0,1 mol. Como Cu²⁺ + 2e⁻ → Cu, são necessários 0,2 mol de e⁻ = 0,2 × 96.500 = 19.300 C. Por Q = i·t ⇒ t = 19.300 / 2 = 9.650 s.'
    },
    {
      id: 'q29', topic: 'eletroquimica', subtopic: 'Leis de Faraday (Aplicação Extra)', colaId: 'cola-faraday',
      q: 'Uma corrente de 5 A atravessa uma solução de AgNO₃ (Ag⁺; MM = 108 g/mol) durante 1930 segundos. Qual a massa de prata (Ag) depositada no cátodo? (1 F = 96.500 C)',
      opts: ['5,4 g', '10,8 g', '21,6 g', '108 g'],
      ans: 1,
      exp: 'Q = i·t = 5 × 1930 = 9.650 C = 0,1 F. Na semirreação Ag⁺ + 1e⁻ → Ag, 1 F deposita 108 g, logo 0,1 F deposita 10,8 g.'
    },
    {
      id: 'q30', topic: 'eletroquimica', subtopic: 'Proteção Catódica (Metal de Sacrifício)', colaId: 'cola-corrosao',
      q: 'Para proteger uma tubulação subterrânea de aço/ferro (E°red = −0,44 V) por proteção catódica, qual metal abaixo pode ser usado como ÂNODO DE SACRIFÍCIO?',
      opts: [
        'Cobre (E°red = +0,34 V)',
        'Prata (E°red = +0,80 V)',
        'Magnésio (E°red = −2,30 V) ou Zinco (E°red = −0,76 V)',
        'Ouro (E°red = +1,50 V)'
      ],
      ans: 2,
      exp: 'O metal de sacrifício precisa ter MENOR potencial de redução (ser mais redutor) que o ferro (−0,44 V) para oxidar no lugar dele! Se ligar cobre ou ouro, o ferro corrói ainda mais rápido!'
    },
    {
      id: 'q31', topic: 'eletroquimica', subtopic: 'Galvanização & Lixo Eletrônico', colaId: 'cola-corrosao',
      q: 'Na Engenharia da Computação, por que contatos de placas e processadores recebem finas camadas de ouro por eletrodeposição, e por que placas antigas são recicladas por eletrólise?',
      opts: [
        'O ouro oxida facilmente formando ferrugem protetora; placas antigas não contêm metais nobres.',
        'O ouro aumenta a condutividade elétrica e a resistência à corrosão (E°red = +1,50 V, muito nobre); a eletrólise permite recuperar ouro, prata, platina e cobre do lixo eletrônico.',
        'O ouro serve como metal de sacrifício de menor E°red que o alumínio.',
        'A eletrodeposição ocorre sem passagem de corrente elétrica.'
      ],
      ans: 1,
      exp: 'Slides 25 e 31–32: metais nobres em finas camadas elevam condutividade, durabilidade e resistência à corrosão; além disso, 1 tonelada de computadores guarda 200–300 g de ouro e 17% de cobre!'
    },

    // --- BALANCEAMENTO & ESTEQUIOMETRIA (5 questões essenciais) ---
    {
      id: 'q32', topic: 'estequiometria', subtopic: 'Balanceamento (Slide 5)', colaId: 'cola-esteq',
      q: 'Qual é a soma dos menores coeficientes inteiros que balanceiam a combustão completa do propano: __ C₃H₈ + __ O₂ → __ CO₂ + __ H₂O?',
      opts: ['9', '11', '13', '15'],
      ans: 2,
      exp: 'Usando MACHO: 1 C₃H₈ + 5 O₂ → 3 CO₂ + 4 H₂O (C:3=3, H:8=8, O:10=6+4). Soma = 1 + 5 + 3 + 4 = 13.'
    },
    {
      id: 'q33', topic: 'estequiometria', subtopic: 'Estequiometria Mol-Mol (Slide 11)', colaId: 'cola-esteq',
      q: '[Slide 11] Na obtenção de alumínio a partir da bauxita (equação não balanceada: Al₂O₃ + C → CO₂ + Al), para 40 mols de Al₂O₃, quantos mols de CO₂ e Al são produzidos?',
      opts: [
        '40 mols de CO₂ e 40 mols de Al',
        '60 mols de CO₂ e 80 mols de Al',
        '80 mols de CO₂ e 60 mols de Al',
        '30 mols de CO₂ e 40 mols de Al'
      ],
      ans: 1,
      exp: 'Balanceando: 2 Al₂O₃ + 3 C → 3 CO₂ + 4 Al. Proporção: 2 mols de Al₂O₃ formam 3 de CO₂ e 4 de Al. Multiplicando por 20 (para 40 mols): 60 mols de CO₂ e 80 mols de Al!'
    },
    {
      id: 'q34', topic: 'estequiometria', subtopic: 'Diagramas de Energia (Slide 8)', colaId: 'cola-esteq',
      q: 'Em um diagrama de energia de uma reação química, quando o patamar dos PRODUTOS está ABAIXO do patamar dos REAGENTES, a reação é:',
      opts: [
        'Endotérmica (ΔH > 0), absorvendo calor.',
        'Exotérmica (ΔH < 0), liberando calor — como todas as reações de combustão.',
        'Impossível de ocorrer por violar Lavoisier.',
        'Uma eletrólise aquosa.'
      ],
      ans: 1,
      exp: 'ΔH = H(produtos) − H(reagentes). Se produtos têm menor energia que reagentes, ΔH < 0 (energia foi liberada na forma de calor → exotérmica).'
    },
    {
      id: 'q35', topic: 'estequiometria', subtopic: 'Rendimento de Reação (Slide 18)', colaId: 'cola-esteq',
      q: '[Slide 18] Na reação 2 Na₂S₂O₃ + I₂ → 2 NaI + Na₂S₄O₆, reagindo 158 g de Na₂S₂O₃ (MM = 158 g/mol) com I₂ suficiente, obtiveram-se 105 g de Na₂S₄O₆ (MM = 270 g/mol). Qual o rendimento aproximado?',
      opts: ['50,0%', '66,5%', '77,8%', '92,0%'],
      ans: 2,
      exp: '158 g = 1 mol de Na₂S₂O₃. Pela proporção 2:1, o teórico seria 0,5 mol de Na₂S₄O₆ = 0,5 × 270 = 135 g. Rendimento = (105 / 135) × 100% = 77,8%.'
    },
    {
      id: 'q36', topic: 'estequiometria', subtopic: 'Reagente Limitante', colaId: 'cola-esteq',
      q: 'Na síntese da água (2 H₂ + O₂ → 2 H₂O), se colocarmos 6 mols de H₂ e 5 mols de O₂ num reator, quem é o reagente limitante e quantos mols de H₂O se formam?',
      opts: [
        'O₂ é limitante; formam-se 10 mols de H₂O.',
        'H₂ é limitante; formam-se 6 mols de H₂O e sobram 2 mols de O₂.',
        'H₂ é limitante; formam-se 3 mols de H₂O.',
        'Nenhum sobra; formam-se 11 mols de H₂O.'
      ],
      ans: 1,
      exp: 'Macete: divida mols pelo coeficiente → H₂: 6/2 = 3 (menor = LIMITANTE!); O₂: 5/1 = 5 (excesso). 6 mols de H₂ consomem 3 mols de O₂ (sobram 2) e formam 6 mols de H₂O.'
    }
  ],

  /* ======================================================================
     DADOS DOS 4 MINI-JOGOS
     ====================================================================== */
  gameNox: [
    { formula: 'H₂<span class="nox-target">S</span>O₄', target: 'S', ans: '+6', opts: ['+2', '+4', '+6', '-2'], rule: '2(+1) + x + 4(−2) = 0 ⇒ x = +6 (Slide 7).' },
    { formula: '<span class="nox-target">Mn</span>O₄⁻', target: 'Mn', ans: '+7', opts: ['+4', '+6', '+7', '+8'], rule: 'x + 4(−2) = −1 ⇒ x = +7 (Slide 7).' },
    { formula: '<span class="nox-target">Al</span>₂O₃', target: 'Al', ans: '+3', opts: ['+1', '+2', '+3', '+6'], rule: '2x + 3(−2) = 0 ⇒ x = +3 (e Al tem NOX fixo +3, Slide 8).' },
    { formula: 'H₃<span class="nox-target">P</span>O₄', target: 'P', ans: '+5', opts: ['+3', '+5', '+7', '-3'], rule: '3(+1) + x + 4(−2) = 0 ⇒ x = +5 (Slide 8).' },
    { formula: '<span class="nox-target">S</span>O₄²⁻', target: 'S', ans: '+6', opts: ['+4', '+6', '+8', '-2'], rule: 'x + 4(−2) = −2 ⇒ x = +6 (Slide 8).' },
    { formula: '<span class="nox-target">Cr</span>₂O₇²⁻', target: 'Cr', ans: '+6', opts: ['+3', '+6', '+7', '+12'], rule: '2x + 7(−2) = −2 ⇒ 2x = +12 ⇒ x = +6 (Slide 8).' },
    { formula: '<span class="nox-target">Cl</span>O⁻', target: 'Cl', ans: '+1', opts: ['-1', '+1', '+3', '+5'], rule: 'Halogênio ligado ao oxigênio muda de −1! x + (−2) = −1 ⇒ x = +1 (Slide 7).' },
    { formula: '<span class="nox-target">O</span>F₂', target: 'O', ans: '+2', opts: ['-2', '-1', '+1', '+2'], rule: 'Exceção clássica: F é sempre −1, logo x + 2(−1) = 0 ⇒ O = +2 (Slide 8).' },
    { formula: 'Na<span class="nox-target">H</span>', target: 'H', ans: '-1', opts: ['+1', '-1', '0', '+2'], rule: 'Hidreto metálico: Na (1A) = +1 fixo, portanto H = −1 (Slide 8).' },
    { formula: 'Ba<span class="nox-target">O</span>₂', target: 'O', ans: '-1', opts: ['-2', '-1', '+1', '0'], rule: 'Peróxido de metal 2A (Ba = +2 fixo): +2 + 2x = 0 ⇒ O = −1 (Slide 8).' },
    { formula: '<span class="nox-target">Fe</span>(s)', target: 'Fe', ans: '0', opts: ['0', '+2', '+3', '-2'], rule: 'Substância simples sempre tem NOX = 0 (Regra 1, Slide 6).' },
    { formula: 'H<span class="nox-target">N</span>O₃', target: 'N', ans: '+5', opts: ['+3', '+4', '+5', '-3'], rule: '+1 + x + 3(−2) = 0 ⇒ x = +5.' },
    { formula: '<span class="nox-target">Pb</span>O₂', target: 'Pb', ans: '+4', opts: ['+2', '+4', '-4', '+1'], rule: 'Cátodo da bateria automotiva! x + 2(−2) = 0 ⇒ Pb = +4 (Slide 16).' },
    { formula: 'K<span class="nox-target">Cl</span>O₃', target: 'Cl', ans: '+5', opts: ['-1', '+3', '+5', '+7'], rule: '+1 + x + 3(−2) = 0 ⇒ x = +5.' }
  ],

  gameRedox: [
    { prompt: 'Na Pilha de Daniell (Zn / Cu), qual é o sinal do ÂNODO e o que ocorre nele?', ans: 'Polo (−) e Oxidação', opts: ['Polo (−) e Oxidação', 'Polo (+) e Oxidação', 'Polo (−) e Redução', 'Polo (+) e Redução'], exp: 'CRAO: Ânodo sempre Oxida. Na PILHA, o ânodo libera elétrons, sendo o polo NEGATIVO (−).' },
    { prompt: 'Na ELETRÓLISE do NaCl fundido, qual é o sinal do CÁTODO e o que ocorre nele?', ans: 'Polo (−) e Redução', opts: ['Polo (+) e Redução', 'Polo (−) e Redução', 'Polo (+) e Oxidação', 'Polo (−) e Oxidação'], exp: 'CRAO: Cátodo sempre Reduz. Na ELETRÓLISE os sinais invertem: Cátodo é o polo NEGATIVO (−) que atrai Na⁺.' },
    { prompt: 'Entre Zn²⁺/Zn (−0,76 V) e Ag⁺/Ag (+0,80 V), montando uma pilha espontânea, quem é o CÁTODO?', ans: 'Prata (Ag⁺ reduz a Ag)', opts: ['Prata (Ag⁺ reduz a Ag)', 'Zinco (Zn reduz)', 'Ambos oxidam', 'Nenhum, E°cel < 0'], exp: 'Maior E°red sempre reduz (Cátodo): +0,80 > −0,76 ⇒ Prata é o cátodo! E°cel = +1,56 V.' },
    { prompt: 'Na reação Zn + Cu²⁺ → Zn²⁺ + Cu, o Zinco metálico (Zn) atua como:', ans: 'Agente Redutor (sofre oxidação)', opts: ['Agente Redutor (sofre oxidação)', 'Agente Oxidante (sofre oxidação)', 'Agente Redutor (sofre redução)', 'Agente Oxidante (sofre redução)'], exp: 'Zn vai de 0 → +2 (sofre oxidação), entregando elétrons para reduzir o Cu²⁺ ⇒ é o Agente Redutor.' },
    { prompt: 'Em QUALQUER célula eletroquímica (pilha OU eletrólise), os elétrons no fio externo sempre viajam:', ans: 'Do Ânodo para o Cátodo', opts: ['Do Ânodo para o Cátodo', 'Do Cátodo para o Ânodo', 'Pela ponte salina', 'Apenas dentro da água'], exp: 'No ânodo os elétrons são produzidos (oxidação) e seguem pelo fio até o cátodo onde são consumidos (redução)!' },
    { prompt: 'Para proteger uma tubulação de Ferro (−0,44 V) contra corrosão, conectamos um bloco de Magnésio (−2,30 V). O Magnésio atua como:', ans: 'Ânodo de sacrifício (oxida no lugar do Fe)', opts: ['Ânodo de sacrifício (oxida no lugar do Fe)', 'Cátodo protegido', 'Ponte salina sólida', 'Agente oxidante'], exp: 'Menor E°red (−2,30 < −0,44) oxida primeiro! O Mg vira ânodo e cede elétrons protegendo o ferro.' },
    { prompt: 'Na eletrólise AQUOSA de NaCl, qual gás é liberado no CÁTODO (−)?', ans: 'Gás Hidrogênio (H₂)', opts: ['Gás Hidrogênio (H₂)', 'Sódio metálico (Na)', 'Gás Cloro (Cl₂)', 'Gás Oxigênio (O₂)'], exp: 'Na⁺ (família 1A) perde na fila de descarga para a água: 2H₂O + 2e⁻ → H₂(g) + 2OH⁻!' },
    { prompt: 'Na notação IUPAC: Cr(s) | Cr³⁺(aq) || Sn²⁺(aq) | Sn(s), qual espécie está sofrendo REDUÇÃO?', ans: 'Sn²⁺ (está à direita da ||)', opts: ['Sn²⁺ (está à direita da ||)', 'Cr(s) (está à esquerda)', 'Cr³⁺', 'A ponte salina'], exp: 'Na IUPAC, sempre escrevemos Ânodo (Oxidação) || Cátodo (Redução). Logo Sn²⁺ reduz a Sn.' },
    { prompt: 'Uma reação com E°cel = −1,20 V pode acontecer?', ans: 'Não espontaneamente — só via Eletrólise (fornecendo > 1,20 V)', opts: ['Não espontaneamente — só via Eletrólise (fornecendo > 1,20 V)', 'Sim, como pilha espontânea', 'Nunca, nem com fonte externa', 'Sim, basta retirar a ponte salina'], exp: 'E°cel < 0 indica reação não-espontânea; precisa de uma fonte CC (eletrólise) vencendo essa ddp.' },
    { prompt: 'Na Pilha de Daniell, para qual lado migram os ÂNIONS (SO₄²⁻) da ponte salina?', ans: 'Para o Ânodo (compensar excesso de Zn²⁺)', opts: ['Para o Ânodo (compensar excesso de Zn²⁺)', 'Para o Cátodo', 'Não se movem', 'Para o fio de cobre'], exp: 'Macete fácil: Ânions vão ao Ânodo; Cátions vão ao Cátodo! Assim mantêm a neutralidade elétrica.' }
  ],

  gameMatch: [
    { prompt: 'CH₄ (Metano — 4 ligações simples)', ans: 'sp³ • Tetraédrica (109,5°)', opts: ['sp³ • Tetraédrica (109,5°)', 'sp² • Trigonal Plana (120°)', 'sp • Linear (180°)', 'sp³d • Bipirâmide'], exp: '4 ligações σ e zero pares isolados → hibridização sp³, tetraédrica, 109°28\'.' },
    { prompt: 'CO₂ (O=C=O)', ans: 'sp • Linear (180°)', opts: ['sp • Linear (180°)', 'sp² • Angular (120°)', 'sp³ • Tetraédrica', 'Ligação Iônica'], exp: '2 ligações duplas (2σ + 2π) → carbono sp, geometria linear (180°).' },
    { prompt: 'SF₆ (Hexafluoreto de enxofre)', ans: 'sp³d² • Octaédrica (90°)', opts: ['sp³d² • Octaédrica (90°)', 'sp³d • Bipiramidal trigonal', 'sp³ • Tetraédrica', 'sp² • Trigonal plana'], exp: 'Exceção ao octeto (12 e⁻ ao redor do S): 6 orbitais híbridos sp³d², geometria octaédrica.' },
    { prompt: 'PCl₅ (Pentacloreto de fósforo)', ans: 'sp³d • Bipiramidal Trigonal', opts: ['sp³d • Bipiramidal Trigonal', 'sp³d² • Octaédrica', 'sp³ • Piramidal', 'sp • Linear'], exp: 'Exceção ao octeto (10 e⁻ no P): 5 orbitais híbridos sp³d, bipirâmide trigonal (90° e 120°).' },
    { prompt: 'He₂ (Molécula de Di-hélio pela TOM)', ans: 'OL = 0 • Molécula NÃO existe', opts: ['OL = 0 • Molécula NÃO existe', 'OL = 1 • Ligação simples', 'OL = 2 • Paramagnética', 'Semicondutor'], exp: '(σ1s)²(σ*1s)² → OL = (2−2)/2 = 0. O antiligante anula o ligante.' },
    { prompt: 'O₂ (Oxigênio gasoso pela TOM)', ans: 'OL = 2 • Paramagnético', opts: ['OL = 2 • Paramagnético', 'OL = 2 • Diamagnético', 'OL = 1 • Diamagnético', 'OL = 0 • Não existe'], exp: '2 elétrons desemparelhados nos orbitais π*2p tornam o O₂ paramagnético (atraído por ímã).' },
    { prompt: 'Silício (Si — Band gap = 106 kJ/mol)', ans: 'Semicondutor (T↑ → Condutividade ↑)', opts: ['Semicondutor (T↑ → Condutividade ↑)', 'Metal (T↑ → Condutividade ↓)', 'Isolante (Band gap > 500 kJ/mol)', 'Cristal Iônico'], exp: 'Band gap ≤ 3 eV (~1,1 eV). Aquecer promove elétrons para a banda de condução.' },
    { prompt: 'Cobre (Cu — [Ar] 3d¹⁰ 4s¹)', ans: 'Metal • Bandas sobrepostas + Exceção d¹⁰s¹', opts: ['Metal • Bandas sobrepostas + Exceção d¹⁰s¹', 'Semicondutor • sp³', 'Isolante • Diamagnético', 'Ligação Iônica'], exp: 'Cobre combina dois tópicos dos slides: exceção [Ar]3d¹⁰4s¹ e metal condutor com bandas sobrepostas!' },
    { prompt: 'H₂O (Água — 2 ligações + 2 pares livres)', ans: 'sp³ • Angular (~104,5°)', opts: ['sp³ • Angular (~104,5°)', 'sp • Linear (180°)', 'sp² • Trigonal Plana (120°)', 'Ligação Metálica'], exp: 'Os 2 pares isolados do oxigênio comprimem o ângulo tetraédrico para ~104,5°.' },
    { prompt: 'LiF (Fluoreto de Lítio)', ans: 'Iônica • Alta Energia de Rede (1030 kJ/mol)', opts: ['Iônica • Alta Energia de Rede (1030 kJ/mol)', 'Covalente apolar • sp', 'Metálica • Band gap = 0', 'TOM • OL = 0'], exp: 'Metal 1A + Ametal 7A → transferência de elétron + cristal estável (Born-Haber ΔH = −594,1 kJ).' },
    { prompt: 'H₂C=CH₂ (Eteno — carbono da dupla)', ans: 'sp² • Trigonal Plana (120°) • 1σ + 1π', opts: ['sp² • Trigonal Plana (120°) • 1σ + 1π', 'sp³ • Tetraédrica • só σ', 'sp • Linear • 1σ + 2π', 'Octaédrica'], exp: 'Cada carbono da dupla tem 3 domínios (sp², 120°) e 1 orbital p livre formando a ligação π.' },
    { prompt: 'Diamante (Band gap = 530 kJ/mol)', ans: 'Isolante • Retículo Covalente (C sp³)', opts: ['Isolante • Retículo Covalente (C sp³)', 'Semicondutor • Band gap ≤ 3 eV', 'Metal • Sobreposição BV/BC', 'Cristal Iônico'], exp: 'Band gap imenso (~5,5 eV) impede que elétrons alcancem a banda de condução.' }
  ]
};
