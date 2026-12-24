# Documentação do Git Gacha

> Índice. Um assunto, um dono: se dois documentos falam da mesma coisa, vale o que está listado aqui como dono.

## Comece por aqui

| Você quer | Leia |
|---|---|
| Saber onde o projeto está | [`PROJECT_STATUS.md`](PROJECT_STATUS.md) |
| Entender o diagnóstico e a direção | [`RELATORIO_EXECUTIVO.md`](RELATORIO_EXECUTIVO.md) |
| Saber o que fazer agora | [`GIT_GACHA_MASTER_ROADMAP.md`](GIT_GACHA_MASTER_ROADMAP.md) |
| Iniciar a próxima sessão | [`planning/NEXT_MISSION.md`](planning/NEXT_MISSION.md) |
| Regras para agentes | [`AGENTS.md`](../AGENTS.md) |

## Produto e design

| Documento | Dono de |
|---|---|
| [`GAME_VISION.md`](GAME_VISION.md) | Visão, pilares, princípios, público |
| [`GAME_DESIGN_DOCUMENT.md`](GAME_DESIGN_DOCUMENT.md) | Regras-alvo do jogo inteiro, em resumo |
| [`experimental/MODES.md`](experimental/MODES.md) | Repo do Dia, Hackathon, Ship It, Startup |
| [`experimental/INNOVATION_LAB.md`](experimental/INNOVATION_LAB.md) | As 40 mecânicas e a matriz de prioridade |

## Sistemas

| Documento | Dono de |
|---|---|
| [`systems/BATTLE.md`](systems/BATTLE.md) | Motor, passivas, sinergias, ligas, equilíbrio |
| [`systems/PACKS_AND_ECONOMY.md`](systems/PACKS_AND_ECONOMY.md) | Packs, chances, garantia, moedas, simulação de jogadores |
| [`systems/CARDS_AND_GITHUB.md`](systems/CARDS_AND_GITHUB.md) | Carta, raridade, títulos, edições, dados do GitHub |
| [`systems/PLAYER_EXPERIENCE.md`](systems/PLAYER_EXPERIENCE.md) | Primeira sessão, celular, arte, som, acessibilidade |
| [`systems/RETENTION_AND_SOCIAL.md`](systems/RETENTION_AND_SOCIAL.md) | Ciclos, temporadas, eventos, social, PvP |

## Tecnologia e qualidade

| Documento | Dono de |
|---|---|
| [`architecture/ARCHITECTURE.md`](architecture/ARCHITECTURE.md) | Arquitetura atual e alvo, dados, capacidade |
| [`architecture/DEV_CENTER.md`](architecture/DEV_CENTER.md) | Central de Desenvolvimento |
| [`testing/QA_AND_PLAYTESTS.md`](testing/QA_AND_PLAYTESTS.md) | Testes, invariantes, roteiro de playtest |
| [`backup.md`](backup.md) | Backup e restauração |
| [`alerts.md`](alerts.md) | Avisos de falha para o dono |
| [`i18n.md`](i18n.md) | Idiomas |

## Negócio

| Documento | Dono de |
|---|---|
| [`product/MARKET.md`](product/MARKET.md) | Concorrentes e jogos de referência |
| [`product/GROWTH.md`](product/GROWTH.md) | Viralização e lançamento |
| [`product/ANALYTICS.md`](product/ANALYTICS.md) | Métricas, eventos, consultas |
| [`product/COSTS.md`](product/COSTS.md) | Custos e escala |
| [`product/MONETIZATION.md`](product/MONETIZATION.md) | Receita |
| [`product/PRIVACY_AND_LICENSING.md`](product/PRIVACY_AND_LICENSING.md) | Dados de pessoas, marcas, licença |

## Planejamento e decisões

| Documento | Papel |
|---|---|
| [`planning/roadmap.json`](planning/roadmap.json) | **Fonte única** do plano. O Master Roadmap é gerado dela por `npm run roadmap` |
| [`decisions/`](decisions/ADR-0001-development-strategy.md) | Decisões que duram |

Backlog, dívida técnica e estados ficam no `roadmap.json`, pelos campos `status` e `type`. O histórico de mudanças continua no [`ROADMAP.md`](../ROADMAP.md) e nas PRs. Por isso não há `BACKLOG.md`, `TECHNICAL_DEBT.md` nem `CHANGELOG.md` separados.

## Retratos com data

Não são atualizados. Servem para comparar.

- [`CURRENT_STATE_AUDIT.md`](CURRENT_STATE_AUDIT.md) e [`AUDIT_FINDINGS.md`](AUDIT_FINDINGS.md), 23/12/2026
- [`analise-gitpacks.md`](analise-gitpacks.md), 12/10/2026
- [`liga-cartola.md`](liga-cartola.md), 15/10/2026
- [`visual-proposta.html`](visual-proposta.html), 12/10/2026

## Fora do git

`docs/private/` guarda a revisão de segurança, os riscos jurídicos e os simuladores da auditoria. Fica só no computador do dono, porque este repositório é público.
