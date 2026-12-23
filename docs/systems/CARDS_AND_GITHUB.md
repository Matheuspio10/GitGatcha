# Cartas e GitHub

> Como um desenvolvedor real vira carta, o que a carta guarda, onde isso falha e o desenho do que vem a seguir. 23/12/2026, sobre a `main` em `075c6ea`.

**Como ler.** "Hoje" é o que está no código. "Proposta" ainda não existe. **Medido** vem de consulta à API pública do GitHub ou de leitura agregada da produção. **Simulado** vem do sorteador real rodando contra um GitHub falso com as densidades medidas. **Cálculo** aplica a fórmula do jogo a um perfil inventado. **Inferência** é conclusão nossa.

## 1. O que importa primeiro

1. **O sorteio é uniforme de verdade, e isso é um patrimônio do jogo.** Dentro do tema e da raridade, todo dev elegível tem a mesma chance. A regra quebra em dois pontos: quando o jogo reaproveita cartas já existentes e quando uma sigla de local pega gente de outro lugar.
2. **A carta está ligada ao login, que muda.** O id numérico, que não muda, é recebido e descartado. Corrigir isso ([GG-CARD-001](../GIT_GACHA_MASTER_ROADMAP.md#gg-card-001)) vem antes de qualquer edição ou legado.
3. **A carta não tem passado.** Existe uma linha por dev, sobrescrita a cada atualização. Cada semana sem retratos ([GG-CARD-002](../GIT_GACHA_MASTER_ROADMAP.md#gg-card-002)) é história que não volta.
4. **As cinco raridades ficam.** O que muda é parar de usar a mesma palavra para quatro coisas: notoriedade pública, chance de sair, força em batalha e raridade cosmética.
5. **A carta conta pouco sobre a pessoa.** O nome do projeto principal já chega na resposta do GitHub e é jogado fora ([GG-CARD-003](../GIT_GACHA_MASTER_ROADMAP.md#gg-card-003)).
6. **Ninguém consegue ver a própria carta sem conta.** `/card/<login>` dá 404 para quase todo dev ([GG-GROWTH-002](../GIT_GACHA_MASTER_ROADMAP.md#gg-growth-002)).

O gargalo técnico é a busca do GitHub, com 30 consultas por minuto por token. As contas por volume de jogadores estão em [Custos](../product/COSTS.md).

## 2. Como nasce uma carta

```mermaid
flowchart TD
  A["Slot do pack: raridade sorteada"] --> B{"Há dev guardado na reserva?"}
  B -- "sim" --> G["Barreira: dev que pediu para sair"]
  B -- "não" --> C{"Qual estratégia?"}
  C -- "Big Tech" --> D1["org: escolha uniforme na lista de membros"]
  C -- "Common sem linguagem nem local" --> D2["id: sorteia um número de conta"]
  C -- "todo o resto" --> D3["search: janela de cadastro e posição"]
  D1 --> E["Lê perfil e repositórios ao vivo"]
  D2 --> E
  D3 --> E
  E --> F{"Continua na faixa e no filtro?"}
  F -- "não, até 4 candidatos" --> C
  F -- "sim" --> G
  C -- "GitHub sem resposta" --> H["Último recurso: carta que já existe"]
  H --> G
  G --> I["Calcula raridade, status, linguagem e título"]
  I --> J["Card: uma linha global por dev"]
  J --> K["UserCard: a cópia do jogador"]
```

| Etapa | Onde fica | Regra que vale lembrar |
|---|---|---|
| Sorteio | `src/lib/devSampler.ts` | Exige pelo menos 1 repositório público. Só contas do tipo `User`: organização e bot declarado ficam de fora |
| Reserva | `src/lib/boosterReserve.ts` | Sorteios feitos antes, pelo mesmo sorteador. Cada linha sai uma vez só e vence em 7 dias |
| Raridade | `src/lib/rarity.ts` | Faixa de seguidores, com bônus de estrelas que sobe no máximo um nível |
| Status | `src/lib/cardStats.ts` | Fórmula `fame`, versão `fame-3` |
| Gravação | `upsertCard`, em `src/lib/boosterService.ts` | Cria ou reescreve a linha global |
| Título | `src/lib/cardVisuals.ts` | Calculado na hora de mostrar, não gravado |

A regra de quais raridades cada slot sorteia está em [Packs e economia](PACKS_AND_ECONOMY.md).

### Outros caminhos que criam ou mudam a carta

| Caminho | Raridade e linguagem | Status | Quem dispara |
|---|---|---|---|
| Pack de jogador ou de visitante | mudam | sobem ou descem | quem abre o pack |
| Signature | mudam | sobem ou descem | o próprio dev, ao conectar o GitHub |
| Carta viva | não mudam | só sobem | visitas de jogadores e rotina diária |
| Forja, carta que já existe | não mudam | não mudam | jogador |
| Pack com carta reaproveitada | não mudam | não mudam | jogador ou visitante |

**Consequência:** quando alguém tira um dev, a carta de todos os outros donos daquele dev pode mudar de raridade. A wiki avisa em parte. Os retratos da seção 7 resolvem o lado da memória: a carta atual muda, a lembrança de cada dono não.

**Defeito na Forja:** o preço vem do perfil de hoje, mas a carta entregue é a gravada. Se o dev mudou de faixa, o jogador paga e vê uma raridade e recebe outra. É raro com cerca de 770 cartas. A correção é usar a raridade gravada na busca, no preço e na revelação ([GG-PACK-001](../GIT_GACHA_MASTER_ROADMAP.md#gg-pack-001)).

## 3. Conversa com o GitHub

### Endpoints

As chamadas ficam em `src/lib/githubService.ts`. As consultas GraphQL são montadas em `src/lib/samplerStore.ts` e `src/lib/leagueGithub.ts`.

| Chamada | Para quê | Cota |
|---|---|---|
| `GET /search/users` | Contar janelas e pegar a página do sorteado | busca, 30 por minuto |
| `GET /user/{id}` | Sorteio por id e datas de cadastro | geral, 5.000 por hora |
| `GET /users?since={id}` | Pontos da curva entre id e data | geral |
| `GET /users/{login}` | Perfil da carta | geral |
| `GET /users/{login}/repos` | Estrelas, forks e linguagens, em até 3 páginas de 100 | geral |
| `GET /user` | Confirmar quem é o dono do token | geral, token do jogador |
| `GET /users/{login}/events/public` | Missão de dev, que sai com [GG-GITHUB-001](../GIT_GACHA_MASTER_ROADMAP.md#gg-github-001) | geral, token do jogador |
| GraphQL, membros de organização | Pool do pack Big Tech | GraphQL |
| GraphQL, contribuições | Preço e pontos da Liga Dev, 10 devs por consulta | GraphQL |

O token do servidor é o padrão. Quem conectou o GitHub usa o próprio token nos packs e na reposição da reserva, e o perfil avisa isso. Forja, lista de desejos, carta viva, rotina diária e visitante usam sempre o token do servidor.

### Custo por operação (simulado)

"Quente" quer dizer que os tamanhos das janelas já estão guardados no banco.

| Operação | Chamadas gerais | Buscas |
|---|---:|---:|
| Common de pack amplo | 6,6 a 8,6 | 0 |
| Uncommon a Legendary de pack amplo | 2 | 1 quente, 3 a 4,8 frias |
| Pack amplo de 5 cartas, sem reserva | 22 a 29 | 2,3 quentes, cerca de 8,5 frias |
| Pack com reserva completa | 0 | 0 |
| Reposição da reserva depois de um pack | até 58 a 74 | varia com o tema |
| Junk Drawer, 10 Commons | 66 a 86 | 0 |
| Busca na Forja, carta viva ou prévia de um @ | 2 a 4 | 0 |

### Capacidade com um token

| Situação | Limite estimado | Quem limita |
|---|---:|---|
| Pack amplo | 170 a 220 packs por hora | cota geral |
| Pack de linguagem ou região, quente | 193 a 360 packs por hora | busca |
| Pack de linguagem ou região, frio | 63 a 106 packs por hora | busca |
| Carta viva só com a rotina diária | 30 cartas por dia | tamanho do lote |
| Mercado da Liga Dev | cerca de 2.950 cartas | tempo da rotina |

São cotas divididas pelos custos da tabela anterior, não medições em produção. Com cerca de 770 cartas e sem tráfego, a carta viva leva perto de 26 dias para dar a volta, e não os 7 que a wiki informa.

### Reserva: o ponto fraco

O alvo é de 752 devs guardados. No dia da leitura havia **100, todos Common, em 19 packs** (medido). Nenhuma raridade acima tinha reserva. A rotina diária para no primeiro limite do GitHub e não retoma, inclusive para os Commons, que nem usam busca. Mesmo cheia, a reserva cobre 2 ou 3 packs seguidos do mesmo tipo (simulado).

[GG-INFRA-002](../GIT_GACHA_MASTER_ROADMAP.md#gg-infra-002) troca isso por uma reserva de 500 a 2.000 sorteios nos packs de entrada, enchida aos poucos.

### Erros que parecem "dev não existe"

`fetchGitHubUserStats` devolve `null` para conta inexistente e também para tempo esgotado ou erro do GitHub. A Forja então diz "não encontrado", e a carta viva perde a vez por 7 dias. O script `scripts/recalculate-cards.ts` trata o dev como conta sumida e grava a mediana da raridade por cima dos status.

**Regra para os próximos trabalhos:** separar três respostas: existe, não existe, GitHub sem resposta. A prévia da própria carta depende disso.

## 4. Sorteio uniforme

**Regra de ouro 1: todo dev que cabe no filtro tem a mesma chance.** Ela fica. O Repo do Dia e a prévia de carta não passam pelos packs e não a afetam.

### Como funciona

- **Por id.** Sorteia um número entre 1 e o maior id e descarta quem não serve. De 372,6 milhões de ids, pelo menos 15,4% são Commons válidos (medido em 23/12/2026).
- **Por busca.** O GitHub só mostra os primeiros 1.000 resultados. O jogo divide os cadastros em janelas de tempo, sorteia uma janela e uma posição, e descarta a posição vazia. Descartar é o que mantém a chance igual entre janelas cheias e vazias.
- **Por organização.** Escolha direta na lista de membros públicos.

Se o orçamento de chamadas acaba, o sorteador devolve vazio em vez de aproximar. Testes de qui-quadrado em `src/lib/devSampler.test.ts` conferem a uniformidade.

### Onde quebra

| Onde | O que acontece | Peso | Tarefa |
|---|---|---|---|
| Carta reaproveitada | Sem reserva e sem GitHub, sorteia entre as cartas do jogo. Respeita raridade e linguagem, mas ignora região, época, organização e número de repositórios. O jogador não é avisado | alto em pico | [GG-INFRA-002](../GIT_GACHA_MASTER_ROADMAP.md#gg-infra-002) |
| Sigla de local | O sorteio é uniforme no conjunto errado | alto | [GG-PACK-001](../GIT_GACHA_MASTER_ROADMAP.md#gg-pack-001) |
| Linguagem só no top 3 | Quem usa a linguagem em 4º lugar fica de fora, e a tela diz "Primary Language" | baixo | [GG-PACK-001](../GIT_GACHA_MASTER_ROADMAP.md#gg-pack-001) |
| Reserva de até 7 dias | Quem se cadastrou depois não entra; quem mudou de faixa ainda sai | baixo | [GG-CARD-002](../GIT_GACHA_MASTER_ROADMAP.md#gg-card-002) |
| Total parcial do GitHub | O aviso `incomplete_results` é ignorado. Visto na consulta de 57 milhões, não verificado nas janelas pequenas | baixo | sem tarefa própria |

**Siglas de local, medidas na faixa Rare:**

| Pack | Sem a sigla | Com a sigla | Entram só pela sigla |
|---|---:|---:|---:|
| Canadá (`CA`) | 1.097 | 2.518 | 56% |
| Índia (`IN`) | 1.964 | 2.221 | 12% |
| Alemanha (`DE`) | 1.741 | 1.937 | 10% |
| Reino Unido (`Cambridge`) | 1.841 | 1.966 | 6% |

`CA` também é Califórnia. `DE` casa com a palavra "de" em "Rio de Janeiro". Os outros países não foram medidos. A correção é usar nome de país e de cidade, sem siglas de duas letras.

O que **não** quebra a regra: não repetir por 6 horas um dev que o jogador acabou de tirar, e exigir 1 repositório público. Os dois são intencionais.

## 5. Raridade: o que ela mede de verdade

### A regra de hoje

| Raridade | Seguidores | Estrelas que sobem um nível | Devs no GitHub (medido) | Parte do total |
|---|---|---:|---:|---:|
| Common | 0 a 49 | 1.000 | 57.335.871 ou mais | 99,4% |
| Uncommon | 50 a 199 | 3.000 | 289.767 | 0,50% |
| Rare | 200 a 999 | 10.000 | 57.360 | 0,10% |
| Epic | 1.000 a 4.999 | 30.000 | 7.778 | 0,013% |
| Legendary | 5.000 ou mais | não se aplica | 960 | 0,0017% |

Contagem de contas com pelo menos 1 repositório público, sem o bônus de estrelas.

A faixa de seguidores tem uma vantagem técnica decisiva: a busca do GitHub aceita esse filtro. É o que permite sortear com chance igual entre todos os devs de uma raridade. **Trocar a base da raridade por uma nota composta destruiria o sorteio uniforme.**

### O paradoxo da raridade

Num pack amplo saem em média 2,7 Commons e 0,15 Legendary, antes de garantias e bônus. Dividindo pelo tamanho de cada grupo:

- uma Legendary **específica** aparece em 1 a cada 6.400 packs;
- uma Common **específica** aparece em 1 a cada 21 milhões de packs.

Tirar um amigo Common é um acontecimento muito mais improvável do que tirar uma celebridade. Hoje o jogo não diz isso em lugar nenhum. É também uma boa frase para a carta Common, que hoje parece prêmio de consolação.

### O que os seguidores favorecem

| Viés | O que acontece | Base |
|---|---|---|
| Fama | Mede público, não qualidade nem impacto. Quem cria conteúdo ganha de quem mantém infraestrutura | inferência |
| Trabalho em organização | A lista de repositórios traz só os da própria conta. Quem mantém um projeto dentro de uma organização fica sem as estrelas dele, e pode ficar sem o bônus | código e documentação da API |
| Trabalho privado | Não aparece. Um perfil discreto não quer dizer pouca experiência | inferência |
| Idade da conta | Contas antigas tiveram mais tempo para juntar seguidores. E a idade ainda manda no HP | código e cálculo |
| Ecossistema | Os grupos têm tamanhos muito diferentes. Legendary de Rust são 10 pessoas no mundo inteiro, então a repetição é rápida | medido |
| Quem quer inflar | Seguidor e estrela podem ser comprados. O jogo nunca deve premiar quem ganha seguidores ou estrelas | inferência |

### Raridade e força contam a mesma história duas vezes

Os status não saem só da raridade. O multiplicador é pequeno, de 1,00 a 1,04. Mas seguidores, estrelas e idade entram direto na fórmula, e os três andam juntos com a raridade. Na simulação registrada em `cardStats.ts`, uma raridade vizinha vence de 71% a 76% das lutas, a Uncommon vence a Common em cerca de 83% e a Legendary vence a Common em 99,8%.

Perfis inventados, com a fórmula atual (cálculo):

| Perfil | Raridade | ATK | DEF | HP |
|---|---|---:|---:|---:|
| Conta de 2 anos: 20 repos, 20 seguidores, 5 estrelas | Common | 45 | 51 | 166 |
| O mesmo perfil com 12 anos de conta | Common | 45 | 51 | **716** |
| Conta de 14 anos parada, com 1 repo | Common | 44 | 11 | **820** |
| Conta de 3 anos com 300 repos sem estrelas | Common | 44 | **192** | 218 |
| 180 seguidores e 12 mil estrelas | Rare, pelo bônus | 64 | 75 | 611 |
| 10 seguidores e 100 mil estrelas | Uncommon, pelo bônus | **71** | 62 | 495 |
| 6 mil seguidores, 30 estrelas, 4 anos | Legendary | 50 | 47 | 300 |
| 6 mil seguidores, 20 mil estrelas, 100 repos, 14 anos | Legendary | 69 | 125 | 872 |

Três leituras:

- **HP é quase só idade da conta.** A idade rende até 770 pontos. Os seguidores rendem menos de 30, mesmo com 250 mil.
- **DEF premia quantidade.** O teto de 300 repositórios segura o exagero, mas 300 repos vazios ainda defendem mais que uma Legendary completa.
- **O bônus de estrelas sobe só um nível.** O dev de 10 seguidores e 100 mil estrelas fica Uncommon, com ATK maior que o de uma Legendary típica. Isso já mostra que força e raridade são coisas diferentes.

### Valores extremos e faltantes

| Caso | Hoje | O que fazer |
|---|---|---|
| Número ausente | Vira 0 na fórmula, com piso de 10 ATK, 10 DEF e 50 HP | Manter |
| Projeto viral ou conta gigante | Logaritmo e tetos seguram: 300 mil estrelas dão ATK 78 | Manter |
| Mais de 300 repositórios | Só entram 300. Pela documentação da API, a ordem padrão é por nome, então o melhor projeto pode ficar de fora. Não conferido em chamada | Testar GraphQL ordenado por estrelas, em GG-CARD-003 |
| Repositório copiado (fork) | Conta na linguagem principal, pelo tamanho. Pode dar a alguém uma linguagem que a pessoa não usa | Ignorar forks no cálculo de linguagem, com nova versão da fórmula |
| Linguagem por tamanho do repositório | Arquivos grandes, como notebooks, pesam mais que o código | Medir antes de mudar |
| Sem linguagem | "Unknown", carta Neutra | Manter |
| Sem bio | Frase genérica em inglês | Remover, em GG-CARD-003 |
| Conta comum operada por robô | Entra como dev | Tirar caso a caso, por denúncia |

### Decisão: cinco raridades, quatro ideias separadas

Ficam Common, Uncommon, Rare, Epic e Legendary, com as faixas atuais. Criar níveis ou mudar o corte não resolve nenhum problema medido, quebraria sets, custos da Forja e pontuação de colecionador, e refaria a tabela inteira. O problema é de significado, não de quantidade.

| Ideia | Pergunta que responde | De onde sai | Onde aparece |
|---|---|---|---|
| **Notoriedade pública** | Quão conhecida é a pessoa hoje? | Seguidores, mais bônus de estrelas | O nome da raridade e uma linha com o motivo |
| **Raridade de sorteio** | Qual a chance neste pack? | Tabela de slots e tamanho do grupo | Tela de compra e wiki, nunca como elogio à pessoa |
| **Força em batalha** | Quanto esta carta aguenta numa luta? | ATK, DEF, HP, passiva e linguagem | Montador e resultado |
| **Raridade cosmética** | O que a minha cópia tem de especial? | Shiny (5%), Signature e, no futuro, edição | Moldura e selo |

Regras que saem daí:

1. Cosmético nunca altera status.
2. Notoriedade nunca é apresentada como talento. O texto é "tem 1.240 seguidores", não "é melhor".
3. A faixa sorteada e a raridade final são gravadas separadas no retrato, porque o bônus de estrelas pode fazer as duas diferirem.
4. Queda de notoriedade não vira aviso, selo nem piada.
5. Vantagem de coleção se corrige na batalha, não na raridade. O Repo do Dia empresta as cartas, e o rival à vista premia quem monta bem. Ver [Batalha](BATTLE.md).

**Efeito colateral a acompanhar:** na produção, 54% da tabela de cartas é Epic ou Legendary, herança das regras de março. Isso pesa em tudo que sorteia entre cartas existentes, como o rival da Arena.

## 6. Identidade pelo id numérico (GG-CARD-001)

| O que aconteceu com a conta | Hoje | Com o id |
|---|---|---|
| Trocou de login | A carta congela. Um novo sorteio cria uma segunda carta da mesma pessoa | A mesma carta recebe o login novo |
| O login antigo passou para outra pessoa | A carta antiga recebe nome, foto e números de quem chegou | O id não bate e nada é gravado |
| Mudou só maiúsculas | Pode duplicar | Mesma carta |
| Conta apagada ou suspensa | A carta fica como está | Igual, marcada como sem atualização |
| Pediu para sair | Já funciona: o pedido guarda login e id | Igual, também para retratos |

**Desenho:**

1. Criar `Card.githubId`, inteiro, opcional e único.
2. Preencher pelo endereço do avatar. `githubIdFromAvatar`, em `src/lib/devRemoval.ts`, já faz isso.
3. Achar duplicatas **antes** da restrição única. Quando duas cartas são da mesma pessoa, manter a mais antiga e mover os donos para ela.
4. Levar o id em `DevStats`. Hoje ele chega na resposta e é descartado.
5. Em todo caminho de gravação, buscar por id e só depois por login. Login igual com id diferente nunca atualiza.
6. Guardar o login como texto que muda, e resolver `/card/<login>` pelo login atual.

Carta anonimizada fica com `githubId` vazio. O bloqueio dela continua em `DevRemoval`.

**Pronto quando:** mesmo login com outro id não altera a carta, mesmo id com login novo atualiza a carta existente, e toda carta com avatar numérico está preenchida.

## 7. Seis camadas, poucas tabelas

Hoje duas tabelas carregam tudo. O desenho separa seis conceitos sem criar seis tabelas.

| Camada | O que é | Muda quando | Onde fica |
|---|---|---|---|
| 1. Desenvolvedor | A pessoa: id, login, nome, foto, bio e números públicos | O perfil muda | `Card`, colunas de perfil, mais `githubId` |
| 2. Definição de jogo | Raridade, linguagem e status atuais | Novo sorteio ou nova fórmula | `Card`, colunas de jogo |
| 3. Edição | Um momento da pessoa, igual para todos os donos daquele momento | Nunca, depois de criada | `CardSnapshot` (nova) |
| 4. Instância | A cópia de um jogador: quando veio, Shiny, Signature | Troca, presente | `UserCard`, mais `snapshotId` |
| 5. Progresso do dono | Lealdade, treino, stamina, vitrine | Jogando | `UserCard`, colunas atuais |
| 6. Versão de balanceamento | Qual fórmula gerou os números | Ajuste de regras | `STAT_VERSION` no código, mais uma coluna `statVersion` em `Card` e em `CardSnapshot` |

**Por que não separar `Card` em duas tabelas agora.** Seriam dezenas de consultas reescritas para guardar os mesmos dados. A separação que rende valor é a do tempo: o retrato. Se um dia a mesma pessoa tiver duas definições de jogo ao mesmo tempo, a divisão passa a valer o custo.

### Modelo proposto

```mermaid
erDiagram
  Card ||--o{ CardSnapshot : "tem retratos"
  Card ||--o{ UserCard : "tem cópias"
  CardSnapshot |o--o{ UserCard : "retrato da obtenção"
  Card |o--o| CardClaim : "reivindicada por"
  User ||--o{ UserCard : "possui"
  User ||--o{ CardClaim : "personaliza"

  Card {
    string id PK
    int githubId UK "novo"
    string githubUsername UK
    string name
    string rarity
    string primaryLanguage
    int atk
    int def
    int hp
    string statVersion "novo"
    datetime profileFetchedAt "novo"
    string currentSnapshotId "novo"
  }
  CardSnapshot {
    string id PK
    string cardId FK
    datetime capturedAt
    string source
    string bandRarity
    string rarity
    string primaryLanguage
    int atk
    int def
    int hp
    int followers
    int totalStars
    string topRepoName
    string statVersion
    string editionKey "só na F7"
  }
  UserCard {
    string id PK
    string userId FK
    string cardId FK
    string snapshotId FK "novo"
    boolean isShiny
    string edition
    int trainingLevel
    int loyaltyCount
  }
  CardClaim {
    string id PK
    int githubId UK
    string userId FK
    string phrase
    string featuredRepo
    string frame
  }
  User {
    string id PK
  }
```

O diagrama mostra só as colunas que importam para o desenho. `CardClaim` pertence à fase 7 e só existe se GG-CARD-005 for aprovada. `DevRemoval` continua igual.

## 8. Retratos, edições e legado

### Retratos (GG-CARD-002)

**Regra central:** a carta atual sempre aponta para um retrato igual a ela. Quando os números mudam, um retrato novo é gravado na mesma transação. Assim o estado anterior já está guardado antes de qualquer mudança, e obter uma carta só copia o ponteiro, sem gravação extra.

```mermaid
sequenceDiagram
  participant O as Pack, carta viva ou Signature
  participant C as Card
  participant S as CardSnapshot
  participant U as UserCard
  O->>C: dado novo, com a data da leitura
  alt dado mais velho que o da carta
    C-->>O: não reescreve a carta
  else dado mais novo e diferente
    C->>S: grava o retrato novo
    C->>C: atualiza e aponta para ele
  end
  O->>U: jogador recebe a carta
  U->>S: guarda o retrato do dia
```

| Assunto | Regra proposta |
|---|---|
| Data do dado | Nova coluna `profileFetchedAt`, com o momento da leitura no GitHub. Hoje `profileUpdatedAt` também serve de fila da carta viva e recebe a data atual mesmo quando nada foi lido |
| Dev vindo da reserva | Se a carta tem dado mais novo e a pessoa saiu da faixa, descartar a linha e pegar a próxima. O sorteio continua uniforme entre quem está na faixa |
| O que guardar | Raridade, faixa, linguagem, status, números públicos e nome do projeto principal |
| O que **não** guardar | Bio, foto, login e nome antigos. A pessoa pode ter mudado de nome ou apagado a frase por um bom motivo. A tela usa sempre os atuais |
| Cartas de antes | Um retrato inicial por carta, com origem `inicial`. As cópias antigas ficam sem retrato, e a tela diz "obtida em março de 2026, sem retrato". Não inventar passado |
| Troca e presente | O retrato viaja com a cópia, como o Shiny já faz. Hoje a transferência recria a linha, então `moveCard`, em `src/lib/cardTransfer.ts`, precisa copiar o campo |
| Repetida | Mantém o retrato mais antigo |

**Espaço (cálculo).** Com 0,3 KB por retrato, 773 cartas e uma mudança por semana em todas, seriam cerca de 12 MB por ano. É o pior caso.

**Pronto quando:** toda carta nova guarda o retrato da obtenção, a remoção limpa os retratos, e uma linha antiga da reserva não desfaz uma atualização nova.

### Edições e legado (GG-CARD-004)

Só depois do portão do soft launch. A promessa: *"minha Genesis de 2027 mostra os 47 seguidores daquele dia"*. Nenhum jogo de personagens fictícios consegue copiar isso.

- **Edição por temporada.** O retrato da obtenção recebe a chave da temporada. Todas as cartas tiradas na temporada pertencem àquela edição.
- **Selo "antes de".** Aparece quando a pessoa sobe de faixa depois da obtenção: "Antes dos 1.000 seguidores". Quando a pessoa desce, nada aparece.
- **Status sempre atuais.** Em batalha valem os números da `Card`. Todas as edições lutam igual.
- **Uma cópia por edição.** A regra única deixa de ser jogador e carta e passa a ser jogador, carta e edição.
- **Um dev por time.** Ter duas edições da mesma pessoa não permite escalar as duas.
- **Sem escassez vendida.** Edição não se compra. Ela marca quando você estava lá.
- **Edição antiga não perde valor nem aparência.** Uma edição nova nunca rebaixa a anterior.

**Risco principal.** Repetida, troca, presente, Forja, sets e desafio aberto supõem hoje uma carta por dev. O tamanho é G, 5 rodadas ou mais. Por isso os retratos vêm muito antes: eles são baratos e não dependem desta decisão.

## 9. Cartas vivas

| Aspecto | Hoje |
|---|---|
| Frequência | Meta de 7 dias, sempre a carta mais atrasada |
| Ritmo | Até 3 cartas a cada 5 minutos com gente jogando, mais 30 por dia na rotina diária |
| Status | Só sobem |
| Raridade e linguagem | Nunca mudam aqui |
| Dev que mudou de faixa | Status congelam. Nome, foto e números continuam atualizados |

As regras estão certas: a carta não enfraquece sozinha e o set do jogador não quebra. Faltam três ajustes:

1. **Falha de rede não pode contar como atualização.** Um tempo esgotado tira a carta da fila por 7 dias.
2. **Mudança precisa ser vista.** Os retratos permitem dizer "ganhou 300 estrelas desde que você a tirou".
3. **O texto precisa bater com a capacidade.** Trocar "a cada 7 dias" por "atualizada em 12/12", com a data real da carta.

Eventos ligados a lançamentos e aniversários de projetos ficam na gaveta ([GG-LAB-005](../GIT_GACHA_MASTER_ROADMAP.md#gg-lab-005)). Só como cosmético.

## 10. Ver a própria carta sem login (GG-GROWTH-002)

**Hoje.** A página inicial não tem campo de @. `/card/<login>` só mostra quem já é carta e, para os demais, cai no 404 padrão. A busca da Forja exige conta. A prévia é a porta de entrada, não o produto: esse espaço já tem concorrentes fortes, descritos em [Mercado](../product/MARKET.md).

```mermaid
flowchart TD
  A["Digita o @ na página inicial"] --> B{"Formato de login válido?"}
  B -- "não" --> B1["Explica o formato, sem gastar cota"]
  B -- "sim" --> C{"Pediu para sair?"}
  C -- "sim" --> C1["Mensagem neutra, nenhum dado"]
  C -- "não" --> D{"Já é carta no jogo?"}
  D -- "sim" --> D1["Página pública da carta"]
  D -- "não" --> E{"Prévia guardada há menos de 24 h?"}
  E -- "sim" --> P["Mostra a prévia"]
  E -- "não" --> F{"Há vaga no teto geral e no da pessoa?"}
  F -- "não" --> F1["Convida a jogar enquanto espera"]
  F -- "sim" --> G["Lê o GitHub: 2 a 4 chamadas"]
  G --> H{"Resposta"}
  H -- "não existe" --> H1["Não encontrado"]
  H -- "organização" --> H2["Só pessoas viram carta"]
  H -- "sem resposta" --> H3["GitHub fora do ar, tentar de novo"]
  H -- "ok" --> I["Confere a saída também pelo id"]
  I --> P
  P --> Q["Jogar com ela ou entrar e ficar com a Signature"]
```

| Requisito | Regra |
|---|---|
| Sorteio | Não cria linha em `Card`, não entra na reserva, não entra no mercado da Liga Dev. A chance de cada dev continua igual |
| Cache | 24 h em `GithubCache`. Guarda o resultado calculado e vence sozinho. A remoção apaga a prévia da pessoa |
| Teto | Conferir o teto geral antes do limite da pessoa, e só gastar a tentativa quando a carta for entregue. Começar em 300 @ novos por hora, que usam de 12% a 24% da cota geral (hipótese) |
| Tempo | Até 3 s com o GitHub normal |
| Busca do Google | Prévia sai com `noindex`. Quem digita um @ não pediu para publicar uma página sobre a pessoa |
| Texto fixo | "Dados públicos do GitHub, lidos em 23/12. É você? Peça a remoção." |
| Próximo passo | Jogar o Repo do Dia com a própria carta. Antes dele existir: pack de visitante ou entrar com GitHub |

**Dependências:** [GG-UI-004](../GIT_GACHA_MASTER_ROADMAP.md#gg-ui-004) e [GG-INFRA-003](../GIT_GACHA_MASTER_ROADMAP.md#gg-infra-003).

**Pronto quando:** a carta aparece em até 3 s, nenhuma linha é criada em `Card`, dev removido mostra mensagem e nenhum dado, a segunda consulta não chama o GitHub, e os testes de qui-quadrado continuam passando.

**Medir:** quantas prévias viram jogo ou conta. Uma consulta GraphQL única por perfil pode baratear a leitura. Ainda precisa ser testada.

### Reivindicar a carta (GG-CARD-005, em pesquisa)

Conectar o GitHub já entrega a carta própria na edição Signature e 300 BITS. A Signature não sai em pack nem na Forja, e só o dono da conta a tem.

O próximo passo é deixar a pessoa contar a própria história:

- escolhe uma frase curta, um projeto público em destaque, links e uma moldura;
- a posse é conferida pelo id numérico, nunca pelo login;
- a escolha dela vale mais que o texto automático, para todos que têm a carta;
- nenhum efeito em status;
- frase com limite de tamanho, filtro de abuso e botão de denúncia;
- ao desconectar a conta, a personalização sai; ao pedir remoção, é apagada.

## 11. A carta conta por que a pessoa importa (GG-CARD-003)

No playtest, o pack inicial trouxe o cocriador do Ember.js. A carta dizia "Master of the C++ shadows". O jogo tinha nas mãos uma ótima história e mostrou uma frase genérica.

### O que já existe

| Tipo de título | Quantidade | Como é escolhido |
|---|---:|---|
| Destaques do perfil | 8 traços, 29 títulos | O traço mais forte entre projeto principal, estrelas, seguidores, forks, repos, linguagens, gists e tempo de conta |
| Combinações curiosas | 4 | Exemplo: 60 repos ou mais e poucas estrelas |
| Piadas por linguagem | 36 | Pelo código do login, para perfis discretos |
| Piadas gerais | 14 | Idem |
| Conta nova | 1 | Menos de 1 ano |
| Reserva | 5 | Linguagem mais posto, quando faltam dados do perfil |

Os títulos já existem em português e inglês. O motivo só aparece ao passar o mouse, e isso não funciona no celular. A página pública já o mostra em texto.

### Regras para títulos

1. **Fato verificável ou piada sobre a tecnologia.** Nunca uma afirmação inventada sobre a pessoa. "Ainda no PHP 5" e "Viciado em any" são sorteados pelo login, sem nenhuma evidência.
2. **Nunca diminuir.** Nada de "só", "abandonado", "vítima" ou "um sucesso só".
3. **O número aparece como conquista**, não como comparação.
4. **Perfil discreto é neutro.** Trabalho privado não aparece no GitHub.
5. **Teste do espelho:** a pessoa retratada compartilharia esta carta?

| Hoje | Problema | Proposta |
|---|---|---|
| Hit Único | Diminui um projeto de milhares de estrelas | Projeto-Farol |
| Cemitério de Side Projects | Chama o trabalho de morto | Jardim de Projetos |
| Fork Bomb, "só X estrelas" | Compara para baixo | Ponto de Partida, "X pessoas partiram daqui" |
| Lurker Ancião | Cobra atividade | Veterano Discreto |
| Acumulador de Repos | Soa como defeito | Biblioteca Aberta |
| Googlador Profissional, Turista do Stack Overflow | Afirma algo falso sobre a pessoa | Piada sobre a ferramenta, ou o fato do perfil |
| Oniglota | Erro de escrita | Onilíngue |

### A história da carta

A ordem de cima para baixo é a ordem de leitura:

1. **Projeto em destaque:** nome, descrição original e estrelas, com link.
2. **Motivo da raridade em uma linha**, visível no toque.
3. **Título**, com o fato que o gerou.
4. **Bio da pessoa**, se houver. Sem bio, o espaço some.

| Situação | Texto |
|---|---|
| Raridade pela faixa | "Epic: 1.240 seguidores no GitHub." |
| Raridade pelo bônus | "Rare: 180 seguidores e um empurrão das 12 mil estrelas." |
| Common | "Common: como 99 em cada 100 devs do GitHub. Tirar justamente esta pessoa é muito mais difícil do que tirar uma Legendary." |
| Perfil mudou de faixa desde então | "Entrou no jogo como Rare. Hoje tem 1.240 seguidores." Só quando subiu |
| Sem projeto com estrelas | "12 repositórios públicos, a maioria em Go." |
| Carta anônima | Nenhuma história, só os status |

**Dados.** A lista de repositórios que o jogo já baixa traz nome, descrição, estrelas, link, data do último envio e se é fork. O código lê só estrelas, forks, linguagem e tamanho. Não há chamada nova para a maioria dos perfis. É preciso guardar nome e descrição do projeto em `Card`, com a descrição cortada em cerca de 140 caracteres.

**Escolha do projeto.** O de mais estrelas entre os próprios, sem forks. No empate, o de envio mais recente. Perfis com mais de 300 repositórios e projetos em organizações ficam para o teste com GraphQL.

**Frase genérica.** `Master of the X shadows.` está gravada em `Card.flavorText` e nas linhas da reserva. Reconhecer o padrão ao mostrar e esconder evita uma migração.

**Pronto quando:** toda carta mostra um projeto ou uma frase honesta, o motivo da raridade aparece no toque, e nenhum texto deprecia uma pessoa real.

## 12. Por que o jogo não deduz profissões

A ideia de cartas "Front-end", "DevOps" ou "Arquiteto" parece natural. **Não fazer com base no perfil.**

| Motivo | Explicação |
|---|---|
| O dado não existe | O GitHub não informa profissão. Linguagem de repositório não é cargo |
| O erro é provável | Forks e arquivos grandes já distorcem a linguagem. O trabalho privado não aparece |
| O erro cai numa pessoa real | Dizer o cargo errado de alguém numa página pública incomoda. Num personagem fictício, não |
| Vira avaliação profissional | Classificar pessoas por cargo ou senioridade se aproxima de triagem de emprego. O jogo celebra, não avalia |
| Privacidade | Deduzir um dado novo é mais delicado do que mostrar um dado público. Ver [Privacidade e licenças](../product/PRIVACY_AND_LICENSING.md) |

**O que pode existir: arquétipos fictícios.** São papéis do jogo, ligados à mecânica da carta e não à pessoa.

- O arquétipo sai da **linguagem de combate da carta**, que já define tipo e passiva. É o caminho das seis famílias de [GG-SYNERGY-001](../GIT_GACHA_MASTER_ROADMAP.md#gg-synergy-001).
- O texto fala da carta: "carta da família Sistemas". Nunca "engenheiro de sistemas".
- Nomes de fantasia ou de tecnologia, sem cargo e sem senioridade.
- Quem reivindicar a carta poderá escrever o que quiser sobre si mesmo.

**O que já foge da regra.** Os títulos de reserva dizem "Engenheiro Rust" e "Arquiteto Python" para cartas sem dados de perfil. Trocar por "Carta Rust" ou pelo nome da família quando GG-CARD-003 mexer nos títulos.

## 13. Saída de um dev

Já existe e é uma das melhores partes do sistema. Em `/remove-my-card`, a pessoa prova quem é entrando com o GitHub. A partir daí:

| O que acontece | Onde |
|---|---|
| Login e id entram na lista de saída, então trocar de login não a traz de volta | `DevRemoval` |
| A carta perde nome, foto, login, frase e números do perfil. Os donos mantêm status, raridade e linguagem | `Card` |
| Sai da reserva, da lista de organizações, dos sorteios recentes e das listas de desejos | `src/lib/devRemovalService.ts` |
| Nome e foto somem das batalhas gravadas e dos replays | `Battle` |
| Pack, Forja, Signature e página pública deixam de mostrá-la | barreiras em cada caminho |

**O que falta:**

- Um caminho para quem não quer ou não consegue entrar com o GitHub, com canal de contato e link em cada carta: [GG-SEC-002](../GIT_GACHA_MASTER_ROADMAP.md#gg-sec-002).
- Toda rotina de reposição respeitar a lista de saída: [GG-INFRA-002](../GIT_GACHA_MASTER_ROADMAP.md#gg-infra-002). Os detalhes estão no documento privado local.
- Páginas e imagens com cache precisam ser invalidadas na remoção: [GG-INFRA-003](../GIT_GACHA_MASTER_ROADMAP.md#gg-infra-003).

**Regra para toda tabela nova.** Nada que identifique uma pessoa entra no banco sem responder "como a remoção apaga isto?":

| Dado novo | O que a remoção faz |
|---|---|
| `Card.githubId` | Esvazia |
| Nome e descrição do projeto principal | Esvazia em `Card` e em `CardSnapshot` |
| Números em `CardSnapshot` | Esvazia. Ficam raridade, linguagem e status |
| Prévia em `GithubCache` | Apaga |
| `CardClaim` | Apaga |

## 14. Ordem de trabalho

```mermaid
flowchart LR
  C1["GG-CARD-001: id numérico"] --> C2["GG-CARD-002: retratos"]
  C2 --> C4["GG-CARD-004: edições"]
  C1 --> C5["GG-CARD-005: reivindicar"]
  C3["GG-CARD-003: história da carta"]
  U["GG-UI-004 e GG-INFRA-003"] --> G["GG-GROWTH-002: prévia sem login"]
  G --> R["GG-PVE-002: Repo do Dia"]
  P{"GG-GROWTH-004: portão"} --> C4
  R --> P
```

| Tarefa | Fase | Tamanho | Por que nesta posição |
|---|---|---|---|
| GG-CARD-001 | F3 | P | Base de todo o resto, migração só com acréscimo |
| GG-CARD-002 | F3 | M | O passado não se recupera depois |
| GG-GROWTH-002 | F3 | M | Porta de entrada do soft launch |
| GG-CARD-003 | F3 | M | Dá motivo para olhar a carta e clicar no projeto |
| GG-CARD-004 | F7 | G | Só com pessoas voltando |
| GG-CARD-005 | F7 | M | Em pesquisa, precisa do id |

## 15. O que ainda não sabemos

- Quanto o GitHub demora na produção, e em que ponto a rotina diária bate no limite.
- Se as organizações do pack Big Tech respondem ao token do servidor.
- Quantos candidatos passam no filtro de linguagem do top 3.
- Siglas de local fora de Canadá, Índia, Alemanha e Reino Unido.
- Se as pessoas gostam de se ver como carta aqui. Só o soft launch responde.

`upsertCard`, a reserva, o pack de visitante, o serviço de carta viva e a invocação na Forja não têm teste próprio. GG-CARD-001 e GG-CARD-002 mexem em quase todos e devem começar por eles. O plano de testes está em [QA e playtests](../testing/QA_AND_PLAYTESTS.md).

## Documentos relacionados

- [Packs e economia](PACKS_AND_ECONOMY.md): slots, garantias, preços e fragmentos.
- [Batalha](BATTLE.md): como os status viram resultado.
- [Arquitetura](../architecture/ARCHITECTURE.md): banco, rotinas e serviços.
- [Crescimento](../product/GROWTH.md): a carta própria no lançamento.
- [Visão do jogo](../GAME_VISION.md): o pilar "a carta é uma pessoa com história".
