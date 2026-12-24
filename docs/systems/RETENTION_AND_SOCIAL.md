# Retenção e social

> Por que alguém voltaria amanhã, na semana que vem e daqui a meses, e o que fica escondido até haver gente. 23/12/2026.
> Tarefas: GG-ECON-001, GG-UI-005, GG-PVE-002, GG-EVENT-001, GG-SOCIAL-001 e GG-PVP-001 em [`roadmap.json`](../planning/roadmap.json). As decisões D-03 e D-04 foram aprovadas; a D-05 ainda espera o dono.

## Veredito

1. **O jogo tem rotina, mas não tem motivo para voltar.** Calendário, missões e Sprints ocupam o dia e não pedem nenhuma escolha. Quem decide de verdade joga Torre, Ranked ou desafio, que têm uso perto de zero.
2. **O jogo paga quem não aparece.** Desde 13/10, os Sprints fizeram 654 pagamentos, somando 68.050 BITS, a 13 contas. Não há sinal de que alguém tenha voltado por isso: as ações voluntárias do período são de uma pessoa só.
3. **O centro passa a ser o Repo do Dia.** Funciona com um jogador, é igual para todos e não exige coleção. É a hipótese principal do projeto, ainda sem teste com pessoas.
4. **Sistemas sociais esperam.** Liga Dev, ligas privadas, trocas, presentes e Sprints ficam escondidos, sem apagar dados. A condição para cada um voltar está mais abaixo.
5. **Nada chama quem está fora.** Não há e-mail, aviso no navegador nem canal de comunidade. O único aviso é o sino, dentro do jogo.

Os números de uso vêm da leitura agregada de produção de 23/12/2026. Como foram medidos está em [ANALYTICS.md](../product/ANALYTICS.md).

## Os ciclos de hoje

"Decisão real" quer dizer que duas escolhas razoáveis levam a resultados diferentes, e a pessoa consegue entender por quê.

| Ciclo | Objetivo | Decisão real? | Recompensa | Veredito |
|---|---|---|---|---|
| Abrir pack | Cartas novas | Leve: qual pack comprar | Cartas e 50 XP | **Manter.** É o melhor momento do jogo |
| Batalha contra o computador | BITS e XP | Parcial: monta o time sem ver o rival | 50 a 120 BITS na maioria das ligas | **Mudar.** Mostrar o rival (GG-BATTLE-005) |
| Torre | Subir 10 andares | **Sim.** O rival está à vista | 1.600 BITS por semana, somando os andares | **Destacar.** Melhor decisão atual, sem nenhuma partida registrada |
| Treino e Forja | Fortalecer ou obter uma carta | Sim: em quem investir | +2% por nível, ou a carta | **Manter.** A Forja precisa ficar alcançável |
| Calendário de 7 dias | Entrar todo dia | Nenhuma | 1.330 BITS e 1 pack por ciclo | **Mudar.** Perdoar atraso (GG-ECON-002) |
| 3 missões diárias e 2 semanais | Cumprir metas | Quase nenhuma: 1 troca por dia | BITS ao completar | **Mudar.** Ligar ao Repo do Dia e à Torre |
| Missão de time, uma por dia | Lutar, ganhando ou perdendo | Pouca: às vezes pede uma linguagem ou três diferentes | 150 a 200 BITS | **Manter.** Entrou no lugar da missão de atividade no GitHub |
| Sprint diário e semanal | Ranking do tema | **Nenhuma.** Pontua sozinho | Até 2.400 BITS por semana ao 1º | **Esconder.** O tema da semana continua |
| Pack da semana e Dev da Semana | Cartas do tema | Leve | Cartas; Forja pela metade do preço | **Manter**, no calendário único |
| Liga Dev | Prever quem estará ativo | Sim: 5 devs, capitão e orçamento | 50 BITS e prêmio do top 10 | **Congelar.** O resultado sai de 7 a 14 dias depois |
| Ranked | Subir de faixa | Sim, com rival secreto | BITS por partida, promoção e fim de mês | **Mostrar por progresso.** Sem novo investimento agora |
| Coleções e conquistas | Marcos de longo prazo | Leve | Títulos, molduras e BITS | **Manter.** Álbuns finitos vêm depois (GG-COLLECTION-001) |
| Desafio por link | Jogar com um amigo | Sim | Aposta opcional | **Consertar e manter** (GG-GROWTH-001) |
| Presentes e trocas | Circular cartas entre amigos | Sim | A carta | **Congelar.** Nenhum uso até hoje |

Duas leituras sustentam a mudança:

- **O prêmio passivo compete com jogar.** O 1º lugar em todos os Sprints ganha 2.400 BITS por semana. Um casual ativo ganharia de 3.000 a 4.000, por estimativa.
- **As missões empurram para o pack, não para a batalha.** Das 3 missões do dia, 2 ou 3 dependem de abrir pack. Vencer uma batalha aparece em 69% dos dias. Esse número é de uma simulação do sorteio de missões.

## Os ciclos do alvo

```mermaid
flowchart TD
  A["Micro: escalar, ver a luta, entender"] --> B["Diário: Repo do Dia"]
  B --> C["Projeto apresentado e grade para compartilhar"]
  C -- "chama um amigo" --> B
  B --> D["Semanal: 3 repositórios e a Torre do tema"]
  D --> E["Estratégico: melhorar a stack com packs, treino e Forja"]
  E --> D
  D --> F["Temporada: 8 temas e uma página de álbum"]
  F --> G["Permanente: coleção com história"]
  G -- "outro jeito de montar" --> E
```

| Ciclo | Duração | O que a pessoa faz | Decisão | O que fica | Tarefa |
|---|---|---|---|---|---|
| **Micro** | Cerca de 1 min | Escala 3 devs em ordem e vê a luta | Quem enfrenta quem | O motivo da vitória ou da derrota, em uma frase | GG-BATTLE-003, GG-BATTLE-004 |
| **Estratégico** | De 5 a 10 min | Ajusta a própria stack | Qual família reforçar, em quem gastar | Um time com identidade | GG-SYNERGY-001 |
| **Diário** | De 3 a 5 min | Joga o Repo do Dia, em até 3 tentativas | Arriscar ou mudar a escalação | Projeto conhecido, grade e sequência | GG-PVE-002 |
| **Semanal** | De 20 a 30 min no total | Termina 3 repositórios e sobe a Torre do mesmo tema | Montar o time para o tema | Selo da semana | GG-EVENT-001 |
| **Temporada** | 8 semanas | Passa por 8 temas | Em quais semanas focar | Página do álbum | GG-COLLECTION-001 |
| **Permanente** | Meses | Guarda cartas com data e retrato | O que exibir e completar | História que não se repete | GG-CARD-002, GG-CARD-004 |

As durações são metas de design. Nenhuma foi medida com jogadores.

As regras do Repo do Dia estão em [MODES.md](../experimental/MODES.md). Este documento só define o papel dele na volta.

## Por que alguém volta

| Quando | Motivo | O que precisa estar pronto | Como saber se funciona |
|---|---|---|---|
| **Amanhã** | Um projeto novo, igual para todos, e a sequência em aberto | GG-PVE-002 e resultado explicado | D1 de quem terminou o primeiro desafio |
| **Em uma semana** | Faltam poucos dias para o selo, e a Torre tem o mesmo tema | GG-EVENT-001 e Torre visível na Arena | D7 e WAC3 (pessoas que terminam 3 desafios em dias diferentes na semana) |
| **Em um mês** | A stack melhorou e outro tema pede outro time | GG-BATTLE-005 e GG-SYNERGY-001 | D30 e trocas de time |
| **Em meses** | A coleção guarda quem as pessoas eram naquele dia | GG-CARD-002 desde já, edições depois | Quem volta depois de 30 dias |

O retrato de carta entra cedo por um motivo simples: data que não foi guardada não se recupera.

### Voltar é recompensado, faltar não é punido

- **A sequência pausa.** Quem falta um dia continua de onde parou. O jogo não vende conserto de sequência.
- **O calendário perdoa.** Resgate depois de 16 horas, com janela de 60 horas. Dia UTC não serve: ele vira às 21h de Brasília, no horário em que muita gente joga.
- **O prêmio espera (no ar desde 24/12/2026).** Sprint, Liga e temporada guardam o valor por 7 dias. Ele só entra no saldo quando a pessoa abre o jogo e resgata (GG-ECON-001, D-03).
- **A volta tem uma tela só.** Ela mostra o repositório de hoje, o que ficou guardado e um botão para jogar. Não mostra o que a pessoa perdeu.
- **Sem contagem regressiva para comprar.** O único prazo do dia é o do próprio desafio.

## O que congela e quando reabre

Congelar é esconder da navegação e parar de pagar sozinho. Os dados ficam. Quem já usou um sistema continua vendo o que é seu.

**Ativo por semana** aqui é quem fez uma ação voluntária na semana. Conta que só recebeu prêmio não entra.

| Sistema | Uso até 23/12/2026 | Por que congela | População mínima para reabrir | O que muda ao reabrir |
|---|---|---|---|---|
| **Liga Dev** | Nenhuma escalação em rodada fechada | Retorno lento e top 10 grande demais para 20 contas | **50 ativos por semana** (GG-SOCIAL-001) | Rodada mais curta, retorno diário, prêmio por resgate |
| **Ligas privadas** | 0 grupos | Sem Liga, repetem o ranking de amigos | Junto com a Liga. Ficam se houver 10 grupos com 3 ou mais ativos | Convite que sobrevive ao cadastro |
| **Presentes** | 0 | Pede dois amigos ativos, ambos no nível 5 | 20 pares de amigos ativos na mesma semana (hipótese) | Presente aparece no fim do pack |
| **Trocas** | 0 | Quase ninguém tem carta sobrando | 100 ativos por semana e 30 pares de amigos ativos (hipótese) | Sugestão a partir do que falta a cada lado |
| **Sprints** | 654 pagamentos automáticos | Não têm decisão e pagam ausentes | Não voltam nesse formato | O tema vai para o calendário. Prêmio só para quem jogou |
| **Ranking geral do dia** | Ainda não existe | Pódio com 5 pessoas é sempre o mesmo | 30 pessoas no mesmo desafio (hipótese) | Antes disso, só amigos e o próprio histórico |
| **Guildas e raids** | Não existem | Precisam de grupos ativos | Sem data (GG-LAB-004) | Um placar comunitário do Repo do Dia testa a vontade antes |

Regras para qualquer reabertura:

1. O mínimo vale por **4 semanas seguidas**, não por um pico. *Hipótese.*
2. Abre um sistema por vez, para saber o que mudou.
3. Se em 4 semanas menos de 10% dos ativos usarem, ele volta a ficar escondido. *Hipótese.*

**Cuidados na hora de congelar (lidos no código):**

- O pack da semana e o Dev da Semana dependem da linha do Sprint semanal (`src/lib/weeklyEventService.ts`). Esconder o Sprint não pode parar a criação dessa linha.
- A Liga recalcula preços e pontos todo dia, mesmo sem escalação (`src/lib/leagueService.ts`). Enquanto estiver congelada, essa manutenção pode parar e poupar cota do GitHub.
- A repetição automática da escalação passa a valer por no máximo 2 rodadas sem visita (GG-ECON-001).

### O que continua aberto com pouca gente

| Recurso | Funciona com | Por quê |
|---|---:|---|
| Repo do Dia | 1 pessoa | Mesmo desafio para todos, sem fila |
| Torre | 1 pessoa | Rivais fixos na semana |
| Carta, perfil e replay públicos | 1 pessoa | Servem para mostrar a quem está fora |
| Desafio por link | 2 pessoas | Não exige as duas online ao mesmo tempo |
| Ranking de amigos | 3 pessoas | A comparação importa porque todos se conhecem |

O desafio por link tem dois consertos antes de qualquer divulgação, os dois em GG-GROWTH-001. O destino se perde no cadastro. Quem criou não é avisado do resultado. O terceiro, a vitória de quem aceitou por link aberto contar na missão, foi feito em 23/12/2026.

## Trocas e mercado

**Posição: trocas entre amigos ficam prontas e escondidas. Mercado e leilão ficam na gaveta (GG-LAB-003).**

- **Não há excedente para trocar.** Cada jogador tem no máximo uma cópia de cada dev, e a repetida vira fragmento. Em toda a produção existe 1 repetida contada. Trocar significa entregar uma carta única.
- **As coleções quase não se cruzam.** São 909 cartas em coleções, de 764 devs diferentes. A chance de um amigo ter exatamente o que falta é pequena.
- **Mercado precisa de volume, moderação e combate a fraude.** Uma pessoa não sustenta isso.
- **BITS nunca viram dinheiro.** Qualquer mercado futuro fica dentro do jogo, sem saque e sem venda de cartas de pessoas reais. Ver [MONETIZATION.md](../product/MONETIZATION.md).

Para querer alguém específico já existe a Forja. Deixá-la alcançável resolve mais do que um mercado. A conta está em [PACKS_AND_ECONOMY.md](PACKS_AND_ECONOMY.md).

**O que faria mudar de ideia:** presentes usados por 4 semanas e pedidos de troca feitos por jogadores, não por nós.

## Temporadas e eventos que se montam sozinhos

Uma pessoa não sustenta evento manual. Por isso o calendário é um arquivo (GG-EVENT-001). O tema da semana escolhe os Repos do Dia, o pack em destaque e a Torre.

Hoje são três rodízios separados: 15 linguagens no Sprint diário, 6 famílias no semanal e 10 linguagens na Torre. O alvo é **um tema por semana**.

| Peça | Regra |
|---|---|
| Virada | Segunda-feira à meia-noite de Brasília, junto com o Repo do Dia |
| Temporada | 8 semanas. Depois o arquivo recomeça, com ofertas novas |
| Meta da semana | Terminar 3 repositórios em dias diferentes. Vencer não é exigido |
| Prêmio | Selo e um valor fixo de BITS, por resgate |
| Fim da temporada | Página do álbum e resumo. Nada é tirado da coleção |
| Packs | Sorteio uniforme dentro do filtro do tema. O evento não muda a chance de ninguém |
| Sem manutenção | Se ninguém tocar no arquivo, a próxima semana entra sozinha |

### Oito semanas de exemplo

Proposta de formato. O arquivo ainda não existe no projeto. Os packs citados já existem em `src/lib/packDefinitions.ts`.

```json
{
  "version": 1,
  "timezone": "America/Sao_Paulo",
  "weeks": [
    { "id": "web", "name": "Semana da Web", "repoLanguages": ["JavaScript", "TypeScript", "HTML", "CSS"], "packId": "event-web", "towerTheme": "TypeScript", "focus": "Rajadas e resistência" },
    { "id": "systems", "name": "Semana de Sistemas", "repoLanguages": ["C", "C++", "Rust", "Go"], "packId": "event-systems", "towerTheme": "Rust", "focus": "Abertura forte" },
    { "id": "data", "name": "Semana dos Dados", "repoLanguages": ["Python", "Jupyter Notebook"], "packId": "event-data", "towerTheme": "Python", "focus": "Recuperação" },
    { "id": "platform", "name": "Semana das Plataformas", "repoLanguages": ["Java", "Kotlin", "C#"], "packId": "event-enterprise", "towerTheme": "Java", "focus": "Crescer com o tempo" },
    { "id": "scripts", "name": "Semana dos Scripts", "repoLanguages": ["Ruby", "PHP", "Shell"], "packId": "event-scripting", "towerTheme": "Ruby", "focus": "Viradas" },
    { "id": "mobile", "name": "Semana Mobile", "repoLanguages": ["Swift", "Dart", "Kotlin"], "packId": "event-mobile", "towerTheme": "Swift", "focus": "Esquiva" },
    { "id": "classics", "name": "Semana dos Clássicos", "repoCreatedBefore": "2012-01-01", "packId": "the-fossils", "towerTheme": "C++", "focus": "Projetos que todo mundo já usou" },
    { "id": "brazil", "name": "Semana do Brasil", "repoTag": "brasil", "packId": "brazilian-devs", "towerTheme": "PHP", "focus": "Projetos criados no Brasil" }
  ]
}
```

O validador do arquivo recusa a semana que não tiver:

- pelo menos **7 repositórios** aprovados, um por dia;
- pack existente;
- cartas suficientes para a Torre. Sem elas, a Torre completa com outras linguagens. Isso deve acontecer na semana Mobile, porque há só 11 cartas de Swift.

**Conta de estoque:** 8 semanas pedem 56 repositórios. A curadoria inicial de [MODES.md](../experimental/MODES.md) prevê 60, então cobre uma temporada com folga de 4. Para cada tema ter 1 reserva, são 64.

Nenhum evento premia commit, issue, estrela ou comentário no GitHub.

## PvP e ranking com pouca gente

**Regra: PvP sempre assíncrono, contra um time gravado.** Ninguém precisa estar online.

O Ranked atual já segue essa ideia. Ele procura alguém a até 100 pontos de rating e abre a janela até aceitar qualquer um. O limite é que só encontra quem tem time salvo. Sem ninguém, dá erro. Com 5 pessoas, repete rivais logo. Na temporada atual, ninguém jogou.

### O próximo formato: Ranked por draft (GG-PVP-001)

Todos escolhem do mesmo conjunto de devs. A coleção não dá vantagem. Depois de cada fase, o jogo grava o time.

```mermaid
flowchart TD
  A["Jogador chega à fase N"] --> B{"Há time gravado da fase N, mesmas regras, ainda não enfrentado?"}
  B -- "sim" --> C["Enfrenta o time gravado"]
  B -- "não" --> D["Enfrenta um time gerado para a fase N"]
  C --> E["Grava o time do jogador e o resultado"]
  D --> E
  E --> F["Fica disponível para outras pessoas"]
```

| Ponto | Regra |
|---|---|
| O que se grava | Cópia dos atributos dos 3 devs, ordem, fase, resultado e versão das regras |
| Times gerados | Existem para **todas** as fases desde o primeiro dia. A tela diz que são gerados |
| Validade | Meses, não dias. Uma mudança de regra separa os antigos |
| Justiça | Prefere rival com resultado parecido naquela fase |
| Dev que sai do jogo | Sai também dos times gravados |
| Aviso | "Seu time segurou 3 desafios hoje", só na próxima visita |

**Por que semear todas as fases.** Com 5 jogadores, 3 partidas por semana e 8 fases em média, são 120 times gravados por semana. Quase todos ficam nas primeiras fases, porque pouca gente chega ao fim. É uma conta ilustrativa, não uma medição. Sem times gerados, as fases finais ficariam vazias.

### Ranking que não envergonha ninguém

| Pessoas no período | O que mostrar |
|---|---|
| Até 9 | O próprio histórico e os amigos |
| De 10 a 29 | Faixas fixas, como "venceu na 1ª tentativa". Sem posição |
| 30 ou mais | Posição e percentual |
| 100 ou mais | Percentual por tema e por temporada |

Os cortes são hipóteses. A ideia por trás deles: posição só informa quando há gente suficiente para ela variar.

Times gerados nunca aparecem no ranking como se fossem pessoas.

## Como chamar quem está fora

| Canal | Estado | Quando fazer |
|---|---|---|
| Grade do Repo do Dia | Não existe | Com o modo (GG-PVE-002). É o principal canal, porque quem chama é um amigo |
| Card no README | Existe, muda pouco | Mostrar algo que mude na semana, depois do portão |
| Webhook de comunidade | Não existe | Quando houver uma comunidade. O repositório do dia vira a postagem |
| E-mail semanal | Não existe | Só com consentimento, saída em um clique e política de privacidade publicada (GG-SEC-002) |
| Aviso no navegador | Não existe | Depois do portão, e só para desafio recebido |

O plano de divulgação está em [GROWTH.md](../product/GROWTH.md).

## Ordem de trabalho

1. **Agora:** parar o pagamento a ausentes (GG-ECON-001) e medir pessoas (GG-ANALYTICS-001).
2. **Antes de trazer gente:** consertar o convite (GG-GROWTH-001) e esconder o excesso do primeiro dia (GG-UI-005).
3. **Prova:** protótipo e playtest do Repo do Dia (GG-PVE-001, GG-QA-001).
4. **Se o playtest pedir mais:** versão 1 e soft launch (GG-PVE-002, GG-GROWTH-004).
5. **Só depois do portão:** calendário único, draft e reabertura da Liga.

## O que faria este plano mudar

- No playtest, ninguém pede o próximo desafio. O centro do plano cai, e não só um recurso.
- As pessoas voltam pelos packs e ignoram o repositório. O ciclo diário precisa ser refeito em torno da coleção.
- Alguém organiza um grupo por conta própria. Ligas privadas ganham prioridade antes do mínimo.

## Ver também

[Visão](../GAME_VISION.md) · [Medição e portão](../product/ANALYTICS.md) · [Modos](../experimental/MODES.md) · [Batalha](BATTLE.md) · [Experiência do jogador](PLAYER_EXPERIENCE.md) · [Roadmap](../GIT_GACHA_MASTER_ROADMAP.md)
