# Central de Desenvolvimento

> Ferramenta interna local em TESTING. GG-ADMIN-002. 23/12/2026. [Manual](../../tools/dev-center/README.md) e [relatório](../../tools/dev-center/REPORT.md).

## Situação

Abra com `npm run central`. A [ADR-0002](../decisions/ADR-0002-local-center.md) registra a antecipação da ferramenta sem alterar as prioridades do jogo. O servidor só aceita loopback. Dados de produto, experimentos e custos são manuais. Não há acesso a produção ou integração automática com CI.

## Uma fonte só

```mermaid
flowchart LR
  J[("docs/planning/roadmap.json")] --> V["scripts/roadmap.mjs: valida"]
  V --> M["GIT_GACHA_MASTER_ROADMAP.md"]
  J <--> C["Central local"]
  A["Agente ou pessoa"] --> J
  T["Testes, simulador, git log"] --> C
```

| Opção | Veredito |
|---|---|
| **JSON no repositório** | Escolhida. Aparece no diff da PR, qualquer agente lê e o validador é pequeno |
| YAML | Mais agradável à mão, mas exige dependência e erra por indentação |
| SQLite | Binário: some do diff e gera conflito impossível de resolver |
| GitHub Issues ou Projects | Bom para colaboração externa. Hoje criaria uma segunda verdade |
| `localStorage` | Descartado. Some com o navegador |

**Regra:** ninguém edita o Markdown gerado. `npm run roadmap` valida e escreve. `npm run roadmap -- --check` falha se estiver desatualizado e pode entrar no CI.

### O que o validador garante
Identificadores únicos e no formato `GG-ÁREA-000`; estado, prioridade, prazo e tamanho conhecidos; motivo, solução e critério de aceitação preenchidos; dependências existentes, sem ciclo e na ordem certa; nada `DONE` com dependência aberta.

## Cobertura local

| Área | Mostra | Origem |
|---|---|---|
| **Início** | Próxima tarefa liberada, prazos, decisões esperando o dono, portão atual | `roadmap.json` |
| **Quadro** | Colunas por estado, filtro por fase, prioridade e área | `roadmap.json` |
| **Dependências** | Cadeia mais longa e relações diretas | `roadmap.json` |
| **Tarefa** | Tudo, com edição e botão "copiar prompt" | `roadmap.json` |
| **Documentos** | Navegação e busca global | `docs/**/*.md` |
| **Qualidade** | Bugs e testes | Registros manuais |
| **Números** | Coortes de retorno e WAC3 | Entrada manual agregada |
| **Simuladores** | Cartas, batalha, packs, economia e custos | Motor local e cenários |
| **Ideias** | Registro privado e ideias já planejadas | records.json e roadmap.json |

**Próxima tarefa recomendada:** menor `order` entre as que não terminaram, com todas as dependências `DONE`. Se houver decisão pendente, a tela mostra a recomendação que será usada.

**Gerador de prompt.** Junta a tarefa, os critérios, os arquivos, os documentos da área e o protocolo do [`AGENTS.md`](../../AGENTS.md).

A cobertura atual, os limites e a recuperação estão no manual.
