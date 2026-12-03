# 🚀 Do Vibe Coding à Engenharia com IA: Dominando Contexto e Prompts para Entregas Reais

> **Trilha:** IA Agêntica — **DEVPIRA Festival 2026**  
> **Palestrante:** Guilherme Silva ([Br4tech](https://github.com/br4tech)) — Sr Software Engineer @ TOTVS  
> **Pasta no evento:** `IA Agêntica / Vibe coding vs Programação Assistida`

---

## 📊 Links e Recursos da Palestra

| Recurso | Descrição | Link |
| :--- | :--- | :--- |
| 📊 **Apresentação** | Slides completos da palestra no Google Slides | [Acessar Apresentação](https://docs.google.com/presentation/d/1nDnx3Wmz6J_AoUXOvzBT8_jrF7za5Ls0x4aeYBbM5b0/edit?usp=sharing) |
| 💻 **Skills & Agents (`.agents`)** | Exemplos práticos de skills, agentes e regras de contexto | [br4tech/zelo-projects/.agents](https://github.com/br4tech/zelo-projects/blob/master/.agents/) |
| 🕸️ **Graphify** | Modelagem de código em grafo para navegação e contexto | [Graphify-Labs/graphify](https://github.com/Graphify-Labs/graphify) |
| ⚡ **RTK** | Otimização de saída e tokens para agentes de codificação | [rtk-ai/rtk](https://github.com/rtk-ai/rtk) |

<details>
<summary>🔗 Referências extras citadas nos slides</summary>

- **Skill `grill-me` (AI Hero):** [aihero.dev/skills-grill-me](https://www.aihero.dev/skills-grill-me)
- **Exemplo real de `progress.md` (Memory Persistence):** [zelo-app/.history/.../progress.md](https://github.com/br4tech/zelo-app/blob/master/.history/71-feature-relat%C3%B3rio-dre-gerencial-fluxo-de-compet%C3%AAncia-para-pessoa-f%C3%ADsica-e-jur%C3%ADdica-20260822-203833-0e55/progress.md)

</details>

---

## 🎯 Sobre a Palestra

Sair do **Vibe Coding** (tentativa e erro sem governança) para a **Engenharia com IA** exige entender que gerar código rápido não significa entregar valor em produção.

Nesta palestra, exploramos a transição da IA como ferramenta de digitação para **agentes autônomos de codificação**, analisando dados do **DORA** sobre produtividade, gargalos de revisão e como aplicar **Prompt Engineering**, **Context Engineering (M.A.R.S.)** e **Graph Engineering** para construir entregas reais, previsíveis e sustentáveis.

---

## 🧭 Principais Tópicos Abordados

### 1. As 3 Gerações da IA no Desenvolvimento
1. **Autocomplete Clássico:** Tabnine, Copilot inicial, Codeium
2. **Chat de Código:** ChatGPT, Copilot Chat, Claude Web
3. **Agentes de Codificação:** Claude Code, Cursor Agent, Windsurf, Devin, Antigravity

### 2. Realidade de Mercado e Dados do DORA (2024–2026)
- **Adoção vs. Confiança:** 90% dos devs já usam IA e 80% relatam ganho de produtividade, mas 30% têm pouca ou nenhuma confiança no código gerado.
- **IA como Amplificador:** ela não cria maturidade organizacional — potencializa times com testes sólidos, CI/CD e pequenos lotes, mas acelera falhas (`Change Failure Rate`) e retrabalho em bases legadas sem padronização.
- **Custo Cognitivo e Taxa de Verificação:** sem automação e guardrails, desenvolvedores viram gargalos humanos de code review.
- **A Curva em J (*J-Curve*):** toda adoção passa por uma queda inicial de performance (aprendizado + auditoria) antes de atingir ganhos exponenciais.

### 3. Prompt Engineering: Reduzindo o Espaço de Alucinação
Prompt Engineering não é "mágica de palavras", mas a habilidade de **estruturar restrições claras**.

- **Frameworks para o dia a dia rápido:**
  - **RTF:** *Role, Task, Format*
  - **TAG:** *Task, Action, Goal*
  - **BAB:** *Before, After, Bridge*
  - **TASS:** *Task, Audience, Style, Structure*
- **Frameworks para tarefas complexas:**
  - **CREATE:** *Character, Request, Examples, Adjustments, Type, Extras*
  - **CARE:** *Context, Action, Result, Example*
  - **COAST:** *Context, Objective, Actions, Scenario, Task*

### 4. Context Engineering: Arquitetura M.A.R.S.
Enquanto o *Prompt Engineering* foca na sintaxe da pergunta, o *Context Engineering* governa o ciclo de vida e a janela de atenção do modelo:

- **M — Memory Persistence (Memória):** estado externo persistido fora da janela (`progress.md`), Git como checkpoints atômicos, sessões limpas e separação em camadas (curto prazo, longo prazo e semântica como `constitution.md`).
- **A — Altitude Calibration (Altitude):** *Goldilocks Zone* (nem regras rígidas demais, nem instruções vagas), contratos de saída entre fases (`plan` ➔ `dev`) e ferramentas mínimas especializadas.
- **R — Retrieval Just-in-Time (Recuperação):** *Progressive Disclosure* (`CLAUDE.md` / `AGENTS.md`), busca estruturada (`grep`, `ripgrep`, grafos) e leitura sob demanda.
- **S — Signal-to-Noise Ratio (Sinal-Ruído):** orçamento de atenção (*Context Budget*), *Harness Filtering* (linters e testes apenas nos arquivos tocados) e *Garbage Collection* para evitar o *Context Rot*.

### 5. Graph Engineering
A evolução natural dos pilares **R** e **S**: indexação da base de código como um grafo de nós (classes, métodos, rotas) e arestas direcionadas (`calls`, `imports`, `depends_on`) via análise estática (AST), garantindo navegação relacional determinística e escopo anti-alucinação.

---

## 💬 Avalie a Palestra

Curtiu o conteúdo? Deixe seu feedback no formulário oficial de avaliação do evento:  
👉 [Avaliar palestra (NPS — DEVPIRA Festival 2026)](https://forms.gle/T8TVM2y7TqgfmJDh6)
