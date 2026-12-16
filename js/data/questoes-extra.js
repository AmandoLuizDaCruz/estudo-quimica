window.QuimicaApp = window.QuimicaApp || { data: {}, labs: {}, games: {}, ui: {} };

// Expansão do Banco para 66 Questões Únicas (Módulo 0 + Ligações + Eletroquímica + Estequiometria)
// + Dados do novo Mini-Jogo: Tabela Periódica (Metal vs Ametal + H vs Gás Nobre)
(function () {
  const Q = window.QuimicaApp.data.questoes;

  // Mapeamento de aula (lessonId) para as 36 questões originais
  const lessonMap = {
    q1: 'aula-1-2', q2: 'aula-1-2', q3: 'aula-1-3', q4: 'aula-1-4', q5: 'aula-1-4',
    q6: 'aula-1-5', q7: 'aula-1-5', q8: 'aula-1-5', q9: 'aula-1-4', q10: 'aula-1-5',
    q11: 'aula-1-6', q12: 'aula-1-6', q13: 'aula-1-6', q14: 'aula-1-6', q15: 'aula-1-6', q16: 'aula-1-6',
    q17: 'aula-2-1', q18: 'aula-2-1', q19: 'aula-2-1', q20: 'aula-2-2', q21: 'aula-2-2',
    q22: 'aula-2-2', q23: 'aula-2-2', q24: 'aula-2-2', q25: 'aula-2-3', q26: 'aula-2-3',
    q27: 'aula-2-3', q28: 'aula-2-3', q29: 'aula-2-3', q30: 'aula-2-4', q31: 'aula-2-4',
    q32: 'aula-3-1', q33: 'aula-3-2', q34: 'aula-3-1', q35: 'aula-3-2', q36: 'aula-3-2'
  };
  Q.simulado.forEach(item => { item.lessonId = lessonMap[item.id] || 'aula-0-1'; });

  const EXTRA_QUESTIONS = [
    // --- MÓDULO 0: ÁTOMO & TABELA PERIÓDICA (10 questões) ---
    {
      id: 'q37', topic: 'base', subtopic: 'Átomo & Valência', lessonId: 'aula-0-1', colaId: 'cola-tabela',
      q: 'Qual partícula subatômica participa diretamente das ligações químicas e das reações de pilhas/eletrólise, e em qual camada do átomo ela atua?',
      opts: [
        'Prótons localizados no núcleo atômico.',
        'Elétrons localizados na camada de valência (última camada ocupada).',
        'Nêutrons localizados na primeira camada interna.',
        'Prótons e nêutrons trocados entre os núcleos.'
      ],
      ans: 1,
      exp: 'O núcleo não muda em reações químicas comuns! Toda ligação química e transferência eletroquímica ocorre exclusivamente pelos elétrons da camada de valência.'
    },
    {
      id: 'q38', topic: 'base', subtopic: 'Cátion vs Ânion', lessonId: 'aula-0-1', colaId: 'cola-tabela',
      q: 'Quando um átomo neutro de Magnésio (Mg) PERDE 2 elétrons durante uma ligação química, no que ele se transforma?',
      opts: [
        'Em um ânion Mg²⁻ de carga negativa.',
        'Em um cátion Mg²⁺ de carga positiva, pois ficou com 2 prótons a mais que elétrons.',
        'Em um gás nobre neutro de carga zero.',
        'Em um átomo de sódio, pois mudou o número de prótons.'
      ],
      ans: 1,
      exp: 'Perder carga negativa (elétrons) deixa o átomo positivo! Macete: CÁTION tem o "T" que parece sinal de + (Mg²⁺).'
    },
    {
      id: 'q39', topic: 'base', subtopic: 'Leitura da Tabela Periódica', lessonId: 'aula-0-2', colaId: 'cola-tabela',
      q: 'Ao consultar a Tabela Periódica, como você descobre imediatamente quantos elétrons um elemento representativo (Famílias 1A a 8A) possui na camada de valência?',
      opts: [
        'Pelo número da linha horizontal (período).',
        'Pelo número da família (coluna 1A = 1 e⁻, 2A = 2 e⁻, ..., 7A = 7 e⁻).',
        'Dividindo a massa atômica por 2.',
        'Somando prótons com nêutrons.'
      ],
      ans: 1,
      exp: 'As linhas (períodos) indicam quantas camadas o átomo tem; as colunas (famílias 1A a 8A) entregam exatamente o nº de elétrons na última camada!'
    },
    {
      id: 'q40', topic: 'base', subtopic: 'Metais vs Ametais na Tabela', lessonId: 'aula-0-2', colaId: 'cola-tabela',
      q: 'Onde ficam localizados os METAIS e os AMETAIS na Tabela Periódica, e qual é a tendência eletrônica de cada grupo?',
      opts: [
        'Metais ficam à esquerda e no centro (tendem a DOAR elétrons); Ametais ficam no canto superior direito + Hidrogênio (tendem a GANHAR ou COMPARTILHAR elétrons).',
        'Metais ficam apenas na última coluna da direita (8A) e nunca reagem.',
        'Ametais ocupam 75% da tabela no centro e conduzem super bem eletricidade.',
        'Metais sempre ganham elétrons virando ânions negativos.'
      ],
      ans: 0,
      exp: 'A "escadinha" do Boro ao Astato divide a tabela: esquerda/centro = Metais (doam e⁻ → cátions +); canto superior direito + H = Ametais (recebem/compartilham e⁻).'
    },
    {
      id: 'q41', topic: 'base', subtopic: 'Hidrogênio Simplificado', lessonId: 'aula-0-2', colaId: 'cola-tabela',
      q: 'Embora o Hidrogênio (H) apareça no topo esquerdo da Tabela Periódica (por ter Z = 1), na prática das ligações químicas (como H₂O, HCl e CH₄) devemos tratá-lo como:',
      opts: [
        'Um metal alcalino igual ao Sódio e Potássio.',
        'Um gás nobre inerte que não faz ligações.',
        'Um AMETAL, fazendo ligações covalentes com outros ametais e recebendo elétron de metais em hidretos (NaH).',
        'Um metal de transição do bloco d.'
      ],
      ans: 2,
      exp: 'Tratar o H como AMETAL simplifica tudo: H + O (ametal + ametal) = Covalente (H₂O); Na + H (metal + ametal) = Iônica (NaH, com H⁻)!'
    },
    {
      id: 'q42', topic: 'base', subtopic: 'Fila de Eletronegatividade', lessonId: 'aula-0-2', colaId: 'cola-tabela',
      q: 'Pela fila prática de eletronegatividade ("Fui Ontem No Clube, Brasil Investiu Só Com Prata Hoje"), quais são os 3 elementos que puxam elétrons com MAIOR força em toda a Tabela Periódica?',
      opts: [
        'Li, Na e K (Família 1A)',
        'F, O e N (Flúor, Oxigênio e Nitrogênio)',
        'He, Ne e Ar (Gases Nobres)',
        'Fe, Cu e Zn (Metais de Transição)'
      ],
      ans: 1,
      exp: 'F > O > N > Cl > Br > I > S > C > P > H. Por isso o Flúor tem sempre NOX −1 e o Oxigênio quase sempre −2!'
    },
    {
      id: 'q43', topic: 'base', subtopic: 'Famílias & Cargas Fixas', lessonId: 'aula-0-2', colaId: 'cola-tabela',
      q: 'O Cálcio (Ca) pertence à Família 2A (Alcalino-Terrosos) e o Cloro (Cl) pertence à Família 7A (Halogênios). Qual tipo de ligação e fórmula eles formam ao se combinarem?',
      opts: [
        'Ligação Covalente, fórmula CaCl.',
        'Ligação Metálica, fórmula Ca₂Cl.',
        'Ligação Iônica (Metal + Ametal), fórmula CaCl₂ (Ca²⁺ doa 1 e⁻ para cada Cl⁻).',
        'Nenhuma ligação, pois ambos são gases nobres.'
      ],
      ans: 2,
      exp: 'Ca é Metal 2A (doa 2 e⁻ → Ca²⁺) e Cl é Ametal 7A (recebe 1 e⁻ → Cl⁻). Pela regra da cruzada: CaCl₂, ligação Iônica!'
    },
    {
      id: 'q44', topic: 'base', subtopic: 'Gases Nobres & Octeto', lessonId: 'aula-0-2', colaId: 'cola-tabela',
      q: 'Por que os Gases Nobres (Família 8A: He, Ne, Ar, Kr, Xe, Rn) são encontrados isolados na natureza e servem de referência para a Regra do Octeto?',
      opts: [
        'Porque possuem exatamente 1 elétron na camada de valência.',
        'Porque já possuem camada de valência completa (8 elétrons, ou 2 no Hélio), apresentando baixíssima energia e alta estabilidade.',
        'Porque são todos metais sólidos pesados.',
        'Porque possuem band gap igual a zero.'
      ],
      ans: 1,
      exp: 'Todos os gases nobres (exceto o He, que fecha a 1ª camada com 2 e⁻) possuem 8 elétrons na última camada — estabilidade máxima.'
    },
    {
      id: 'q45', topic: 'base', subtopic: 'Ametal + Ametal', lessonId: 'aula-1-1', colaId: 'cola-tipos-lig',
      q: 'Qual das opções abaixo contém APENAS substâncias formadas por ligação COVALENTE (Ametal + Ametal, lembrando que H atua como Ametal)?',
      opts: [
        'NaCl, LiF e MgO',
        'H₂O, CO₂, CH₄ e NH₃',
        'CaCl₂, H₂O e Fe(s)',
        'KCl, Al₂O₃ e Cu(s)'
      ],
      ans: 1,
      exp: 'H, O, C e N são todos ametais! Logo H₂O, CO₂, CH₄ e NH₃ são 100% moleculares (covalentes). Na, Li, Mg, Ca, K, Al, Fe e Cu são metais.'
    },
    {
      id: 'q46', topic: 'base', subtopic: 'Identificação de Semicondutores', lessonId: 'aula-0-2', colaId: 'cola-bandas',
      q: 'Quais dois elementos localizados na coluna 4A (fronteira da escadinha da Tabela Periódica) são os semicondutores clássicos citados nos slides da disciplina?',
      opts: [
        'Sódio (Na) e Potássio (K)',
        'Silício (Si) e Germânio (Ge)',
        'Flúor (F) e Cloro (Cl)',
        'Hélio (He) e Neônio (Ne)'
      ],
      ans: 1,
      exp: 'Slide 46: Silício (band gap = 106 kJ/mol) e Germânio (64 kJ/mol) estão exatamente na fronteira da coluna 4A.'
    },

    // --- EXTRA LIGAÇÕES QUÍMICAS (8 questões novas -> 24 no total) ---
    {
      id: 'q47', topic: 'ligacoes', subtopic: 'Propriedades dos Compostos Iônicos', lessonId: 'aula-1-2', colaId: 'cola-tipos-lig',
      q: 'Por que o cloreto de sódio (NaCl) NÃO conduz corrente elétrica no estado sólido, mas conduz muito bem quando dissolvido em água ou fundido?',
      opts: [
        'Porque no sólido não existem íons, apenas átomos neutros covalentes.',
        'Porque no sólido os íons Na⁺ e Cl⁻ estão presos no retículo cristalino; fundidos ou dissolvidos, ficam livres para migrar e transportar carga.',
        'Porque a água transforma o sódio em cobre metálico.',
        'Porque no estado sólido o NaCl tem band gap negativo.'
      ],
      ans: 1,
      exp: 'Para haver corrente elétrica é preciso portadores de carga LIVRES. No cristal sólido os íons ficam travados; em água ou fundidos, ganham mobilidade!'
    },
    {
      id: 'q48', topic: 'ligacoes', subtopic: 'Regra da Cruzada (Fórmula Iônica)', lessonId: 'aula-1-2', colaId: 'cola-tipos-lig',
      q: 'O Alumínio (Al, família 3A → Al³⁺) combina-se com o Oxigênio (O, família 6A → O²⁻) formando a alumina/bauxita. Qual é a fórmula correta desse composto iônico?',
      opts: ['AlO', 'Al₂O', 'Al₂O₃', 'Al₃O₂'],
      ans: 2,
      exp: 'Regra da cruzada (soma das cargas = 0): 2 × (+3) + 3 × (−2) = +6 − 6 = 0 ⇒ Al₂O₃!'
    },
    {
      id: 'q49', topic: 'ligacoes', subtopic: 'Cátions de Metais de Transição', lessonId: 'aula-1-3', colaId: 'cola-excecoes',
      q: 'O Ferro neutro tem configuração [Ar] 3d⁶ 4s². Quando o ferro perde 2 elétrons para virar Fe²⁺, de qual subnível esses 2 elétrons saem primeiro?',
      opts: [
        'Do subnível 4s (camada mais externa), resultando em Fe²⁺ = [Ar] 3d⁶.',
        'Do subnível 3d interno, resultando em [Ar] 3d⁴ 4s².',
        'Do subnível 1s próximo ao núcleo.',
        'Um de cada camada aleatoriamente.'
      ],
      ans: 0,
      exp: 'Ao ionizar metais de transição, os elétrons saem PRIMEIRO da camada de maior número quântico (4s), e só depois do 3d (por isso Fe³⁺ fica [Ar] 3d⁵)!'
    },
    {
      id: 'q50', topic: 'ligacoes', subtopic: 'Contagem de Ligações σ e π', lessonId: 'aula-1-4', colaId: 'cola-covalente',
      q: 'Quantas ligações sigma (σ) e quantas ligações pi (π) existem na molécula de acetileno/etino (H—C≡C—H)?',
      opts: [
        '1 σ e 4 π',
        '3 σ e 2 π',
        '5 σ e 0 π',
        '2 σ e 3 π'
      ],
      ans: 1,
      exp: 'Cada ligação simples (H–C) = 1σ (total 2σ). A ligação tripla (C≡C) = 1σ + 2π. Somando tudo: 3 ligações σ e 2 ligações π!'
    },
    {
      id: 'q51', topic: 'ligacoes', subtopic: 'Geometria da Amônia (NH₃)', lessonId: 'aula-1-5', colaId: 'cola-hibrid',
      q: 'Na molécula de amônia (NH₃), o nitrogênio faz 3 ligações simples com hidrogênios e possui 1 par de elétrons livre (total 4 nuvens). Qual sua hibridização e geometria molecular?',
      opts: [
        'sp² e Trigonal Plana (120°)',
        'sp³ e Piramidal Trigonal (~107°)',
        'sp e Linear (180°)',
        'sp³d e Octaédrica (90°)'
      ],
      ans: 1,
      exp: '4 nuvens (3 ligantes + 1 par livre) ⇒ hibridização sp³. O par livre empurra os 3 H para baixo formando uma pirâmide de ~107°.'
    },
    {
      id: 'q52', topic: 'ligacoes', subtopic: 'TOM — Ordem de Ligação do N₂', lessonId: 'aula-1-6', colaId: 'cola-tom',
      q: 'Na Teoria do Orbital Molecular, a molécula de N₂ possui 8 elétrons de valência em orbitais ligantes e 2 elétrons em orbitais antiligantes (todos emparelhados). Qual sua Ordem de Ligação e magnetismo?',
      opts: [
        'OL = 3 (tripla ligação) e Diamagnético.',
        'OL = 2 (dupla ligação) e Paramagnético.',
        'OL = 5 e Metal condutor.',
        'OL = 0 (não existe).'
      ],
      ans: 0,
      exp: 'OL = (8 − 2) / 2 = 3 (ligação tripla fortíssima N≡N!). Como todos os spins estão emparelhados (↑↓), o N₂ é diamagnético.'
    },
    {
      id: 'q53', topic: 'ligacoes', subtopic: 'Nível de Fermi a 0 K', lessonId: 'aula-1-6', colaId: 'cola-bandas',
      q: 'De acordo com a Teoria de Bandas (Slide 45), onde se encontram os elétrons de um sólido à temperatura de 0 K (zero absoluto)?',
      opts: [
        'Todos na Banda de Condução, pois não há calor.',
        'Todos posicionados na Banda de Valência (até o Nível de Fermi), deixando a Banda de Condução vazia.',
        'Fora do cristal, ionizados no vácuo.',
        'Metade na Banda Proibida e metade no núcleo.'
      ],
      ans: 1,
      exp: 'Slide 45: a 0 K não há energia térmica, então os elétrons ocupam todos os níveis preenchidos abaixo do Nível de Fermi (Banda de Valência), com níveis acima vazios.'
    },
    {
      id: 'q54', topic: 'ligacoes', subtopic: 'Propriedades Magnéticas de Átomos', lessonId: 'aula-1-6', colaId: 'cola-tom',
      q: 'Comparando o Cromo ([Ar] 3d⁵ 4s¹) e o Zinco ([Ar] 3d¹⁰ 4s²) no slide 40, qual é a classificação magnética correta de cada um?',
      opts: [
        'Ambos são diamagnéticos.',
        'Cromo é fortemente PARAMAGNÉTICO (6 elétrons desemparelhados!) e Zinco é DIAMAGNÉTICO (todos os elétrons emparelhados).',
        'Zinco é paramagnético e Cromo é diamagnético.',
        'Nenhum metal possui propriedade magnética.'
      ],
      ans: 1,
      exp: 'Paramagnetismo decorre de elétrons desemparelhados (Cr tem 5 em 3d + 1 em 4s = 6!). Já o Zn (3d¹⁰ 4s²) tem todas as caixinhas completas (↑↓) → Diamagnético!'
    },

    // --- EXTRA ELETROQUÍMICA (9 questões novas -> 24 no total) ---
    {
      id: 'q55', topic: 'eletroquimica', subtopic: 'NOX do Manganês (Slide 7)', lessonId: 'aula-2-1', colaId: 'cola-nox',
      q: '[Slide 7] Determine o NOX do Manganês (Mn) no íon permanganato (MnO₄⁻):',
      opts: ['+2', '+4', '+6', '+7'],
      ans: 3,
      exp: 'Soma das cargas = carga do íon (−1): x + 4(−2) = −1 ⇒ x − 8 = −1 ⇒ x = +7!'
    },
    {
      id: 'q56', topic: 'eletroquimica', subtopic: 'NOX em Peróxidos', lessonId: 'aula-2-1', colaId: 'cola-nox',
      q: 'Qual é o número de oxidação (NOX) do Oxigênio na água oxigenada (H₂O₂) e no peróxido de bário (BaO₂)?',
      opts: ['−2', '−1', '+1', '+2'],
      ans: 1,
      exp: 'Slide 8: em peróxidos (H₂O₂, Na₂O₂, BaO₂), o oxigênio foge da regra geral e tem NOX = −1! Confira: Ba (+2) + 2·x = 0 ⇒ x = −1.'
    },
    {
      id: 'q57', topic: 'eletroquimica', subtopic: 'Migração na Ponte Salina', lessonId: 'aula-2-2', colaId: 'cola-pilha-elet',
      q: 'Numa Pilha de Daniell usando ponte salina de K₂SO₄(aq), para qual semicélula migram os cátions K⁺ e os ânions SO₄²⁻, respectivamente?',
      opts: [
        'K⁺ vai para o Cátodo (Cu) e SO₄²⁻ vai para o Ânodo (Zn).',
        'K⁺ vai para o Ânodo (Zn) e SO₄²⁻ vai para o Cátodo (Cu).',
        'Ambos ficam parados no meio da ponte.',
        'Ambos sobem pelo fio metálico até a lâmpada.'
      ],
      ans: 0,
      exp: 'Macete: Cátions (K⁺) vão ao Cátodo (repor a carga positiva dos Cu²⁺ que viraram Cu sólido); Ânions (SO₄²⁻) vão ao Ânodo (compensar excesso de Zn²⁺)!'
    },
    {
      id: 'q58', topic: 'eletroquimica', subtopic: 'Cálculo de fem — Pilha Zn/Ag', lessonId: 'aula-2-2', colaId: 'cola-tabela-pot',
      q: 'Usando a tabela do slide 19 — E°red(Ag⁺/Ag) = +0,80 V e E°red(Zn²⁺/Zn) = −0,76 V — qual é o E°cel de uma pilha de Zinco e Prata?',
      opts: ['+0,04 V', '+1,56 V', '+2,36 V', '−1,56 V'],
      ans: 1,
      exp: 'Ag (+0,80) > Zn (−0,76) ⇒ Ag é Cátodo e Zn é Ânodo. E°cel = (+0,80) − (−0,76) = +1,56 V! (Lembre: NÃO multiplique +0,80 por 2 ao balancear os elétrons!)'
    },
    {
      id: 'q59', topic: 'eletroquimica', subtopic: 'Espontaneidade de Reação Redox', lessonId: 'aula-2-2', colaId: 'cola-tabela-pot',
      q: 'Uma colher de Cobre (E°red = +0,34 V) é mergulhada em uma solução de sulfato de zinco, Zn²⁺ (E°red = −0,76 V). O cobre vai corroer espontaneamente?',
      opts: [
        'Sim, pois E°cel = +1,10 V.',
        'Não! Para o Cu oxidar e o Zn²⁺ reduzir, teríamos E°cel = (−0,76) − (+0,34) = −1,10 V (< 0, não espontâneo!).',
        'Sim, formando gás hidrogênio instantaneamente.',
        'Sim, mas apenas no escuro.'
      ],
      ans: 1,
      exp: 'O contrário (Zn sólido em solução de Cu²⁺) é espontâneo (+1,10 V). Já Cu sólido em Zn²⁺ dá E°cel = −1,10 V (< 0) → reação NÃO ocorre espontaneamente!'
    },
    {
      id: 'q60', topic: 'eletroquimica', subtopic: 'Célula a Combustível (Slide 17)', lessonId: 'aula-2-2', colaId: 'cola-corrosao',
      q: 'Por que células a combustível de hidrogênio (H₂ + ½O₂ → H₂O) foram usadas em espaçonaves tripuladas como Gemini e Apollo?',
      opts: [
        'Porque produzem gás cloro útil para propulsão.',
        'Porque convertem energia química em elétrica com alta eficiência e geram apenas água pura (sem poluentes), que podia até ser bebida pelos astronautas.',
        'Porque funcionam sem transferência de elétrons.',
        'Porque usam placas pesadas de chumbo-ácido de 12 V.'
      ],
      ans: 1,
      exp: 'Slide 17: reação limpa com alta eficiência gerando eletricidade (ΔE = 0,9 V por célula) e exclusivamente H₂O!'
    },
    {
      id: 'q61', topic: 'eletroquimica', subtopic: 'Eletrólise Aquosa — Produto Secundário', lessonId: 'aula-2-3', colaId: 'cola-eletrolise',
      q: 'Na eletrólise em solução aquosa de NaCl (Slide 23), além dos gases Cl₂(g) no ânodo e H₂(g) no cátodo, qual substância importante se forma na solução residual?',
      opts: [
        'Ácido clorídrico (HCl), deixando a solução ácida.',
        'Hidróxido de sódio (NaOH — soda cáustica), pois sobram íons Na⁺ e OH⁻ deixando o meio básico.',
        'Sódio metálico sólido no fundo do tanque.',
        'Água destilada pura.'
      ],
      ans: 1,
      exp: 'Como H⁺ da água reduz a H₂ e Cl⁻ oxida a Cl₂, sobram na solução Na⁺ e OH⁻ = NaOH(aq), um dos processos mais importantes da indústria química!'
    },
    {
      id: 'q62', topic: 'eletroquimica', subtopic: 'Faraday — Conversão de Tempo (Pegadinha!)', lessonId: 'aula-2-3', colaId: 'cola-faraday',
      q: 'Na fórmula Q = i · t das Leis de Faraday, uma cuba eletrolítica funciona com corrente de 10 A durante 10 MINUTOS. Qual é a carga total Q em Coulombs?',
      opts: ['100 C', '600 C', '6.000 C', '96.500 C'],
      ans: 2,
      exp: 'Pegadinha clássica: t SEMPRE em SEGUNDOS! 10 minutos = 10 × 60 = 600 s. Logo Q = 10 A × 600 s = 6.000 C!'
    },
    {
      id: 'q63', topic: 'eletroquimica', subtopic: 'Faraday — Alumínio (Al³⁺)', lessonId: 'aula-2-3', colaId: 'cola-faraday',
      q: 'Na eletrólise ígnea da bauxita (Al³⁺ + 3e⁻ → Al; MM = 27 g/mol), quantos Faradays são necessários para produzir 54 g (2 mols) de alumínio metálico?',
      opts: ['2 F', '3 F', '6 F', '27 F'],
      ans: 2,
      exp: 'Cada 1 mol de Al (27 g) exige 3 F (pois a carga é 3+). Para 54 g (2 mols de Al): 2 × 3 F = 6 Faradays!'
    },

    // --- EXTRA BALANCEAMENTO & ESTEQUIOMETRIA (3 questões novas -> 8 no total) ---
    {
      id: 'q64', topic: 'estequiometria', subtopic: 'Conceito de Mol & Massa Molar', lessonId: 'aula-3-2', colaId: 'cola-esteq',
      q: 'Sabendo que a massa molar da água (H₂O) é 18 g/mol, quantos mols e aproximadamente quantas moléculas existem em 36 g de água?',
      opts: [
        '1 mol e 6,02 × 10²³ moléculas',
        '2 mols e 1,204 × 10²⁴ moléculas (2 × 6,02 × 10²³)',
        '18 mols e 22,4 L',
        '0,5 mol e 3,01 × 10²³ moléculas'
      ],
      ans: 1,
      exp: 'Ponte do Mol: 36 g ÷ 18 g/mol = 2 mols. Cada mol tem 6,02×10²³ moléculas → 2 × 6,02×10²³ = 1,204×10²⁴ moléculas!'
    },
    {
      id: 'q65', topic: 'estequiometria', subtopic: 'Volume Molar CNTP (Slide 15)', lessonId: 'aula-3-2', colaId: 'cola-esteq',
      q: 'Nas CNTP (onde 1 mol de qualquer gás ocupa 22,4 L), qual volume é ocupado por 3 mols de gás dióxido de carbono (CO₂)?',
      opts: ['22,4 L', '44,8 L', '67,2 L', '132,0 L'],
      ans: 2,
      exp: 'Ponte do Mol: 1 mol = 22,4 L ⇒ 3 mols × 22,4 L = 67,2 L!'
    },
    {
      id: 'q66', topic: 'estequiometria', subtopic: 'Tipos de Reações Inorgânicas (Slide 3)', lessonId: 'aula-3-1', colaId: 'cola-esteq',
      q: 'Observe a reação de decomposição térmica do calcário: CaCO₃ → CaO + CO₂. Qual tipo de reação inorgânica ela representa?',
      opts: [
        'Síntese ou Adição',
        'Análise ou Decomposição (1 reagente se quebra em 2+ produtos)',
        'Simples Troca',
        'Dupla Troca'
      ],
      ans: 1,
      exp: 'Slide 3: quando uma única substância (S) se divide em duas ou mais (A + B), trata-se de Análise ou Decomposição!'
    }
  ];

  Q.simulado.push(...EXTRA_QUESTIONS);

  // NOVO MINI-JOGO: Tabela Periódica (Metal vs Ametal + H vs Gás Nobre!)
  Q.gameTabela = [
    { prompt: 'H (Hidrogênio — Z = 1)', ans: 'Ametal (Simplificado!) • Covalente c/ ametais', opts: ['Ametal (Simplificado!) • Covalente c/ ametais', 'Metal Alcalino (1A) • Ligação Metálica', 'Gás Nobre • Não reage', 'Metal de Transição (Bloco d)'], exp: 'Apesar de morar no canto esquerdo por ter Z=1, nas ligações químicas trate o H sempre como AMETAL (ex.: H₂O, HCl, CH₄)!' },
    { prompt: 'Na (Sódio — Família 1A)', ans: 'Metal Alcalino • Doa 1 e⁻ (Na⁺)', opts: ['Metal Alcalino • Doa 1 e⁻ (Na⁺)', 'Ametal • Ganha 1 e⁻ (Na⁻)', 'Gás Nobre • 8 e⁻', 'Halogênio (7A)'], exp: 'Lado esquerdo da tabela (1A) = Metal! Tem 1 e⁻ na valência e doa fácil virando cátion Na⁺.' },
    { prompt: 'Cl (Cloro — Família 7A)', ans: 'Ametal (Halogênio) • 7 e⁻ na valência', opts: ['Ametal (Halogênio) • 7 e⁻ na valência', 'Metal Alcalino-Terroso • Doa 2 e⁻', 'Gás Nobre • Estável', 'Metal de Transição'], exp: 'Canto superior direito (7A): falta só 1 elétron para 8! Ganha 1 e⁻ (Cl⁻) ou compartilha 1 par.' },
    { prompt: 'He (Hélio — Família 8A)', ans: 'Gás Nobre • Estável com 2 e⁻', opts: ['Gás Nobre • Estável com 2 e⁻', 'Ametal reativo • Precisa de 6 e⁻', 'Metal Alcalino', 'Semicondutor'], exp: 'Última coluna (8A): fecha a 1ª camada com 2 elétrons e já é totalmente estável (por isso He₂ não existe!).' },
    { prompt: 'O (Oxigênio — Família 6A)', ans: 'Ametal (Calcogênio) • 6 e⁻ na valência', opts: ['Ametal (Calcogênio) • 6 e⁻ na valência', 'Metal • Doa 6 e⁻', 'Gás Nobre', 'Metal de Transição'], exp: 'Família 6A no canto superior direito! 2º mais eletronegativo da tabela (F-O-N), precisa de 2 elétrons.' },
    { prompt: 'Ca (Cálcio — Família 2A)', ans: 'Metal Alcalino-Terroso • Doa 2 e⁻ (Ca²⁺)', opts: ['Metal Alcalino-Terroso • Doa 2 e⁻ (Ca²⁺)', 'Ametal • Recebe 2 e⁻', 'Gás Nobre', 'Halogênio'], exp: 'Coluna 2A (esquerda) = Metal! Doa seus 2 elétrons da valência virando Ca²⁺ (ex.: CaCl₂).' },
    { prompt: 'F (Flúor — Família 7A)', ans: 'Ametal • Campeão de Eletronegatividade (NOX −1)', opts: ['Ametal • Campeão de Eletronegatividade (NOX −1)', 'Metal • Menor E°red da tabela', 'Gás Nobre', 'Semicondutor (4A)'], exp: 'F-O-N-Cl-Br-I-S-C-P-H! O Flúor puxa elétrons mais forte que qualquer outro elemento (sempre NOX −1).' },
    { prompt: 'Cu (Cobre — Bloco Central d)', ans: 'Metal de Transição • Exceção [Ar] 3d¹⁰ 4s¹', opts: ['Metal de Transição • Exceção [Ar] 3d¹⁰ 4s¹', 'Ametal • Família 6A', 'Gás Nobre', 'Isolante elétrico'], exp: 'Centro da tabela (Bloco d)! É uma das 2 exceções obrigatórias dos slides (junto com o Cr) e ótimo condutor!' },
    { prompt: 'Si (Silício — Coluna 4A na Escadinha)', ans: 'Semicondutor (Fronteira 4A • Gap 106 kJ/mol)', opts: ['Semicondutor (Fronteira 4A • Gap 106 kJ/mol)', 'Metal Alcalino (1A)', 'Gás Nobre (8A)', 'Halogênio (7A)'], exp: 'Na escadinha da coluna 4A! Faz 4 ligações covalentes e tem Band Gap ≤ 3 eV → base dos chips de computador!' },
    { prompt: 'Mg (Magnésio — Família 2A)', ans: 'Metal • Doa 2 e⁻ (Usado como Metal de Sacrifício!)', opts: ['Metal • Doa 2 e⁻ (Usado como Metal de Sacrifício!)', 'Ametal • Recebe 2 e⁻', 'Gás Nobre', 'Halogênio'], exp: 'Família 2A (esquerda): Metal muito redutor (E° = −2,30 V), perfeito para proteger tubulações de ferro!' },
    { prompt: 'Ne (Neônio — Família 8A)', ans: 'Gás Nobre • 8 e⁻ na valência (Octeto cheio)', opts: ['Gás Nobre • 8 e⁻ na valência (Octeto cheio)', 'Ametal • Faz ligação tripla', 'Metal Alcalino', 'Metal de Transição'], exp: 'Família 8A = 8 elétrons na última camada → estável sozinho na natureza!' },
    { prompt: 'C (Carbono — Família 4A)', ans: 'Ametal • 4 e⁻ na valência (Faz cadeias sp³/sp²/sp)', opts: ['Ametal • 4 e⁻ na valência (Faz cadeias sp³/sp²/sp)', 'Metal Alcalino-Terroso', 'Gás Nobre', 'Metal de Transição'], exp: 'Coluna 4A à direita da escadinha: compartilha 4 elétrons formando milhões de cadeias covalentes!' }
  ];
})();
