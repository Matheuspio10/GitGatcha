# Packs e economia

**Para que serve:** dizer como packs, BITS e fragmentos funcionam hoje, o que está errado e quais regras valem para as próximas tarefas.
**Data:** 23/12/2026. Código auditado: `075c6ea` (main).

## Veredito

1. **O sorteio é honesto e deve ficar como está.** As chances mostradas na loja saem das mesmas constantes do sorteio e batem com a conta exata dos 36 packs.
2. **O jogo paga quem não joga.** Desde 13/10, 98% dos BITS distribuídos foram prêmio automático de Sprint, quase todo para contas paradas. **Corrigido em 24/12/2026 (GG-ECON-001):** o prêmio espera 7 dias e só entra no saldo quando a pessoa resgata.
3. **Alguns textos prometem o que o filtro não faz.** O caso mais visível é o pack inicial, que todo jogador novo abre. Corrigir em **GG-PACK-001**.
4. **O calendário de login pune quem volta todo dia.** Quem entra uma vez por dia consegue cerca de 4,4 resgates por semana, não 7. Corrigir em **GG-ECON-002**.
5. **Repetidas são raras demais para justificar um sistema novo.** Manter a conversão automática em fragmentos. Não criar proteção contra repetidas.
6. **BITS não faltam.** Na simulação, quem abre 5 packs por visita tem 3 Legendary em 4 ou 5 dias. O que falta é motivo para voltar, e isso é papel do Repo do Dia, não da economia.

Nenhuma mudança de chance ou de preço em BITS é urgente. A ordem recomendada é: pagar só quem visita, corrigir textos, perdoar o calendário e, por último, rever ligas e recuperação de stamina.

### Como ler os números

| Marca | Significado |
|---|---|
| **Medido** | Leitura agregada da produção em 23/12/2026 |
| **Exato** | Conta de probabilidade a partir das constantes do código |
| **Simulado** | Sorteio repetido com as regras do código e comportamento de jogador suposto |
| **Hipótese** | Número que ninguém mediu ainda |

## A economia em um desenho

```mermaid
flowchart LR
  subgraph ativas["Fontes que exigem jogar"]
    M["Missões diárias e semanais"]
    B["Batalhas e Torre"]
    L["Calendário de login"]
    C["Conquistas e níveis"]
  end
  subgraph passivas["Fontes que pagam sem visita"]
    S["Sprint diário e semanal"]
    D["Liga Dev com escalação repetida"]
    T["Defesa, elo e fim de temporada do Ranked"]
  end
  M --> W(("BITS"))
  B --> W
  L --> W
  C --> W
  S -->|"hoje: automático"| W
  D -->|"hoje: automático"| W
  T -->|"hoje: automático"| W
  W --> P["Packs"]
  P --> K["Cartas novas"]
  P -->|"15% de chance de 20"| F(("Fragmentos"))
  K -->|"repetida"| F
  W --> FO["Forja"]
  F --> FO
  W --> TR["Treino"]
  F --> TR
  W --> G["Stamina, entrada de liga, presente e troca"]
  FO --> K
```

## 1. Packs: o que anunciam e o que fazem

Todo pack sorteia entre todos os devs que passam no filtro, com a mesma chance dentro de cada raridade. Só entram contas com pelo menos 1 repositório público. Essa regra não muda.

| Pack | BITS | Texto anunciado | Filtro aplicado | Situação |
|---|---:|---|---|---|
| O Covil do JavaScript | 300 | JavaScript, TypeScript | Uma delas entre as 3 linguagens principais | Certo, mas não diz "entre as 3" |
| Anciões do C++ | 320 | C, C++ | Uma delas entre as 3 linguagens principais | Certo, mas não diz "entre as 3" |
| Pythonistas, Rust or Bust, Magos do CSS, Gophers do Go, Relíquias do Ruby | 250 a 350 | "Linguagem **principal**: X" | X entre as 3 principais | **Impreciso** |
| Os Heróis do Open Source (**pack inicial**) | 400 | >50 repos, **>100 seguidores** | Só >50 repos | **Falso**: 2 cartas são sempre Common, com 0 a 49 seguidores |
| Os Mantenedores | 400 | >50 repos | >50 repos | **Igual ao pack acima** em filtro, preço e garantia |
| Os Arquitetos Solo | 380 | >30 repos | >30 repos | Certo |
| Indie Hackers | 380 | >20 repos | >20 repos | Certo |
| Os Gigantes Silenciosos | 450 | >20 repos | >20 repos, garante Epic | Certo |
| OGs do GitHub | 500 | Conta criada < 2010 | Antes de 01/01/2010, garante Epic | Certo |
| Sangue Novo | 280 | Conta criada **> 2022** | Depois de 01/01/2022 | **Ambíguo**: inclui contas criadas em 2022 |
| Os Fósseis | 350 | Criada < 2015, >10 repos | Antes de 01/01/2015, >10 repos | Certo |
| Big Tech | 600 | Membros de 7 empresas e "…" | Membros públicos de 11 organizações, garante Epic | Certo, lista cortada |
| 11 packs regionais | 300 | Região: 3 primeiros termos | Texto de local do perfil, com cidades e siglas | **Alguns termos trazem gente de fora** |
| Pack da semana (6 em rodízio) | 350 | Linguagens da família | Uma delas entre as 3 principais | Certo; o selo "≥1 Rare" não muda nada |
| O Drop Lendário (3 cartas) | 1.200 | Qualquer conta | Qualquer conta, garante Legendary | Certo |
| A Gaveta da Bagunça (10 cartas) | 150 | Qualquer conta | Qualquer conta, só Common | Certo |
| A Caixa Misteriosa | 500 | "Podem ser cinco Commons" | Qualquer conta | **Falso**: 2 cartas são sempre melhores que Common |

Fonte: `src/lib/packDefinitions.ts`, `src/lib/devSampler.ts` e `messages/pt-BR/gamePacks.json`.

**Termos regionais que erram o alvo** (medido no GitHub, faixa Rare):

| Pack | Termo | Devs que só entram por causa dele |
|---|---|---:|
| Devs Canadenses | `CA`, que também é Califórnia | 56% |
| Devs Indianos | `IN` | 12% |
| Devs Alemães | `DE`, que também casa com "Rio **de** Janeiro" | 10% |
| Devs Britânicos | `Cambridge`, que também fica nos EUA | 6% |

As siglas dos outros packs regionais ainda não foram medidas.

## 2. Chances

### Por posição no pack (exato)

| Carta | Common | Uncommon | Rare | Epic | Legendary |
|---|---:|---:|---:|---:|---:|
| 1 e 2 | 100% | | | | |
| 3 | 70% | 30% | | | |
| 4 | | 60% | 40% | | |
| 5 | | | 55% | 30% | 15% |
| **Média por carta** | **54%** | **18%** | **19%** | **6%** | **3%** |

A última carta é sempre Rare ou melhor. Por isso o selo "≥1 Rare", presente em 3 packs fixos e nos 6 da semana, não muda nada.

### Por tipo de pack (exato)

| Tipo | Chance de Epic ou melhor | Chance de Legendary | Epic ou melhor por pack | BITS por carta Epic ou melhor |
|---|---:|---:|---:|---:|
| 5 cartas, 250 BITS | 45% | 15% | 0,45 | 556 |
| 5 cartas, 300 BITS | 45% | 15% | 0,45 | 667 |
| Caixa Misteriosa, 500 BITS | 45% | 15% | 0,45 | 1.111 |
| Gigantes Silenciosos, 450 BITS | 100% | 15% | 1,00 | **450** |
| Drop Lendário, 1.200 BITS | 100% | 100% | 1,00 | 1.200 |

A Caixa Misteriosa custa o dobro do pack Magos do CSS com as mesmas chances por raridade. A tela de compra mostra as chances reais, então o jogador consegue comparar.

**Bônus de estrelas.** Um dev com muitas estrelas sobe uma raridade ao ser revelado. O texto da loja avisa. Na estimativa com perfis sintéticos, a chance de Legendary do pack padrão passa de 15% para cerca de 16%. O desvio favorece o jogador.

## 3. Garantia de Legendary (pity)

Depois de 29 packs sem Legendary, o 30º traz um. A Gaveta da Bagunça não conta.

| Packs até o próximo Legendary (exato, sem bônus de estrelas) | Valor |
|---|---:|
| Mediana | 5 |
| Média | 6,6 |
| P90 | 15 |
| P95 | 19 |
| P99 | 29 |

A garantia dispara em **0,9%** dos ciclos. Ela protege contra azar extremo e não acelera ninguém. **Decisão: manter em 30.** Baixar para 15 faria a garantia disparar em 10% dos ciclos e aumentaria a oferta de Legendary, que já é alta.

Dois ajustes de tela e regra:

- A confirmação no inventário mostra 15% mesmo quando a garantia está pendente. Deve mostrar 100% (**GG-PACK-001**).
- O Drop Lendário já garante um Legendary e, mesmo assim, zera a contagem. Recomendação: packs com Legendary garantido não mexem no contador. Cabe no mesmo PR.

### Custo de um Legendary (exato, com a garantia)

| Caminho | BITS por Legendary | O que mais vem |
|---|---:|---|
| Drop Lendário | 1.200 | 2 cartas fracas |
| Pack de 250 | 1.654 | Cerca de 32 outras cartas |
| Pack de 300 | 1.985 | Cerca de 32 outras cartas |
| Pack de 400 | 2.646 | Cerca de 32 outras cartas |
| Pack de 500 | 3.308 | Cerca de 32 outras cartas |
| Pack de 600 | 3.969 | Cerca de 32 outras cartas |
| Forja, dev escolhido | 8.000 e 500 fragmentos | Só a carta pedida |

## 4. Repetidas: por que não precisa de proteção

- **Medido:** 909 cartas em coleções e **1** repetida contada.
- **Hipótese de universo:** o conjunto aberto tem cerca de 3.800 devs na faixa Legendary e milhões na Common. São ordens de grandeza, não contagens.

| Packs abertos | Chance de pelo menos uma Legendary repetida | Se o conjunto fosse 10 vezes menor |
|---:|---:|---:|
| 10 | 0,03% | 0,3% |
| 50 | 0,7% | 7% |
| 100 | 2,9% | 26% |
| 300 | 23% | 93% |

A mediana real é de 40 cartas por jogador, ou cerca de 8 packs. Nesse volume, repetida quase não existe. A exceção são packs de nicho, como CSS e Big Tech, com poucos Legendary. Já existe uma pausa de 6 horas que evita repetir o mesmo dev no mesmo pack.

Proteção contra repetidas também quebraria a regra central do projeto: todo dev que passa no filtro tem a mesma chance de sair. **Qualquer compensação fica fora do sorteio.**

## 5. As coleções não parecem com os packs de hoje

| Raridade | Em coleções (medido) | Tabela de cartas (medido) | Packs de hoje, por carta (exato) |
|---|---:|---:|---:|
| Common | 20% (181) | 23% | 54% |
| Uncommon | 16% (145) | 17% | 18% |
| Rare | 5% (45) | 5% | 19% |
| Epic | 25% (223) | 24% | 6% |
| Legendary | **35% (315)** | **30%** | **3%** |

Legendary é a raridade mais comum nas coleções atuais. É herança das regras de março. O que fazer com isso:

- **Não retirar nem rebaixar cartas.** Ninguém perde o que já tem.
- **Não calibrar nada pela tabela atual.** O rival do computador sai dela, e por isso é forte demais para quem começa. O sorteio do rival deve ser relativo à força do time (**GG-BATTLE-001**, ver [Batalha](BATTLE.md)).
- **Registrar a origem.** Quando houver edições, as cartas de março podem ter um selo de época (**GG-CARD-004**, ver [Cartas e GitHub](CARDS_AND_GITHUB.md)).

## 6. De onde vêm e para onde vão os BITS

### Fontes

| Fonte | Valor | Limite | Exige visita? |
|---|---:|---|---|
| Boas-vindas e primeiros passos | 1.000 e 400 | Uma vez | Sim |
| GitHub conectado | 300 | Uma vez | Sim |
| Compartilhar | 100 | Uma vez | Sim |
| Indicação | 200 para cada lado | 10 por jogador | Sim |
| Calendário de login | 1.330 por ciclo e 1 Caixa Misteriosa | 7 dias | Sim |
| 3 missões diárias | Média de 659 | Por dia | Sim |
| 2 missões semanais | Média de 1.917 | Por semana | Sim |
| Missão de time | 150 a 200 | Por dia | Sim, e não depende de vencer |
| Batalhas | 50 a 120 por vitória; 900 na liga Legendary; até o dobro contra time de raridade maior | Stamina | Sim |
| Torre | 1.600 | Por semana | Sim |
| Conquistas | 10.350 no total | Uma vez | Sim |
| Níveis | 1 pack por nível e BITS a cada 10 | Sem teto | Sim |
| **Sprint diário** | 200, 120, 80 e 30 até o 10º | Por dia | Só no resgate, em até 7 dias |
| **Sprint semanal** | 1.000, 600, 400 e 150 até o 10º | Por semana | Só no resgate, em até 7 dias |
| **Liga Dev** | 50 e a tabela do Sprint semanal | Por semana | Só no resgate, em até 7 dias. A escalação se repete por até 2 rodadas sem visita |
| **Defesa no Ranked** | 20 por defesa | Sem limite | Só no resgate, em até 7 dias |
| **Fim de temporada** | 100 a 1.200 | Por mês | Só no resgate, em até 7 dias |
| **Promoção de elo** | 100 a 800 | Uma vez por elo em cada temporada | Sim. A que vem de uma defesa espera o resgate |

### Gastos

| Gasto | BITS | Fragmentos |
|---|---:|---:|
| Packs | 150 a 1.200 | |
| Forja C, U, R, E, L | 200, 500, 1.200, 3.000, 8.000 | 30, 60, 120, 250, 500 |
| Dev da Semana na Forja | Metade | Metade |
| Treino completo C, U, R, E, L | 1.800, 1.000, 2.000, 2.400, 4.800 | 180, 100, 200, 240, 480 |
| Recuperar stamina | 100 por carta | |
| Entrada na liga Legendary | 500 | |
| Presente ou troca C, U, R, E, L | 25, 60, 150, 400, 1.000 | |

**Fragmentos** vêm de duas fontes: 15% dos packs trazem 20, o que dá **3 por pack em média**, e cada repetida vale 5, 10, 20, 40 ou 80. Como quase não há repetidas, na prática só o pack conta.

## 7. O que a produção mostra

**Medido, de 13/10 a 23/12/2026:**

| Movimento | Pagamentos | BITS |
|---|---:|---:|
| Prêmio automático de Sprint | 654 | **68.050** |
| Tudo que veio de ação voluntária | menos de 10 | menos de 3% disso |

- O prêmio automático vale **9 vezes** o saldo de abertura de todas as contas somadas (7.380).
- Ele também enganou a métrica. O histórico do projeto falava em 11 a 13 jogadores ativos por semana. Eram contas paradas.
- O saldo mediano é de 1.285 BITS, o bastante para 4 packs. **Falta de BITS não explica a ausência das pessoas.**
- A Liga Dev não pagou nada, porque ninguém escalou time em rodada fechada.
- O primeiro lugar em todos os Sprints receberia 2.400 BITS por semana sem abrir o jogo. É cerca de 60% da renda simulada de um casual ativo (581 por dia, seção 8).

Mais sobre atividade real em [Situação do projeto](../PROJECT_STATUS.md) e [Métricas](../product/ANALYTICS.md).

## 8. Simulação por tipo de jogador

**Tudo nesta seção é simulado.** São 24 jogadores por tipo durante 365 dias. O modelo supõe que a pessoa gasta tudo em packs, faz as missões que saem naturalmente, luta na liga que mais paga e respeita um limite de packs por visita. Sprints, Liga Dev, Ranked, Forja e treino ficam de fora.

| Tipo | Rotina suposta | Packs no dia 1 | Packs até o dia 30 | BITS por dia (dias 30 a 90) | BITS parados no dia 90 |
|---|---|---:|---:|---:|---:|
| Novo | 1 visita por dia, some após 3 dias | 6 | 18 | | 4.379 |
| Casual | 3 visitas por semana | 5 | 65 | 581 | 16.092 |
| Diário | 1 visita por dia | 5 | 150 | 1.417 | 43.858 |
| Competitivo | 2 visitas por dia, 20 batalhas | 16 | 477 | 3.034 | 156 |
| Colecionador | 1 visita por dia, compra para completar coleções | 8 | 178 | 1.023 | 151 |
| Retornando | 3 visitas por semana, volta com 100 BITS | 4 | 64 | 581 | 14.577 |
| Veterano | 1 visita por dia, já tem 80 packs | 8 | 240 | 1.615 | 223 |

### Tempo até os marcos: dia mediano e P90

| Tipo | 1º Legendary | 3 Legendary | 1 coleção de linguagem | 5 coleções | As 18 coleções | Nível 10 | Nível 50 |
|---|---|---|---|---|---|---|---|
| Novo | 1 / 2 | 3 (71% chegam) | 3 (58% chegam) | não chega | não chega | 8% chegam | não chega |
| Casual | 1 / 5 | 5 / 10 | 8 / 15 | 33 / 40 | 8% em um ano | 8 / 8 | 96 / 99 |
| Diário | 1 / 3 | 4 / 6 | 4 / 6 | 14 / 20 | 312 (67% em um ano) | 3 / 4 | 32 / 33 |
| Competitivo | 1 / 2 | 2 / 2 | 2 / 2 | 5 / 7 | 131 / 226 | 2 / 2 | 11 / 11 |
| Colecionador | 1 / 2 | 2 / 4 | 3 / 5 | 9 / 10 | 163 / 201 | 3 / 4 | 43 / 46 |

**O que decidir com isso:**

- A progressão de força acaba na primeira semana de quem abre 5 packs por visita. Mais packs não criam objetivo.
- Quem limita os packs por visita acumula BITS. O tempo de abrir limita mais que o dinheiro (**GG-PACK-002**).
- As missões são mais de metade da renda de quem joga pouco. Mexer nelas pesa mais que mexer em batalhas.
- **A realidade está bem antes desses marcos.** A mediana de 40 cartas cabe em menos de duas visitas do modelo. A inferência é que muita gente saiu na primeira ou segunda visita. Por isso, nenhum ajuste fino de renda entra antes do portão de **GG-GROWTH-004**.

## 9. Calendário de login

Hoje o resgate exige 24 horas corridas e a sequência zera depois de 48 horas. Quem chega 10 minutos mais cedo não resgata. Se voltar no dia seguinte um pouco mais tarde, volta ao dia 1.

**Simulado** (70 mil dias, visita às 20 h com variação de 1 hora):

| Perfil | Regra | Resgates por semana | BITS por dia | Sequências perdidas por mês |
|---|---|---:|---:|---:|
| Uma visita por dia | Hoje: 24 h e 48 h | 4,4 | 105 | 3,1 |
| Uma visita por dia | **Alvo: 16 h e 60 h, com pausa** | **7,0** | **190** | **0** |
| 3 visitas por semana | Hoje | 3,0 | 46 | 8,6 |
| 3 visitas por semana | **Alvo** | 3,0 | **81** | **0** |

Com variação de 3 horas, o alvo dá 6,8 resgates por semana para quem visita todo dia.

**Não usar dia UTC.** Ele vira às 21 h de Brasília, no meio do horário de quem joga à noite, e perderia mais sequências que hoje.

**Efeito na inflação:** quase nulo se sair junto com o fim das missões de atividade no GitHub. Na simulação, a renda do jogador diário vai de 1.417 para 1.424 BITS por dia. **Atenção:** essa conta supunha a missão removida. Em 23/12/2026 ela foi trocada por uma missão de time de 150 a 200 BITS, agora para todos. Rodar a simulação de novo antes de mudar o calendário (GG-ECON-002).

## 10. Repetidas, Forja e treino: a decisão

Seis modelos foram comparados.

| Modelo | Como funciona | A favor | Contra | Decisão |
|---|---|---|---|---|
| 1. **Fragmentos automáticos** | A repetida vira fragmento da linguagem | Já existe, não pede ação, alimenta Forja e treino | Quase não há repetidas | **Manter** |
| 2. Proteção no sorteio | O pack evita quem a pessoa já tem | Sensação de novidade | Quebra a chance igual para todos; resolve um problema que não existe | Recusado |
| 3. Juntar cópias para evoluir | N cópias sobem o nível da carta | Fácil de entender | Com 1 repetida em 909 cartas, ninguém evolui; empurra para abrir packs em massa | Recusado |
| 4. Desmontar à mão | A pessoa destrói cartas e recebe pó | Controle total | Descartar pessoas reais destoa do jogo; mais uma tela e mais uma moeda | Recusado |
| 5. Repetida vira BITS | Venda automática | Simples | Mais BITS onde já sobra; tira o sentido da Forja | Recusado |
| 6. Repetida vira edição | A nova cópia guarda outro retrato da pessoa | Dá história e valor à segunda cópia | Depende de retratos e muda a regra de uma carta por dev | **Depois**, em GG-CARD-004 |

**Forja: manter, sem prometer o que ela não entrega.** No volume atual, cerca de 9 packs rendem 27 fragmentos. A invocação mais barata custa 30.

| Alvo na Forja | Fragmentos | Packs necessários, na melhor hipótese |
|---|---:|---:|
| Common | 30 | 13 |
| Rare | 120 | 40 |
| Epic | 250 | 87 |
| Legendary | 500 | 167 |

"Melhor hipótese" quer dizer que todos os fragmentos saem na linguagem do alvo. O gargalo é fragmento, não BITS.

- **Agora:** mostrar a Forja só depois do primeiro fragmento (**GG-UI-005**) e corrigir a raridade usada no preço, na revelação e na carta entregue (**GG-PACK-001**).
- **Depois do portão:** dar um caminho previsível para fechar um álbum sem sorte (**GG-COLLECTION-001**). Hipótese de partida: trocar os 15% de chance de 20 por **5 fragmentos fixos** em cada pack. A primeira Forja de uma Common cairia de 13 para 6 packs, e a de uma Legendary, de 167 para 100.

**Treino: manter como está.** Ele dá uso às Common, que sobem até o nível 8, e gasta BITS e fragmentos. Há dois cuidados:

- O treino completo de uma Legendary custa 480 fragmentos, quase o mesmo que forjar outra. Está certo como gasto de longo prazo.
- O treino sozinho já dá 69% de vitória contra cartas iguais sem treino, em simulação. A meta de no máximo 60% no Ranked (**GG-BATTLE-007**) só fecha se o treino também for limitado lá, não só a lealdade.

## 11. Regras-alvo

### Princípios que valem para qualquer mudança

1. BITS entram no saldo por ação da pessoa, nunca por ausência.
2. Nenhum ciclo de gasto e ganho dá lucro sem limite.
3. Todo dev que passa no filtro tem a mesma chance. Compensação fica fora do sorteio.
4. O texto sai da regra. Ninguém escreve filtro ou chance à mão.
5. Atividade no GitHub não paga recompensa. Um teste em `missionUtils.test.ts` confere todas as missões.
6. Packs, BITS, garantia e sorte nunca são vendidos por dinheiro (ver [Monetização](../product/MONETIZATION.md)).
7. Mudança de regra não tira nada de quem já tem.

### GG-ECON-001: pagar só quem visita

**Feita em 24/12/2026** (D-03 aprovada). Código em `src/lib/storedPrizeService.ts`, tabela `StoredPrize`, resgate no topo da Loja.

| Regra | Valor-alvo |
|---|---|
| O que muda | Sprint diário, Sprint semanal, Liga Dev e fim de temporada |
| No fechamento | Calcula a posição uma vez e guarda o prêmio. Não mexe no saldo |
| No resgate | A pessoa abre o jogo e resgata tudo em um toque. Paga uma vez, em uma transação |
| Validade | Pelo menos 7 dias após o fechamento, sempre até o fim do dia mostrado na tela. Prêmio vencido some e não é redistribuído |
| Máximo guardado de Sprints | 2.400 BITS para o 1º em tudo; 360 para o 4º ao 10º |
| Liga Dev | A escalação se repete por no máximo 2 rodadas sem visita |
| Mensagem | "Você tem 2 prêmios guardados", com a data em que vencem |
| Continua imediato | Promoção de elo que vem de batalha da própria pessoa |

Cuidados na entrega:

- Resultados anteriores à mudança contam como já pagos. Sem isso, todos receberiam de novo.
- Os 68.050 BITS já pagos ficam com as contas.
- A defesa no Ranked e a promoção de elo que vem dela vão para o mesmo prêmio guardado.
- **Continuam imediatos**, porque nascem de algo que a pessoa fez: o desafio que ela mandou a um amigo e foi respondido em até 24 horas, e o convite aceito por quem conectou o GitHub.
- O prêmio vencido some da tela na hora e do banco depois de 30 dias.
- Se a D-05 tirar os Sprints do menu até haver população, quem não vê o Sprint não concorre a ele.

### GG-ECON-002: calendário que perdoa

| Regra | Valor-alvo |
|---|---|
| Espera entre resgates | 16 h |
| Janela para avançar um dia | 60 h desde o último resgate |
| Depois de 60 h | A sequência pausa: o resgate paga de novo o mesmo dia e segue dali |
| Depois do dia 7 | Sempre volta ao dia 1, com ou sem atraso |
| Prêmios | Sem mudança |

A última regra impede que alguém repita a Caixa Misteriosa do dia 7. O máximo teórico é de 10,5 resgates por semana, para quem entra a cada 16 h em ponto. O excesso é pequeno e aceitável.

**Pronto quando:** uma visita por dia, com variação de 1 hora, resgata 7 vezes por semana.

### GG-ECON-003: ligas com propósito e recuperação com limite

Hoje a Diversity (Diversidade) paga mais que o dobro da Open (Aberta), com chance de vitória parecida. Ela é a melhor escolha para times Rare ou melhores. Para times Common e Uncommon, a melhor é a Common. A liga Legendary dá prejuízo a quem acabou de juntar 3 Legendary e lucro a quem escolhe entre muitas.

| Regra | Valor-alvo (hipótese, a simular antes) |
|---|---|
| Ligas | 3: **Common** para coleções pequenas, **Open** para qualquer time, **Ranked** para quem quer elo |
| Prêmio | Igual nas três: 80 por vitória e 10 por derrota. A liga muda o desafio, não o salário |
| Prêmio extra do Ranked | Só pela temporada |
| Diversity, Balanced e Legendary | Saem da lista. O time misto vira opção de sinergia (GG-SYNERGY-001) |
| Taxa de entrada | Nenhuma |
| Recuperar stamina | Até 3 cartas por dia, 100 BITS cada |
| Carta com stamina cheia | O servidor recusa e não cobra |

As regras de combate de cada liga pertencem a [Batalha](BATTLE.md).

**O limite de recuperação deve sair antes ou junto de GG-BATTLE-002.** Aquela tarefa aumenta de 1 para pelo menos 3 as batalhas com força cheia por recarga. Isso melhora o jogo, mas também aumenta o retorno de cada recarga paga.

**Pronto quando:** nenhum ciclo tem lucro sem limite e cada liga é a melhor opção para algum tipo de time. Outros limites de uso ficam no documento privado local e entram por **GG-SEC-003**.

### GG-PACK-001: packs e Forja que cumprem o que anunciam

| Problema | Regra-alvo |
|---|---|
| Texto do filtro escrito à mão | Gerar o texto a partir do `pool`, nos dois idiomas |
| "Linguagem principal" | "Entre as 3 linguagens mais usadas: Rust" |
| ">100 seguidores" no pack inicial | Sai do texto. O filtro não muda |
| Dois packs iguais | Tirar Os Mantenedores da loja e das recompensas de nível. Quem já tem o pack continua podendo abrir |
| Selo "≥1 Rare" | Sai de 3 packs fixos e dos 6 da semana. As chances não mudam |
| Siglas `CA`, `IN`, `DE` e `Cambridge` | Saem do filtro. Medir as outras siglas antes de decidir |
| Reserva antiga desses 4 packs | Apagar na troca, porque foi sorteada com o filtro errado |
| "Podem ser cinco Commons" | Trocar a frase |
| Garantia pendente no inventário | Mostrar 100% |
| Forja | Preço, revelação e carta entregue com a mesma raridade gravada |

**Teste que segura tudo:** comparar o texto gerado com o filtro aplicado em todos os packs. Falhar também quando dois packs tiverem o mesmo filtro e o mesmo preço.

Quando o GitHub não responde, um pack temático pode entregar carta fora do tema. Isso pertence a **GG-INFRA-002**.

### GG-PACK-002: abrir vários de uma vez

| Regra | Valor-alvo |
|---|---|
| Quantidade | Até 5 packs por vez |
| Toques | Até 6 para abrir 5 packs. Hoje cada pack pede de 5 a 7 |
| Minigame | Opcional, desligado depois da primeira vez |
| Preço | Sem desconto por quantidade, para não empurrar compra em lote |
| Garantia | Conta pack a pack, na ordem. O contador aparece depois de cada um |
| Falha | Cada pack é uma operação própria. O que falhar volta ao inventário e os outros ficam |
| Revelação | Tudo em grade, com pausa só para Epic, Legendary, Shiny e lista de desejos |

Abrir 5 packs pede 25 cartas de uma vez. A reserva atual guarda no máximo 8 Common e 4 das outras raridades por pack. No dia da medição, só havia Common. **Esta tarefa precisa da reserva maior de GG-INFRA-002 antes.**

## 12. Como um pack abre

```mermaid
flowchart TD
  A["Jogador confirma a abertura"] --> B["Pack sai do inventário"]
  B --> C["Sorteia a raridade de cada posição"]
  C --> D{"Pack garante uma raridade?"}
  D -->|"sim e não saiu"| E["Sobe a carta mais baixa"]
  D -->|"não, ou já saiu"| F{"29 packs sem Legendary?"}
  E --> F
  F -->|"sim"| G["Última carta vira Legendary"]
  F -->|"não"| H["Escolhe um dev para cada raridade"]
  G --> H
  H --> I{"Há sorteio pronto na reserva?"}
  I -->|"sim"| L["Entrega as cartas"]
  I -->|"não"| J{"GitHub responde?"}
  J -->|"sim, sorteio uniforme"| L
  J -->|"não"| K["Usa carta já existente no jogo"]
  K --> L
  L --> M{"Alguma carta foi entregue?"}
  M -->|"não"| N["Pack volta ao inventário e a garantia continua"]
  M -->|"sim"| O["Atualiza garantia, fragmentos, XP e missões"]
  O --> P["Repõe a reserva em segundo plano"]
```

O caminho "carta já existente" é o último recurso. Ele respeita raridade e linguagem, mas ignora região, época, repositórios e organização.

## 13. Parâmetros e onde ficam

| Parâmetro | Valor hoje | Arquivo | Alvo |
|---|---|---|---|
| Faixas de seguidores | 0, 50, 200, 1.000, 5.000 | `src/lib/rarity.ts` | Manter |
| Chances por posição | Seção 2 | `src/lib/rarity.ts` | Manter |
| Estrelas para subir de raridade | 1 mil, 3 mil, 10 mil, 30 mil | `src/lib/rarity.ts` | Manter |
| Garantia de Legendary | 30 packs | `src/lib/pity.ts` | Manter |
| Preço, filtro e garantia dos packs | Seção 1 | `src/lib/packDefinitions.ts` | GG-PACK-001 |
| Pack da semana | 350 BITS, "≥1 Rare" | `src/lib/weeklyEvents.ts` | Tirar o selo |
| Fragmentos por pack e por repetida | 15% de 20; 5 a 80 | `src/lib/fragments.ts` | Rever após o portão |
| Chance de Shiny | 5% | `src/lib/fragments.ts` | Manter |
| Custo da Forja | 200 a 8.000 BITS | `src/lib/forgeService.ts` | Manter |
| Treino | +2% por nível | `src/lib/training.ts` | Limitar no Ranked |
| Espera e janela do login | 24 h e 48 h | `src/lib/loginCalendar.ts` | 16 h e 60 h |
| Missões | 3 por dia, 2 por semana e 1 de time por dia | `src/lib/missionUtils.ts` | — |
| Prêmios de Sprint | Seção 6 | `src/lib/sprints.ts` | Mesmo valor, com resgate |
| Prêmios das ligas | Seção 6 | `src/lib/battleConfig.ts` | GG-ECON-003 |
| Recuperar stamina | 100 BITS, sem limite por dia | `src/app/api/collection/recover/route.ts` | Até 3 por dia |
| Torre | 40 a 600 por andar | `src/lib/tower.ts` | Manter |
| Temporada | 100 a 1.200 | `src/lib/seasons.ts` | Mesmo valor, com resgate |
| Boas-vindas | 1.000 e 400 | `src/lib/onboarding.ts` | Manter |
| Reserva por pack | 8 Common, 4 das outras | `src/lib/boosterReserve.ts` | GG-INFRA-002 |

Hoje todo ajuste exige publicar uma versão nova. Trocar por configuração em banco é **GG-ADMIN-003** e só vale a pena com população.

## 14. O que ainda não sabemos

- Tamanho real de cada faixa de raridade no GitHub.
- Quantos devs sobem de raridade por estrelas.
- Quantas cartas de um pack de linguagem têm outra linguagem como principal.
- Quantos jogadores reais perderam a sequência do calendário por causa do relógio.
- Como a renda real se compara à simulação. Isso só sai com gente jogando e com **GG-ANALYTICS-001**.

## Documentos ligados

[Batalha](BATTLE.md) · [Cartas e GitHub](CARDS_AND_GITHUB.md) · [Experiência](PLAYER_EXPERIENCE.md) · [Retenção e social](RETENTION_AND_SOCIAL.md) · [Monetização](../product/MONETIZATION.md) · [Roadmap](../GIT_GACHA_MASTER_ROADMAP.md) · [Índice](../README.md)
