# Batalha

> Como a luta 3 contra 3 funciona hoje, o que está desequilibrado e quais números as próximas mudanças precisam atingir. 23/12/2026.

## Veredito

**O motor é bom. O que falta é decisão.** A luta é justa entre os lados, termina sempre e costuma ser apertada. Mas o jogador escolhe três cartas sem ver o rival, não decide mais nada depois e não entende por que ganhou ou perdeu.

| O que está bom | Evidência (simulação) |
|---|---|
| Nenhum lado tem vantagem | O desafiante vence 49,2%. A diferença vem só da regra de empate |
| Lutas apertadas | 58 a 68% terminam 3 a 2, e em 30% o vencedor perdeu a primeira carta antes |
| Zebra é possível | Commons treinadas com o tipo certo vencem Legendaries em 65,5% |
| Pouca sorte interna | O sorteio dentro da luta explica cerca de 5% do resultado |

| O que mais atrapalha | Evidência (simulação) | Tarefa |
|---|---|---|
| Pack inicial perde a primeira luta | 36 a 38% de vitória | [GG-BATTLE-001](../GIT_GACHA_MASTER_ROADMAP.md#gg-battle-001) |
| A segunda luta seguida castiga sem avisar | De 50% para 31% | [GG-BATTLE-002](../GIT_GACHA_MASTER_ROADMAP.md#gg-battle-002) |
| Quase 3 minutos assistindo sem decidir | Mediana de 2 min 52 s | [GG-BATTLE-003](../GIT_GACHA_MASTER_ROADMAP.md#gg-battle-003) |
| O rival é secreto | Conhecer o rival vale de 13 a 27 pontos | [GG-BATTLE-005](../GIT_GACHA_MASTER_ROADMAP.md#gg-battle-005) |
| Três passivas fracas demais e três efeitos nulos | Go, Rust e PHP valem +1,9; Kotlin, trio JavaScript e trio Go valem zero | [GG-BATTLE-006](../GIT_GACHA_MASTER_ROADMAP.md#gg-battle-006) |
| Veterano vence por tempo de casa | Até 95% com cartas de mesma raridade | [GG-BATTLE-007](../GIT_GACHA_MASTER_ROADMAP.md#gg-battle-007) |

### Como ler os números

- **Fato do código:** regras e constantes lidas em `src/lib/battleResolver.ts` e `src/lib/battleConfig.ts`, no commit `075c6ea`.
- **Simulação:** cartas sintéticas criadas pela fórmula de produção. Uma versão rápida do motor foi conferida com a real em 12.000 lutas, com o mesmo vencedor e o mesmo número de turnos em todas. Os efeitos relativos são confiáveis. Os absolutos dependem de quanto as cartas sintéticas se parecem com as reais.
- **Mix de raridades:** as simulações da Liga Aberta usam 57% de Epic e Legendary. A tabela real tem 54%, muito próximo.
- **Hipótese:** marcada como tal. Nada aqui foi medido com jogadores, porque quase não há batalhas desde março.
- "Pontos" são pontos percentuais de vitória.

## Como um turno é resolvido

Esta seção descreve o motor atual. As mudanças propostas ficam mais abaixo.

### Preparação, uma vez por luta

1. **Lealdade e treino** multiplicam ATK, DEF e HP. O resultado é arredondado para baixo.
2. **Cansaço** reduz ATK e DEF. O HP não muda.
3. **Time Misto:** três tipos diferentes dão +8% de ATK. Todas as linguagens sem tipo contam como um só, "Neutral".
4. **Sinergias** de Python, Rust, JavaScript e Go, com duas ou três cartas. Jupyter conta como Python.

Python, Jupyter e uma terceira linguagem ativam a sinergia Python e o Time Misto juntos.

### Cada turno

```mermaid
flowchart TD
  A["Início do turno"] --> B["Cartas que entraram: Rust ergue o escudo"]
  B --> C["Primeiro Golpe de Go: todos calculados antes de qualquer um cair"]
  C --> D["PHP pode sobreviver com 1 HP"]
  D --> E{"Alguém caiu?"}
  E -- "sim" --> N["Registrar nocaute e Momentum"]
  E -- "não" --> F["Os dois ataques são calculados: passiva, tipo, Momentum e DEF"]
  F --> G["Double Callback soma metade do dano já calculado"]
  G --> H["Defesa: TypeScript, HTML, sinergia Rust, esquiva Swift, escudo Rust, teto Kotlin"]
  H --> I["HP dos dois lados cai ao mesmo tempo"]
  I --> J["PHP pode sobreviver com 1 HP"]
  J --> K["Quem está de pé cura: Dart e depois regeneração"]
  K --> L{"Alguém caiu?"}
  L -- "sim" --> N
  L -- "não" --> M{"50 turnos no mesmo confronto?"}
  M -- "não" --> A
  M -- "sim" --> O["Cai quem tem menor % de HP. Empate exato derruba os dois"]
  N --> P{"Um time ficou sem cartas?"}
  O --> P
  P -- "não" --> A
  P -- "sim" --> Q["Fim: vence quem tem cartas de pé"]
```

O diagrama omite o limite geral de 200 turnos, que nunca foi atingido nas simulações.

### Fórmula do dano

```text
mitigação = min(0,75 ; DEF / (100 + DEF))
golpe     = max(1 ; floor(ATK × passiva × tipo × Momentum × (1 − mitigação)))
callback  = golpe + floor(golpe × 0,5), quando sorteado
recebido  = floor(callback × reduções), depois esquiva, escudo e teto
```

| Detalhe | Regra |
|---|---|
| Tipo | 1,5× para quem tem vantagem e 0,75× na volta |
| DEF | Bloqueia no máximo 75%. DEF 100 corta o golpe pela metade |
| C e C++ | Ignoram 40% da DEF antes da conta |
| Reduções | A sinergia Rust subtrai, não multiplica. TypeScript com dupla de Rust recebe 0,88 − 0,10 = 0,78 |
| Mínimo de 1 | Vale antes da defesa. Depois dela, o dano pode chegar a zero |
| Primeiro Golpe | Usa só ATK, DEF e Momentum. Ignora tipo e passivas. O escudo Rust anula |
| Cura | Usa o ATK já alterado por lealdade, treino, cansaço e Misto. Não passa do HP máximo |
| Regeneração | Vale a maior taxa entre a da carta e a da sinergia. Elas não se somam |

### Momentum

Quem derruba dois rivais seguidos ganha +10% de ATK e DEF. O código prevê até três níveis, mas **só o primeiro chega a ser usado**: o segundo viria no terceiro nocaute, que encerra a luta. O comentário em `battleConfig.ts` fala em dois níveis alcançáveis. O segundo é registrado, porém não muda nenhum golpe.

### Empates e tetos

| Situação | Resultado |
|---|---|
| As duas cartas caem juntas | Entram as próximas. Ninguém soma vitória para o Momentum |
| 50 turnos no mesmo confronto | Vence o maior percentual de HP, sem somar para o Momentum. Empate exato derruba as duas |
| Mais de 200 turnos | Vence o time com maior percentual de HP |
| As últimas cartas caem juntas | Os dois times têm 0%, então **o defensor vence** |

O empate exato acontece em cerca de 1,5% das lutas. Ele explica por que o desafiante fica 0,8 ponto abaixo de 50%, o que não justifica mudança.

## Passivas

**Medida:** duas equipes Rare sem tipo, com atributos sorteados. Uma carta troca de linguagem e o resto fica igual. A margem é de até 0,7 ponto. Como referência, +10% em todos os atributos de uma carta vale 10,5 pontos.

| Linguagem | Efeito e valor esperado | Impacto de 1 carta | Variação por golpe | Melhora com raridade | Contra-jogo | Estado |
|---|---|---:|---|---|---|---|
| Shell | 2× a cada 3º turno do confronto: ×1,33 | +12,6 | nenhuma | não | Confronto curto; Python e Jupyter | Forte, no limite |
| C e C++ | Ignora 40% da DEF: ×1,23 contra DEF 85, ×1,13 contra DEF 39 | +9,9 | nenhuma | não | DEF baixa; Rust | Saudável |
| CSS | 30% de 2×; senão, 10% de zero: ×1,23 | +9,2 | alta | sim | Qualquer linguagem com tipo reduz para ×0,92 | Passiva boa, tipo ruim |
| Python | Cura 10% do ATK por turno | +8,8 | nenhuma | não | PHP; dano alto por turno | Forte pelo conjunto |
| Dart | Uma vez, abaixo de 30%: cura 20% do HP | +8,4 | nenhuma | não | Golpe que derruba direto; Kotlin | Saudável |
| Java | 0,90 no 1º turno, sobe até +25%: ×1,20 em 16 turnos | +7,9 | nenhuma | não | Confronto curto; Shell e Kotlin | Saudável |
| HTML | Abaixo de 50% do HP: −25% de dano recebido | +7,1 | nenhuma | não | JavaScript e PHP | Saudável |
| TypeScript | −12% de dano recebido | +6,6 | nenhuma | não | Nenhuma fraqueza de tipo | Saudável |
| Jupyter | Cura 8% do ATK por turno | +6,6 | nenhuma | não | Java | Saudável |
| JavaScript | 30% de +50% de dano: ×1,15 | +6,3 | baixa | sim | Python e TypeScript | Saudável, texto errado |
| Ruby | Abaixo de 30% do HP: 1,5× | +6,1 | nenhuma | não | Matar rápido; JavaScript | Saudável |
| Swift | 12% de esquiva | +5,6 | média | sim | Dart | Saudável |
| C# | 15% de crítico de 1,75×: ×1,11 | +4,6 | baixa | sim | Java | Saudável |
| Go | Um golpe ao entrar | +1,9 | nenhuma | não | Escudo Rust; C e C++ | Fraca |
| Rust | Bloqueia o primeiro turno | +1,9 | nenhuma | não | Go; confronto longo | Fraca, sinergia forte |
| PHP | Sobrevive uma vez com 1 HP | +1,9 | nenhuma | não | Ruby | Fraca |
| Kotlin | Perde no máximo 30% do HP por turno | **0,0** | nenhuma | não | C# e Swift | **Nula** |

"Melhora com raridade" quer dizer que a chance vai de 0,90× em Common a 1,10× em Legendary. O azar do CSS diminui na mesma proporção.

**Quatro leituras:**

- **Go e Rust valem o mesmo.** Bater uma vez a mais e apanhar uma vez a menos são a mesma corrida. Um confronto dura perto de 16 turnos, então um golpe pesa pouco.
- **O teto de Kotlin quase nunca dispara.** Uma Rare tem HP mediano de 763, e um golpe comum tira cerca de 30, ou 4%. O teto só age acima de 229. A carta Kotlin ainda tem vantagem de tipo sobre Java e Dart.
- **O texto do CSS confunde na carta.** O zero só é sorteado quando o dobro falha. A chance real de zero em Rare é 7%, não 10%. A wiki explica certo; o texto curto, não.
- **O teste atual não pega passiva nula.** `src/lib/balanceSim.test.ts` mede a taxa de vitória do tipo, que mistura passiva e vantagem de tipo.

## Double Callback: 1,495 ou 1,165?

**O multiplicador real é 1,165 em Legendary. O texto curto da carta permite calcular 1,495.**

A carta diz "chance por turno de atacar de novo com 1,5x de dano". Quem lê isso entende um segundo golpe inteiro, de 1,5×:

- Leitura do texto: `1 + 0,33 × 1,5 = 1,495`, ou +49,5% de dano.
- Código: `1 + 0,33 × 0,5 = 1,165`, ou +16,5% de dano.

O jogador recebe **um terço do bônus prometido**. A descrição longa, na wiki, diz "naquele turno" e pode ser lida do jeito certo.

| Pergunta | Resposta do código |
|---|---|
| Existe um segundo ataque? | Não. É um golpe só, maior |
| Refaz a defesa? | Não. Uma redução, uma esquiva, um escudo |
| Encadeia? | Não. Um sorteio por turno |
| Dá crítico? | Não. Só C# tem crítico |
| Multiplica com a vantagem de tipo? | Sim, porque o tipo entra antes |
| Vale no Primeiro Golpe? | Não |

| Raridade | Chance | Multiplicador esperado | Medido no motor |
|---|---:|---:|---:|
| Common | 27,0% | 1,135 | 1,131 |
| Uncommon | 28,5% | 1,143 | 1,139 |
| Rare | 30,0% | 1,150 | 1,148 |
| Epic | 31,5% | 1,158 | 1,157 |
| Legendary | 33,0% | 1,165 | 1,161 |

O medido fica pouco abaixo porque o bônus é arredondado para baixo.

**Decisão recomendada:** corrigir o texto, não o motor. Com +6,3 pontos, a passiva está no meio da tabela. Um multiplicador de 1,495 passaria de Shell com folga. Texto novo: "{chance} de chance de causar 50% a mais de dano no turno". Faz parte de GG-BATTLE-006.

## Sinergias

Efeito da sinergia ligada contra desligada, na mesma luta. Time Rare contra rival aleatório.

| Composição | Efeito da sinergia | Vitória da composição | Estado |
|---|---:|---:|---|
| 3 Rust | **+26,6** | 61,5% | Forte demais |
| 2 Rust | +13,4 | 52,1% | Forte |
| Python + Jupyter + outro | +12,3 | 59,0% | Forte, junta dois bônus |
| Time Misto | +8,6 | 51,6% | Boa referência |
| 3 Python | +3,9 | 60,2% | Fraca; a força vem da linguagem |
| 2 Python | +3,1 | 55,9% | Fraca |
| 2 JavaScript | +1,7 | 37,1% | **Armadilha** |
| 2 Go | +1,6 | 36,1% | **Armadilha** |
| 3 JavaScript | **0,0** | 28,8% | **Nula** |
| 3 Go | **0,0** | 29,0% | **Nula** |

- **Trio JavaScript:** o bônus só vale para quem não é JavaScript. Com três, não sobra ninguém. A tela mostra o bônus como ativo.
- **Trio Go:** as três cartas já têm o Primeiro Golpe, e o motor não dobra nada.
- **Armadilha:** o par de JavaScript ou Go rende menos de 2 pontos e impede o Misto, que rende 8,6. Mesmo assim, o montador sugere formar esses pares.
- **13 das 18 linguagens** não participam de nenhuma sinergia de par. É o motivo de [GG-SYNERGY-001](../GIT_GACHA_MASTER_ROADMAP.md#gg-synergy-001).

## Vantagem de tipo

**É a alavanca mais forte do jogo, e hoje o jogador não vê contra quem vai usá-la.** Medido só com a tabela, sem passivas nem sinergias.

| Situação | Ganho |
|---|---:|
| 1 carta com vantagem sobre 1 rival, na mesma posição | **+20,0** |
| 1 carta com vantagem sobre 1 rival, em posições diferentes | +3,2 |
| 1 carta com vantagem sobre as 3 rivais | +31,4 |
| 3 cartas com vantagem sobre as 3 rivais | +47,6 (98,0% de vitória) |

A mesma vantagem vale seis vezes mais na posição certa. Por isso a ordem importa muito, mas só para quem vê o rival.

```mermaid
flowchart LR
  Python --> JavaScript --> Ruby --> PHP --> Python
  TypeScript --> JavaScript
  JavaScript --> HTML
  PHP --> HTML --> CSS
  Python --> Shell --> Java --> Jupyter --> Shell
  Rust --> CCPP["C e C++"] --> Go --> Rust
  Kotlin --> Java
  Java --> CS["C#"] --> Kotlin
  Swift --> Kotlin --> Dart --> Swift
```

A seta aponta para quem apanha. CSS também causa 0,75× em toda linguagem com tipo. TypeScript não tem fraqueza.

## Quanto a estratégia importa

Coleção simulada de 30 cartas. No Ranked, o rival usa as três cartas mais fortes de outra coleção de 30.

| Como o time é montado | Aberta | Ranked |
|---|---:|---:|
| 3 cartas ao acaso | 21,2% | 2,1% |
| 3 maiores números, ordem ao acaso | 82,3% | 50,3% |
| 3 maiores números, melhor ordem, rival secreto | 83,0% | 50,2% |
| Time e ordem otimizados, rival secreto | 86,3% | 57,9% |
| 3 maiores números, melhor ordem, **rival visível** | 88,5% | 63,4% |
| Time e ordem otimizados, **rival visível** | 94,3% | **80,2%** |

- Pegar os maiores números já resolve quase tudo.
- Escolher a ordem sem ver o rival **não vale nada**.
- Otimizar às cegas dá cerca de 8 pontos no Ranked, mas exige um simulador que o jogador não tem.
- Uma regra que cabe na cabeça, ver o rival e alinhar os tipos, dá **+13,1 pontos**. Escolher também entre as 8 cartas mais fortes dá +26,7.

**De onde vem o resultado no Ranked simulado:** 40% atributos e raridade, 31% linguagens, 23% ordem e 6% sorteio interno. Como o rival é secreto, a parte dele nas linguagens e na ordem funciona como sorte para quem joga.

**O número "PWR" ajuda, mas pesa demais o HP.** O HP forma cerca de 80% dele. Uma medida melhor é `ATK × HP × (1 + DEF/100)`. O prejuízo de seguir o PWR é de cerca de 4 pontos na Balanced (70% contra 74%) e de 5 a 7 pontos no Ranked. É uma imprecisão, não uma armadilha.

**Três fatos do código escondem decisões que já existem:**

- A ordem montada não é salva. A Arena refaz os espaços por ATK, e o time de defesa do Ranked entra numa ordem estável, mas arbitrária. Corrige em [GG-UI-003](../GIT_GACHA_MASTER_ROADMAP.md#gg-ui-003).
- O montador não mostra treino nem lealdade, embora o motor use os dois.
- Só 9 das 17 passivas entram no contador do resultado. As outras aparecem como "Passivas: 0" mesmo quando funcionaram.

## Stamina

Cada luta custa 20 de stamina por carta. A recuperação é de 10 por hora. A penalidade corta ATK e DEF juntos, e por isso pesa muito.

| Luta seguida | Stamina | ATK e DEF | Mesma raridade | Aberta, coleção de 30 | Ranked |
|---|---:|---:|---:|---:|---:|
| 1ª | 100 | 100% | 49,7% | 82,1% | 49,2% |
| 2ª | 80 | 90% | **31,5%** | 64,3% | **22,8%** |
| 3ª | 60 | 75% | 11,9% | 34,7% | 4,0% |
| 4ª | 40 | 60% | 2,8% | 11,5% | 0,0% |
| 5ª | 20 | 40% | 0,2% | 0,6% | 0,0% |

- **A tela informa errado.** A mensagem do resultado e o selo "Cansada" falam em menos de 60. O motor já pune em 80.
- **Trocar de trio ajuda pouco.** O segundo trio, descansado, vence 55% na Aberta e 13% no Ranked.
- **Seis minutos mudam tudo e ninguém avisa.** A carta vai de 80 para 81 e volta à força cheia.
- **O defensor do Ranked** sempre luta com 100 de stamina.
- **A regra está escrita duas vezes**, em `battleResolver.ts` e `staminaUtils.ts`. As duas só divergem em stamina 0, que o servidor não deixa lutar.

## Lealdade e treino

Vitória do time com o bônus contra o mesmo nível de raridade, sem bônus.

| Bônus | Efeito | Vitória |
|---|---|---:|
| Nenhum | | 49,8% |
| Veteran, 10 lutas | +3% ATK e DEF | 53,4% |
| Trusted, 25 | +7% | 60,0% |
| Reliable, 50 | +12% | 67,5% |
| Legendary Bond, 100 | +18% e +5% de HP | 78,3% |
| Eternal, 200 | +25% e +10% de HP | **87,0%** |
| Treino máximo | +2% por nível em ATK, DEF e HP | 69,4% |
| Eternal + treino máximo | multiplicados | **94,9%** |

- Eternal vale mais que uma raridade: Epic Eternal vence Legendary nova em cerca de 75%. Sem o bônus, venceria 26%.
- O treino tem meta e teste em `balanceSim.test.ts`. A lealdade não tem nenhum dos dois.
- A lealdade conta lutas, não vitórias. O tempo mínimo até Eternal é de cerca de 17 dias de stamina natural.
- Hoje há **0 cartas treinadas** em produção. É o momento barato de mudar a regra, porque quase ninguém perde nada.

## Ligas

Valores de prêmio e ciclos de ganho pertencem a [Packs e economia](PACKS_AND_ECONOMY.md). Aqui, só o que afeta a luta.

| Liga | Regra | Prêmio de vitória | Vitória, coleção de 30 | Leitura |
|---|---|---:|---:|---|
| Aberta | Sem restrição | 50 BITS | 81% | Rival do banco inteiro, sem olhar a força do jogador |
| Ranked | Time salvo de alguém com rating próximo | 60 | cerca de 50% | A única liga que move rating |
| Common | Só Common e Uncommon | 80 | 92% | A melhor para times Common e Uncommon |
| Balanced (Equilibrada) | Soma de ATK, DEF e HP até 3× a média | 100 | 70 a 75% | Onde escolher atributos mais pesa |
| Diversity (Diversidade) | 3 linguagens diferentes | 120 | 83% | Domina Aberta e Balanced para times Rare ou melhores |
| Só Legendary | Só Legendary, 500 BITS de entrada | 900 | 49% com só 3 cartas | Dá prejuízo a quem acabou de completar o trio |

A **Torre** é o único modo que mostra nomes, raridades, linguagens e ordem do rival. Na simulação, a curva é boa até o andar 9, com 71% de vitória sem ajustar o time. No andar 10, cai para 16%. A força do chefe foi suposta, então o degrau é uma hipótese a conferir.

Reduzir para três ligas com propósito claro é [GG-ECON-003](../GIT_GACHA_MASTER_ROADMAP.md#gg-econ-003).

## Matriz de balanceamento

**Meta de GG-BATTLE-005:** nenhuma linguagem acima de 58% nem abaixo de 42% na média dos trios.

**Medida:** 1.140 trios possíveis, cartas Rare, 811 lutas por trio em média, contra rivais com a frequência de linguagens do simulador. Margem de 3,4 pontos por trio. As médias por linguagem são mais firmes. C e C++ foram tratados juntos. "Poder teórico" é o valor da passiva isolada.

| Linguagem | Poder teórico | Impacto de 1 carta | Média em trios | Melhores parceiros | Perde para | Estado |
|---|---|---:|---:|---|---|---|
| Python | cerca de −18% de dano recebido | +8,8 | **55,4%** | C++, TypeScript, Shell | PHP | Dominante, dentro da meta |
| TypeScript | +13,6% de vida útil | +6,6 | 52,9% | Python, C++, Shell | ninguém | Forte e sem risco |
| C e C++ | ×1,13 a ×1,23 de dano | +9,9 | 52,1% | Python, TypeScript, Shell | Rust | Saudável |
| Shell | ×1,33 de dano | +12,6 | 51,1% | Python, TypeScript, C++ | Python e Jupyter | Saudável no conjunto |
| Java | ×1,20 de dano | +7,9 | 50,3% | Python, TypeScript, Shell | Shell e Kotlin | Saudável |
| Dart | +20% de vida útil | +8,4 | 50,0% | Python, TypeScript, C++ | Kotlin | Saudável |
| PHP | +1 golpe de vida | +1,9 | 49,4% | Python, TypeScript, C++ | Ruby | Passiva fraca, tipo bom |
| Swift | −12% de dano recebido | +5,6 | 47,9% | Python, TypeScript, C++ | Dart | Saudável |
| Jupyter | cerca de −15% de dano recebido | +6,6 | 47,6% | Python, TypeScript, C++ | Java | Saudável; brilha com Python |
| Rust | −1 golpe recebido | +1,9 | 47,4% | Python, TypeScript, C++ | Go | Fraca sozinha, forte em trio |
| C# | ×1,11 de dano | +4,6 | 45,4% | Python, TypeScript, C++ | Java | Abaixo da média |
| Ruby | cerca de ×1,15 de dano | +6,1 | 45,0% | Python, TypeScript, C++ | JavaScript | Abaixo da média |
| Kotlin | zero | 0,0 | 44,4% | Python, TypeScript, C++ | C# e Swift | Passiva nula |
| HTML | +17% de vida útil | +7,1 | 44,2% | Python, TypeScript, C++ | JavaScript e PHP | Tabela de tipos pesa contra |
| JavaScript | ×1,15 de dano | +6,3 | 44,0% | Python, TypeScript, C++ | Python e TypeScript | Sofre por ser comum e ter contra direto |
| Go | +1 golpe | +1,9 | 43,8% | Python, TypeScript, C++ | C e C++ | Fraca, trio nulo |
| Neutral | referência | 0,0 | 42,9% | Python, TypeScript, C++ | ninguém | No limite, aceitável |
| CSS | ×1,23, ou ×0,92 contra tipos | +9,2 | **40,4%** | Python, TypeScript, C++ | HTML; causa menos dano em todas | **Fora da meta** |

**Os melhores parceiros são quase sempre os mesmos.** Python, TypeScript e C++ melhoram qualquer time. Isso mostra força geral, não combinação. É outro argumento a favor de sinergias por família.

### Duplas e trios dominantes

| Dupla | Média | Trio | Vitória |
|---|---:|---|---:|
| Python + C++ | 60,4% | Python + C++ + Jupyter | 65,0% |
| Python + TypeScript | 60,0% | Python + Shell + Jupyter | 65,0% |
| Python + Shell | 59,2% | Python + PHP + C++ | 64,9% |
| Python + Dart | 58,5% | Python + TypeScript + Jupyter | 64,7% |
| Python + Java | 58,4% | Python + Dart + Shell | 64,5% |
| C++ + TypeScript | 58,3% | Python + TypeScript + Dart | 64,5% |

- **9 dos 10 melhores trios têm Python.** Ela vence JavaScript, a linguagem mais comum do modelo, e cura todo turno. Vale o padrão, não a posição exata de cada trio.
- **Os piores:** três CSS (20,6%), dois CSS com Neutral (21,7%) e Go com dois CSS (23,1%).
- **Repetir linguagem custa caro:** times mistos vencem em média 49,0%, com dupla 41,4% e trio igual 41,2%.

## O que o motor precisa garantir

Uma mudança que quebre um destes itens não deve ser publicada.

| # | Garantia | Hoje |
|---|---|---|
| 1 | Mesmo time, mesma ordem e mesma semente dão o mesmo resultado | Sim, com teste. A semente das lutas reais não é guardada |
| 2 | Entre times equivalentes, cada lado fica a até 1 ponto de 50% | Sim, 0,8 (simulação) |
| 3 | Golpes e Primeiros Golpes são simultâneos | Sim, com teste |
| 4 | Toda luta termina, com uma única regra de empate | Sim, com teste |
| 5 | Os times recebidos não são alterados | Sim, o motor trabalha em cópias |
| 6 | DEF nunca deixa uma carta imune | Sim, teto de 75% |
| 7 | HP nunca passa do máximo, e carta caída não cura | Sim |
| 8 | O servidor decide a luta; a tela só mostra | Sim |
| 9 | Cada regra tem uma única fonte, usada por motor, texto e tela | **Não.** Stamina está duplicada, e textos divergem |
| 10 | Todo bônus mostrado como ativo tem efeito | **Não.** Trios JavaScript e Go |
| 11 | O registro mostra o valor que realmente aconteceu | **Não.** A cura aparece inteira mesmo quando o HP máximo corta parte dela |
| 12 | A tela mostra os mesmos atributos que lutaram | **Não.** O replay recebe HP sem treino e lealdade |

Os itens 9 e 10 fecham com GG-BATTLE-002 e GG-BATTLE-006. Os itens 11 e 12 cabem em GG-BATTLE-004.

## Regras-alvo

São **propostas**. Nada abaixo foi implementado. Os números vêm de simulação e precisam ser repetidos com o motor alterado.

**Ordem de trabalho:** GG-BATTLE-001 e 002 juntas, porque uma muda o resultado da outra. Depois 003. As tarefas 005, 006, 007 e SYNERGY-001 alteram o equilíbrio e pedem uma rodada nova da matriz.

### GG-BATTLE-001: primeiras batalhas vencíveis

**Regra:** sortear 20 times válidos e escolher o que tiver a força mais próxima do alvo.

- Força do time = soma, nas três cartas, de `ln(ATK × HP × (1 + DEF/100))`. Usar os atributos que entram na luta.
- Alvo nas três primeiras lutas: força do jogador menos **0,70**.
- Alvo depois disso: força do jogador menos **0,30**.
- Aplicar na Aberta. O Ranked continua pelo rating.

A consulta atual já traz 60 cartas aleatórias, o bastante para montar 20 trios sem consulta nova.

| Desconto na força do rival | Pack inicial, 5 cartas | Coleção de 30 |
|---:|---:|---:|
| Hoje, sem ajuste | 37,5% | 81,8% |
| 0,20 | 44,7% | 58,0% |
| 0,35 | 52,1% | 67,1% |
| 0,50 | 58,5% | 74,7% |
| **0,70** | **65,4%** | 83,0% |
| 0,90 | 70,9% | 88,4% |

Simulação com 54 mil lutas por célula e margem de 0,4 ponto. O valor de 0,30 é interpolado: cerca de 50% com 5 cartas e 64% com 30. O valor de 0,35 passaria do limite de 65% para a coleção de 30.

**Aceite:** pack inicial entre 60 e 70% nas três primeiras; coleção de 30 entre 50 e 65%. **Teste:** simulador com semente fixa e o mix real da tabela Card. Medir as três lutas em sequência, com a stamina gasta entre elas.

### GG-BATTLE-002: stamina que não pune

| Stamina | Hoje | Proposta |
|---|---:|---:|
| 81 a 100 | 100% | 100% |
| 61 a 80 | 90% | 100% |
| 41 a 60 | 75% | 100% |
| 40 | 60% | 100% |
| 20 a 39 | 60 a 40% | 90%, com aviso antes da luta |
| 1 a 19 | 40% | 75%, com aviso antes da luta |

- As lutas com 100, 80, 60 e 40 ficam com força cheia. São quatro, acima do mínimo de três do aceite.
- As duas últimas linhas são hipótese de desenho. Mesmo 90% derruba a luta equilibrada para cerca de 32%, então o aviso é obrigatório.
- Uma só tabela em `staminaUtils.ts`, usada por motor, selo e mensagens.

**Teste:** `staminaUtils.test.ts` nos limites 39, 40 e 41; simulador com quatro lutas seguidas variando no máximo 1 ponto. **Cuidado:** mais lutas fortes por sessão aumentam a entrada de BITS. Conferir junto de GG-ECON-003.

### GG-BATTLE-003: replay de 30 a 40 segundos

- **Alvo:** mediana de 30 a 40 s no modo padrão. Hoje são 172 s, e o modo rápido leva 19 s.
- **Proposta para lutas longas:** 90% abaixo de 60 s.
- **Resumir** golpes repetidos numa única queda de HP. **Segurar** em entrada, vantagem de tipo, primeira ativação de cada passiva, nocaute e fim.
- **Rótulo honesto:** o botão "2×" acelera cerca de 9 vezes.

**Teste:** 600 lutas simuladas com os tempos do componente, medindo mediana, p10 e p90. Controles no celular são de [GG-UI-001](../GIT_GACHA_MASTER_ROADMAP.md#gg-ui-001).

### GG-BATTLE-004: explicar por que venci ou perdi

O resultado passa a ter três partes: **causa**, **carta decisiva** e **uma troca que mudaria o resultado**.

1. Guardar a semente da luta e a versão das regras. Sem isso, a explicação não pode ser conferida.
2. Refazer a luta retirando um fator por vez: tipo, sinergia, cansaço, treino e lealdade.
3. Se retirar o fator inverte o resultado, ele é a causa. Se nenhum inverte, a causa é a diferença de força.
4. Testar as outras cinco ordens e as trocas de uma carta. Mostrar uma sugestão só quando ela vence pelo menos 70% de 200 repetições com sementes diferentes. O corte de 70% é hipótese.
5. Contar as passivas das 18 linguagens, com o valor: "Python curou 214 de HP".

**Teste:** uma luta montada para cada causa, em que a frase certa é conhecida. **Aceite:** toda derrota cita uma causa verificável, e nenhuma passiva que agiu aparece como zero.

### GG-BATTLE-005: rival à vista

- Oferecer três rivais na Aberta e no Ranked, com linguagens, raridade e ordem visíveis. Os números ficam ocultos. A decisão D-07 está pendente com o dono.
- O defensor do Ranked está ausente, então mostrar o time dele não prejudica ninguém durante a luta.

| Informação dada (Ranked simulado) | Vitória | Ganho |
|---|---:|---:|
| Nenhuma, como hoje | 48,9% | |
| Só a primeira carta rival | 54,1% | +5,2 |
| Escolher 1 de 3 rivais pelos tipos | 61,5% | +12,6 |
| Ver o rival e alinhar tipos | 62,0% | +13,1 |
| Ver o rival e escolher entre as 8 cartas mais fortes | 75,6% | +26,7 |

**Aceite:** escolher bem vale pelo menos 10 pontos sobre escolher ao acaso, e nenhuma linguagem sai da faixa de 42 a 58%. **Atenção:** CSS já está fora, com 40,4%. **Cuidado:** os ganhos de escolher o rival e de alinhar os tipos não foram medidos juntos. Se somarem demais, o rating absorve no Ranked, mas a Aberta fica fácil. Repetir a matriz com jogadores simulados que veem o rival.

### GG-BATTLE-006: nada com efeito zero

O teste pede **toda passiva acima de +2 pontos**. Kotlin tem zero. Go, Rust e PHP têm 1,8 a 1,9 e **também reprovam**. Por isso as quatro entram na tarefa.

| Item | Hoje | Candidato | Efeito simulado |
|---|---:|---|---:|
| Kotlin | 0,0 | Teto de **5%** do HP por turno | +4,4 |
| | | Teto de 4,5% | +6,1 |
| | | Teto de 4% | +9,0 |
| Go | +1,8 | Primeiro Golpe com o dobro do dano | +3,6 |
| Rust | +1,8 | Escudo de 2 turnos | +3,7 |
| PHP | +1,8 | Sobrevive com 10% do HP | +5,0 |
| Trio JavaScript | 0,0 | +20 pontos de chance também para JavaScript | +7,0 |
| Trio Go | 0,0 | Primeiro Golpe do trio com o triplo do dano | +9,6 |

Simulação feita para este documento: cartas Rare, 54 mil lutas por linha para Kotlin e 162 mil para as demais, margem de até 0,25 ponto. Kotlin, Go, Rust e PHP foram testadas contra rivais sem tipo. Os trios, contra rivais variados.

- **Alvo de desenho:** passivas entre +3 e +10; trios entre +7 e +10, perto do Misto.
- **Kotlin é sensível.** De 5% para 3%, o efeito pula de +4 para +22. Testar em todas as raridades e contra vantagem de tipo antes de escolher.
- **Efeitos não se somam de graça.** Um golpe duplo de Go e um triplo de trio não foram testados juntos. O escudo maior reforça o trio Rust, que já é forte demais.
- **Mesmo corrigidos, os trios continuam fracos:** o de JavaScript vai de 29% para 36%, e o de Go, para 38 a 39%. A correção acaba com a mentira, não com o problema de repetir linguagem.
- **CSS:** a tarefa não cobre a tabela de tipos. A primeira tentativa deve ser trocar o 0,75× contra todas por uma lista curta de fraquezas. É hipótese, sem simulação.
- **Textos:** Double Callback, zero do CSS e a sugestão de pares do montador.

**Teste novo em `balanceSim.test.ts`:** trocar só a linguagem de uma carta e exigir mais de +2 pontos; ligar e desligar cada sinergia e exigir efeito maior que zero.

### GG-BATTLE-007: sem vantagem de veterano no Ranked

**Desligar só a lealdade não cumpre o aceite.** A meta é no máximo 60% de vitória por progresso, e o treino máximo sozinho dá 69,4%.

| Bônus do time | Vitória contra a mesma raridade |
|---|---:|
| +2% em tudo (1 nível de treino) | 54,2% |
| **+4% em tudo (2 níveis de treino)** | **59,3%** |
| +6% em tudo (3 níveis) | 64,4% |
| Lealdade de +5% em ATK e DEF, sem treino | 56,9% |
| Treino máximo atual | 69,4% |

**Regra proposta:**

- **Ranked:** lealdade só visual, e treino contado até o nível 2. Resultado perto de 59%.
- **Fora do Ranked:** lealdade de no máximo +5% em ATK e DEF, sem HP. Treino como hoje.
- A tela do Ranked mostra os atributos que valem ali.

A decisão D-08 trata só da lealdade. O limite do treino precisa entrar na mesma resposta do dono. **Teste:** no simulador, máximo progresso contra zero, em cada raridade, com teto de 60%.

### GG-SYNERGY-001: sinergias por família

| Família | Linguagens |
|---|---|
| Web | JavaScript, TypeScript, HTML, CSS |
| Sistemas | C, C++, Rust, Go |
| Dados | Python, Jupyter |
| JVM e .NET | Java, Kotlin, C# |
| Scripts | Ruby, PHP, Shell |
| Mobile | Swift, Dart |

**Regra:** 2 cartas da família dão +8% em ATK e DEF; 3 dão +16%. O Misto continua como alternativa. Neutral não tem família.

| Bônus testado | Maiores números | Time otimizado, rival secreto | Ganho da decisão |
|---|---:|---:|---:|
| Atual, sem família | 52,0% | 56,9% | +4,9 |
| +5% e +10% | 50,8% | 57,9% | +7,1 |
| **+8% e +16%** | 50,6% | 61,6% | **+11,0** |
| +12% e +24% | 49,2% | 66,3% | +17,2 |

**Limites desta evidência:** o ganho é de um otimizador, não de uma pessoa. O bônus foi somado às sinergias atuais, e a matriz completa não foi refeita.

**Antes de ligar:**

1. Substituir as sinergias de Rust e Python em vez de empilhar. Só o trio Rust já vale +26,6.
2. Impedir que Python, Jupyter e outra carta somem família e Misto sem querer. Decidir se o jogador recebe só o maior bônus. A recomendação é essa, por ser mais fácil de explicar.
3. Vigiar Dados, porque junta a linguagem mais forte e sua melhor parceira.
4. Dados e Mobile têm só duas linguagens, então o trio repete uma. Conferir se isso é viável nas coleções reais.

**Aceite:** cada família entre 45 e 55% contra as outras, com a mesma raridade, e o montador sugere a carta que completa a stack. **Teste:** as 15 combinações entre famílias, com pelo menos 10 mil lutas cada, o que dá margem de 1 ponto.

### Resumo das metas

| Medida | Hoje | Meta |
|---|---:|---:|
| Primeira luta com o pack inicial | 36 a 38% | 60 a 70% |
| Aberta com coleção de 30 | 81,8% | 50 a 65% |
| Lutas seguidas com força cheia | 1 | 3 ou mais |
| Mediana do replay padrão | 172 s | 30 a 40 s |
| Ganho de decidir bem com o rival à vista | não existe | +10 pontos ou mais |
| Linguagem mais forte e mais fraca, em trios | 55,4% e 40,4% | entre 42 e 58% |
| Passivas ou sinergias nulas | 3 | 0 |
| Vantagem máxima de progresso no Ranked | 94,9% | até 60% |

## Como testar uma mudança

1. **Uma mudança por vez.** Duas regras juntas escondem qual delas causou o efeito.
2. **Mesma semente, com e sem a mudança.** A comparação pareada reduz muito o ruído.
3. **Lutas suficientes:** 10 mil para margem de 1 ponto, 40 mil para meio ponto.
4. **Todas as raridades.** Rare é a referência, mas golpe e HP não crescem na mesma proporção.
5. **Refazer a matriz** sempre que tocar em passiva, tipo ou sinergia.
6. **Simulação não mede diversão.** Compreensão e vontade de tentar de novo vêm do [playtest](../testing/QA_AND_PLAYTESTS.md).

O projeto já tem o simulador em `src/lib/balanceSim.ts`. Os experimentos desta auditoria ainda não fazem parte dele. O primeiro passo de GG-BATTLE-006 é levar para lá a troca isolada de linguagem.

## Testado e rejeitado

| Ideia | Resultado (simulação) | Decisão |
|---|---|---|
| Postura "Ship, Balanced ou Refactor" escolhida antes da luta | Com números intuitivos, Refactor vence 56 a 67%. Equilibrada, a melhor escolha rende só 1,6 a 2,9 pontos, mesmo vendo o rival | Não fazer. Fica na gaveta como [GG-LAB-006](../GIT_GACHA_MASTER_ROADMAP.md#gg-lab-006) |
| Escolha às cegas do tipo pedra, papel e tesoura | 48,5 a 50,0%, igual ao acaso | Não fazer |
| Trocar a segunda carta depois de perder a primeira | +2,1 pontos | Pouco retorno para uma parada no meio da luta |
| Mostrar só a primeira carta rival | +5,2 pontos | Mostrar o time inteiro rende mais que o dobro |
| Família com +5% e +10% | +7,1 pontos | Abaixo da meta de 10 |
| Família com +12% e +24% | +17,2 pontos | Forte demais. O bônus passaria a decidir a luta |
| Rodízio de trios como resposta ao cansaço | 13% no Ranked | Não resolve. Mudar a regra |
| Aumentar o Double Callback até o texto | Multiplicador de 1,495 | Corrigir o texto |
| Mexer no empate a favor do defensor | 0,8 ponto | Irrelevante |

**O que não foi testado:** escolher a postura antes de cada confronto, reagindo ao estado da luta. A simulação fixou uma postura para a luta inteira. A ideia de risco acumulado, a dívida técnica, segue para o Hackathon, entre fases. Veja [Modos](../experimental/MODES.md) e [Laboratório](../experimental/INNOVATION_LAB.md).
