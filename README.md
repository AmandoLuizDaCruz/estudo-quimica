# ⚛️ Química Pro — Plataforma Interativa de Química Teórica

Aplicação web interativa, **100% offline e sem dependências externas**, desenvolvida para estudar **Ligações Químicas**, **Eletroquímica** e **Balanceamento / Estequiometria** através do método de **conhecimento construído**: dominar a regra-mãe de cada área e visualizar como todos os demais conceitos se ramificam a partir dela.

> Alinhado aos conteúdos da disciplina **Química Teórica** — Bacharelado em **Engenharia da Computação** (IFSULDEMINAS — Campus Poços de Caldas, Prof. Dr. Carlos Alberto F. J. Vianna), complementado com explicações práticas e simulações visuais.

---

## 🎯 Pilares da Plataforma

| Pilar | O que entrega | Para quando usar |
|---|---|---|
| **🌱 Trilha Construída** | Árvore de conceitos da base às ramificações + seletor de urgência (**Sprint 1h30** vs **Completo 4h+**) e progresso salvo no navegador | Começar do zero e saber exatamente a ordem certa de estudar |
| **📋 Cola de Prova** | Resumo cirúrgico com mnemônicos (`CRAO`, `MACHO`), tabelas mestres, **Modo Testar Memória** (oculta/revela respostas ao clique) e layout limpo para **imprimir / salvar PDF** | Revisão ativa e consulta rápida antes da prova |
| **📖 Apostila Enxuta** | Teoria séria, direta e estruturada em 3 capítulos, com **todos os exercícios dos slides resolvidos passo a passo** e alertas de pegadinhas | Entender o rigor conceitual e o passo a passo das contas |
| **🔬 6 Laboratórios Animados** | Simuladores interativos em Canvas 2D e projeção 3D (elétrons, cadeias σ/π, VSEPR 3D, TOM, Teoria de Bandas, Pilhas, Eletrólise, Faraday, Proteção Catódica e Balança de Lavoisier) | Visualizar ligações, cadeias, fluxo de cargas e equilíbrios acontecendo |
| **🎮 4 Mini-Jogos + Simulado** | `NOX Relâmpago`, `Radar Redox`, `Match Molecular`, `Balanceamento Express` + **Simulado de 36 questões** (Modo Treino ou Prova Cronometrada com diagnóstico de pontos fracos) | Testar domínio real e focar revisões apenas onde errou |

---

## 🔬 Os 6 Laboratórios Animados

1. **Formador de Ligações & Curva do H₂ (`lab-ligacoes.js`)**
   - Animação de transferência eletrônica (Iônica: `LiF`, `CaCl₂`), compartilhamento de pares em figura-8 (Covalente: `H₂`, `O₂`, `N₂`) e mar de elétrons sob tensão (Metálica: `Cu`).
   - Slider interativo da curva de energia potencial do `H₂` (`74 pm`, `−436 kJ/mol`) mostrando repulsão vs atração em tempo real.
2. **Construtor de Cadeias, Hibridização & VSEPR 3D (`lab-vsepr.js`)**
   - Animação da formação de cadeias (`CH₄`, `C₂H₄`, `C₂H₂`, `C₃H₈`, `Benzeno` com anel de ressonância π e `PCl₅` `sp³d`), destacando ligações `σ`, `π` e diagramas de Pauling.
   - Visualizador **3D rotacionável com mouse/toque** para 7 geometrias VSEPR (Linear, Trigonal Plana, Tetraédrica, Piramidal, Angular com pares isolados, Bipiramidal Trigonal e Octaédrica).
3. **TOM & Teoria de Bandas (`lab-tom-bandas.js`)**
   - Diagrama interativo de Orbitais Moleculares (`H₂`, `He₂`, `N₂`, `O₂`, `F₂` + adição/remoção de elétrons), cálculo automático de **Ordem de Ligação** e teste animado com **ímã** (Paramagnético vs Diamagnético).
   - Simulador de **Teoria de Bandas** (`Metal Cu/Li`, `Ge`, `Si`, `Diamante`) com slider de temperatura (`0 K` a `1000 K`) e gráfico ao vivo de **Condutividade × Temperatura**.
4. **Pilha de Daniell & Monte Sua Pilha (`lab-pilha.js`)**
   - Combinação livre de 11 eletrodos da tabela de potenciais-padrão (`Li` até `Au`), cálculo automático de `E°cel`, notação IUPAC, corrosão/deposição nas placas, fluxo de elétrons e **Ponte Salina removível** para visualizar o travamento do circuito.
5. **Eletrólise (Ígnea/Aquosa), Faraday & Proteção Catódica (`lab-eletrolise.js`)**
   - Comparação animada de `NaCl` fundido vs aquoso (com inversão de polaridade dos polos e competição com a água).
   - Bancada interativa de **Faraday (`Q = i·t`)** com presets dos exercícios de sala e eletrodeposição em tempo real.
   - Simulador de **Proteção Catódica** em tubulação de ferro (`Mg`, `Zn` protegendo vs `Cu` acelerando a corrosão).
6. **Balança de Equilíbrio & Reagente Limitante (`lab-equilibrio.js`)**
   - Balança física animada respondendo aos coeficientes estequiométricos das reações dos slides até atingir o equilíbrio de Lavoisier.
   - Visualizador molecular de **Reagente Limitante**, excesso e **Rendimento (%)**.

---

## 🚀 Como Executar

### Opção 1 — Abrir direto no navegador (zero instalação)
Basta dar duplo clique em `index.html` no seu gerenciador de arquivos. Todo o código funciona 100% offline sem precisar de Node.js, build ou conexão à internet.

### Opção 2 — Via servidor local Python
```bash
python3 iniciar.py
```
O servidor sobe em `http://127.0.0.1:8765/index.html` e abre automaticamente no navegador padrão.

### Opção 3 — Publicar grátis no GitHub Pages
Este repositório já inclui `.nojekyll` na raiz. Após enviar ao GitHub:
1. Acesse **Settings → Pages** no repositório.
2. Em **Source**, selecione **Deploy from a branch**, branch `main` e pasta `/ (root)`.
3. Salve e acesse o link gerado pelo GitHub Pages de qualquer celular ou computador.

---

## 📁 Estrutura do Repositório

```text
estudo-quimica/
├── index.html                  # Shell da aplicação (SPA leve, offline-ready)
├── iniciar.py                  # Servidor HTTP local opcional em Python 3
├── README.md                   # Visão geral e guia de uso
├── LICENSE                     # Licença MIT
├── .gitignore                  # Regras de arquivos ignorados pelo Git
├── .nojekyll                   # Habilita deploy direto no GitHub Pages
├── css/
│   ├── styles.css              # Design system (tema escuro/claro, responsivo)
│   └── print-cola.css          # Folha de estilo para impressão/PDF da Cola de Prova
├── docs/
│   ├── ARQUITETURA.md          # Documentação técnica e guia de extensão
│   └── ROTEIRO_DE_ESTUDO.md    # Mapeamento dos slides + roteiros Sprint/Completo
└── js/
    ├── app.js                  # Roteamento, busca global, glossário, tema e localStorage
    ├── data/
    │   ├── trilha-data.js      # Árvore de conhecimento construído e glossário (27 termos)
    │   ├── cola-data.js        # Cards da Cola de Prova com segredos para memória ativa
    │   ├── teoria-data.js      # Apostila enxuta + exercícios dos slides resolvidos
    │   └── questoes-data.js    # Banco de 36 questões comentadas + dados dos 4 mini-jogos
    ├── labs/
    │   ├── lab-ligacoes.js     # Formador de ligações + Curva de Energia H₂
    │   ├── lab-vsepr.js        # Cadeias/Hibridização + Visualizador 3D VSEPR
    │   ├── lab-tom-bandas.js   # Diagrama TOM + Teoria de Bandas com temperatura
    │   ├── lab-pilha.js        # Pilha de Daniell + Monte Sua Pilha (tabela E°red)
    │   ├── lab-eletrolise.js   # Eletrólise ígnea/aquosa + Faraday + Proteção Catódica
    │   └── lab-equilibrio.js   # Balança de Lavoisier + Reagente Limitante
    └── games/
        ├── minigames.js        # Motor dos 4 mini-jogos (NOX, Redox, Match, Balanceamento)
        └── simulado.js         # Simulado estilo prova (Treino/Cronometrado + diagnóstico)
```

---

## 📚 Documentação Adicional

- **[Arquitetura Técnica (`docs/ARQUITETURA.md`)](docs/ARQUITETURA.md)** — Como os módulos, laboratórios Canvas/3D, estado persistente e CSS de impressão foram projetados.
- **[Roteiro de Estudo & Mapeamento dos Slides (`docs/ROTEIRO_DE_ESTUDO.md`)](docs/ROTEIRO_DE_ESTUDO.md)** — Cronograma sugerido para prova urgente e relação completa com os slides da disciplina.

---

## 📖 Referências Bibliográficas Base

- ATKINS, P. W.; JONES, L. *Princípios de Química: questionando a vida moderna e o meio ambiente*. Artmed / Bookman.
- BROWN, T. L.; LEMAY, H. E.; BURSTEN, B. E. *Química, a Ciência Central*. Pearson Prentice Hall.
- CHANG, R. *Química Geral: conceitos essenciais*. AMGH.
- KOTZ, J. C.; TREICHEL JR., P. *Química Geral e Reações Químicas*. Cengage Learning.
- RUSSELL, J. B. *Química Geral*. Pearson / Makron Books.

---

## 📄 Licença

Distribuído sob a licença **MIT**. Veja [LICENSE](LICENSE) para mais detalhes.
