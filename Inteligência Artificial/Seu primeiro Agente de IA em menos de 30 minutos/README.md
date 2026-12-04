# Seu primeiro Agente de IA em menos de 30 minutos

**Trilha:** Inteligência Artificial · Sala 1 · 05/12/2026, 10h00
**Palestrante:** [Evandro Massarelli](https://www.linkedin.com/in/evandro-massarelli/) · Gestor de TI na ASD Treinamentos

Aprenda a criar um agente de IA em menos de 30 minutos usando o **n8n**. Na palestra montamos, ao vivo, o **Assistente da Agenda do DEVPIRA 2026**: um agente que consulta a API pública da programação do evento e responde só sobre a agenda, com guardrails contra assuntos fora do escopo e tentativas de manipulação.

**Slides online:** https://devpira-agente-ia-30min.vercel.app

## O que tem nesta pasta

| Caminho | O que é |
| --- | --- |
| `index.html` | Os slides (HTML + GSAP). Abra no navegador, funciona sem internet. |
| `downloads/workflow-agente-agenda-devpira.json` | O workflow completo do n8n, pronto para importar. |
| `downloads/system-prompt-agente-agenda.md` | O system prompt do agente, com os guardrails. |
| `downloads/devpira-chat.css` | O CSS do chat público (Custom Chat Styling do Chat Trigger). |
| `assets/video/` | O passo a passo gravado, em 4 partes e um bônus. |

### Vídeos

1. [Parte 1: Criando o nó de Chat](assets/video/parte1-no-de-chat.mp4)
2. [Parte 2: Criando o nó de Agente](assets/video/parte2-no-de-agente.mp4)
3. [Parte 3: Incrementando o Agente](assets/video/parte3-incrementando-agente.mp4)
4. [Parte 4: Testando o Agente no Chat](assets/video/parte4-testando-no-chat.mp4)
5. [Bônus: Personalizando o Chat](assets/video/personalizando-o-chat.mp4)

## Como o agente funciona

```
Chat Trigger (público, Basic Auth)
        │
        ▼
    AI Agent ──── Modelo: OpenAI gpt-4o-mini (fallback: Claude Haiku 4.5)
        │   ├──── Memória: Simple Memory
        │   └──── Ferramenta: HTTP Request → https://www.devpira.com.br/api/agenda
        ▼
     Resposta
```

A página da agenda carrega os dados via JavaScript, então ler o HTML não funciona. O agente chama direto a API JSON que a própria página usa. Com **Optimize Response**, a ferramenta devolve só o campo `sessions`, com `start, end, room_id, title, speaker_ids, type`, o que reduz a resposta de ~56 KB para ~7 KB.

## Como usar o workflow no seu n8n

1. No n8n, crie um workflow vazio e use **Import from File** com `downloads/workflow-agente-agenda-devpira.json`.
2. Configure as credenciais:
   - **Modelos:** o workflow usa os créditos do próprio n8n Cloud. Em outra instalação, crie credenciais da OpenAI e da Anthropic, ou troque pelos modelos que você tiver.
   - **Chat Trigger:** crie uma credencial **Basic Auth** com o usuário e a senha que quiser, ou mude a autenticação para *None*.
3. Publique o workflow e abra a URL do chat que aparece no nó **When chat message received**.

## Como apresentar os slides

| Tecla | Ação |
| --- | --- |
| ← → / espaço / clicker | navegar |
| T | tema claro ou escuro |
| F | tela cheia |
| R | repetir a animação do slide |
| S / 0 / 1–5 | no slide "Ao vivo": iniciar/pausar o cronômetro, zerar, marcar as etapas |
| V | plano B: pula para os vídeos e volta |

## Créditos e licenças

- **Música dos vídeos:** "The Impossible", de [Savfk](https://soundcloud.com/savfk), licença [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).
- **Animações:** [GSAP](https://gsap.com) 3.13 (incluindo DrawSVG, SplitText e MotionPath), sob a [licença padrão do GSAP](https://gsap.com/standard-license).
- **QR codes:** [qrcode-generator](https://github.com/kazuhikoarase/qrcode-generator), de Kazuhiko Arase, licença MIT.
- **Fontes:** Archivo e JetBrains Mono, licença SIL Open Font License 1.1.
- **Marcas:** o logo do n8n pertence à n8n GmbH, e o logo DEVPIRA 10 anos é da organização do DEVPIRA.

Esses itens de terceiros mantêm as licenças originais deles.
