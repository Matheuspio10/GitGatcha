# Central de Desenvolvimento: especificação

> Ferramenta interna para ver e editar o plano. Ainda não existe. Tarefa GG-ADMIN-002. 23/12/2026.

## Situação

Não há central neste repositório. O que mais se aproxima é `/dev/cards`, uma galeria de cartas bloqueada em produção. O plano vivia no `ROADMAP.md`, um arquivo de cerca de 110 KB que mistura histórico, regras, decisões e pendências.

**O que esta auditoria já deixou pronto:** a fonte de dados e o gerador. A tela pode esperar.

## Uma fonte só

```mermaid
flowchart LR
  J[("docs/planning/roadmap.json")] --> V["scripts/roadmap.mjs: valida"]
  V --> M["GIT_GACHA_MASTER_ROADMAP.md"]
  J <--> C["Central (tela local, futura)"]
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

## Tela

| Área | Mostra | Origem |
|---|---|---|
| **Início** | Próxima tarefa liberada, prazos, decisões esperando o dono, portão atual | `roadmap.json` |
| **Quadro** | Colunas por estado, filtro por fase, prioridade e área | `roadmap.json` |
| **Dependências** | Grafo e caminho crítico | `roadmap.json` |
| **Tarefa** | Tudo, com edição e botão "copiar prompt" | `roadmap.json` |
| **Documentos** | Navegação e busca global | `docs/**/*.md` |
| **Qualidade** | Último CI, testes, lint | `gh run list` |
| **Números** | Painel semanal agregado | Script de [`ANALYTICS.md`](../product/ANALYTICS.md), sob comando |
| **Simuladores** | Rodar batalha, packs e Repo do Dia | `scripts/` |
| **Ideias** | Caixa de texto que cria uma tarefa `IDEA` | `roadmap.json` |

**Próxima tarefa recomendada:** menor `order` entre as que não terminaram, com todas as dependências `DONE`. Se houver decisão pendente, a tela mostra a recomendação que será usada.

**Gerador de prompt.** Junta a tarefa, os critérios, os arquivos, os documentos da área e o protocolo do [`AGENTS.md`](../../AGENTS.md).

## Como construir

- **Onde:** `tools/dev-center/`, com servidor Node próprio e porta local. Fora de `src/app`, para não existir no build do jogo.
- **Escrita:** só em `docs/planning/roadmap.json`, depois de validar, com troca atômica do arquivo e conferência de data para não apagar uma edição paralela.
- **Rede:** aceita só `localhost`.
- **Sem banco e sem segredo.** Números de produção só por um botão que roda o script de leitura, com confirmação.

### Etapas

| Etapa | Entrega | Pronto quando |
|---|---|---|
| 1 | Início, quadro e tarefa com edição | Editar muda o JSON e o Markdown |
| 2 | Grafo, busca e prompt | A próxima tarefa vira um prompt completo em um clique |
| 3 | Qualidade, simuladores e números | Painel semanal sem abrir o terminal |

## Quando construir

Depois do portão (F5). Enquanto uma pessoa e um agente tocam o projeto, o Markdown gerado resolve. Construir a central antes de ter jogadores seria mais um recurso que ninguém pediu.
