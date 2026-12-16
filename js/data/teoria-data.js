window.QuimicaApp = window.QuimicaApp || { data: {}, labs: {}, games: {}, ui: {} };

window.QuimicaApp.data.teoria = {
  chapters: [
    {
      id: 'cap-ligacoes',
      title: '1. Ligações Químicas',
      theme: 'lig',
      sections: [
        {
          id: 'lig-base',
          title: '1.1 A Base: Camada de Valência & Regra do Octeto',
          badge: 'Fundamento',
          labLink: 'ligacoes',
          html: `
            <p>Quando dois átomos colidem, apenas as fronteiras de suas <strong>camadas de valência</strong> (última camada eletrônica) interagem. Em <strong>todos</strong> os tipos de ligação química, a cola que mantém a matéria unida é de natureza essencialmente <strong>eletrostática</strong> (atração entre cargas opostas que reduz a energia potencial do sistema).</p>
            <p>Na natureza, quase todos os elementos aparecem ligados — os únicos normalmente encontrados isolados são os <strong>gases nobres</strong> (He, Ne, Ar, Kr, Xe, Rn), que já possuem 8 elétrons na última camada (ou 2 no Hélio).</p>
            <div class="callout why">
              <div class="callout-title">💡 A Ideia Raiz (Regra do Octeto de G. Lewis)</div>
              Átomos se ligam <strong>doando</strong> (ligação iônica), <strong>compartilhando</strong> (ligação covalente) ou <strong>deslocalizando</strong> (ligação metálica) elétrons de valência para alcançar uma configuração eletrônica mais estável (em geral, semelhante à do gás nobre mais próximo: 8 e⁻ na valência, ou 2 e⁻ na 1ª camada).
            </div>
            <ul>
              <li><strong>Símbolos de Lewis (Grupo A):</strong> o número da família (1A a 7A) diz exatamente quantos pontos (elétrons de valência) o elemento tem. Ex.: Grupo 1A (Li·), Grupo 2A (·Ca·), Grupo 6A (6 e⁻), Grupo 7A (7 e⁻).</li>
              <li><strong>A causa real de qualquer ligação:</strong> não é "vontade" do átomo, e sim a <strong>diminuição de energia potencial</strong> do sistema ligado em comparação aos átomos isolados.</li>
            </ul>
          `
        },
        {
          id: 'lig-ionica',
          title: '1.2 Ligação Iônica, Ciclo de Born-Haber & Energia de Rede',
          badge: 'Iônica',
          labLink: 'ligacoes',
          html: `
            <p>Ocorre pela <strong>transferência definitiva</strong> de um ou mais elétrons da camada de valência de um átomo (em geral <strong>metal</strong>, com baixa energia de ionização) para outro (em geral <strong>ametal</strong>, com alta afinidade eletrônica).</p>
            <ul>
              <li>Quem <strong>perde</strong> elétrons vira um <strong>cátion (+)</strong>: ex. <span class="chem">Li (1s<sup>2</sup>2s<sup>1</sup>) → Li<sup>+</sup> (1s<sup>2</sup>) + e<sup>−</sup></span>.</li>
              <li>Quem <strong>ganha</strong> elétrons vira um <strong>ânion (−)</strong>: ex. <span class="chem">F (1s<sup>2</sup>2s<sup>2</sup>2p<sup>5</sup>) + e<sup>−</sup> → F<sup>−</sup> (1s<sup>2</sup>2s<sup>2</sup>2p<sup>6</sup>)</span>.</li>
              <li>Exemplos dos slides: <span class="chem">LiF</span> (1:1), <span class="chem">CaCl<sub>2</sub></span> (Ca doa 2 e⁻ para dois Cl), <span class="chem">Li<sub>2</sub>O</span> (dois Li doam 1 e⁻ cada para o O).</li>
            </ul>
            <div class="callout why">
              <div class="callout-title">⚡ Ciclo de Born-Haber (Por que o cristal se forma?)</div>
              Arrancar um elétron do Li custa energia (+520 kJ) e o F devolve apenas −328 kJ. O que torna o <span class="chem">LiF(s)</span> super estável é a <strong>Energia de Rede</strong> (−1017 kJ) liberada quando milhões de íons Li<sup>+</sup> e F<sup>−</sup> se encaixam num <strong>retículo cristalino 3D</strong>!
              <div class="step-box">ΔH°total = ΔH1(sublim. Li: +155,2) + ΔH2(dissoc. ½F₂: +75,3) + ΔH3(ioniz. Li: +520) + ΔH4(afin. F: −328) + ΔH5(rede: −1017) = −594,1 kJ (altamente exotérmico!)</div>
            </div>
            <p><strong>Energia de Rede & Retículos Cristalinos:</strong> compostos iônicos não formam "moléculas isoladas", mas retículos cristalinos (ex.: <span class="chem">NaCl</span>, <span class="chem">CsCl</span>, <span class="chem">ZnS</span>, <span class="chem">CaF<sub>2</sub></span>). Pela Lei de Coulomb (<span class="chem">E ∝ (q<sub>1</sub> · q<sub>2</sub>) / d</span>), a energia de rede aumenta drasticamente com <strong>maiores cargas</strong> e <strong>menores raios iônicos</strong>:</p>
            <ul>
              <li>Cargas +1/−1: <span class="chem">LiF</span> (1030 kJ/mol) &gt; <span class="chem">NaCl</span> (788) &gt; <span class="chem">CsI</span> (600) — íons maiores ficam mais distantes → rede mais fraca.</li>
              <li>Cargas +2/−2 e +3/−3: <span class="chem">MgO</span> (3795 kJ/mol) e <span class="chem">ScN</span> (7547 kJ/mol) — cargas maiores disparam a atração!</li>
            </ul>
            <p><strong>Outros tipos de retículos cristalinos (slide 13):</strong> <em>Metálico</em> (só metais), <em>Covalente</em> (rede contínua de ligações covalentes, ex. diamante) e <em>Molecular</em> (moléculas covalentes mantidas juntas por interações intermoleculares, ex. gelo).</p>
          `
        },
        {
          id: 'lig-transicao',
          title: '1.3 Metais de Transição & Exceções de Distribuição (Cr, Cu)',
          badge: 'Pegadinha de Prova',
          labLink: 'ligacoes',
          html: `
            <p>Quando <strong>elementos de transição</strong> (bloco <em>d</em> ou <em>f</em>) formam íons, a regra do octeto frequentemente <strong>não é obedecida</strong>. Eles podem formar configurações de <em>pseudogás-nobre</em> (como <span class="chem">Cu<sup>+</sup>, Ag<sup>+</sup>, Zn<sup>2+</sup>, Cd<sup>2+</sup></span> com subnível <em>d</em><sup>10</sup> completo) ou múltiplos estados de oxidação (ex.: Mn de +2 até +7; Fe com +2 e +3).</p>
            <div class="callout trap">
              <div class="callout-title">⚠️ Regra + Exceções Clássicas dos Slides (Cr e Cu)</div>
              Os elementos de transição preenchem primeiro os orbitais <strong>4s</strong> e depois os <strong>3d</strong> — <strong>EXCETO o Cromo (Cr) e o Cobre (Cu)</strong>! Por quê? Porque orbitais <strong>3d semipreenchidos (d<sup>5</sup>)</strong> ou <strong>totalmente preenchidos (d<sup>10</sup>)</strong> são mais estáveis energeticamente do que um 4s cheio:
              <div class="step-box">Cromo (Cr, Z=24): esperado [Ar] 3d⁴ 4s²  ──►  REAL: [Ar] 3d⁵ 4s¹  (5 elétrons desemparelhados em d + 1 em s)
Cobre (Cu, Z=29): esperado [Ar] 3d⁹ 4s²  ──►  REAL: [Ar] 3d¹⁰ 4s¹ (d completo + 1 elétron desemparelhado em s)</div>
              <strong>Atenção ao formar cátions:</strong> ao perder elétrons, os metais de transição perdem <strong>primeiro os elétrons do orbital 4s</strong> (camada mais externa), e só depois do 3d! Ex.: Fe = [Ar] 3d<sup>6</sup>4s<sup>2</sup> → Fe<sup>2+</sup> = [Ar] 3d<sup>6</sup> → Fe<sup>3+</sup> = [Ar] 3d<sup>5</sup>.
            </div>
          `
        },
        {
          id: 'lig-covalente',
          title: '1.4 Ligação Covalente, Curva do H₂ & Ordem de Ligação',
          badge: 'Covalente',
          labLink: 'ligacoes',
          html: `
            <p>Na ligação covalente, dois átomos <strong>compartilham pares de elétrons</strong> (com spins opostos/emparelhados). A densidade eletrônica se concentra na região <strong>entre os dois núcleos positivos</strong>, gerando uma força de atração núcleo–elétron que vence a repulsão núcleo–núcleo e elétron–elétron.</p>
            <ul>
              <li><strong>Curva de Energia Potencial do H<sub>2</sub> (slide 16):</strong>
                <ul>
                  <li>Muito distantes → nenhuma sobreposição, energia ≈ 0.</li>
                  <li>Aproximando → sobreposição dos orbitais 1s, energia cai até o mínimo em <strong>74 pm</strong> (comprimento da ligação) liberando <strong>−436 kJ/mol</strong> (energia da ligação).</li>
                  <li>Mais perto que 74 pm → repulsão entre os prótons dos núcleos faz a energia disparar!</li>
                </ul>
              </li>
              <li><strong>Estruturas de Lewis:</strong> cada par compartilhado vira um traço (–). Ex.: <span class="chem">H–H</span>, <span class="chem">H–Cl</span>, <span class="chem">CH<sub>4</sub></span>, <span class="chem">NH<sub>3</sub></span> (1 par livre no N), <span class="chem">H<sub>2</sub>O</span> (2 pares livres no O).</li>
              <li><strong>Ligações Múltiplas (Simples, Dupla, Tripla):</strong> quanto mais pares compartilhados entre dois átomos, <strong>menor o comprimento</strong> (núcleos mais puxados) e <strong>maior a energia de ligação</strong>:
                <div class="step-box">C–C (ordem 1): 154 pm | 370 kJ/mol     N–N: 1,47 Å
C=C (ordem 2): 137 pm | 699 kJ/mol     N=N: 1,24 Å
C≡C (ordem 3): 120 pm | 960 kJ/mol     N≡N: 1,10 Å</div>
              </li>
            </ul>
          `
        },
        {
          id: 'lig-hibrid',
          title: '1.5 TLV, Hibridização, Ligações σ / π, Exceções & Ressonância',
          badge: 'Cadeias & Orbitais',
          labLink: 'vsepr',
          html: `
            <p><strong>Teoria da Ligação de Valência (TLV):</strong> uma ligação covalente se forma quando um orbital atômico de um átomo <strong>se sobrepõe</strong> ao orbital do átomo vizinho, acomodando dois elétrons de spins opostos na região comum.</p>
            <p><strong>Hibridização (Linus Pauling):</strong> no estado fundamental o carbono é <span class="chem">2s<sup>2</sup> 2p<sup>2</sup></span> (só 2 elétrons desemparelhados), mas no metano (<span class="chem">CH<sub>4</sub></span>) faz <strong>4 ligações idênticas</strong>. Pauling propôs que 1 elétron do 2s é promovido para o 2p vazio e os orbitais se <em>misturam</em> formando <strong>orbitais híbridos de mesma energia</strong> (sempre: <em>nº de orbitais híbridos = nº de orbitais atômicos misturados</em>).</p>
            <ul>
              <li><strong>Carbono sp<sup>3</sup>:</strong> mistura 1s + 3p → 4 híbridos iguais (109°28', tetraédrica). Só faz ligações <strong>simples (σ)</strong>.</li>
              <li><strong>Carbono sp<sup>2</sup>:</strong> mistura 1s + 2p → 3 híbridos (120°, trigonal plana) + <strong>1 orbital p não-hibridizado</strong> que forma a ligação <strong>π</strong> da dupla (1σ + 1π).</li>
              <li><strong>Carbono sp:</strong> mistura 1s + 1p → 2 híbridos (180°, linear) + <strong>2 orbitais p não-hibridizados</strong> para formar 1 tripla (1σ + 2π) ou 2 duplas (ex.: <span class="chem">O=C=O</span>).</li>
              <li><strong>Exceções ao Octeto (Octeto Expandido — slides 25–26):</strong> elementos do 3º período têm orbitais <em>3d</em> disponíveis:
                <ul>
                  <li><strong>Fósforo (<span class="chem">PCl<sub>5</sub></span>):</strong> promove 1 elétron do 3s para o 3d → 5 orbitais híbridos <strong>sp<sup>3</sup>d</strong> mono-ocupados.</li>
                  <li><strong>Enxofre (<span class="chem">SF<sub>6</sub></span>):</strong> promove elétrons do 3s e 3p para o 3d → 6 orbitais híbridos <strong>sp<sup>3</sup>d<sup>2</sup></strong> mono-ocupados.</li>
                </ul>
              </li>
            </ul>
            <div class="callout note">
              <div class="callout-title">📌 Sobre Ressonância (Slide 29)</div>
              Quando uma molécula apresenta ligações <strong>σ alternadas com ligações π</strong> (como o <span class="chem">SO<sub>3</sub></span> ou o anel aromático do ácido <em>p</em>-hidroxi-benzóico), nenhuma estrutura de Lewis isolada representa a realidade: os núcleos ficam fixos, mas os elétrons π circulam por toda a estrutura (<strong>ressonância eletrônica / híbrido de ressonância</strong>). <em>(Obs.: no slide aparece o título "Ressonância magnética", mas o fenômeno descrito nas estruturas do SO<sub>3</sub> é a ressonância eletrônica de ligações químicas.)</em>
            </div>
          `
        },
        {
          id: 'lig-vsepr',
          title: '1.6 Modelo VSEPR e Geometria das Moléculas',
          badge: 'Geometria 3D',
          labLink: 'vsepr',
          html: `
            <p>O modelo <strong>VSEPR</strong> (<em>Repulsão dos Pares de Elétrons da Camada de Valência</em>) parte de um princípio simples: como os pares de elétrons ao redor do átomo central têm carga negativa, eles <strong>se repelem</strong> e se organizam no espaço 3D na geometria que <strong>minimiza essa repulsão</strong>.</p>
            <ul>
              <li><strong>2 domínios eletrônicos:</strong> Linear — <strong>180°</strong> (ex.: <span class="chem">CO<sub>2</sub></span>, <span class="chem">BeCl<sub>2</sub></span>).</li>
              <li><strong>3 domínios eletrônicos:</strong> Trigonal plana — <strong>120°</strong> (ex.: <span class="chem">BF<sub>3</sub></span>, <span class="chem">SO<sub>3</sub></span>).</li>
              <li><strong>4 domínios eletrônicos:</strong> Tetraédrica — <strong>109,5°</strong> (ex.: <span class="chem">CH<sub>4</sub></span>). <em>Complemento útil:</em> se houver pares não-ligantes, eles ocupam mais espaço e fecham o ângulo → <span class="chem">NH<sub>3</sub></span> (1 par livre: <strong>piramidal, ~107°</strong>) e <span class="chem">H<sub>2</sub>O</span> (2 pares livres: <strong>angular, ~104,5°</strong>).</li>
              <li><strong>5 domínios eletrônicos:</strong> Bipiramidal trigonal — <strong>90° (axial) e 120° (equatorial)</strong> (ex.: <span class="chem">PCl<sub>5</sub></span>).</li>
              <li><strong>6 domínios eletrônicos:</strong> Octaédrica — <strong>90°</strong> (ex.: <span class="chem">SF<sub>6</sub></span>).</li>
            </ul>
          `
        },
        {
          id: 'lig-tom',
          title: '1.7 Teoria do Orbital Molecular (TOM) & Magnetismo',
          badge: 'Avançado',
          labLink: 'tom',
          html: `
            <p>Enquanto Lewis e a TLV tratam elétrons como <strong>localizados</strong> entre pares de átomos, a <strong>TOM</strong> trata os elétrons de valência como <strong>deslocalizados sobre toda a molécula</strong>. Os orbitais moleculares (OMs) nascem da <strong>Combinação Linear de Orbitais Atômicos (CLOA)</strong>:</p>
            <ul>
              <li><strong>Adição de funções de onda (interferência construtiva):</strong> aumenta a densidade eletrônica entre os núcleos → <strong>OM Ligante (σ ou π)</strong>, de <em>menor energia</em> (estabiliza).</li>
              <li><strong>Subtração de funções de onda (interferência destrutiva):</strong> cria um nó sem elétrons entre os núcleos → <strong>OM Antiligante (σ* ou π*)</strong>, de <em>maior energia</em> (desestabiliza).</li>
            </ul>
            <div class="formula-box tom">Ordem de Ligação (OL) = (nº de e⁻ em OMs Ligantes − nº de e⁻ em OMs Antiligantes) / 2</div>
            <div class="callout solved">
              <div class="callout-title">✅ Os 3 Exemplos Clássicos dos Slides Resolvidos</div>
              <div class="step-box">1) H₂ (2 e⁻ totais): (σ1s)² → OL = (2 − 0) / 2 = 1 → Ligação simples estável; todos emparelhados (DIAMAGNÉTICO).
2) He₂ (4 e⁻ totais): (σ1s)² (σ*1s)² → OL = (2 − 2) / 2 = 0 → Antiligante cancela o ligante → He₂ NÃO EXISTE!
3) O₂ (16 e⁻ totais; 12 de valência):
   (σ2s)² (σ*2s)² (σ2px)² (π2py)² (π2pz)² (π*2py)¹ (π*2pz)¹
   OL = (8 − 4) / 2 = 2 (dupla ligação!)
   Como há 2 elétrons DESEMPARELHADOS nos orbitais π*2p → O₂ é PARAMAGNÉTICO (atraído por ímã)!</div>
            </div>
            <p><strong>Propriedades Magnéticas da Matéria:</strong> <strong>Paramagnéticos</strong> possuem elétrons desemparelhados (atraídos por campos magnéticos; ex.: O<sub>2</sub>, Cr, Fe, Cu). <strong>Diamagnéticos</strong> têm todos os spins emparelhados (ex.: Zn, H<sub>2</sub>, N<sub>2</sub>).</p>
          `
        },
        {
          id: 'lig-bandas',
          title: '1.8 Teoria de Bandas: Metais, Semicondutores e Isolantes',
          badge: 'Eng. da Computação',
          labLink: 'tom',
          html: `
            <p>A <strong>Teoria de Bandas</strong> é uma extensão direta da TOM para sólidos (tratados como uma "molécula gigante"). Ao juntar <em>N</em> átomos metálicos (como Li ou Cu), formam-se <em>N</em> orbitais moleculares tão próximos em energia que se fundem em faixas contínuas:</p>
            <ul>
              <li><strong>Banda de Valência (BV):</strong> última banda preenchida por elétrons (até o <strong>Nível de Fermi</strong> a 0 K).</li>
              <li><strong>Banda de Condução (BC):</strong> próximo nível energético permitido acima da BV, onde elétrons se movem livremente gerando corrente elétrica.</li>
              <li><strong>Banda Proibida (Band Gap):</strong> diferença de energia entre a BV e a BC.</li>
            </ul>
            <div class="callout why">
              <div class="callout-title">💻 Diferença Crucial (Especialmente sob Temperatura!)</div>
              <ul>
                <li><strong>Metais (Li, Cu):</strong> BV e BC estão <strong>sobrepostas</strong> (band gap = 0). Qualquer pequena energia já move elétrons → ótimos condutores. Quando a <strong>temperatura sobe</strong>, os núcleos vibram mais e atrapalham o fluxo → a condutividade <strong>DIMINUI</strong>!</li>
                <li><strong>Semicondutores (Si = 106 kJ/mol, Ge = 64 kJ/mol):</strong> band gap estreito (<strong>≤ 3 eV</strong>). Quando a <strong>temperatura sobe</strong>, elétrons ganham energia térmica e saltam para a BC → a condutividade <strong>AUMENTA</strong>!</li>
                <li><strong>Isolantes (Diamante = 530 kJ/mol):</strong> band gap muito grande (&gt; 3 eV), impedindo o salto eletrônico em condições normais.</li>
              </ul>
            </div>
          `
        }
      ]
    },

    /* ===================== CAPÍTULO 2: ELETROQUÍMICA ===================== */
    {
      id: 'cap-eletroquimica',
      title: '2. Eletroquímica',
      theme: 'ele',
      sections: [
        {
          id: 'ele-nox',
          title: '2.1 Oxirredução, Agentes e Cálculo de NOX',
          badge: 'Base Redox',
          labLink: 'pilha',
          html: `
            <p>A <strong>Eletroquímica</strong> estuda a relação entre eletricidade e reações químicas de <strong>transferência de elétrons</strong>: usar reações <em>espontâneas</em> para gerar eletricidade (<strong>pilhas</strong>) ou usar eletricidade para forçar reações <em>não-espontâneas</em> (<strong>eletrólise</strong>).</p>
            <ul>
              <li><strong>Oxidação:</strong> perda de elétrons → o <strong>NOX aumenta</strong>. A espécie que oxida é chamada de <strong>Agente Redutor</strong> (fornece elétrons para reduzir outra espécie).</li>
              <li><strong>Redução:</strong> ganho de elétrons → o <strong>NOX diminui</strong>. A espécie que reduz é chamada de <strong>Agente Oxidante</strong> (arranca elétrons de outra espécie).</li>
            </ul>
            <div class="formula-box ele">Exemplo clássico (slide 5): 2 Ag<sup>+</sup><sub>(aq)</sub> + Cu<sub>(s)</sub> → 2 Ag<sub>(s)</sub> + Cu<sup>2+</sup><sub>(aq)</sub><br><small style="font-weight:500;">Cu vai de 0 → +2 (oxida, perde 2e⁻, agente redutor; solução fica azul de Cu²⁺). Ag⁺ vai de +1 → 0 (reduz, ganha 1e⁻, agente oxidante; prata sólida cresce no fio!).</small></div>
            <div class="callout solved">
              <div class="callout-title">✅ Exercícios de NOX dos Slides Resolvidos (Slide 8)</div>
              <div class="step-box">a) Al₂O₃ (O = −2):      2·x + 3·(−2) = 0   ⇒  2x = +6   ⇒  NOX(Al) = +3
b) H₃PO₄ (H=+1, O=−2):  3·(+1) + x + 4·(−2) = 0  ⇒  x − 5 = 0  ⇒  NOX(P) = +5
c) SO₄²⁻ (carga = −2):  x + 4·(−2) = −2    ⇒  x − 8 = −2 ⇒  NOX(S) = +6
d) Cr₂O₇²⁻ (carga=−2):  2·x + 7·(−2) = −2  ⇒  2x = +12   ⇒  NOX(Cr) = +6</div>
            </div>
            <div class="callout trap">
              <div class="callout-title">⚠️ Exceções de NOX que mais derrubam</div>
              <strong>H = −1</strong> em hidretos metálicos (<span class="chem">LiH, NaH, CaH<sub>2</sub></span>). <strong>O = −1</strong> em peróxidos (<span class="chem">H<sub>2</sub>O<sub>2</sub>, Na<sub>2</sub>O<sub>2</sub>, BaO<sub>2</sub></span>) e <strong>O = +2</strong> no <span class="chem">OF<sub>2</sub></span> (pois o Flúor é sempre −1!).
            </div>
          `
        },
        {
          id: 'ele-pilha',
          title: '2.2 Pilha de Daniell, Ponte Salina e Notação IUPAC',
          badge: 'Pilhas',
          labLink: 'pilha',
          html: `
            <p>Uma <strong>célula galvânica (ou voltaica / pilha)</strong> converte energia química em energia elétrica <strong>espontaneamente</strong>. No modelo clássico da <strong>Pilha de Daniell</strong> (<span class="chem">Zn / Cu</span>):</p>
            <ul>
              <li><strong>Ânodo (−) — Eletrodo de Zinco:</strong> ocorre <strong>oxidação</strong> (<span class="chem">Zn<sub>(s)</sub> → Zn<sup>2+</sup><sub>(aq)</sub> + 2e<sup>−</sup></span>). Os elétrons são <em>produtos</em> e saem pelo fio. A lâmina de zinco sofre <strong>corrosão (perde massa)</strong> e a concentração de <span class="chem">Zn<sup>2+</sup></span> aumenta.</li>
              <li><strong>Cátodo (+) — Eletrodo de Cobre:</strong> ocorre <strong>redução</strong> (<span class="chem">Cu<sup>2+</sup><sub>(aq)</sub> + 2e<sup>−</sup> → Cu<sub>(s)</sub></span>). Os elétrons são <em>reagentes</em> que chegam pelo fio. O cobre metálico se <strong>deposita (placa aumenta de massa)</strong> e a cor azul da solução enfraquece.</li>
              <li><strong>Papel da Ponte Salina (<span class="chem">K<sub>2</sub>SO<sub>4(aq)</sub></span>):</strong> elétrons <em>não</em> nadam pela água! Sem ponte salina, o lado do Zn ficaria positivo demais e o do Cu negativo demais, parando a pilha em milissegundos. A ponte salina fecha o circuito enviando <strong>ânions (<span class="chem">SO<sub>4</sub><sup>2−</sup></span>) ao ânodo</strong> e <strong>cátions (<span class="chem">K<sup>+</sup></span>) ao cátodo</strong> para manter a neutralidade elétrica.</li>
            </ul>
            <div class="formula-box ele">Notação IUPAC (sempre Oxidação || Redução):<br>Zn<sub>(s)</sub> | Zn<sup>2+</sup><sub>(aq)</sub> (1M) || Cu<sup>2+</sup><sub>(aq)</sub> (1M) | Cu<sub>(s)</sub></div>
            <p><em>Dica:</em> barra simples <code>|</code> separa fases (sólido/solução); barra dupla <code>||</code> representa a ponte salina.</p>
          `
        },
        {
          id: 'ele-fem',
          title: '2.3 Força Eletromotriz (E°cel) e Baterias Aplicadas',
          badge: 'Cálculo fem',
          labLink: 'pilha',
          html: `
            <p>Cada semicélula possui um <strong>potencial-padrão de redução (<span class="chem">E°<sub>red</sub></span>)</strong> medido a 25 °C e 1 mol/L em relação ao eletrodo padrão de hidrogênio (<span class="chem">2H<sup>+</sup> + 2e<sup>−</sup> → H<sub>2</sub>, E° = 0,00 V</span>).</p>
            <ul>
              <li>Quanto <strong>MAIOR (mais positivo) o E°<sub>red</sub></strong>, maior o caráter oxidante → essa espécie <strong>REDUZ (Cátodo)</strong>.</li>
              <li>Quanto <strong>MENOR (mais negativo) o E°<sub>red</sub></strong>, maior o caráter redutor → essa espécie <strong>OXIDA (Ânodo)</strong>.</li>
            </ul>
            <div class="formula-box ele">E°<sub>cel</sub> = E°<sub>red</sub>(Cátodo) − E°<sub>red</sub>(Ânodo)</div>
            <div class="callout solved">
              <div class="callout-title">✅ Exemplos do Slide 20 Resolvidos Passo a Passo</div>
              <div class="step-box">a) Pilha de Cromo (E° = −0,74 V) e Estanho (E° = −0,13 V no slide 20; −0,14 V na tabela):
   • Quem é maior? −0,13 > −0,74 ⇒ Sn é o CÁTODO (reduz) e Cr é o ÂNODO (oxida).
   • E°cel = (−0,13) − (−0,74) = +0,61 V  (ou +0,60 V usando −0,14 V da tabela).
   • Semirreações balanceadas (×3 no Sn e ×2 no Cr — SEM multiplicar E°!):
     3 Sn²⁺(aq) + 2 Cr(s) → 3 Sn(s) + 2 Cr³⁺(aq)

b) Pilha de Ouro (E° = +1,50 V) e Lítio (E° = −3,05 V):
   • Quem é maior? +1,50 > −3,05 ⇒ Au é o CÁTODO (reduz) e Li é o ÂNODO (oxida).
   • E°cel = (+1,50) − (−3,05) = +4,55 V!
   • Global: Au³⁺(aq) + 3 Li(s) → Au(s) + 3 Li⁺(aq)</div>
            </div>
            <p><strong>Baterias Reais (slides 15–17):</strong></p>
            <ul>
              <li><strong>Bateria Automotiva (Chumbo-Ácido):</strong> 6 células em série (cada uma fornece ~2 V → <strong>12 V no total</strong>; 11 eletrodos: 6 ânodos de <span class="chem">Pb</span> e 5 cátodos de <span class="chem">PbO<sub>2</sub></span> em ácido sulfúrico). Global: <span class="chem">Pb + PbO<sub>2</sub> + 2HSO<sub>4</sub><sup>−</sup> + 2H<sub>3</sub>O<sup>+</sup> ⇌ 2PbSO<sub>4</sub> + 4H<sub>2</sub>O</span> (recarregável via eletrólise pelo alternador!).</li>
              <li><strong>Íon-Lítio:</strong> íons Li<sup>+</sup> intercalados entre grafita (<span class="chem">LiC<sub>6</sub></span>) e óxido (<span class="chem">LiCoO<sub>2</sub></span>), eletrólito <span class="chem">LiClO<sub>4</sub></span> em solvente orgânico — notebooks, smartphones e carros elétricos.</li>
              <li><strong>Ni-Cd:</strong> 1,4 V constantes, até ~4000 recargas (ferramentas, telefones sem fio).</li>
              <li><strong>Célula a Combustível:</strong> <span class="chem">H<sub>2</sub> + ½O<sub>2</sub> → H<sub>2</sub>O</span> (ΔE = 0,9 V), alta eficiência, zero poluentes — usada nas espaçonaves Gemini e Apollo.</li>
            </ul>
            <p style="font-size:.82rem;color:var(--text-muted);"><em>Nota técnica sobre a tabela do slide 19:</em> o PDF original traz dois pequenos erros gráficos na tabela — a linha do ferro a −0,44 V corresponde a Fe<sup>2+</sup> + 2e<sup>−</sup> → Fe (e não Fe<sup>3+</sup>), e a linha a −0,40 V corresponde ao Cádmio (Cd<sup>2+</sup> + 2e<sup>−</sup> → Cd), não Ca<sup>2+</sup> repetido. Nos simuladores deste site usamos os símbolos quimicamente corretos.</p>
          `
        },
        {
          id: 'ele-eletrolise',
          title: '2.4 Eletrólise (Ígnea vs Aquosa) & Recuperação de Metais',
          badge: 'Eletrólise',
          labLink: 'eletrolise',
          html: `
            <p>Na <strong>eletrólise</strong>, uma <strong>Fonte de Corrente Contínua (C.C.)</strong> injeta energia elétrica para forçar uma reação redox <strong>não-espontânea</strong>. Os íons migram até os eletrodos e sofrem <em>descarga</em>:</p>
            <ul>
              <li><strong>Cátodo = Polo NEGATIVO (−):</strong> atrai <strong>cátions (+)</strong>, que <em>recebem</em> elétrons (<strong>Redução</strong>).</li>
              <li><strong>Ânodo = Polo POSITIVO (+):</strong> atrai <strong>ânions (−)</strong>, que <em>cedem</em> elétrons (<strong>Oxidação</strong>).</li>
            </ul>
            <div class="grid-2" style="margin:12px 0;">
              <div class="callout note" style="margin:0;">
                <div class="callout-title">🔥 Eletrólise Ígnea (NaCl fundido — sem água)</div>
                Só existem íons <span class="chem">Na<sup>+</sup></span> e <span class="chem">Cl<sup>−</sup></span>.<br>
                • Cátodo (−): <span class="chem">2Na<sup>+</sup> + 2e<sup>−</sup> → 2Na<sub>(l)</sub></span> (sódio metálico)<br>
                • Ânodo (+): <span class="chem">2Cl<sup>−</sup> → Cl<sub>2(g)</sub> + 2e<sup>−</sup></span> (gás cloro)
              </div>
              <div class="callout why" style="margin:0;">
                <div class="callout-title">💧 Eletrólise Aquosa (NaCl em água)</div>
                Água compete! Como <span class="chem">H<sup>+</sup></span> da água reduz mais fácil que <span class="chem">Na<sup>+</sup></span>:<br>
                • Cátodo (−): <span class="chem">2H<sub>2</sub>O + 2e<sup>−</sup> → H<sub>2(g)</sub> + 2OH<sup>−</sup><sub>(aq)</sub></span><br>
                • Ânodo (+): <span class="chem">2Cl<sup>−</sup><sub>(aq)</sub> → Cl<sub>2(g)</sub> + 2e<sup>−</sup></span><br>
                • Sobra <span class="chem">NaOH</span> (soda cáustica) na solução!
              </div>
            </div>
            <p><strong>Aplicações Industriais e na Computação (slides 24–25):</strong> obtenção de metais puros a partir de minérios (ex.: <span class="chem">Al<sub>2</sub>O<sub>3</sub></span> da bauxita → Al) e <strong>reciclagem de lixo eletrônico (placas de circuito impresso)</strong>: 1 tonelada de computadores contém 30–40% de Fe, 17% de Cu, 7% de Al, <strong>200–300 g de Ouro</strong>, <strong>300–1000 g de Prata</strong> e <strong>30–70 g de Platina</strong> recuperáveis por processos eletrolíticos!</p>
          `
        },
        {
          id: 'ele-faraday',
          title: '2.5 Eletrólise Quantitativa (Leis de Faraday)',
          badge: 'Cálculo Quente',
          labLink: 'eletrolise',
          html: `
            <p>Permite calcular exatamente <strong>quanta massa</strong> de metal é depositada (ou quanto tempo/corrente é necessário) em uma eletrólise usando a estequiometria dos elétrons:</p>
            <div class="formula-box ele">Q = i · t &nbsp;&nbsp;&nbsp;|&nbsp;&nbsp;&nbsp; 1 Faraday (1 F) = 1 mol de e<sup>−</sup> = 96.485 C (≈ 96.500 C)</div>
            <div class="callout solved">
              <div class="callout-title">✅ Os 2 Exercícios do Slide 27 Resolvidos Passo a Passo</div>
              <div class="step-box">Questão 1) Quantos Faradays para eletrodepositar 28 g de Fe²⁺? (Dado: Fe = 56 g/mol)
  • Semirreação: Fe²⁺ + 2 e⁻ → Fe  (1 mol de Fe = 56 g precisa de 2 F)
  • Regra de 3:   56 g ─── 2 F
                  28 g ─── x F   ⇒   x = (28 × 2) / 56 = 1 F   [Alternativa a]

Questão 2) Tempo (s) para eletrodepositar 6,3 g de Cu²⁺ com i = 2 A (1 F = 96.500 C; Cu ≈ 63 g/mol):
  • Semirreação: Cu²⁺ + 2 e⁻ → Cu  (63 g precisam de 2 × 96.500 C = 193.000 C)
  • Carga para 6,3 g (0,1 mol):  Q = 0,1 × 193.000 = 19.300 C
  • Usando Q = i · t:  19.300 = 2 · t  ⇒  t = 9.650 segundos!  [Alternativa d]</div>
            </div>
          `
        },
        {
          id: 'ele-corrosao',
          title: '2.6 Corrosão Metálica, Galvanização e Proteção Catódica',
          badge: 'Engenharia',
          labLink: 'eletrolise',
          html: `
            <p><strong>Corrosão</strong> é a oxidação espontânea e indesejada de um metal (processo eletroquímico que degrada suas propriedades mecânicas até destruí-lo). Numa gota de água sobre o ferro forma-se uma micro-pilha:</p>
            <div class="formula-box ele">Ânodo (centro da gota): 2 Fe<sub>(s)</sub> → 2 Fe<sup>2+</sup><sub>(aq)</sub> + 4 e<sup>−</sup><br>Cátodo (borda com O<sub>2</sub>): O<sub>2(g)</sub> + 4 H<sup>+</sup><sub>(aq)</sub> + 4 e<sup>−</sup> → 2 H<sub>2</sub>O<sub>(l)</sub><br><small style="font-weight:500;">Depois o Fe²⁺ oxida a Fe³⁺ e forma a ferrugem hidratada: Fe₂O₃·xH₂O.</small></div>
            <p><strong>Classificação:</strong> quanto ao meio (<em>química/pilha</em> ou <em>eletroquímica/eletrólise</em>) e quanto à morfologia (uniforme, por placas, alveolar, puntiforme/pite, intergranular, transgranular, filiforme, esfoliação, galvânica).</p>
            <p><strong>Principais Métodos de Proteção:</strong></p>
            <ul>
              <li><strong>Galvanização / Eletrodeposição:</strong> recobrir o metal com outro metal (ex.: zinco sobre aço, que forma óxido protetor, ou <strong>ouro sobre contatos e circuitos eletrônicos</strong>, aumentando resistência à corrosão e condutividade elétrica).</li>
              <li><strong>Proteção Catódica (Metal de Sacrifício):</strong> usada em oleodutos, gasodutos, píeres, tanques e navios. Conecta-se por fio condutor um bloco de metal <strong>mais redutor (menor E°<sub>red</sub>)</strong> que o ferro — geralmente <strong>Magnésio (−2,30 V)</strong> ou <strong>Zinco (−0,76 V)</strong>. Esse bloco vira o <strong>ânodo de sacrifício</strong>, cedendo elétrons para o ferro e corroendo em seu lugar!</li>
            </ul>
          `
        }
      ]
    },

    /* ===================== CAPÍTULO 3: BASE QUANTITATIVA ===================== */
    {
      id: 'cap-estequiometria',
      title: '3. Balanceamento & Estequiometria',
      theme: 'est',
      sections: [
        {
          id: 'est-balanc',
          title: '3.1 Conservação da Massa, Tipos de Reação & Diagramas de Energia',
          badge: 'Equilíbrio de Massa',
          labLink: 'equilibrio',
          html: `
            <p>Pela <strong>Lei de Lavoisier</strong> (conservação da massa), a matéria não é criada nem destruída — por isso toda equação química deve estar <strong>balanceada</strong> (mesmo número de átomos de cada elemento nos reagentes e produtos). Use a ordem <strong>MACHO</strong> (Metais → Ametais → Carbono → Hidrogênio → Oxigênio).</p>
            <ul>
              <li><strong>4 Tipos Inorgânicos:</strong> <em>Síntese/Adição</em> (<span class="chem">A + B → S</span>), <em>Análise/Decomposição</em> (<span class="chem">S → A + B</span>), <em>Simples Troca/Deslocamento</em> (<span class="chem">AB + C → CB + A</span> — quase sempre redox!), <em>Dupla Troca</em> (<span class="chem">AB + CD → CB + AD</span>).</li>
              <li><strong>Orgânicas (slide 4):</strong> Adição (H<sub>2</sub>, halogênios, hidrácidos, H<sub>2</sub>O), Substituição Nucleofílica e Eliminação.</li>
              <li><strong>Diagramas de Energia:</strong> o pico da curva é o <strong>Estado de Transição</strong> (energia máxima; a altura desde os reagentes é a <strong>Energia de Ativação</strong>).
                <ul>
                  <li><strong>Exotérmica (ΔH &lt; 0):</strong> produtos com <em>menor</em> energia que reagentes — libera calor (toda <strong>combustão</strong>: ex. <span class="chem">CH<sub>4</sub> + 2O<sub>2</sub> → CO<sub>2</sub> + 2H<sub>2</sub>O, ΔH<sub>c</sub> = −890,8 kJ/mol</span>).</li>
                  <li><strong>Endotérmica (ΔH &gt; 0):</strong> produtos com <em>maior</em> energia que reagentes — absorve calor.</li>
                </ul>
              </li>
            </ul>
          `
        },
        {
          id: 'est-mol',
          title: '3.2 Ponte do Mol, Limitante e Rendimento (Exercícios Resolvidos)',
          badge: 'Estequiometria',
          labLink: 'equilibrio',
          html: `
            <div class="formula-box est">1 mol = Massa Molar (g/mol) = 6,02 × 10<sup>23</sup> partículas = 22,4 L (gás nas CNTP)</div>
            <p>Os coeficientes estequiométricos sempre indicam a proporção em <strong>MOLS</strong>. Na indústria, quando se misturam dois reagentes fora da proporção exata, quem acaba primeiro é o <strong>reagente limitante</strong> (define o máximo de produto) e o outro fica em <strong>excesso</strong>. Além disso, impurezas e perdas fazem o <strong>rendimento real</strong> ser menor que o <strong>rendimento teórico</strong>.</p>
            <div class="callout solved">
              <div class="callout-title">✅ Exemplos-Chave dos Slides Resolvidos</div>
              <div class="step-box">1) Bauxita (Mol → Mol, slide 11):  2 Al₂O₃ + 3 C → 3 CO₂ + 4 Al
   Para 40 mols de Al₂O₃:  CO₂ = 40 × (3/2) = 60 mols  |  Al = 40 × (4/2) = 80 mols.

2) Rendimento do Tiossulfato (slide 18):  2 Na₂S₂O₃ + I₂ → 2 NaI + Na₂S₄O₆
   • MM(Na₂S₂O₃) = 158 g/mol ⇒ 158 g = 1 mol.
   • Proporção 2:1 ⇒ forma 0,5 mol teórico de Na₂S₄O₆ (MM = 270 g/mol) ⇒ m_teórica = 135 g.
   • Obtido = 105 g ⇒ Rendimento η = (105 / 135) × 100% = 77,8%.

3) Titânio — Limitante + Rendimento (slide 19):  TiCl₄ + 2 Mg → Ti + 2 MgCl₂
   • 3,54×10⁴ kg TiCl₄ (MM=189,7) = 1,866×10⁵ mol  (÷ coef 1 = 1,866×10⁵) ← MENOR = LIMITANTE!
   • 1,13×10⁴ kg Mg    (MM=24,3)  = 4,650×10⁵ mol  (÷ coef 2 = 2,325×10⁵) ← EXCESSO!
   • Massa teórica de Ti (MM=47,9): 1,866×10⁵ × 47,9 = 8,94×10³ kg.
   • Rendimento real (7,91×10³ kg obtidos): (7,91 / 8,94) × 100% = 88,5%.</div>
            </div>
          `
        }
      ]
    }
  ]
};
