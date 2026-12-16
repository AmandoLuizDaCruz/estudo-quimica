window.QuimicaApp = window.QuimicaApp || { data: {}, labs: {}, games: {}, ui: {} };

window.QuimicaApp.data.trilha = {
  sprints: {
    sprint: {
      title: 'Modo Sprint (1h30 — Prova em cima da hora!)',
      desc: 'Ordem cirúrgica para maximizar sua nota em pouco tempo: primeiro a base que desbloqueia tudo, depois os simuladores-chave e as questões que mais caem.',
      steps: [
        { num: '15 min', title: 'Base de Ligações + Hibridização', desc: 'Leia o bloco raiz + tabela sp³/sp²/sp e VSEPR.', action: { view: 'teoria', sub: 'lig-base' } },
        { num: '15 min', title: 'TOM + Teoria de Bandas', desc: 'Ordem de ligação (H₂, He₂, O₂) + Metal/Semicondutor/Isolante.', action: { view: 'labs', sub: 'tom' } },
        { num: '20 min', title: 'Base Redox + NOX + Pilha', desc: 'CRAO, 7 regras de NOX e cálculo de E°cel na tabela.', action: { view: 'labs', sub: 'pilha' } },
        { num: '20 min', title: 'Eletrólise + Faraday + Corrosão', desc: 'Inversão de polos, Q = i·t (96.500 C) e metal de sacrifício.', action: { view: 'labs', sub: 'eletrolise' } },
        { num: '20 min', title: 'Cola Oculta + Simulado Rápido', desc: 'Teste a memória na Cola e faça 15 questões comentadas.', action: { view: 'cola' } }
      ]
    },
    completo: {
      title: 'Modo Construção Completa (4h+ — Domínio Real)',
      desc: 'Percorra toda a árvore do básico às ramificações, interaja com os 6 laboratórios animados, jogue os 4 treinos rápidos e finalize com o simulado completo.',
      steps: [
        { num: 'Etapa 1', title: 'Domine Ligações Químicas', desc: 'Apostila + Labs 1, 2 e 3 (Iônica, VSEPR 3D, TOM e Bandas).', action: { view: 'labs', sub: 'ligacoes' } },
        { num: 'Etapa 2', title: 'Domine Eletroquímica', desc: 'Apostila + Labs 4 e 5 (Daniell, E°cel, Eletrólise, Faraday).', action: { view: 'labs', sub: 'pilha' } },
        { num: 'Etapa 3', title: 'Base de Equilíbrio & Estequiometria', desc: 'Balança de Lavoisier + Reagente Limitante e Ponte do Mol.', action: { view: 'labs', sub: 'equilibrio' } },
        { num: 'Etapa 4', title: 'Fixação Ativa nos 4 Mini-Jogos', desc: 'NOX Relâmpago, Radar Redox, Match Molecular e Balanceamento.', action: { view: 'jogos', sub: 'nox' } },
        { num: 'Etapa 5', title: 'Simulado Completo Cronometrado', desc: 'Todas as questões da prova + diagnóstico de pontos fracos.', action: { view: 'jogos', sub: 'simulado' } }
      ]
    }
  },

  modules: [
    {
      id: 'mod-ligacoes',
      theme: 'lig',
      badge: 'FOCO PRINCIPAL (~45% da prova)',
      title: '1. Ligações Químicas',
      rootTag: 'O "MENDEL" DAS LIGAÇÕES QUÍMICAS (A REGRA-MÃE)',
      rootTitle: 'Átomos interagem pela Camada de Valência para BAIXAR sua energia total',
      rootText: 'Toda ligação química é força eletrostática. Átomos isolados (exceto gases nobres, com 8 e⁻ na valência ou 2 no He) têm energia alta. Para ficar estáveis, só existem 3 estratégias com os elétrons de valência: TRANSFERIR (Iônica), COMPARTILHAR (Covalente) ou DESLOCALIZAR num cristal inteiro (Metálica / Bandas). Tudo abaixo é ramificação direta dessa única lógica.',
      branches: [
        {
          id: 'b-ionica',
          title: '1.1 Ligação Iônica & Ciclo de Born-Haber',
          summary: 'Metal perde e⁻ (cátion +), Ametal ganha e⁻ (ânion −). A força real vem da energia de rede que organiza o cristal 3D.',
          why: 'Como nasce da base: quando um átomo segura mal seus e⁻ e o outro puxa forte, transferir e formar um retículo cristalino libera muita energia (ΔH < 0).',
          theoryId: 'lig-ionica',
          labId: 'ligacoes',
          colaId: 'cola-tipos-lig'
        },
        {
          id: 'b-transicao',
          title: '1.2 Metais de Transição & Exceções (Cr, Cu)',
          summary: 'Nem todos seguem o octeto. Orbitais d semipreenchidos (d⁵) ou cheios (d¹⁰) dão estabilidade extra.',
          why: 'Como nasce da base: busca pela menor energia faz o Cr (3d⁵4s¹) e o Cu (3d¹⁰4s¹) "roubarem" 1 elétron do 4s.',
          theoryId: 'lig-transicao',
          labId: 'ligacoes',
          colaId: 'cola-excecoes'
        },
        {
          id: 'b-covalente',
          title: '1.3 Ligação Covalente, Lewis & Curva do H₂',
          summary: 'Compartilhamento de pares de e⁻ (spins opostos). Distância ideal = equilíbrio entre atração núcleo–e⁻ e repulsão núcleo–núcleo.',
          why: 'Como nasce da base: quando os dois átomos puxam e⁻ com força parecida, ninguém doa; compartilhar abaixa a energia até o vale da curva (H₂: 74 pm, −436 kJ/mol).',
          theoryId: 'lig-covalente',
          labId: 'ligacoes',
          colaId: 'cola-covalente'
        },
        {
          id: 'b-hibrid',
          title: '1.4 TLV, Hibridização (sp³, sp², sp), σ/π & Ressonância',
          summary: 'Orbitais atômicos se misturam para formar ligações equivalentes. Duplas (1σ+1π) e triplas (1σ+2π) exigem orbitais p puros.',
          why: 'Como nasce da base: o carbono precisa fazer 4 ligações iguais no CH₄; misturar 1s + 3p gera 4 híbridos sp³. Sobrou orbital p puro? Faz ligação π ou ressonância!',
          theoryId: 'lig-hibrid',
          labId: 'vsepr',
          colaId: 'cola-hibrid'
        },
        {
          id: 'b-vsepr',
          title: '1.5 Geometria Molecular 3D (VSEPR)',
          summary: 'Pares de elétrons têm carga negativa e se repelem, adotando o ângulo mais aberto possível no espaço 3D.',
          why: 'Como nasce da base: é eletrostática pura — 2 nuvens = 180°, 3 = 120°, 4 = 109,5°, 5 = bipirâmide trigonal, 6 = octaédrica.',
          theoryId: 'lig-vsepr',
          labId: 'vsepr',
          colaId: 'cola-hibrid'
        },
        {
          id: 'b-tom',
          title: '1.6 Teoria do Orbital Molecular (TOM) & Magnetismo',
          summary: 'Elétrons deslocalizados na molécula inteira: ondas em fase = ligante (σ), fora de fase = antiligante (σ*). Define Ordem de Ligação e se é Paramagnético.',
          why: 'Como nasce da base: explica o que Lewis não consegue — por que He₂ não existe (OL=0) e por que o O₂ é atraído por ímãs (2 e⁻ desemparelhados em π*).',
          theoryId: 'lig-tom',
          labId: 'tom',
          colaId: 'cola-tom'
        },
        {
          id: 'b-bandas',
          title: '1.7 Ligação Metálica & Teoria de Bandas (Eng. Comp.)',
          summary: 'N átomos juntos criam bandas contínuas: Banda de Valência (BV), Banda de Condução (BC) e Band Gap.',
          why: 'Como nasce da base: é a TOM escalada para bilhões de átomos — o tamanho do Band Gap define Metal, Semicondutor (Si/Ge) e Isolante (Diamante).',
          theoryId: 'lig-bandas',
          labId: 'tom',
          colaId: 'cola-bandas'
        }
      ]
    },
    {
      id: 'mod-eletro',
      theme: 'ele',
      badge: 'FOCO PRINCIPAL (~45% da prova)',
      title: '2. Eletroquímica',
      rootTag: 'O "MENDEL" DA ELETROQUÍMICA (A REGRA-MÃE)',
      rootTitle: 'Tudo é Transferência de Elétrons (OXIDA perde / REDUZ ganha) + Regra CRAO',
      rootText: 'Em qualquer reação eletroquímica alguém perde elétrons (Oxidação = NOX sobe = ocorre SEMPRE no Ânodo) e alguém ganha (Redução = NOX desce = ocorre SEMPRE no Cátodo → CRAO). Só há 2 cenários: se a reação acontece sozinha (ΔE° > 0) temos uma PILHA (gera energia); se precisamos ligar uma fonte para forçá-la, temos ELETRÓLISE (consome energia e inverte o sinal +/− dos polos).',
      branches: [
        {
          id: 'b-nox',
          title: '2.1 Oxirredução, NOX (7 Regras) & Agentes',
          summary: 'NOX é a carga aparente do átomo. Quem oxida é Agente Redutor; quem reduz é Agente Oxidante.',
          why: 'Como nasce da base: sem calcular o NOX você não sabe para onde o elétron foi. É o "quadro de Punnett" da eletroquímica.',
          theoryId: 'ele-nox',
          labId: 'pilha',
          colaId: 'cola-nox'
        },
        {
          id: 'b-pilha',
          title: '2.2 Pilhas (Células Galvânicas), Ponte Salina & IUPAC',
          summary: 'Pilha de Daniell (Zn/Cu): elétrons vão do Ânodo (−) ao Cátodo (+) pelo fio; ponte salina mantém a neutralidade elétrica.',
          why: 'Como nasce da base: separando a oxidação e a redução em dois copos ligados por fio, obrigamos os elétrons a passar pelo circuito e acender a lâmpada.',
          theoryId: 'ele-pilha',
          labId: 'pilha',
          colaId: 'cola-pilha-elet'
        },
        {
          id: 'b-fem',
          title: '2.3 Força Eletromotriz (E°cel) & Baterias Reais',
          summary: 'Tabela de E°red decide quem reduz (maior E°red) e quem oxida (menor). Aplicações: bateria 12V de carro, Li-íon, Ni-Cd, célula a combustível.',
          why: 'Como nasce da base: a diferença de "vontade de puxar elétrons" entre os dois metais gera a voltagem: E°cel = E°red(cátodo) − E°red(ânodo).',
          theoryId: 'ele-fem',
          labId: 'pilha',
          colaId: 'cola-tabela-pot'
        },
        {
          id: 'b-eletrolise',
          title: '2.4 Eletrólise (Ígnea vs Aquosa) & Reciclagem',
          summary: 'Fonte CC força reação não-espontânea. Polos invertem: Cátodo (−) atrai cátions; Ânodo (+) atrai ânions. Na aquosa, água compete!',
          why: 'Como nasce da base: é uma pilha "ao contrário" — injetando energia elétrica, devolvemos elétrons para quem não queria recebê-los (ex.: obter Na, Al, Au de placas).',
          theoryId: 'ele-eletrolise',
          labId: 'eletrolise',
          colaId: 'cola-eletrolise'
        },
        {
          id: 'b-faraday',
          title: '2.5 Eletrólise Quantitativa (Leis de Faraday)',
          summary: 'Relaciona corrente elétrica (A), tempo (s) e massa depositada (g): Q = i·t e 1 mol de e⁻ = 1 F ≈ 96.500 C.',
          why: 'Como nasce da base: cada átomo depositado cobra um "pedágio" exato de elétrons (ex.: Cu²⁺ cobra 2 e⁻). Contando a carga total, sabe-se a massa exata.',
          theoryId: 'ele-faraday',
          labId: 'eletrolise',
          colaId: 'cola-faraday'
        },
        {
          id: 'b-corrosao',
          title: '2.6 Corrosão, Galvanização & Proteção Catódica',
          summary: 'Ferrugem é uma micro-pilha indesejada. Metal de sacrifício (Mg/Zn) tem menor E°red e oxida no lugar do ferro.',
          why: 'Como nasce da base: sabendo quem tem menor E°red, você escolhe um metal "guarda-costas" que vira ânodo e transforma sua tubulação de aço em cátodo protegido.',
          theoryId: 'ele-corrosao',
          labId: 'eletrolise',
          colaId: 'cola-corrosao'
        }
      ]
    },
    {
      id: 'mod-esteq',
      theme: 'est',
      badge: 'BASE DE APOIO (~10% + suporte p/ Faraday)',
      title: '3. Balanceamento & Estequiometria',
      rootTag: 'O "MENDEL" DA ESTEQUIOMETRIA (A REGRA-MÃE)',
      rootTitle: 'Átomos não somem (Lavoisier) e tudo passa pela PONTE DO MOL',
      rootText: 'Toda equação precisa ter o mesmo nº de átomos nos dois lados (equilíbrio de massa). Balanceada a reação, os coeficientes dão a proporção em MOL — e 1 mol converte qualquer grandeza (Massa Molar em g, 6,02×10²³ partículas ou 22,4 L de gás nas CNTP).',
      branches: [
        {
          id: 'b-balanc',
          title: '3.1 Balanceamento, Tipos de Reação & Energia (Exo/Endo)',
          summary: 'Conservação de massa (regra MACHO), síntese/análise/trocas, combustão (ΔH < 0) e leitura de gráficos de energia de ativação.',
          why: 'Como nasce da base: sem balancear a reação (inclusive semirreações redox), qualquer proporção ou conta de Faraday sai errada.',
          theoryId: 'est-balanc',
          labId: 'equilibrio',
          colaId: 'cola-esteq'
        },
        {
          id: 'b-mol',
          title: '3.2 Ponte do Mol, Reagente Limitante & Rendimento',
          summary: 'Conversões Mol↔Massa↔Volume, identificar quem acaba primeiro (limitante) e corrigir perdas reais (Rendimento = Real/Teórico × 100%).',
          why: 'Como nasce da base: receita de bolo — se falta farinha (limitante), o excesso de ovos não faz mais bolo; se algo gruda na forma, o rendimento cai abaixo de 100%.',
          theoryId: 'est-mol',
          labId: 'equilibrio',
          colaId: 'cola-esteq'
        }
      ]
    }
  ],

  glossary: [
    { term: 'Próton, Nêutron e Elétron', cat: 'Base', def: 'Prótons (+) e nêutrons (0) ficam no núcleo; elétrons (−) ficam na eletrosfera. Apenas os elétrons da última camada participam das reações químicas.' },
    { term: 'Cátion (+) vs Ânion (−)', cat: 'Base', def: 'Cátion é o átomo que perdeu elétrons (ficou positivo — lembre do T de +). Ânion é o átomo que ganhou elétrons (ficou negativo).' },
    { term: 'Metal vs Ametal na Tabela Periódica', cat: 'Base', def: 'Metais ocupam esquerda/centro da tabela e tendem a doar elétrons. Ametais ficam no canto superior direito (+ Hidrogênio!) e tendem a ganhar ou compartilhar elétrons.' },
    { term: 'Hidrogênio (Simplificação Prática)', cat: 'Base', def: 'Apesar de estar na coluna 1 por ter Z=1, nas ligações químicas trate-o sempre como AMETAL (faz covalente com ametais e recebe e⁻ de metais em hidretos).' },
    { term: 'Eletronegatividade (F-O-N-Cl-Br-I-S-C-P-H)', cat: 'Base', def: 'Força com que um átomo puxa elétrons em uma ligação química. O Flúor (F) é o campeão absoluto da tabela periódica.' },
    { term: 'Mol (6,02 × 10²³)', cat: 'Base', def: 'O "pacotão" dos químicos (como uma dúzia = 12). 1 mol contém 6,02 × 10²³ partículas e pesa exatamente a Massa Molar (g) da Tabela Periódica.' },
    { term: 'Camada de Valência', cat: 'Ligações', def: 'Última camada eletrônica de um átomo; seus elétrons definem como ele faz ligações químicas.' },
    { term: 'Regra do Octeto', cat: 'Ligações', def: 'Tendência dos átomos representativos ficarem com 8 elétrons na valência (ou 2 na 1ª camada, como H/Li/He) para atingir configuração de gás nobre.' },
    { term: 'Ciclo de Born-Haber', cat: 'Ligações', def: 'Balanço termodinâmico passo a passo que prova que a ligação iônica ocorre pela grande redução de energia (ΔHtotal < 0) ao formar o cristal.' },
    { term: 'Energia de Rede', cat: 'Ligações', def: 'Energia liberada na formação de 1 mol de cristal iônico a partir de íons gasosos (ou necessária para separá-los). Cresce com maior carga e menor raio iônico.' },
    { term: 'Ligação Sigma (σ)', cat: 'Ligações', def: 'Sobreposição frontal de orbitais ao longo do eixo entre núcleos. É a primeira ligação entre dois átomos (mais forte; permite rotação livre se for simples).' },
    { term: 'Ligação Pi (π)', cat: 'Ligações', def: 'Sobreposição lateral de orbitais p não-hibridizados (acima e abaixo do eixo). Aparece na dupla (1σ+1π) e na tripla (1σ+2π); trava a rotação.' },
    { term: 'Hibridização (sp³, sp², sp)', cat: 'Ligações', def: 'Mistura matemática de orbitais atômicos (s, p, d) de um mesmo átomo gerando igual número de orbitais híbridos equivalentes (Pauling).' },
    { term: 'Ressonância Eletrônica', cat: 'Ligações', def: 'Deslocalização de elétrons π por múltiplas posições equivalentes sem mover os núcleos (ex.: SO₃, anel benzênico). A molécula real é um híbrido mais estável.' },
    { term: 'VSEPR', cat: 'Ligações', def: 'Valence Shell Electron Pair Repulsion — modelo que prevê a geometria 3D minimizando a repulsão eletrostática entre pares de elétrons da valência.' },
    { term: 'TOM (Teoria do Orbital Molecular)', cat: 'Ligações', def: 'Modelo onde elétrons de valência ficam deslocalizados sobre toda a molécula via Combinação Linear de Orbitais Atômicos (CLOA), gerando OMs ligantes e antiligantes.' },
    { term: 'Ordem de Ligação (OL)', cat: 'Ligações', def: 'OL = (e⁻ em OMs ligantes − e⁻ em OMs antiligantes) / 2. Se OL = 0 (ex.: He₂), a molécula não é estável e não se forma.' },
    { term: 'Paramagnético vs Diamagnético', cat: 'Ligações', def: 'Paramagnético possui pelo menos 1 elétron desemparelhado (atraído por campo magnético, ex.: O₂). Diamagnético tem todos emparelhados (levemente repelido).' },
    { term: 'Band Gap (Banda Proibida)', cat: 'Ligações', def: 'Diferença de energia entre a Banda de Valência e a Banda de Condução. Zero em metais, ≤ 3 eV em semicondutores (Si, Ge) e alto em isolantes (Diamante).' },
    { term: 'Nível de Fermi', cat: 'Ligações', def: 'Maior nível energético ocupado por elétrons a 0 K em um sólido; referência para o salto térmico para a banda de condução.' },
    { term: 'NOX (Número de Oxidação)', cat: 'Eletroquímica', def: 'Carga elétrica real (em íons) ou aparente (em ligações covalentes) atribuída a cada átomo para rastrear a transferência de elétrons.' },
    { term: 'Oxidação / Agente Redutor', cat: 'Eletroquímica', def: 'Perda de elétrons (NOX aumenta). A espécie que sofre oxidação doa elétrons para outra reduzir, logo é o Agente Redutor.' },
    { term: 'Redução / Agente Oxidante', cat: 'Eletroquímica', def: 'Ganho de elétrons (NOX diminui). A espécie que sofre redução arranca elétrons de outra, logo é o Agente Oxidante.' },
    { term: 'CRAO', cat: 'Eletroquímica', def: 'Mnemônico universal: Cátodo = Redução, Ânodo = Oxidação. Vale SEMPRE, tanto em Pilhas quanto em Eletrólise!' },
    { term: 'Ponte Salina', cat: 'Eletroquímica', def: 'Tubo com eletrólito inerte (ex.: K₂SO₄) que liga as duas semicélulas da pilha, migrando íons para manter o equilíbrio elétrico e permitir o fluxo contínuo de e⁻.' },
    { term: 'Força Eletromotriz (fem / E°cel)', cat: 'Eletroquímica', def: 'Diferença de potencial padrão de uma pilha: E°cel = E°red(cátodo) − E°red(ânodo). Para reação espontânea, E°cel > 0.' },
    { term: 'Eletrólise Ígnea vs Aquosa', cat: 'Eletroquímica', def: 'Ígnea: sal fundido sem água (só descarregam íons do sal). Aquosa: sal dissolvido em água (os íons H⁺ e OH⁻ da água competem na descarga).' },
    { term: 'Constante de Faraday (1 F)', cat: 'Eletroquímica', def: 'Carga elétrica de 1 mol de elétrons: 96.485 C (frequentemente arredondado para 96.500 C em provas). Usada com Q = i · t.' },
    { term: 'Galvanização', cat: 'Eletroquímica', def: 'Revestimento superficial de um metal por outro (ex.: zinco sobre aço ou ouro em contatos eletrônicos) para barrar corrosão e/ou melhorar condutividade.' },
    { term: 'Proteção Catódica (Metal de Sacrifício)', cat: 'Eletroquímica', def: 'Conexão elétrica de um metal mais redutor (menor E°red, como Mg ou Zn) a uma estrutura de ferro; o bloco vira ânodo e oxida no lugar da estrutura.' },
    { term: 'Lei de Lavoisier', cat: 'Estequiometria', def: 'Conservação da massa: na natureza nada se cria nem se perde — o número de átomos de cada elemento nos reagentes deve igualar o dos produtos.' },
    { term: 'Reagente Limitante', cat: 'Estequiometria', def: 'Reagente que se consome completamente primeiro, definindo o máximo de produto que pode ser formado; os outros sobram em excesso.' },
    { term: 'Rendimento da Reação', cat: 'Estequiometria', def: 'Razão percentual entre a massa realmente obtida e a massa teórica prevista pela estequiometria: η = (Real / Teórico) × 100%.' }
  ]
};
