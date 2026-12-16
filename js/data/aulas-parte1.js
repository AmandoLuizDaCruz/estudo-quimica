window.QuimicaApp = window.QuimicaApp || { data: {}, labs: {}, games: {}, ui: {} };
window.QuimicaApp.data.modules = window.QuimicaApp.data.modules || [];

window.QuimicaApp.data.modules.push(
  /* ========================================================================
     MÓDULO 0 — A BASE QUE NINGUÉM TE RELEMBRA (ÁTOMO & TABELA PERIÓDICA)
     ======================================================================== */
  {
    id: 'mod-0',
    num: 'Módulo 0',
    title: 'O Básico: Átomo & Tabela Periódica',
    theme: 'if',
    lessons: [
      {
        id: 'aula-0-1',
        code: '0.1',
        title: 'O Átomo por Dentro e a Camada de Valência',
        subtitle: 'Antes de falar de ligações ou pilhas, entenda em 5 minutos o que realmente interage entre dois átomos.',
        duration: '6 min de leitura',
        html: `
          <h3>1. O que existe dentro de um átomo?</h3>
          <p>Se faz tempo que você não vê química, relaxe: para entender 100% de Ligações Químicas e Eletroquímica você só precisa lembrar de <strong>3 peças</strong> dentro de todo átomo:</p>
          <table class="chem-table">
            <thead><tr><th>Partícula</th><th>Carga Elétrica</th><th>Onde fica?</th><th>Papel na Química</th></tr></thead>
            <tbody>
              <tr><td><strong>Próton (p<sup>+</sup>)</strong></td><td>Positiva (<strong>+1</strong>)</td><td>Núcleo (centro)</td><td>É o "RG" do elemento! O nº de prótons é o <strong>Número Atômico (Z)</strong>. Se mudar Z, muda o elemento.</td></tr>
              <tr><td><strong>Nêutron (n<sup>0</sup>)</strong></td><td>Neutra (<strong>0</strong>)</td><td>Núcleo (centro)</td><td>Ajuda a dar massa e estabilizar o núcleo (não participa das ligações químicas).</td></tr>
              <tr><td><strong>Elétron (e<sup>−</sup>)</strong></td><td>Negativa (<strong>−1</strong>)</td><td>Eletrosfera (ao redor)</td><td><strong>A estrela da prova!</strong> Toda ligação química, pilha, eletrólise e ferrugem é movimento de elétrons!</td></tr>
            </tbody>
          </table>

          <div class="callout why">
            <div class="callout-title">🏢 Analogia do Prédio (O que é a Camada de Valência?)</div>
            Imagine um átomo como um prédio com vários andares (camadas eletrônicas: 1ª, 2ª, 3ª...). Em um átomo neutro, o número de prótons (+) é igual ao número de elétrons (−).<br>
            Quando dois átomos chegam perto um do outro, os andares internos nem se encostam — <strong>quem conversa, doa, recebe ou compartilha elétrons é SEMPRE o último andar ocupado</strong>. Esse último andar tem nome chique: <strong>Camada de Valência</strong>!
          </div>

          <h3>2. Cátions e Ânions (Quando a conta de cargas desempata)</h3>
          <p>O núcleo nunca perde nem ganha prótons numa reação química comum — quem entra e sai são só os <strong>elétrons (carga negativa!)</strong>. Por isso parece invertido no começo, mas é pura matemática:</p>
          <ul>
            <li><strong>Perdeu elétrons (perdeu negativos):</strong> sobram prótons positivos → o átomo vira um <strong>CÁTION (+)</strong>. Ex.: Sódio (<span class="chem">Na</span>) perde 1 e<sup>−</sup> e vira <span class="chem">Na<sup>+</sup></span>.</li>
            <li><strong>Ganhou elétrons (ganhou negativos):</strong> sobram elétrons negativos → o átomo vira um <strong>ÂNION (−)</strong>. Ex.: Cloro (<span class="chem">Cl</span>) ganha 1 e<sup>−</sup> e vira <span class="chem">Cl<sup>−</sup></span>.</li>
          </ul>

          <div class="callout tip">
            <div class="callout-title">🧠 Macete Impossível de Esquecer</div>
            <strong>CÁ<u>T</u>ION</strong> tem a letra <strong>T</strong> que parece um sinal de <strong>+</strong> (positivo!).<br>
            <strong><u>Â</u>NION</strong> começa com <strong>A</strong> de <strong>A</strong>bafa/negativo (ou "A-negativo" → carga <strong>−</strong>!).
          </div>

          <div class="callout curiosity">
            <div class="callout-title">✨ Curiosidade</div>
            Um átomo é quase todo espaço vazio! Se o núcleo de um átomo de hidrogênio fosse do tamanho de uma bolinha de gude no centro de um estádio de futebol, seu único elétron estaria orbitando lá na última fileira da arquibancada. O que nos impede de atravessar o chão é a <strong>repulsão eletrostática</strong> entre as camadas de valência dos átomos do seu pé e do piso!
          </div>
        `,
        videos: [
          { title: 'Tabela Periódica e Distribuição Eletrônica (Camadas)', channel: 'Prof. Gabriel Cabral', dur: '14:22', url: 'https://www.youtube.com/watch?v=6OI4cBNkGOU' },
          { title: 'Entenda a Tabela Periódica em 10 Minutos', channel: 'Toda Matéria', dur: '9:25', url: 'https://www.youtube.com/watch?v=Vsnq2hJ2UZc' }
        ]
      },
      {
        id: 'aula-0-2',
        code: '0.2',
        title: 'Tabela Periódica: Metais, Ametais, Hidrogênio & Macetes',
        subtitle: 'Como olhar para a Tabela Periódica e saber em 5 segundos quem é Metal, quem é Ametal e quantos elétrons ele tem na valência.',
        duration: '10 min de leitura',
        html: `
          <h3>1. Por que a Tabela Periódica é a sua maior "cola legalizada"?</h3>
          <p>A maioria das provas de Química fornece a Tabela Periódica — e ela entrega metade da prova de graça se você souber ler duas coisas:</p>
          <ul>
            <li><strong>Linhas Horizontais (Períodos 1 a 7):</strong> dizem quantas camadas eletrônicas o átomo tem. Ex.: Lítio (2ª linha) tem 2 camadas; Sódio (3ª linha) tem 3 camadas.</li>
            <li><strong>Colunas Verticais (Famílias 1A a 8A — as pontas altas da tabela):</strong> o número da família <strong>É EXATAMENTE o número de elétrons na Camada de Valência!</strong>
              <div class="formula-box">Família 1A = 1 e<sup>−</sup> &nbsp;|&nbsp; 2A = 2 e<sup>−</sup> &nbsp;|&nbsp; 3A = 3 e<sup>−</sup> &nbsp;|&nbsp; 4A = 4 e<sup>−</sup> &nbsp;|&nbsp; 5A = 5 e<sup>−</sup> &nbsp;|&nbsp; 6A = 6 e<sup>−</sup> &nbsp;|&nbsp; 7A = 7 e<sup>−</sup> &nbsp;|&nbsp; 8A = 8 e<sup>−</sup></div>
            </li>
          </ul>

          <h3>2. O que é METAL, o que é AMETAL e onde cada um mora?</h3>
          <p>Trace uma <strong>"escadinha" diagonal</strong> começando no <strong>Boro (B, Z=5)</strong> descendo até o Astato (At). Isso divide a tabela inteira em apenas <strong>3 grandes tribos</strong>:</p>
          <table class="chem-table">
            <thead><tr><th>Tribo</th><th>Onde fica na Tabela?</th><th>Características Práticas</th><th>O que faz com elétrons?</th></tr></thead>
            <tbody>
              <tr>
                <td><strong>⚙️ METAIS</strong><br><small>(~75% da tabela!)</small></td>
                <td>Todo o lado <strong>ESQUERDO e o CENTRO</strong> (ex.: Li, Na, K, Mg, Ca, Al, Fe, Cu, Zn, Ag, Au, Pb).</td>
                <td>Brilham, são sólidos (exceto Mercúrio), conduzem muito bem calor e eletricidade, são maleáveis.</td>
                <td><strong>PERDEM (doam) elétrons fácil!</strong> Viram <strong>Cátions (+)</strong>.</td>
              </tr>
              <tr>
                <td><strong>💨 AMETAIS</strong><br><small>(Não-metais)</small></td>
                <td>Cantinho <strong>SUPERIOR DIREITO</strong> (C, N, O, F, P, S, Cl, Se, Br, I) <strong>+ Hidrogênio (H)</strong>!</td>
                <td>Não conduzem bem eletricidade (exceto grafite), muitos são gases (O₂, N₂, Cl₂) ou sólidos quebradiços (enxofre).</td>
                <td><strong>GANHAM ou COMPARTILHAM elétrons!</strong> Viram <strong>Ânions (−)</strong> ou fazem ligações covalentes.</td>
              </tr>
              <tr>
                <td><strong>👑 GASES NOBRES</strong></td>
                <td>Última coluna à direita (<strong>Família 8A / 18</strong>: He, Ne, Ar, Kr, Xe, Rn).</td>
                <td>Gases inertes, super estáveis, encontrados sozinhos na natureza.</td>
                <td><strong>NÃO querem nada!</strong> Já têm 8 e<sup>−</sup> na valência (ou 2 no He).</td>
              </tr>
            </tbody>
          </table>

          <div class="callout tip">
            <div class="callout-title">✅ Simplificação de Ouro: Onde entra o Hidrogênio (H)?</div>
            O Hidrogênio (Z=1) mora lá no canto esquerdo superior apenas porque tem 1 próton e 1 elétron. <strong>Mas ele NÃO é metal!</strong><br>
            Para simplificar sua vida em 100% das ligações químicas da prova: <strong>coloque o Hidrogênio direto no grupo dos AMETAIS!</strong>
            <ul>
              <li><strong>H + Ametal</strong> (ex.: <span class="chem">H<sub>2</sub>O</span>, <span class="chem">HCl</span>, <span class="chem">CH<sub>4</sub></span>, <span class="chem">NH<sub>3</sub></span>) → <strong>Ametal + Ametal = Covalente!</strong></li>
              <li><strong>Metal + H</strong> (ex.: <span class="chem">NaH</span>, <span class="chem">CaH<sub>2</sub></span> — hidretos) → <strong>Metal + Ametal = Iônica</strong> (H rouba elétron e fica <span class="chem">H<sup>−</sup></span>!).</li>
            </ul>
          </div>

          <h3>3. Macetes Famosos & Eletronegatividade (Quem puxa mais elétron?)</h3>
          <p><strong>Eletronegatividade</strong> é simplesmente a <em>"ganância por elétrons"</em> de um átomo numa ligação. Os ametais do canto superior direito são os mais eletronegativos (o Flúor é o campeão absoluto!). Decore a fila decrescente com a frase clássica:</p>
          <div class="formula-box amber">
            <strong>F &gt; O &gt; N &gt; Cl &gt; Br &gt; I &gt; S &gt; C &gt; P &gt; H</strong><br>
            <small style="font-weight:600;">Frase: "<strong>F</strong>ui <strong>O</strong>ntem <strong>N</strong>o <strong>Cl</strong>ube, <strong>Br</strong>asil <strong>I</strong>nvestiu <strong>S</strong>ó <strong>C</strong>om <strong>P</strong>rata <strong>H</strong>oje"</small>
          </div>

          <ul>
            <li><strong>Família 1A (Metais Alcalinos — carga +1):</strong> <em><strong>Li Na K Rb Cs Fr</strong></em> → "<strong>Li</strong> <strong>Na</strong> <strong>K</strong>ama <strong>R</strong>o<strong>b</strong>inson <strong>C</strong>ru<strong>s</strong>oé <strong>Fr</strong>ancês".</li>
            <li><strong>Família 2A (Alcalino-Terrosos — carga +2):</strong> <em><strong>Be Mg Ca Sr Ba Ra</strong></em> → "<strong>Be</strong>la <strong>M</strong>a<strong>g</strong>ra <strong>Ca</strong>sou com <strong>Sr</strong>. <strong>Ba</strong>rão <strong>Ra</strong>to".</li>
            <li><strong>Família 7A (Halogênios — carga −1):</strong> <em><strong>F Cl Br I At</strong></em> → "<strong>F</strong>icou <strong>Cl</strong>aro que a <strong>Br</strong>ahma <strong>I</strong>mita <strong>At</strong>arctica".</li>
            <li><strong>Família 8A (Gases Nobres — estáveis):</strong> <em><strong>He Ne Ar Kr Xe Rn</strong></em> → "<strong>He</strong>léna <strong>Ne</strong>m <strong>Ar</strong>riscou <strong>K</strong>a<strong>r</strong>atê <strong>Xe</strong>m <strong>R</strong>eação".</li>
          </ul>

          <div class="callout curiosity">
            <div class="callout-title">🔬 Curiosidade de Engenharia</div>
            Na fronteira da escadinha (coluna 4A) moram <strong>Silício (Si)</strong> e <strong>Germânio (Ge)</strong> — nem bons condutores como metais, nem isolantes rígidos como ametais comuns. Essa posição intermediária cria um pequeno <em>Band Gap</em>, tornando-os os <strong>semicondutores</strong> que construíram todo computador e smartphone do planeta!
          </div>

          <div class="demo-launch-card">
            <div class="demo-launch-info">
              <div class="demo-launch-kicker">🔬 Demonstração Interativa • Sem sair da aula</div>
              <h4>Explorar a Tabela Periódica Interativa (Metais vs Ametais + H)</h4>
              <p>Filtre por Metais, Ametais (com o H destacado!), Transição e Gases Nobres, e clique em qualquer elemento para ver valência, carga e dicas da prova.</p>
            </div>
            <button class="btn btn-if" data-open-demo="tabela" data-demo-title="🗺️ Tabela Periódica Interativa — Metais, Ametais & Valência">▶ Abrir Tabela Interativa</button>
          </div>
        `,
        videos: [
          { title: 'Tabela Periódica — Organização e Famílias', channel: 'Brasil Escola Oficial', dur: '9:41', url: 'https://www.youtube.com/watch?v=99b6_HneB64' },
          { title: 'Ametais — Características e Posição na Tabela', channel: 'Brasil Escola Oficial', dur: '9:26', url: 'https://www.youtube.com/watch?v=V1af8solBXE' },
          { title: 'Blocos da Tabela Periódica (s, p, d, f)', channel: 'Prof. Gabriel Cabral', dur: '7:08', url: 'https://www.youtube.com/watch?v=d7Rtr2S7STQ' }
        ]
      }
    ]
  },

  /* ========================================================================
     MÓDULO 1 — LIGAÇÕES QUÍMICAS (6 AULAS ROBUSTAS)
     ======================================================================== */
  {
    id: 'mod-1',
    num: 'Módulo 1',
    title: 'Ligações Químicas (Foco Principal)',
    theme: 'lig',
    lessons: [
      {
        id: 'aula-1-1',
        code: '1.1',
        title: 'Por que Átomos se Ligam? Octeto, Lewis e os 3 Tipos',
        subtitle: 'Agora que você sabe diferenciar Metal de Ametal, descubra em 3 segundos qual ligação qualquer par de átomos vai fazer.',
        duration: '7 min de leitura',
        html: `
          <h3>1. A Regra-Mãe das Ligações Químicas</h3>
          <p>Na natureza, quase nenhum átomo fica sozinho porque átomos isolados têm <strong>energia potencial alta</strong> (são instáveis). Os únicos que vivem felizes sozinhos são os <strong>Gases Nobres</strong> (8 elétrons na última camada, ou 2 no Hélio).</p>
          <p>A <strong>Regra do Octeto (G. Lewis)</strong> resume o jogo: os átomos usam sua <strong>camada de valência</strong> para adquirir uma configuração eletrônica estável (em geral 8 e<sup>−</sup> na última camada, ou 2 na 1ª camada), <strong>baixando a energia total do sistema</strong>. E em TODOS os casos, o que segura os átomos juntos são <strong>forças eletrostáticas</strong>.</p>

          <h3>2. O Mapa de 3 Segundos (Use o que aprendeu na Tabela Periódica!)</h3>
          <table class="chem-table">
            <thead><tr><th>Quem está ligando?</th><th>Tipo de Ligação</th><th>O que acontece com os elétrons?</th><th>Exemplos</th></tr></thead>
            <tbody>
              <tr>
                <td><strong>Metal + Ametal</strong> (ou Metal + H)</td>
                <td><strong>Ligação Iônica</strong></td>
                <td><strong>TRANSFERÊNCIA</strong>: Metal doa e<sup>−</sup> (vira cátion +), Ametal recebe (vira ânion −).</td>
                <td><span class="chem">NaCl</span>, <span class="chem">LiF</span>, <span class="chem">CaCl<sub>2</sub></span>, <span class="chem">MgO</span></td>
              </tr>
              <tr>
                <td><strong>Ametal + Ametal</strong> (lembre: H é Ametal!)</td>
                <td><strong>Ligação Covalente</strong></td>
                <td><strong>COMPARTILHAMENTO</strong>: ninguém quer perder, então compartilham pares de e<sup>−</sup>.</td>
                <td><span class="chem">H<sub>2</sub>O</span>, <span class="chem">CO<sub>2</sub></span>, <span class="chem">CH<sub>4</sub></span>, <span class="chem">O<sub>2</sub></span>, <span class="chem">N<sub>2</sub></span></td>
              </tr>
              <tr>
                <td><strong>Metal + Metal</strong></td>
                <td><strong>Ligação Metálica</strong></td>
                <td><strong>DESLOCALIZAÇÃO</strong>: todos soltam elétrons formando um "mar de e<sup>−</sup>" (bandas).</td>
                <td><span class="chem">Cu</span>, <span class="chem">Fe</span>, <span class="chem">Al</span>, <span class="chem">Au</span>, bronze</td>
              </tr>
            </tbody>
          </table>

          <h3>3. Símbolos de Lewis (Desenhando a Valência)</h3>
          <p>Para visualizar quem precisa de quantos elétrons, Gilbert Lewis colocou <strong>pontinhos</strong> em volta do símbolo do elemento iguais ao número da família (1A a 7A):</p>
          <ul>
            <li><strong>1A (Li·, Na·):</strong> 1 pontinho → muito mais fácil <strong>doar 1</strong> do que buscar 7! Vira carga <strong>+1</strong>.</li>
            <li><strong>2A (·Ca·, ·Mg·):</strong> 2 pontinhos → doa 2 → carga <strong>+2</strong>.</li>
            <li><strong>6A (O, S com 6 pontinhos):</strong> faltam só 2 para 8 → ganha ou compartilha 2 (carga <strong>−2</strong>).</li>
            <li><strong>7A (F, Cl com 7 pontinhos):</strong> falta só 1 para 8 → ganha ou compartilha 1 (carga <strong>−1</strong>).</li>
          </ul>

          <div class="demo-launch-card">
            <div class="demo-launch-info">
              <div class="demo-launch-kicker">🔬 Demonstração Interativa • Veja os 3 tipos acontecendo</div>
              <h4>Laboratório Formador de Ligações (Iônica, Covalente e Metálica)</h4>
              <p>Alterne entre <strong>LiF</strong> (iônica), <strong>H₂ / O₂ / N₂</strong> (covalentes) e <strong>Cu</strong> (metálica com tensão ligada!) e observe o movimento dos elétrons de valência.</p>
            </div>
            <button class="btn btn-if" data-open-demo="ligacoes" data-demo-title="⚡ Laboratório Formador de Ligações Químicas">▶ Abrir Demonstração</button>
          </div>
        `,
        videos: [
          { title: 'Ligações Químicas: Aula Completa (Iônica, Covalente, Metálica)', channel: 'Prof. Paulo Valim', dur: '28:59', url: 'https://www.youtube.com/watch?v=-VeUJFAxvzw' },
          { title: 'Ligação Iônica e Covalente — Revisão Direta', channel: 'Prof. Gabriel Cabral', dur: '23:05', url: 'https://www.youtube.com/watch?v=rjGAEmsmq9g' }
        ]
      },
      {
        id: 'aula-1-2',
        code: '1.2',
        title: 'Ligação Iônica, Ciclo de Born-Haber & Energia de Rede',
        subtitle: 'Como íons constroem cristais gigantes e por que o sal de cozinha só derrete a 801 °C.',
        duration: '8 min de leitura',
        html: `
          <h3>1. Montando Fórmulas Iônicas sem Chutar (Regra da Cruzada!)</h3>
          <p>Um composto iônico precisa ter <strong>soma das cargas igual a zero</strong>. Nos slides (página 7), temos três exemplos clássicos:</p>
          <ul>
            <li><strong>LiF:</strong> Lítio (1A → <span class="chem">Li<sup>+</sup></span>) doa 1 e<sup>−</sup> para o Flúor (7A → <span class="chem">F<sup>−</sup></span>). Proporção 1:1.</li>
            <li><strong>CaCl<sub>2</sub>:</strong> Cálcio (2A → <span class="chem">Ca<sup>2+</sup></span>) precisa doar 2 e<sup>−</sup>, mas cada Cloro (7A → <span class="chem">Cl<sup>−</sup></span>) só aceita 1 → precisa de <strong>2 Cloros</strong>!</li>
            <li><strong>Li<sub>2</sub>O:</strong> Oxigênio (6A → <span class="chem">O<sup>2−</sup></span>) quer 2 e<sup>−</sup>, mas cada Lítio só dá 1 → precisa de <strong>2 Lítios</strong>!</li>
          </ul>
          <div class="callout tip">
            <div class="callout-title">⚡ Macete da Cruzada</div>
            Pegue o número da carga de um e cruze para baixo do outro! Ex.: <span class="chem">Al<sup>3+</sup></span> + <span class="chem">O<sup>2−</sup></span> → cruza o 3 e o 2 → <strong><span class="chem">Al<sub>2</sub>O<sub>3</sub></span></strong> (bauxita)!
          </div>

          <h3>2. O Ciclo de Born-Haber (A Causa REAL da Ligação Iônica!)</h3>
          <p>Aqui está uma pegadinha adorada por professores universitários: <em>arrancar um elétron do Lítio NÃO libera energia — custa +520 kJ!</em> E quando o Flúor recebe o elétron, devolve só −328 kJ (ainda está no prejuízo!). Então por que o <span class="chem">LiF</span> se forma com tanta facilidade?</p>
          <div class="callout why">
            <div class="callout-title">🧱 A Resposta: Energia de Rede (Retículo Cristalino)</div>
            Os íons <span class="chem">Li<sup>+</sup></span> e <span class="chem">F<sup>−</sup></span> não ficam de parzinho isolado — bilhões deles se empilham num cubo perfeito 3D (<strong>retículo cristalino</strong>) onde cada cátion fica cercado por vários ânions. Esse encaixe libera uma enxurrada de energia (<strong>−1017 kJ</strong>), derrubando a energia total do sistema!
            <div class="step-box">Ciclo de Born-Haber do LiF (Slide 8):
ΔH1 (sublimar Li): +155,2 kJ  |  ΔH2 (quebrar ½F₂): +75,3 kJ
ΔH3 (ionizar Li):  +520,0 kJ  |  ΔH4 (afinidade F): −328,0 kJ
ΔH5 (Energia de Rede ao formar o cristal): −1017,0 kJ
────────────────────────────────────────────────────────────
ΔH°total = −594,1 kJ  (Sistema MUITO mais estável!)</div>
          </div>

          <h3>3. O que faz a Energia de Rede ser maior ou menor?</h3>
          <p>Pela Lei de Coulomb (<span class="chem">E ∝ (q<sub>1</sub> · q<sub>2</sub>) / d</span>), a "cola" do cristal fica mais forte quando:</p>
          <ol>
            <li><strong>As cargas dos íons são maiores:</strong> <span class="chem">MgO</span> (+2/−2 → <strong>3.795 kJ/mol</strong>) e <span class="chem">ScN</span> (+3/−3 → <strong>7.547 kJ/mol</strong>) esmagam o <span class="chem">NaCl</span> (+1/−1 → 788 kJ/mol).</li>
            <li><strong>Os íons são menores (ficam mais juntinhos):</strong> <span class="chem">LiF</span> (1.030 kJ/mol) &gt; <span class="chem">NaCl</span> (788) &gt; <span class="chem">CsI</span> (600 kJ/mol).</li>
          </ol>

          <div class="callout curiosity">
            <div class="callout-title">🧂 Por que o sal sólido NÃO dá choque, mas água com sal DÁ?</div>
            No sal sólido, os íons <span class="chem">Na<sup>+</sup></span> e <span class="chem">Cl<sup>−</sup></span> estão <strong>presos</strong> no retículo cristalino — sem cargas livres, não há corrente. Quando você dissolve o sal na água (ou funde a 801 °C), os íons ficam <strong>livres para nadar</strong> e conduzem eletricidade super bem!
          </div>

          <div class="demo-launch-card">
            <div class="demo-launch-info">
              <div class="demo-launch-kicker">🔬 Demonstração Interativa • Transferência de Elétrons</div>
              <h4>Assistir à Formação Iônica de LiF e CaCl₂</h4>
              <p>Selecione <strong>LiF</strong> ou <strong>CaCl₂</strong>, clique em <em>Formar Ligação</em> e veja o elétron saltando, o cátion encolhendo e o ânion crescendo!</p>
            </div>
            <button class="btn btn-if" data-open-demo="ligacoes" data-demo-title="⚡ Ligação Iônica em Ação (LiF e CaCl₂)">▶ Abrir Demonstração</button>
          </div>
        `,
        videos: [
          { title: 'Ligações Químicas: A Ligação Iônica [Química Geral]', channel: 'Prof. Paulo Valim', dur: '11:15', url: 'https://www.youtube.com/watch?v=JJt2UEBSvlw' },
          { title: 'Ligações Metálicas e Propriedades dos Sólidos', channel: 'Prof. Paulo Valim', dur: '8:22', url: 'https://www.youtube.com/watch?v=v7htIWfHvok' }
        ]
      },
      {
        id: 'aula-1-3',
        code: '1.3',
        title: 'Metais de Transição, Orbitais (s, p, d) & Exceções Cr e Cu',
        subtitle: 'Por que o bloco central da Tabela Periódica foge da Regra do Octeto e as duas exceções obrigatórias dos slides.',
        duration: '7 min de leitura',
        html: `
          <h3>1. O que são os subníveis s, p e d?</h3>
          <p>Dentro de cada camada eletrônica existem "apartamentos" (<strong>orbitais</strong>) com formatos diferentes. Cada caixinha (orbital) comporta no máximo <strong>2 elétrons com spins opostos (↑↓)</strong>:</p>
          <ul>
            <li><strong>Subnível s:</strong> 1 caixinha (cabe até <strong>2 e<sup>−</sup></strong>) — formato esférico.</li>
            <li><strong>Subnível p:</strong> 3 caixinhas (<em>p<sub>x</sub>, p<sub>y</sub>, p<sub>z</sub></em> — cabe até <strong>6 e<sup>−</sup></strong>) — formato de haltere.</li>
            <li><strong>Subnível d:</strong> 5 caixinhas (cabe até <strong>10 e<sup>−</sup></strong>) — é o bloco central dos <strong>Metais de Transição</strong> (Sc até Zn)!</li>
          </ul>
          <p><strong>Regra de Hund (regra do ônibus):</strong> ao preencher caixinhas de mesma energia (como as 5 do <em>3d</em>), os elétrons entram primeiro <strong>um em cada caixinha vazia com o mesmo spin (↑ ↑ ↑ ↑ ↑)</strong> antes de começarem a formar pares (↑↓) — igual passageiro escolhendo banco vazio no ônibus!</p>

          <h3>2. Por que Metais de Transição fogem do Octeto?</h3>
          <p>Diferente do Sódio (sempre +1) ou Cálcio (sempre +2), os metais de transição têm elétrons nos subníveis <strong>4s e 3d</strong> com energias muito próximas. Por isso eles podem perder diferentes quantidades de elétrons e apresentar <strong>vários estados de oxidação</strong> (ex.: Ferro forma <span class="chem">Fe<sup>2+</sup></span> e <span class="chem">Fe<sup>3+</sup></span>; Manganês vai de +2 até +7!). Alguns atingem a configuração estável de <em>pseudogás-nobre</em> (<span class="chem">d<sup>10</sup></span> cheio: <span class="chem">Cu<sup>+</sup>, Ag<sup>+</sup>, Zn<sup>2+</sup>, Cd<sup>2+</sup></span>).</p>

          <div class="callout trap">
            <div class="callout-title">⚠️ AS 2 EXCEÇÕES OBRIGATÓRIAS DOS SLIDES: CROMO (Cr) E COBRE (Cu)</div>
            Normalmente preenche-se primeiro o <strong>4s²</strong> e depois o <strong>3d</strong>. Mas orbitais <strong>d semipreenchidos (d⁵ = 1 em cada caixinha)</strong> ou <strong>totalmente cheios (d¹⁰)</strong> são extra estáveis! Por isso o Cr e o Cu "promovem" 1 elétron do 4s para o 3d:
            <div class="step-box">Cromo (Cr, Z=24): esperado [Ar] 3d⁴ 4s²  ──►  REAL: [Ar] 3d⁵ 4s¹   (5 caixinhas d com ↑ cada!)
Cobre (Cu, Z=29): esperado [Ar] 3d⁹ 4s²  ──►  REAL: [Ar] 3d¹⁰ 4s¹  (5 caixinhas d todas ↑↓!)</div>
            <strong>Pegadinha ao formar íons:</strong> quando um metal de transição perde elétrons, eles saem <strong>primeiro da camada mais externa (4s)</strong>, e só depois do 3d! Ex.: <span class="chem">Fe = [Ar] 3d<sup>6</sup> 4s<sup>2</sup></span> → <span class="chem">Fe<sup>2+</sup> = [Ar] 3d<sup>6</sup></span> → <span class="chem">Fe<sup>3+</sup> = [Ar] 3d<sup>5</sup></span>.
          </div>

          <div class="demo-launch-card">
            <div class="demo-launch-info">
              <div class="demo-launch-kicker">🔬 Demonstração Interativa • Bloco d</div>
              <h4>Inspecionar os Metais de Transição na Tabela Periódica</h4>
              <p>Clique no filtro <em>Metais de Transição</em> e selecione <strong>Cr, Cu, Fe, Mn e Zn</strong> para comparar suas configurações e íons.</p>
            </div>
            <button class="btn btn-if" data-open-demo="tabela" data-demo-title="🗺️ Metais de Transição (Bloco d) na Tabela Periódica">▶ Abrir Tabela Interativa</button>
          </div>
        `,
        videos: [
          { title: 'Blocos da Tabela Periódica (s, p, d, f) — Entenda Fácil', channel: 'Prof. Gabriel Cabral', dur: '7:08', url: 'https://www.youtube.com/watch?v=d7Rtr2S7STQ' },
          { title: 'Tabela Periódica e Distribuição Eletrônica', channel: 'Prof. Gabriel Cabral', dur: '14:22', url: 'https://www.youtube.com/watch?v=6OI4cBNkGOU' }
        ]
      },
      {
        id: 'aula-1-4',
        code: '1.4',
        title: 'Ligação Covalente, Curva do H₂, σ/π e Ressonância',
        subtitle: 'Quando dois ametais se encontram, ninguém quer doar elétrons — a solução é compartilhar! Entenda distância, força e ligações múltiplas.',
        duration: '9 min de leitura',
        html: `
          <h3>1. Como funciona o compartilhamento? (Curva do H₂)</h3>
          <p>Quando dois <strong>ametais</strong> (lembre: incluindo o <strong>Hidrogênio</strong>!) se aproximam, ambos puxam elétrons com força. Em vez de transferir, eles <strong>compartilham um par de elétrons</strong> (com spins opostos ↑↓). Essa nuvem eletrônica concentrada <em>entre</em> os dois núcleos positivos puxa os dois átomos para perto.</p>
          <p>No <strong>gráfico de energia potencial do H<sub>2</sub> (Slide 16)</strong>, existem 3 zonas importantes:</p>
          <ul>
            <li><strong>Muito longe:</strong> os orbitais não se tocam → energia ≈ 0 (nenhuma atração).</li>
            <li><strong>Distância ideal (74 pm):</strong> equilíbrio perfeito entre atração núcleo–elétron e repulsão núcleo–núcleo → energia atinge o fundo do vale (<strong>−436 kJ/mol</strong> = força da ligação!).</li>
            <li><strong>Perto demais (&lt; 74 pm):</strong> os dois núcleos positivos quase colidem → a repulsão dispara a energia para cima!</li>
          </ul>

          <h3>2. Ligações Simples, Duplas, Triplas (σ e π)</h3>
          <p>Dois átomos podem compartilhar 1, 2 ou até 3 pares de elétrons. A <strong>primeira ligação</strong> entre dois átomos é sempre frontal (<strong>ligação sigma, σ</strong>). As adicionais são laterais (<strong>ligações pi, π</strong>, feitas por orbitais <em>p</em> puros):</p>
          <table class="chem-table">
            <thead><tr><th>Ligação</th><th>Pares (Ordem)</th><th>Composição σ / π</th><th>Comprimento C–C</th><th>Energia C–C</th></tr></thead>
            <tbody>
              <tr><td><strong>Simples (–)</strong></td><td>1 par (OL = 1)</td><td><strong>1 σ</strong></td><td>154 pm (mais longa)</td><td>370 kJ/mol</td></tr>
              <tr><td><strong>Dupla (=)</strong></td><td>2 pares (OL = 2)</td><td><strong>1 σ + 1 π</strong></td><td>137 pm</td><td>699 kJ/mol</td></tr>
              <tr><td><strong>Tripla (≡)</strong></td><td>3 pares (OL = 3)</td><td><strong>1 σ + 2 π</strong></td><td>120 pm (mais curta!)</td><td>960 kJ/mol (mais forte!)</td></tr>
            </tbody>
          </table>
          <div class="callout tip">
            <div class="callout-title">📏 Regra de Ouro da Ordem de Ligação</div>
            Quanto <strong>MAIS pares compartilhados</strong> (Simples → Dupla → Tripla), mais os núcleos são puxados para perto: <strong>MENOR o comprimento</strong> e <strong>MAIOR a energia para quebrar!</strong> (Ex. slide 27: N–N 1,47 Å → N=N 1,24 Å → N≡N 1,10 Å).
          </div>

          <h3>3. Ressonância (Elétrons π "circulando" na molécula)</h3>
          <p>Em moléculas com ligações simples (σ) alternadas com duplas (π) — como o <span class="chem">SO<sub>3</sub></span> ou o anel do benzeno (<span class="chem">C<sub>6</sub>H<sub>6</sub></span>) — nenhuma fórmula de Lewis isolada conta a verdade inteira. Os núcleos ficam parados, mas os <strong>elétrons π ficam deslocalizados</strong> transitando por toda a estrutura (<strong>ressonância eletrônica</strong>), deixando todas as ligações com comprimento intermediário e a molécula mais estável!</p>
          <p style="font-size:0.84rem;color:var(--text-muted);"><em>Nota sobre o Slide 29:</em> no PDF original o título está como "Ressonância magnética", mas o conceito ilustrado com as três estruturas do SO₃ é a <strong>ressonância eletrônica</strong>.</p>

          <div class="demo-launch-card">
            <div class="demo-launch-info">
              <div class="demo-launch-kicker">🔬 Demonstração Interativa • Curva de Energia & Compartilhamento</div>
              <h4>Explorar a Curva de Energia do H₂ e Ligações Múltiplas (H₂, O₂, N₂)</h4>
              <p>Arraste o slider de distância internuclear na aba <em>Curva do H₂</em> para sentir a repulsão abaixo de 74 pm e o vale estável em −436 kJ/mol!</p>
            </div>
            <button class="btn btn-if" data-open-demo="ligacoes" data-demo-title="📈 Ligação Covalente & Curva de Energia do H₂">▶ Abrir Demonstração</button>
          </div>
        `,
        videos: [
          { title: 'Ligação Covalente — Simples, Dupla e Tripla', channel: 'Prof. Gabriel Cabral', dur: '6:50', url: 'https://www.youtube.com/watch?v=x24XV31QueE' },
          { title: 'Ligação Covalente Dativa (Coordenada)', channel: 'Prof. Gabriel Cabral', dur: '9:04', url: 'https://www.youtube.com/watch?v=OF8bFjVxkLQ' }
        ]
      },
      {
        id: 'aula-1-5',
        code: '1.5',
        title: 'Hibridização (sp³, sp², sp) & Geometria Molecular 3D (VSEPR)',
        subtitle: 'Como descobrir em 5 segundos a hibridização, o formato 3D e o ângulo de qualquer molécula na prova.',
        duration: '10 min de leitura',
        html: `
          <h3>1. Por que existe Hibridização? (O Enigma do Carbono)</h3>
          <p>No estado fundamental, o carbono tem configuração <span class="chem">2s<sup>2</sup> 2p<sup>2</sup></span> — só 2 elétrons desemparelhados. Pela lógica simples, ele deveria fazer apenas 2 ligações! Mas no metano (<span class="chem">CH<sub>4</sub></span>) o carbono faz <strong>4 ligações idênticas</strong> a 109,5°.</p>
          <p><strong>Linus Pauling</strong> resolveu o mistério: o carbono promove 1 elétron do <em>2s</em> para o <em>2p</em> vazio e <strong>mistura</strong> esses orbitais formando novos <strong>orbitais híbridos equivalentes</strong> (regra fixa: <em>nº de híbridos formados = nº de orbitais atômicos misturados</em>).</p>
          <ul>
            <li><strong>sp<sup>3</sup> (1s + 3p = 4 híbridos):</strong> só ligações simples (σ). Ex.: <span class="chem">CH<sub>4</sub></span>, etano.</li>
            <li><strong>sp<sup>2</sup> (1s + 2p = 3 híbridos + 1 orbital p puro!):</strong> o orbital <em>p</em> que sobrou faz a ligação <strong>π</strong> da dupla! Ex.: <span class="chem">H<sub>2</sub>C=CH<sub>2</sub></span>.</li>
            <li><strong>sp (1s + 1p = 2 híbridos + 2 orbitais p puros!):</strong> os 2 orbitais <em>p</em> livres fazem 1 tripla (<span class="chem">HC≡CH</span>) ou 2 duplas (<span class="chem">O=C=O</span>).</li>
            <li><strong>Exceções ao Octeto (3º período usa orbital 3d! — Slides 25–26):</strong>
              <ul>
                <li><strong>Fósforo (<span class="chem">PCl<sub>5</sub></span>):</strong> 5 ligações σ → <strong>sp<sup>3</sup>d</strong> (10 elétrons na valência!).</li>
                <li><strong>Enxofre (<span class="chem">SF<sub>6</sub></span>):</strong> 6 ligações σ → <strong>sp<sup>3</sup>d<sup>2</sup></strong> (12 elétrons na valência!).</li>
              </ul>
            </li>
          </ul>

          <h3>2. Modelo VSEPR: Geometria em 3D (Regra das Nuvens!)</h3>
          <p><strong>VSEPR</strong> significa <em>Repulsão dos Pares de Elétrons da Camada de Valência</em>. Pense em balões de festa amarrados juntos pelo nó central: como os pares de elétrons têm carga negativa, eles <strong>se empurram</strong> até ficarem o mais longe possível no espaço 3D!</p>

          <div class="callout tip">
            <div class="callout-title">⚡ Truque Infalível de Prova (Conte as Nuvens!)</div>
            Ao redor do átomo central, conte <strong>cada átomo ligado</strong> (seja simples, dupla ou tripla = conta como 1 nuvem!) <strong>+ cada par de elétrons isolado (livre)</strong>:
          </div>

          <table class="chem-table">
            <thead><tr><th>Nº de Nuvens</th><th>Hibridização</th><th>Sem Pares Livres (Geometria & Ângulo)</th><th>Se houver Pares Isolados</th></tr></thead>
            <tbody>
              <tr><td><strong>2</strong></td><td><strong>sp</strong></td><td>Linear — <strong>180°</strong> (<span class="chem">CO<sub>2</sub>, BeCl<sub>2</sub></span>)</td><td>—</td></tr>
              <tr><td><strong>3</strong></td><td><strong>sp<sup>2</sup></strong></td><td>Trigonal plana — <strong>120°</strong> (<span class="chem">BF<sub>3</sub>, SO<sub>3</sub></span>)</td><td>1 par livre: Angular (&lt; 120°, ex. <span class="chem">SO<sub>2</sub></span>)</td></tr>
              <tr><td><strong>4</strong></td><td><strong>sp<sup>3</sup></strong></td><td>Tetraédrica — <strong>109,5°</strong> (<span class="chem">CH<sub>4</sub></span>)</td><td>1 par: Piramidal (<strong>~107°</strong>, <span class="chem">NH<sub>3</sub></span>)<br>2 pares: Angular (<strong>~104,5°</strong>, <span class="chem">H<sub>2</sub>O</span>)</td></tr>
              <tr><td><strong>5</strong></td><td><strong>sp<sup>3</sup>d</strong></td><td>Bipiramidal trigonal — <strong>90° e 120°</strong> (<span class="chem">PCl<sub>5</sub></span>)</td><td>—</td></tr>
              <tr><td><strong>6</strong></td><td><strong>sp<sup>3</sup>d<sup>2</sup></strong></td><td>Octaédrica — <strong>90°</strong> (<span class="chem">SF<sub>6</sub></span>)</td><td>—</td></tr>
            </tbody>
          </table>

          <div class="callout curiosity">
            <div class="callout-title">💧 Por que o gelo boia na água?</div>
            Porque a água (<span class="chem">H<sub>2</sub>O</span>) é <strong>angular (104,5°)</strong> graças aos seus 2 pares de elétrons livres! Essa forma dobrada torna a água polar e faz as moléculas congelarem num arranjo hexagonal cheio de espaços vazios — menos denso que a água líquida!
          </div>

          <div class="demo-launch-card">
            <div class="demo-launch-info">
              <div class="demo-launch-kicker">🔬 Demonstração Interativa • Cadeias + 3D Arrastável</div>
              <h4>Construtor de Cadeias Carbônicas & Visualizador 3D VSEPR</h4>
              <p>Assista às cadeias se montando com nuvens σ/π e ressonância (Benzeno!), e mude para a aba <strong>VSEPR 3D</strong> para girar todas as 7 geometrias com o mouse!</p>
            </div>
            <button class="btn btn-if" data-open-demo="vsepr" data-demo-title="🧊 Cadeias Carbônicas, Hibridização & VSEPR 3D">▶ Abrir Demonstração 3D</button>
          </div>
        `,
        videos: [
          { title: 'Hibridação do Carbono: Rápido e Fácil (sp³, sp², sp)', channel: 'Prof. Gabriel Cabral', dur: '4:22', url: 'https://www.youtube.com/watch?v=IZHD-3dxLbw' },
          { title: 'Hibridação e Geometria do Carbono — Completo', channel: 'Café com Química - Prof. Michel', dur: '12:03', url: 'https://www.youtube.com/watch?v=V7z2Ln8lNMs' },
          { title: 'Geometria Molecular (VSEPR) — Rápido e Fácil', channel: 'Prof. Gabriel Cabral', dur: '15:31', url: 'https://www.youtube.com/watch?v=59XJCd0QMxg' }
        ]
      },
      {
        id: 'aula-1-6',
        code: '1.6',
        title: 'Teoria do Orbital Molecular (TOM), Magnetismo & Teoria de Bandas',
        subtitle: 'Onde Lewis falha, a TOM explica (O₂ magnético e He₂ inexistente) — e escala direto para os semicondutores da Engenharia da Computação!',
        duration: '10 min de leitura',
        html: `
          <h3>1. O que a Teoria do Orbital Molecular (TOM) faz diferente?</h3>
          <p>Nas estruturas de Lewis, cada par de elétrons fica "preso" entre dois átomos. Na <strong>TOM</strong>, elétrons se comportam como <strong>ondas deslocalizadas por toda a molécula</strong>. Somando e subtraindo os orbitais atômicos (<strong>CLOA</strong>):</p>
          <ul>
            <li><strong>Soma (Interferência Construtiva):</strong> aumenta a nuvem entre os núcleos → <strong>Orbital Molecular Ligante (σ ou π)</strong>, de <em>menor energia</em> (estabiliza!).</li>
            <li><strong>Subtração (Interferência Destrutiva):</strong> cria um vazio (nó) entre os núcleos → <strong>Orbital Molecular Antiligante (σ* ou π*)</strong>, de <em>maior energia</em> (desestabiliza!).</li>
          </ul>
          <div class="formula-box violet">Ordem de Ligação (OL) = (nº de e<sup>−</sup> Ligantes − nº de e<sup>−</sup> Antiligantes) / 2</div>

          <div class="callout solved">
            <div class="callout-title">✅ Os 3 Casos Clássicos dos Slides (Decore o Raciocínio!)</div>
            <div class="step-box">1) H₂ (2 e⁻):   (σ1s)²           → OL = (2 − 0)/2 = 1  (Existe! Todos emparelhados = DIAMAGNÉTICO)
2) He₂ (4 e⁻):  (σ1s)² (σ*1s)²   → OL = (2 − 2)/2 = 0  (Antiligante anula ligante → He₂ NÃO EXISTE!)
3) O₂ (12 e⁻ valência): (σ2s)² (σ*2s)² (σ2p)² (π2p)⁴ (π*2py)¹ (π*2pz)¹
   → OL = (8 − 4)/2 = 2 (dupla ligação!)
   → Tem 2 ELÉTRONS DESEMPARELHADOS em π*2p → O₂ é PARAMAGNÉTICO (atraído por ímã)!</div>
          </div>

          <h3>2. Paramagnético vs Diamagnético</h3>
          <ul>
            <li><strong>Paramagnético:</strong> possui pelo menos <strong>1 elétron desemparelhado (↑)</strong> → é atraído por campo magnético (ex.: <span class="chem">O<sub>2</sub>, Fe, Cr, Cu</span>).</li>
            <li><strong>Diamagnético:</strong> todos os spins estão emparelhados (↑↓) → levemente repelido (ex.: <span class="chem">H<sub>2</sub>, N<sub>2</sub>, Zn</span>).</li>
          </ul>

          <h3>3. Teoria de Bandas (A Ponte para Engenharia da Computação!)</h3>
          <p>Imagine agora juntar não 2 átomos, mas <strong>bilhões de átomos num sólido</strong> (como um fio de cobre ou um wafer de silício). Os bilhões de orbitais moleculares ficam tão coladinhos em energia que viram faixas contínuas chamadas <strong>Bandas de Energia</strong>:</p>
          <ul>
            <li><strong>Banda de Valência (BV):</strong> última faixa cheia de elétrons (até o <strong>Nível de Fermi</strong> a 0 K).</li>
            <li><strong>Banda de Condução (BC):</strong> faixa vazia logo acima, onde os elétrons correm livremente gerando corrente elétrica.</li>
            <li><strong>Band Gap (Banda Proibida):</strong> o "abismo de energia" entre a BV e a BC.</li>
          </ul>
          <table class="chem-table">
            <thead><tr><th>Material</th><th>Tamanho do Band Gap</th><th>Se aumentar a Temperatura (T↑)?</th><th>Exemplos (Slide 46)</th></tr></thead>
            <tbody>
              <tr><td><strong>Metal</strong></td><td><strong>Zero</strong> (BV e BC sobrepostas!)</td><td>Condutividade <strong>DIMINUI</strong> (vibração térmica atrapalha os e<sup>−</sup>)</td><td>Li, Cu</td></tr>
              <tr><td><strong>Semicondutor</strong></td><td><strong>Pequeno (≤ 3 eV)</strong></td><td>Condutividade <strong>AUMENTA</strong> (calor ajuda e<sup>−</sup> a pular o gap!)</td><td>Ge (64 kJ/mol), Si (106 kJ/mol)</td></tr>
              <tr><td><strong>Isolante</strong></td><td><strong>Gigante (&gt; 3 eV)</strong></td><td>Quase zero (gap alto demais)</td><td>Diamante (530 kJ/mol)</td></tr>
            </tbody>
          </table>

          <div class="demo-launch-card">
            <div class="demo-launch-info">
              <div class="demo-launch-kicker">🔬 Demonstração Interativa • Ímã da TOM & Temperatura nas Bandas</div>
              <h4>Simulador de Orbitais Moleculares (TOM) & Teoria de Bandas</h4>
              <p>Veja o <strong>O₂ sendo puxado pelo ímã</strong> e o <strong>He₂ sumindo com OL = 0</strong>; depois abra a aba <em>Teoria de Bandas</em> e suba a temperatura no Silício vs Metal!</p>
            </div>
            <button class="btn btn-if" data-open-demo="tom" data-demo-title="💻 Simulador TOM (Magnetismo) & Teoria de Bandas">▶ Abrir Demonstração</button>
          </div>
        `,
        videos: [
          { title: 'Teoria dos Orbitais Moleculares — Ligantes e Antiligantes', channel: 'Fórmula de Soluções', dur: '8:39', url: 'https://www.youtube.com/watch?v=rRQSY7UxZLk' },
          { title: 'Ligação Metálica e Teoria das Bandas', channel: 'Fórmula de Soluções', dur: '9:34', url: 'https://www.youtube.com/watch?v=I9Xu0F93ULA' },
          { title: 'Teoria das Bandas e Semicondutores (Parte I — Aprofundado)', channel: 'Aprendendo Química', dur: '26:11', url: 'https://www.youtube.com/watch?v=fllnKXd3v_0' }
        ]
      }
    ]
  }
);
