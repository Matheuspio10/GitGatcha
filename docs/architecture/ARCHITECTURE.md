# Arquitetura do Git Gacha

> Como o jogo é construído hoje, quanto custa cada ação, o que quebra num pico e quando vale mudar. 23/12/2026.

## Veredito

**Não reescrever. Não criar microsserviços.** O monólito em Next.js aguenta o tamanho atual do jogo e o próximo passo dele.

| Pergunta | Resposta |
|---|---|
| A base é boa? | Sim. Regras puras separadas do banco, nenhum ciclo de importação, trava por jogador e histórico de BITS na mesma transação |
| Onde está o desperdício? | Nas consultas de fundo: cerca de 74% das chamadas de um jogador ativo (estimativa) |
| O que quebra primeiro num pico? | O pack de visitante: teto de 120 por hora para o site todo |
| O que limita o crescimento? | A cota de busca do GitHub, perto de 900 jogadores ativos por dia com um token. Não é o dinheiro |
| O que falta de verdade? | Medir pessoas, saber quando algo quebra e testar telas, rotas e banco |

**Como ler os números.** *Medido* é script rodado ou contagem no código. *Estimado* é conta a partir do código. O plano contratado, a região e o uso real na Vercel e no Neon não foram conferidos.

## Arquitetura atual

```mermaid
flowchart TB
  subgraph UI["Telas"]
    PUB["Públicas: início, pack grátis, carta, replay, wiki"]
    APP["Logadas: loja, inventário, coleção, batalha, forja, liga"]
    SHELL["Layout, menu, sino e modais"]
  end
  subgraph API["56 rotas em src/app/api"]
    ROT["Rotas do jogo e da conta"]
    CRON["Cron diário"]
  end
  subgraph SVC["Serviços com banco em src/lib"]
    PACK["Packs: boosterService, boosterReserve, guestPack"]
    BAT["Batalha: battleService, towerService, seasonService"]
    ECO["Economia: economyService, xpService"]
    SOC["Social: league, gift, trade, sprint"]
    CARD["Cartas: livingCardService, devRemovalService"]
  end
  subgraph CORE["Núcleo"]
    LEDG["bitsLedger: única porta para mudar BITS"]
    LOCK["userLock: trava por jogador"]
  end
  PURE["Regras puras: battleResolver, cardStats, rarity, pity, tower, league"]
  GH["githubService"]
  GHAPI[("API do GitHub")]
  DB[("Neon Postgres")]
  SHELL --> ROT
  PUB --> ROT
  APP --> ROT
  PUB --> SVC
  APP --> SVC
  ROT --> SVC
  CRON --> SVC
  SVC --> PURE
  SVC --> LEDG
  SVC --> LOCK
  LEDG --> DB
  LOCK --> DB
  SVC --> DB
  ROT --> DB
  PACK --> GH
  CARD --> GH
  SOC --> GH
  GH --> GHAPI
```

| Medida (contagem no código) | Valor |
|---|---:|
| Arquivos TypeScript fora de teste | 244 (35.410 linhas) |
| Rotas de API | 56 |
| Rotas que falam direto com o Prisma | 25 |
| Módulos que importam `src/lib/prisma.ts` | 65 |
| Ciclos de importação | 0 |

### Três acoplamentos que atrapalham

1. **Rotas e páginas furam a camada de serviço.** Não há um lugar único para contar consultas ou trocar o `select`.
2. **`User` faz tudo.** São 37 colunas, 8 delas JSON: identidade, carteira, inventário, notificações e perfil na mesma linha travada.
3. **O replay lê a frase em inglês do log** para escolher a animação (`src/components/BattleReplay.tsx`, buscas por `On Fire!` e `Critical`). Mudar o texto quebra a animação sem erro de tipo.

Quando for dividir arquivos, começar por `src/components/BattleReplay.tsx` (1.079 linhas), `src/components/TeamBuilderUI.tsx` (1.862) e `src/lib/battleService.ts` (605). São os que as próximas tarefas de batalha vão tocar.

## Modelo de dados

São 36 modelos. As migrações são aditivas e só rodam no deploy de produção.

| Grupo | Modelos principais | O que saber |
|---|---|---|
| Conta | `User`, `Account` | Sessão em JWT: autenticar não custa consulta |
| Cartas | `Card`, `UserCard` | `Card` é uma linha por dev, compartilhada por todos os donos. `UserCard` permite uma cópia por dev e por jogador |
| Medição | `ProductEvent` | Poucas ações, por 180 dias, sem IP nem texto livre ([ANALYTICS.md](../product/ANALYTICS.md)) |
| Sorteio | `BoosterReserve`, `GithubCache`, `OrgMember`, `RecentPull`, `GuestPull` | A reserva guarda sorteios já feitos. Cada linha é usada uma vez e vale 7 dias |
| Economia | `BitsTransaction`, `StoredPrize`, `Mission`, `UserMission`, `UserAchievement` | `BitsTransaction` é o histórico completo e nunca é podado |
| Batalha | `Battle`, `Season`, `SeasonResult`, `TowerRun`, `TowerFloorTeam` | `Battle` guarda times, log e estatísticas em JSON |
| Social | `Friendship`, `CardGift`, `CardTrade`, `Sprint`, `SprintResult`, `League*` | Quase sem uso. Fica congelado, sem apagar dados |

**Sobras:** `BoosterFallbackDev` e `BattleRound` são de sistemas antigos. `Session` e `VerificationToken` não são usados com JWT.

### O que cresce

| Volume | Em disco | Na rede | Base |
|---|---:|---:|---|
| 1.000 batalhas | cerca de 6,5 MB | cerca de 50 MB por leitura completa | Tamanho do log medido em 2.000 batalhas; disco estimado |
| 1.000 packs | cerca de 6,5 MB | cerca de 4 MB | Estimado |
| 1.000 contas sem imagem enviada | cerca de 6 MB | não medido | Estimado |
| 1.000 contas com avatar e banner enviados | cerca de 60 MB | não medido | Estimado |

O log de batalha não é problema de armazenamento. É problema de **tráfego**.

### Riscos do modelo

| Risco | Efeito | Tarefa |
|---|---|---|
| `Card` é ligada ao login, não ao id do GitHub | Quem troca de login vira outra carta. Quem assume um login antigo assume a carta de outra pessoa | GG-CARD-001 |
| A linha de `Card` é sobrescrita | O passado de cada dev se perde a cada atualização | GG-CARD-002 |
| Uma cópia por dev (`@@unique([userId, cardId])`) | Impede duas edições do mesmo dev | GG-CARD-004 |
| `fragmentLogs` cresce sem teto dentro de `User` | Cada carta repetida lê e grava a lista inteira | GG-CORE-002 |
| `Account` sem índice em `userId` | Lida 12 vezes por pack aberto. Só pesa com muitas contas | Sem tarefa própria: incluir na GG-CORE-002 |

## Custo por ação

Comandos SQL contados com um cliente Prisma simulado, incluindo abertura e fechamento de transação. A duração em produção não foi medida.

| Ação | Comandos SQL | Transações | Observação |
|---|---:|---:|---|
| **Abrir um pack** | **144 a 169** | **19 a 24** | 68 comandos eram só das missões. Desde 23/12/2026 elas avançam num lote só. Medir de novo |
| Batalha Ranked | 68 | 7 | O log inteiro volta do banco sem precisar |
| Batalha contra o computador | 45 | 5 | Idem |
| Estado da Liga Dev | 18 | 0 | Devolve o mercado inteiro: 192 KB com 740 cartas |
| Pack de visitante | 18 | não contado | Mais 3 comandos para abrir a página |
| Comprar um pack | 8 | 1 | |
| Carta pública | 8 | 0 | A mesma leitura acontece duas vezes |
| Imagem da carta para redes sociais | 4 | 0 | De 0,3 a 0,6 s de CPU medidos em máquina local, sem cache |
| Aba Histórico | cerca de 8 | 0 | Até 0,9 MB: vem o log de 20 batalhas |

**Meta da GG-CORE-002:** abrir um pack com até 40 comandos. O primeiro passo, avançar as missões em um lote só, está feito. Falta medir de novo.

### Consultas de fundo

| Quem | Intervalo | Aba oculta |
|---|---|---|
| Sino, `src/components/NotificationBell.tsx` | 10 s | Continua |
| Saldo, `src/components/Navbar.tsx` | 30 s | Para |

São 8 chamadas e 20 comandos SQL por minuto com a aba visível. O navegador reduz o ritmo em aba oculta, mas uma chamada por minuto já impede o banco de dormir, e o Neon cobra por tempo ligado. A GG-INFRA-003 leva o sino a 60 s e o para com a aba oculta. Pelo modelo de custos, um jogador cai de cerca de 238 para cerca de 85 chamadas por dia (hipótese).

Os valores em reais estão em [`COSTS.md`](../product/COSTS.md).

## O que quebra primeiro num pico

Cenário hipotético: 100 mil visitas em 5 horas, com 15% clicando no pack grátis.

| Ordem | Ponto | O que acontece |
|---:|---|---|
| 1 | **Pack de visitante** | O teto deixa passar 600 packs em 5 horas. Cerca de 96% dos 15 mil interessados são recusados, e a recusa ainda gasta a tentativa da pessoa |
| 2 | **Reserva de sorteios** | Cobre cerca de 3 packs de entrada. Depois disso, cada pack busca devs ao vivo |
| 3 | **Cota de busca do GitHub** | São 30 buscas por minuto por token. Sem cota, o sorteio reaproveita cartas que já existem, e a promessa de sorteio uniforme cai sem aviso na tela |
| 4 | **CPU e plano** | Sem cache, cerca de 0,4 milhão de chamadas e 13 h de CPU. O plano grátis tem 4 h por mês. Com cache de borda, cerca de 1,3 h |
| 5 | **Conexões do banco** | Cada pack faz pelo menos 19 transações em sequência |
| 6 | **Mercado da Liga Dev** | Dias depois, com milhares de cartas novas, a resposta fica grande demais |

O dinheiro não é o problema: esse dia custaria menos de US$ 2 a mais no plano pago, pelo modelo.

### Preparação mínima antes de divulgar

1. **GG-INFRA-002.** Conferir o teto global antes do limite da pessoa. Só gastar a tentativa quando entregar as cartas. No teto, oferecer o Repo do Dia.
2. **GG-INFRA-002.** Encher a reserva dos packs de entrada nos 7 dias anteriores, com o mesmo sorteio uniforme. Meta: 1.500 a 2.000 sorteios, que cobrem de 300 a 400 packs de 5 cartas.
3. **GG-INFRA-003.** Cache de borda em carta, imagem e replay, com invalidação quando um dev pede para sair.
4. **GG-INFRA-003.** Sino a cada 60 s e parado com a aba oculta.
5. **GG-ADMIN-001.** Aviso de erro, reserva vazia e falha do cron. Feito em 24/12/2026 ([`alerts.md`](../alerts.md)).
6. **GG-GROWTH-004.** Planos pagos e alerta de gasto ligados antes do primeiro post.
7. Chaves de emergência para visitante, sorteio ao vivo e imagem dinâmica. Para o soft launch, variáveis de ambiente bastam. A versão completa é a GG-ADMIN-003.

**Cuidado com o cache das páginas.** O layout raiz lê a sessão e o idioma em cookies, então toda página é montada na hora. As imagens podem ir para o cache só com cabeçalho. As páginas públicas precisam de um grupo de rotas com layout próprio, sem sessão, e de uma regra de idioma. Sem isso, o cache pode servir o idioma errado ou o menu de outra pessoa.

## Arquitetura-alvo: monólito modular

Continua um repositório, um deploy e um banco. Muda a fronteira dentro do código.

```mermaid
flowchart LR
  subgraph WEB["Next.js: um deploy"]
    P["Páginas públicas em cache"]
    G["Páginas do jogo"]
    H["Rotas finas: sessão, validação, limite, resposta"]
  end
  subgraph MOD["src/modules: cada módulo exporta só o index"]
    ID["identity"]
    CARDS["cards"]
    PACKS["packs"]
    ECON["economy"]
    BATT["battle"]
    DAILY["daily: Repo do Dia"]
    SOCI["social e league"]
  end
  PLAT["platform: config, chaves, eventos, avisos"]
  JOB["Cron e tarefas depois da resposta"]
  GHA["Adaptador do GitHub"]
  PG[("Postgres")]
  P --> CARDS
  G --> H
  H --> ID
  H --> PACKS
  H --> BATT
  H --> DAILY
  H --> SOCI
  JOB --> PACKS
  JOB --> DAILY
  PACKS --> CARDS
  PACKS --> ECON
  BATT --> ECON
  DAILY --> BATT
  DAILY --> CARDS
  SOCI --> CARDS
  SOCI --> ECON
  ID --> CARDS
  CARDS --> GHA
  CARDS --> PLAT
  ECON --> PLAT
  PLAT --> PG
```

### Regra de migração

1. **Mover só o que a tarefa já vai tocar.** Não existe projeto separado de reorganização.
2. **Módulo novo nasce no lugar certo.** O Repo do Dia é o primeiro candidato.
3. **Um módulo só importa o `index` do outro.** Regra pura não importa banco.
4. **Lint contra `prisma` em `src/app`**, com a lista das 25 rotas e 5 páginas atuais como exceção. A lista só pode diminuir.
5. **Mover e mudar comportamento são PRs diferentes.**

## Peças que faltam

Nada desta seção existe ainda, salvo quando dito.

### Configuração e chaves (GG-ADMIN-003)

- Tabela `GameConfig` com chave, versão, valor, autor e data. O valor é validado. Se for inválido, vale a constante do código.
- Primeiro o que muda sem afetar o equilíbrio: preços, prêmios, metas da reserva.
- **Fica no código:** motor de batalha, faixas de raridade e fórmula de atributos. Eles dependem de teste e do filtro do GitHub.
- Primeiras chaves: visitante, sorteio ao vivo, imagem dinâmica e Repo do Dia.
- A tela também usa constantes, como ligas e packs. O servidor precisa mandar o valor em vigor.

### Eventos de produto (GG-ANALYTICS-001)

- Tabela `ProductEvent` com nome, conta ou visitante, propriedades e data. Sem IP e sem texto livre.
- Gravação depois da resposta, com `after()`, para não atrasar o jogador.
- Pagamento automático não é evento de pessoa.
- Lista de eventos, perguntas e prazo de expurgo em [`ANALYTICS.md`](../product/ANALYTICS.md).

### Identidade e retratos (GG-CARD-001 e GG-CARD-002)

```mermaid
flowchart LR
  A["Dados do GitHub"] --> B{"Mais novos que a carta?"}
  B -- "não" --> F["Descarta"]
  B -- "sim" --> C["Grava CardSnapshot da versão atual"]
  C --> D["Atualiza Card"]
  D --> E["UserCard nova aponta para o retrato do dia"]
```

1. `Card.githubId` único. Buscar por id e depois por login.
2. `CardSnapshot` com nome, avatar, atributos, raridade, linguagem, `STAT_VERSION` e data. Cerca de 0,3 KB por retrato (estimativa).
3. `UserCard.snapshotId` guarda o retrato da obtenção. Vazio significa o comportamento de hoje.
4. Remoção de dev também anonimiza os retratos.
5. Batalha usa sempre os atributos atuais. O retrato é memória, não vantagem.

### Log de batalha

| Formato | Tamanho médio em JSON |
|---|---:|
| Atual | 41,5 KB (p95 de 59,5 KB) |
| Atual sem a frase em inglês repetida | 34,5 KB |
| Compacto, com listas e chaves | 5,4 KB |

Medido em 2.000 batalhas simuladas com o motor real. Em disco, o formato atual ocupa cerca de 3,4 KB por causa da compressão do Postgres (estimativa).

**Ordem de mudança:**
1. Parar de devolver o log ao criar a batalha, no histórico e no perfil. Guardar o placar em colunas.
2. Gravar `crit` e `onFire` como campos e tirar do replay a leitura da frase.
3. Passar para o formato compacto, com `logVersion`. O replay continua lendo os logs antigos.
4. Guardar semente e versão do motor. O motor já aceita um gerador com semente (`rng`), mas a semente não é gravada. O Repo do Dia precisa disso desde a versão 1.

Formato proposto:

```json
{
  "logVersion": 2,
  "engineVersion": 1,
  "seed": "2027-02-01",
  "turns": [
    [1, 0, 0, 520, 480, 431, 402, [["damage", 1, 78, "crit"]]]
  ]
}
```

Cada turno traz, nesta ordem: número, posição da carta de cada lado, vida inicial de cada lado, vida final de cada lado e eventos. Cada evento traz: chave, lado do alvo, valor e marca. Os números do exemplo são fictícios.

## Backups

Backup diário criptografado, com procedimento em [`backup.md`](../backup.md) e próximos passos na GG-INFRA-001.

## Quando mudar a arquitetura

DAU é o número de jogadores ativos por dia. Os limites vêm do modelo de custos e precisam ser trocados por medição assim que houver tráfego.

| DAU | Sinal | O que mudar | O que não fazer |
|---:|---|---|---|
| Até 100 | O Neon grátis pode esgotar as horas perto de 16 DAU. Os outros limites grátis ficam entre 130 e 180 | Planos pagos na divulgação, cache e menos consultas de fundo | Reorganizar o código por antecipação |
| 100 a 1.000 | Busca do GitHub satura perto de 900 DAU | Reserva por demanda, missões em lote, ranking em cache, Liga Dev paginada | Fila externa, Redis |
| 1.000 a 10.000 | 33 buscas por minuto no pico com 1.000 DAU, acima do limite de 30 | Menos buscas por carta, fila de reposição em uma tabela do Postgres, inventário e notificações fora do JSON | Separar serviços |
| 10.000 a 100.000 | Cerca de 9 GB novos por mês e 290 comandos SQL por segundo no pico, já com 10.000 DAU | Réplica de leitura, arquivo de logs antigos, limite de conexões revisto | Trocar de banco sem medir |
| Acima de 100.000 | 3.333 buscas por minuto no pico | Avaliar um processo separado só para o sorteio | Dividir o resto do jogo |

**Limite que não se contorna:** somar várias contas ou tokens para multiplicar a cota do GitHub está fora de questão. O caminho é buscar menos por carta, sem perder o sorteio uniforme.

**Regra de decisão:** só mudar de faixa quando o sinal for medido por duas semanas, não por um dia de pico.

## Veja também

- [Cartas e GitHub](../systems/CARDS_AND_GITHUB.md): sorteio, raridade e cota.
- [Testes e playtests](../testing/QA_AND_PLAYTESTS.md): o que guarda cada regra.
- [Central de Desenvolvimento](DEV_CENTER.md): ferramenta interna, ainda não construída.
- [ADR-0001](../decisions/ADR-0001-development-strategy.md): por que evoluir em vez de reescrever.
