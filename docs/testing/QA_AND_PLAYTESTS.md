# Testes e playtests

> O que os testes já garantem, o que falta e um playtest pronto para rodar. 23/12/2026.

## O que importa primeiro

1. **As regras estão bem testadas. As telas não estão.** São 283 testes de regras puras e nenhum de tela, rota ou banco no CI. As quebras que um jogador novo encontra no celular passaram por todos eles.
2. **Ninguém de fora foi observado jogando.** O [playtest da GG-QA-001](#playtest-gg-qa-001) decide se o Repo do Dia continua.
3. **O melhor teste de integridade do projeto só roda à mão.** É o `scripts/concurrency-test.ts`. Ele precisa entrar no CI (GG-QA-002).

## Mapa dos testes hoje

| Camada | O que existe | Roda no CI? | Buraco |
|---|---|---|---|
| Tipos e lint | `tsc --noEmit` e ESLint, os dois limpos | Sim | Nenhum relevante |
| Regras puras | 48 arquivos, 283 testes, todos passando em 23/12 | Sim | Nenhum toca banco, rota ou tela |
| Sorteio | `devSampler.test.ts`, com GitHub falso e qui-quadrado | Sim | O reaproveitamento de cartas sem cota não é testado |
| Equilíbrio | `balanceSim.test.ts`, 11 testes com o motor real | Sim | Mede times sintéticos, não coleções de jogadores |
| Concorrência | 11 cenários com rotas reais e banco de desenvolvimento | **Não** | Precisa de servidor e banco ligados |
| Histórico de BITS | `scripts/check-bits-ledger.ts`, só leitura | **Não** | Depende de alguém lembrar |
| Telas | Nada | Não | Sem Playwright e sem `data-testid` no código |
| Pessoas | Nada | Não se aplica | Zero sessões observadas |

**Tempo.** Numa máquina ocupada, os testes sem o simulador levaram cerca de 15 min, e 14 min foram só do sorteador. O simulador levou 2 min. São tempos de referência, não do CI. O limite do CI é de 20 min para tudo, então a lentidão é um risco real.

## Estratégia por camada

| Camada | Para quê | Quando roda | Tarefa |
|---|---|---|---|
| **1. Regras puras** | Fórmulas, prêmios, sorteio, prazos | Toda PR. Parte rápida em até 60 s | GG-QA-002 |
| **2. Simulação** | Equilíbrio e desafios do dia | Toda PR que toca em batalha, atributos ou Repo do Dia | GG-PVE-001 |
| **3. Banco e rotas** | Pagar uma vez, não duplicar, não perder carta | Toda PR, com Postgres descartável | GG-QA-002 |
| **4. Telas** | O caminho do jogador novo em 375 e 1280 px | Toda PR, 5 fluxos | GG-QA-002 |
| **5. Pessoas** | Saber se é claro e se dá vontade de voltar | Antes de construir a versão 1 do Repo do Dia | GG-QA-001 |

**Os 5 fluxos de tela:** pack de visitante; conta nova até o pack inicial; abrir pack; montar time e lutar; responder um desafio. Quando o Repo do Dia existir, ele entra na lista.

**Ordem:** separar testes rápidos e lentos, colocar a concorrência no CI e só então automatizar telas.

## Regras que não podem quebrar

"Existe" quer dizer que há um teste automático no CI. "Manual" quer dizer que há um script, mas alguém precisa rodar.

### Sorteio e packs

| Regra | Guarda | Estado |
|---|---|---|
| Todo dev que atende ao filtro tem a mesma chance | `src/lib/devSampler.test.ts` | Existe |
| Conta sem repositório público nunca sai | `src/lib/devSampler.test.ts` | Existe |
| Sem cota do GitHub, o pack temático não entrega carta fora do tema sem avisar | Teste de `drawFromExistingCards` | **Falta** (GG-INFRA-002) |
| Legendary garantida no prazo máximo, mesmo com packs em paralelo | `src/lib/pity.test.ts` | Existe |
| A conta das chances está certa | `src/lib/packOdds.test.ts` | Existe |
| A chance na tela inclui a garantia pendente | Teste de tela ou de propriedade | **Falta** (GG-PACK-001) |
| A prévia da própria carta não cria linha em `Card` | Teste de rota com banco | **Falta** (GG-GROWTH-002) |

### BITS e posse

| Regra | Guarda | Estado |
|---|---|---|
| Só o `bitsLedger` muda saldo | `src/lib/bitsLedger.test.ts`, que varre o código-fonte | Existe |
| A soma do histórico é igual ao saldo | `scripts/check-bits-ledger.ts` e `concurrency-test.ts` | Manual |
| Compra, diário, desafio, presente, troca e fechamento da Liga acontecem uma vez só | `scripts/concurrency-test.ts` | Manual |
| Pack aberto uma vez, e devolvido se o sorteio falhar | `scripts/concurrency-test.ts` | Manual |
| Uma carta tem um dono só depois de presente ou troca | `scripts/concurrency-test.ts` | Manual |
| Uma cópia por dev e por jogador | `@@unique([userId, cardId])` em `prisma/schema.prisma` | Garantido pelo banco |
| Conta sem visita não recebe BITS | `storedPrizes.test.ts`, que varre os fechamentos, e `scripts/concurrency-test.ts` | Existe |
| Prêmio guardado é pago uma vez só e vence em 7 dias | `scripts/concurrency-test.ts` | Manual |

### Batalha

| Regra | Guarda | Estado |
|---|---|---|
| Empate exato vai para o defensor | `src/lib/battleResolver.test.ts` | Existe |
| A mesma semente dá a mesma batalha | `src/lib/balanceSim.test.ts` | Existe |
| Raridade acima é favorita, mas zebras acontecem | `src/lib/balanceSim.test.ts` | Existe |
| Nenhum tipo é obrigatório nem inútil | `src/lib/balanceSim.test.ts` | Existe |
| Nenhuma passiva ou sinergia tem efeito zero | Simulação com e sem o efeito | **Falta** (GG-BATTLE-006) |
| Time inicial vence de 60 a 70% nas 3 primeiras batalhas | Simulação com o melhor trio do pack inicial | **Falta** (GG-BATTLE-001) |
| Rating só muda entre jogadores e nunca fica negativo | `src/lib/ratings.test.ts` | Existe |
| O time e a ordem continuam iguais depois da luta | Teste de tela | **Falta** (GG-UI-003) |
| Nada na tela revela o vencedor antes do fim | Teste de tela | **Falta** (GG-UI-006) |
| Todo log é reproduzível no replay e tem texto em português | `battleReplay.test.ts` e `battleLog.test.ts` | Existe |

### Repo do Dia

| Regra | Guarda | Estado |
|---|---|---|
| A mesma escalação dá o mesmo resultado para todos no dia | `src/lib/dailyRepo.test.ts` | Existe |
| Em todo desafio publicado a ideia do dia é verdade e os times óbvios perdem, menos no primeiro | `src/lib/dailyRepo.test.ts` | Existe |
| A grade compartilhada não revela a escalação | `src/lib/dailyRepo.test.ts` | Existe |
| O número da tela bate com a próxima luta, em todos os times | `src/lib/dailyRepo.test.ts` | Existe |
| A frase do resultado é verdadeira em todos os times | `src/lib/dailyRepo.test.ts` | Existe |
| O arquivo público de desafios não tem nome, login ou foto de dev | `src/lib/dailyRepo.test.ts` | Existe |
| Mudou o motor, o estoque é gerado de novo | Teste da versão do motor | **Falta** (GG-PVE-002) |

### Pessoas e dados

| Regra | Guarda | Estado |
|---|---|---|
| A carta anonimizada e as batalhas não guardam nada do dev removido | `src/lib/devRemoval.test.ts` | Existe só a parte pura |
| Dev removido não volta por nenhum caminho com banco | Teste com banco | **Falta** (GG-INFRA-002 e GG-CARD-002) |
| Login reaproveitado não altera a carta de outra pessoa | Teste com banco | **Falta** (GG-CARD-001) |
| Pagamento automático não conta como atividade | Teste do painel semanal | **Falta** (GG-ANALYTICS-001) |
| Inglês e português têm as mesmas chaves | `src/i18n/messages.test.ts` | Existe |
| Nenhuma coluna JSON cresce sem teto | Hoje só notificações têm teste | **Falta** (GG-CORE-002) |

Itens de integridade sensíveis ficam no documento privado local e entram pela GG-SEC-003.

## Simuladores

| O que há | Comando ou arquivo | Responde |
|---|---|---|
| Relatório de equilíbrio | `node --import tsx scripts/balance-sim.ts [semente] [fame\|impact]` | Vitória por raridade, por tipo, duração e treino |
| Trava de equilíbrio | `src/lib/balanceSim.test.ts` | Se uma mudança passou dos limites aceitos |
| Sorteio simulado | `src/lib/devSampler.test.ts` | Se a chance continua igual para todos |
| Atributos de devs conhecidos | `scripts/stat-examples.ts` | Se a fórmula produz cartas plausíveis |

**Cuidado:** `LIVE_RARITY_MIX`, em `src/lib/balanceSim.ts`, é uma cópia fixa da mistura de raridades, com 57% de Epic e Legendary. Em 23/12 a tabela real tinha 54%. A diferença é pequena, mas a mistura muda quando entram jogadores.

**O que acrescentar, nesta ordem:**

1. **Gerador e filtro do Repo do Dia** (GG-PVE-001). **Feito:** `node --import tsx scripts/daily-repo.ts` testa todos os times de cada desafio, conta quantos vencem e confere a ideia do dia, os times óbvios e os números da tela.
2. **Curva do jogador novo** (GG-BATTLE-001). Hoje, o melhor trio do pack inicial vence de 36 a 38%. Com as cartas de visitante, 57%. São simulações.
3. **Efeito de cada passiva e sinergia** (GG-BATTLE-006). Mesmo time com e sem o efeito.
4. **Estratégias comparadas** (GG-SYNERGY-001). Ao acaso, maiores números e time montado para o rival.
5. **Economia por perfil** (GG-ECON-003). BITS ganhos e gastos por semana para quem joga 5, 15 e 45 minutos por dia.
6. **Duração do replay** (GG-BATTLE-003). Mediana de 30 a 40 s no padrão, em 600 batalhas.

Todo simulador usa semente fixa, imprime a margem de erro e diz com que mistura de cartas rodou.

---

## Playtest GG-QA-001

**Objetivo:** decidir se vale construir a versão 1 do [Repo do Dia](../experimental/MODES.md). A simulação já mostrou que existe decisão. Ela não mostra se é divertido.

| Pergunta | Como se responde |
|---|---|
| A pessoa quer o próximo desafio? | Observando, sem oferecer |
| Ela entende por que venceu ou perdeu? | Pedindo que explique com as palavras dela |
| Quem não programa também joga? | Comparando os dois grupos |
| Onde a primeira sessão do jogo trava? | Contando travas por tela |

### Antes de marcar

- [ ] Protótipo da GG-PVE-001 no ar, com 5 desafios jogáveis no celular.
- [ ] GG-UI-001, GG-UI-002 e GG-UI-003 prontas. Sem elas, o teste só confirma defeitos conhecidos.
- [x] Do segundo desafio em diante, os times óbvios perdem.
- [x] A ordem dos desafios é a mesma para todos, e o primeiro é o mais fácil.
- [ ] O ambiente é de desenvolvimento, não o site publicado. Assim o teste não entra nas métricas.
- [ ] A reserva do pack de visitante está cheia. Com ela vazia, o pack levou 34 s no ambiente local.
- [ ] Contas de teste criadas. O participante não digita senha nem e-mail próprio.
- [ ] Página `/lab/daily-repo` aberta uma vez antes da sessão, e progresso apagado no rodapé dela entre um participante e outro.
- [ ] Um ensaio completo com alguém que não conta como participante.

### Quem chamar

- **De 5 a 8 pessoas, todas com 18 anos ou mais.** Metade programa, metade não.
- Pelo menos 2 que jogam algum jogo de cartas e 2 que não jogam.
- Ninguém que já conheça o projeto. Evitar família e amigos muito próximos: eles elogiam.
- Todas no próprio celular. Se for à distância, com a tela compartilhada.
- Chamar 2 a mais do que o necessário, porque alguém sempre falta.

**Mensagem de convite:**

> Oi! Estou testando um jogo de navegador e preciso ver gente jogando pela primeira vez. Leva 30 minutos, no seu celular, comigo assistindo. Não precisa saber programar nem se preparar. Quem está em teste é o jogo, não você. Topa esta semana?

Não dizer o nome, o tema nem o que se espera ver.

### Tempo da sessão

| Minuto | Parte | O que a pessoa faz |
|---:|---|---|
| 0 a 3 | Abertura | Ouve o combinado e autoriza ou não a gravação |
| 3 a 14 | **A. Repo do Dia** | Joga o primeiro desafio. Depois, faz o que quiser |
| 14 a 23 | **B. Jogo atual** | Vai da página inicial ao fim da primeira batalha |
| 23 a 28 | **C. Perguntas** | Responde |
| 28 a 30 | **D. Escolha livre** | Tem dois minutos para fazer o que quiser |

O Repo do Dia vem primeiro porque a decisão depende dele. Se o tempo acabar, cortar a parte B.

### Roteiro para ler em voz alta

**Abertura**

> Obrigado por vir. Vou te mostrar um jogo que ainda está em construção. Quero ver onde ele confunde, então nada do que você fizer está errado.
>
> Vai falando o que passa pela sua cabeça: o que você acha que é, o que espera que aconteça. Eu vou ficar quieto. Se você me perguntar algo, talvez eu devolva a pergunta, porque quero ver o que o jogo explica sozinho.
>
> Você pode parar quando quiser. Posso gravar a tela e a sua voz? É só para eu rever. Apago em 30 dias e não publico. Se preferir que não, eu só anoto.

**Parte A**

> Esta é a tela. Pode começar.

Mais nada. Quando o primeiro resultado final aparecer, **ficar 20 segundos em silêncio** e observar. Se a pessoa parar e olhar para você:

> Pode fazer o que quiser.

Depois do primeiro desafio, uma pergunta só:

> Me conta o que aconteceu nessa partida.

**Parte B**

> Agora outra parte do jogo. Imagina que um amigo te mandou este link. Pode começar.

Quando a tela pedir conta, entregar a conta de teste.

**Parte D, depois das perguntas**

> Acabou o que eu precisava. Sobraram dois minutinhos. Pode mexer no que quiser, ou a gente para por aqui.

### Regras de quem conduz

- Não explicar, não apontar, não defender o jogo.
- Pergunta do participante volta: "O que você acha que faz?"
- Ajudar só depois de 60 segundos de trava, com a menor dica possível. Anotar como **trava com ajuda**.
- Não dizer que existe um próximo desafio.
- Uma pessoa conduz e outra anota. Sozinho, gravar e anotar depois.

### O que observar

**No Repo do Dia**

| Momento | Anotar |
|---|---|
| Primeiros 30 s | O que toca primeiro. Se entende que os devs são emprestados e que a ordem importa |
| Escolha | Se lê a frase do desafio. Se compara os números das fases ou toca sem olhar |
| Entre tentativas | Se muda a escalação por um motivo ou no chute |
| Resultado | A reação: alívio, risada, irritação, indiferença |
| Depois do resultado | **Se busca o próximo desafio sozinha** |
| Projeto do dia | Se lê a apresentação do repositório ou toca no link |
| Grade | Se entende o que é e se tem vontade de mandar para alguém |

**No jogo atual**

| Momento | Anotar |
|---|---|
| Página inicial | Que botão toca primeiro. O que acha que o jogo é |
| Abertura do pack | Se passa o pack sem ajuda. Se reconhece alguém ou se importa com alguma carta |
| Time e batalha | Se monta o time. Se assiste, acelera ou pula o replay |
| Fim | Se sabe dizer o próximo passo |

### Perguntas

1. Se um amigo perguntasse o que é este jogo, o que você diria?
2. Conta como você escolheu os três na última partida.
3. Por que você acha que ganhou, ou perdeu?
4. Teve algum momento chato ou confuso? Qual?
5. Teve algum momento em que você quis continuar? Qual?
6. O que você acha que acontece se abrir isto amanhã?
7. Das duas partes que viu, qual você abriria de novo? Por quê?
8. Quem você conhece que gostaria disto?

**Não perguntar** "você gostou?", "você jogaria todo dia?" nem "quanto pagaria?". As respostas são educadas, não verdadeiras.

Dois dias depois, mandar uma mensagem só:

> Oi! Você chegou a abrir o jogo de novo? Se não, tudo bem, me ajuda saber.

Deixar o link do protótipo com a pessoa no fim da sessão, sem pedir que volte.

### Ficha de anotação

Uma por pessoa. Usar P1, P2 e assim por diante, sem nome. **As fichas e gravações ficam fora do repositório, que é público.** Só o resumo agregado entra nos documentos.

```text
Participante: P__    Data: __/__/____    Programa? S / N    Joga cartas? S / N
Aparelho: ____________    Presencial / à distância    Gravação autorizada? S / N

A. REPO DO DIA
Desafio | Tentativas (V/D) | Olhou o rival? | Critério de escolha | Tempo
   1    |                  |                |                     |
   2    |                  |                |                     |
   3    |                  |                |                     |

Foi para o próximo sem convite?          S / N     Quantos jogou no total: ___
Explicou o resultado com causa certa?    S / PARCIAL / N
Frase exata: "________________________________________"

B. JOGO ATUAL
Primeiro toque na página inicial: ____________________
Abriu o pack sem ajuda?     S / N
Terminou a batalha?         S / N     Replay: assistiu / acelerou / pulou

TRAVAS
Hora  | Tela              | O que tentou fazer          | Com ajuda?
      |                   |                             |

C. PERGUNTAS (frases exatas, não interpretação)
1.                      5.
2.                      6.
3.                      7.
4.                      8.

D. ESCOLHA LIVRE
O que fez nos 2 minutos: Repo do Dia / jogo atual / parou
Dois dias depois: voltou / não voltou / sem resposta
```

### Regra de decisão

Combinar estes limites **antes** da primeira sessão e não mexer depois. São uma proposta: com 5 a 8 pessoas o resultado indica direção, não prova estatística.

**Medida principal:** quantas pessoas foram para o segundo desafio sem convite, na parte A.

A tela mostra os números de 1 a 5 no topo e de novo no fim de cada desafio, com o título "Desafios". Não há botão de "próximo", porque seria um convite. O primeiro quadrado da grade é quase sempre verde: só o segundo e o terceiro dizem algo.

| Sessões válidas | Seguir | Mudar | Abandonar |
|---:|---:|---:|---:|
| 5 | 3 ou mais | 2 | 0 ou 1 |
| 6 | 4 ou mais | 2 ou 3 | 0 ou 1 |
| 7 | 5 ou mais | 2 a 4 | 0 ou 1 |
| 8 | 5 ou mais | 2 a 4 | 0 ou 1 |

**Para seguir, também é preciso:**
- Pelo menos metade das pessoas explicar o resultado com uma causa certa.
- Pelo menos uma pessoa que não programa ir para o segundo desafio.

Se faltar um dos dois, o resultado é **mudar**.

| Resultado | O que fazer |
|---|---|
| **Seguir** | Começar a GG-PVE-002, com as 3 travas mais frequentes corrigidas primeiro |
| **Mudar** | Uma rodada de ajuste e de 3 a 5 pessoas novas. Só uma. Se menos de 60% forem para o segundo desafio, abandonar |
| **Abandonar** | Não começar a GG-PVE-002. Voltar à decisão D-04 com as anotações |

**Exceção:** se metade ou mais travou antes de terminar o primeiro desafio, o teste mediu a tela, não a ideia. Corrigir e repetir com pessoas novas.

**Leitura da dificuldade, desafio por desafio:**

| O que aconteceu | O que mudar |
|---|---|
| Quase todos venceram na primeira tentativa | Filtro mais duro |
| Quase ninguém venceu em três | Mostrar melhor quem vence quem |
| Venceram sem olhar o rival | O desafio não pede decisão. Trocar |

### Depois das sessões

1. No mesmo dia, passar cada ficha a limpo.
2. Juntar as travas em uma lista única, com quantas pessoas caíram em cada uma. Ordenar por esse número.
3. Toda trava que pegou 2 ou mais pessoas vira tarefa ou entra em uma existente em [`roadmap.json`](../planning/roadmap.json).
4. Registrar a decisão em D-04, com os números e sem dado pessoal.
5. Apagar as gravações em 30 dias.

---

## Checklist de regressão por PR

**Sempre**

- [ ] `npx tsc --noEmit`, `npm run lint` e `npm test` passam.
- [ ] Nenhum erro novo no console do navegador.
- [ ] A tela alterada foi aberta em 375 e 1280 px, em português e em inglês.
- [ ] Nada fixo cobre botão: barra de abas, "Primeiros passos" e avisos.
- [ ] O diff não tem credencial, dado de jogador nem detalhe de falha.
- [ ] `npm run roadmap` rodou, se o plano mudou.
- [ ] A descrição diz o que **não** foi testado.

**Se tocou em…**

| Área | Conferir também |
|---|---|
| BITS, packs, trocas, presentes ou desafios | `npm run test:concurrency` com servidor e banco de desenvolvimento |
| Sorteio, raridade ou packs | Qui-quadrado de `devSampler.test.ts`. Chance na tela igual à real |
| Batalha ou atributos | `scripts/balance-sim.ts` antes e depois, com a mesma semente. Se mudou a fórmula, subir `STAT_VERSION` |
| Replay | Pausar, acelerar e pular em 320 px. Um replay antigo ainda abre |
| Banco | Migração só aditiva. A versão anterior do código funciona com o banco novo |
| Cadastro ou login | As três formas de entrar. O convite sobrevive ao cadastro |
| Carta, imagem ou cache | Dev removido some da página, da imagem e do cache |
| Textos | As mesmas chaves nos dois idiomas. A wiki segue as constantes |
| Página pública | Título, imagem de prévia e primeira visita sem conta |

## Checklist de lançamento

Vale para o soft launch (GG-GROWTH-004). **Um item obrigatório em aberto adia a divulgação.**

**Obrigatório antes**

- [ ] Playtest concluído com decisão "seguir" (GG-QA-001) e Repo do Dia no ar (GG-PVE-002).
- [ ] Estoque de 14 dias de desafios gerado e conferido.
- [ ] Nome público decidido (GG-CORE-001).
- [ ] Dependências atualizadas (GG-SEC-001) e conta com exclusão e política de privacidade (GG-SEC-002).
- [ ] Nenhuma recompensa por atividade no GitHub (GG-GITHUB-001).
- [ ] Pico preparado: a recusa não gasta a tentativa e a reserva está cheia (GG-INFRA-002).
- [ ] Páginas de carta em cache e sino econômico (GG-INFRA-003).
- [ ] D1, D7 e funil saem de um comando (GG-ANALYTICS-001). Testado com uma conta nova de ponta a ponta.
- [ ] Aviso de erro testado com uma falha forçada (GG-ADMIN-001).
- [ ] Restauração de backup registrada (GG-INFRA-001).
- [ ] Planos pagos ativos, com alerta de gasto. Valores em [`COSTS.md`](../product/COSTS.md).
- [ ] Limites do portão respondidos em D-06, antes de ver qualquer número.

**Na véspera**

- [ ] Caminho completo em um Android e um iPhone reais, sem conta e com conta nova.
- [ ] Prévia do link conferida nas redes que serão usadas.
- [ ] Sem mudança grande nas últimas 24 horas.
- [ ] Volta para a versão anterior ensaiada na Vercel.

**No dia**

- [ ] Uma comunidade por vez. Começar pela menor.
- [ ] Olhar a cada hora: erros, reserva, recusas do pack de visitante e cota do GitHub.
- [ ] Responder os comentários. Anotar cada dúvida repetida.
- [ ] Se algo quebrar, desligar a função antes de tentar consertar no ar.

**Depois**

- [ ] D1 no segundo dia e D7 no oitavo, contando só quem terminou um desafio.
- [ ] Decisão do portão registrada quando 100 ou mais pessoas tiverem terminado um desafio: seguir, iterar uma vez ou parar.

O plano de divulgação está em [`GROWTH.md`](../product/GROWTH.md). Os eventos estão em [`ANALYTICS.md`](../product/ANALYTICS.md).
