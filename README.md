# ⚛️ Química Teórica — Guia Interativo (IFSULDEMINAS Poços de Caldas)

Plataforma web de estudos **100% offline, em tema claro acadêmico (identidade visual IFSULDEMINAS)** e sem dependências externas, projetada em **fluxo linear e didático do zero à prova** para a disciplina de **Química Teórica** — Bacharelado em Engenharia da Computação (Prof. Dr. Carlos Alberto F. J. Vianna).

---

## 🧭 Fluxo Guiado em 4 Etapas (Sem Se Perder!)

| Etapa | O que você encontra | Como usar |
|---|---|---|
| **📖 1. Aulas (Teoria Robusta)** | **14 aulas em 4 módulos**, começando pelo **Módulo 0 (Átomo & Tabela Periódica: Metais, Ametais com o Hidrogênio simplificado, macetes e curiosidades)**, com **videoaulas selecionadas no YouTube** e **cards de demonstrações animadas** que abrem em **modal sobre a aula** | Leia na ordem (botões *Anterior / Concluir e Avançar*), clique nos cards para ver a animação e feche o modal voltando exatamente ao parágrafo onde parou |
| **📋 2. Cola de Prova** | Resumão cirúrgico com macetes (`F-O-N-Cl-Br-I-S-C-P-H`, `CRAO`, `MACHO`), tabelas mestres, **Modo Testar Memória** (borra e revela ao clique) e layout pronto para **imprimir / PDF** | Revisão rápida antes da prova ou consulta de fórmulas |
| **🎮 3. Jogos de Treino (Extra)** | **5 mini-jogos rápidos** de conceitos soltos: *Metal ou Ametal? (Tabela)*, *NOX Relâmpago*, *Radar Redox*, *Match Molecular* e *Balanceamento Express* | Fixação leve e divertida depois de estudar a teoria |
| **📝 4. Prova Final (Última Etapa)** | Banco com **66 questões únicas comentadas** que **sorteia 10 questões novas a cada tentativa** (sem repetir as recentes!), nota de 0 a 10, histórico salvo e links diretos para a aula de cada erro | Etapa final para testar seu domínio real quando estiver confiante |

---

## 📚 Módulos & Demonstrações Integradas às Aulas

- **Módulo 0 — O Básico Sem Mistério (2 aulas):**
  - `0.1` O Átomo por Dentro e a Camada de Valência (prótons, elétrons, cátions/ânions).
  - `0.2` Tabela Periódica: Metais, Ametais, **Hidrogênio tratado como Ametal** & Macetes + **🗺️ Tabela Periódica Interativa**.
- **Módulo 1 — Ligações Químicas (6 aulas):**
  - `1.1` Regra do Octeto, Lewis e o Mapa de 3 Segundos (Metal/Ametal) + **⚡ Formador de Ligações**.
  - `1.2` Ligação Iônica, Regra da Cruzada, Ciclo de Born-Haber & Energia de Rede.
  - `1.3` Metais de Transição, Subníveis (s, p, d) & Exceções **Cr (`3d⁵4s¹`) e Cu (`3d¹⁰4s¹`)**.
  - `1.4` Ligação Covalente, **📈 Curva Interativa de Energia do H₂**, σ/π e Ressonância.
  - `1.5` Hibridização (`sp³`, `sp²`, `sp`, `sp³d`, `sp³d²`) & **🧊 Cadeias + Visualizador 3D VSEPR**.
  - `1.6` Teoria do Orbital Molecular (TOM + teste do ímã) & **💻 Teoria de Bandas (Metal, Si, Ge, Diamante com Temperatura)**.
- **Módulo 2 — Eletroquímica (4 aulas):**
  - `2.1` Oxirredução do Zero, Agentes e as 7 Regras de NOX (+ exercícios do Slide 8 resolvidos).
  - `2.2` Pilha de Daniell, Regra CRAO, Ponte Salina, Cálculo de `E°cel` & Baterias + **🔋 Monte Sua Pilha**.
  - `2.3` Eletrólise (Ígnea vs Aquosa), Lixo Eletrônico & Leis de Faraday (`Q = i·t`) + **🧪 Simulador Eletrólise & Faraday**.
  - `2.4` Corrosão Metálica, Galvanização & **🛡️ Simulador de Proteção Catódica (Metal de Sacrifício)**.
- **Módulo 3 — Balanceamento & Estequiometria (2 aulas):**
  - `3.1` Lavoisier, Macete MACHO, Tipos de Reação & Diagramas Exo/Endo + **⚖️ Balança de Equilíbrio**.
  - `3.2` O que é um Mol? Ponte do Mol, Reagente Limitante & Rendimento + **🧪 Visualizador de Limitante**.

---

## 🚀 Como Usar

### Opção 1 — Abrir direto no navegador (zero instalação)
Dê duplo clique em `index.html`. Funciona 100% offline (apenas os links externos de videoaulas do YouTube exigem internet).

### Opção 2 — Servidor local Python
```bash
python3 iniciar.py
```
Abre automaticamente em `http://127.0.0.1:8765/index.html`.

### Opção 3 — Publicar no GitHub Pages
O repositório já possui `.nojekyll` na raiz. No GitHub: **Settings → Pages → Deploy from a branch → `main` / `/ (root)`**.

---

## 📁 Estrutura do Repositório

```text
estudo-quimica/
├── index.html                  # Shell principal (Tema Claro IFSULDEMINAS, 4 etapas + modal)
├── iniciar.py                  # Servidor HTTP local opcional em Python 3
├── README.md                   # Visão geral e instruções
├── LICENSE                     # Licença MIT
├── .gitignore / .nojekyll      # Configurações Git e GitHub Pages
├── assets/
│   └── logo-ifsuldeminas.svg   # Emblema oficial IFSULDEMINAS Campus Poços de Caldas
├── css/
│   ├── styles.css              # Design System Claro ("Daylight Crisp Academic", Tahoma)
│   └── print-cola.css          # Folha de impressão limpa para a Cola de Prova
├── docs/
│   ├── ARQUITETURA.md          # Documentação técnica e guia de extensão
│   └── ROTEIRO_DE_ESTUDO.md    # Mapeamento dos slides + roteiro pedagógico
└── js/
    ├── app.js                  # Navegação em 4 etapas, leitor de aulas, modal de demos, busca
    ├── data/
    │   ├── trilha-data.js      # Glossário expandido (33 termos) e metadados
    │   ├── aulas-parte1.js     # Aulas dos Módulos 0 e 1 (Tabela Periódica + Ligações + YouTube)
    │   ├── aulas-parte2.js     # Aulas dos Módulos 2 e 3 (Eletroquímica + Estequiometria + YouTube)
    │   ├── cola-data.js        # Cards da Cola de Prova com modo ocultar memória
    │   ├── questoes-data.js    # Banco base (36 questões + 4 jogos)
    │   └── questoes-extra.js   # +30 questões (total 66) + jogo Metal ou Ametal?
    ├── labs/
    │   ├── lab-tabela.js       # Tabela Periódica Interativa (Metais, Ametais + H, Transição)
    │   ├── lab-ligacoes.js     # Formador de Ligações + Curva de Energia H₂
    │   ├── lab-vsepr.js        # Cadeias/Hibridização + Visualizador 3D VSEPR
    │   ├── lab-tom-bandas.js   # Diagrama TOM + Teoria de Bandas com temperatura
    │   ├── lab-pilha.js        # Pilha de Daniell + Monte Sua Pilha
    │   ├── lab-eletrolise.js   # Eletrólise Ígnea/Aquosa + Faraday + Proteção Catódica
    │   └── lab-equilibrio.js   # Balança de Lavoisier + Reagente Limitante
    └── games/
        ├── minigames.js        # Motor dos 5 mini-jogos rápidos
        └── simulado.js         # Prova Final com sorteio inteligente de 10 questões (de 66)
```

---

## 📄 Licença

Distribuído sob a licença **MIT**. Veja [LICENSE](LICENSE).
