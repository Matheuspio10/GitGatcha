# Experiência do jogador

> O que a pessoa vive do primeiro segundo à primeira semana, o que muda e com que cara o jogo deve ficar. 23/12/2026.
> Tarefas citadas por ID em [`roadmap.json`](../planning/roadmap.json). As partes marcadas com D-xx esperam decisão do dono.

## Veredito

**O jogo é bonito no centro e travado nas bordas.** A carta, a abertura do pack e as chances transparentes estão prontas para mostrar a um desconhecido. O caminho até elas e o que vem depois não estão.

| # | O que mais pesa | Correção |
|---:|---|---|
| 1 | No celular, pausar, acelerar e pular a batalha ficam fora da tela. Em velocidade normal, a mediana é de 2 min 52 s | GG-UI-001, GG-BATTLE-003 |
| 2 | Na primeira abertura em 375 px, a lista "Primeiros passos" cobria o pack. **Corrigido em 24/12/2026** | GG-UI-002 |
| 3 | "Lutar de novo" volta com o time vazio para quem montou o time naquela visita | GG-UI-003 |
| 4 | O melhor trio do pack inicial vence só 36 a 38% da primeira luta (simulação) | GG-BATTLE-001 |
| 5 | Quem chega por desafio ou convite de liga cai na Loja | GG-GROWTH-001 |
| 6 | A página inicial não mostra nenhuma carta e destaca "Entrar" | GG-UI-004 |
| 7 | O primeiro dia tem 9 páginas no menu, 11 moedas e medidores, 6 ligas e uma lista com 10 formas de ganhar | GG-UI-005, D-05 |

Nenhuma pessoa de fora foi observada jogando. O diagnóstico vem do código, de medições locais e de um playtest próprio. O que as pessoas sentem só o [playtest](../testing/QA_AND_PLAYTESTS.md) responde.

**Como ler:** *medido* saiu do código ou da tela. *Simulação* usou o motor real com cartas sintéticas. *Inferência* é conclusão sem teste. *Meta* é intenção.

---

## 1. Da página inicial ao fim da primeira batalha

Caminho mais curto por e-mail, pulando tudo o que dá para pular. Medido no código.

| Passo | Tela | Toques somados | O que atrapalha |
|---:|---|---:|---|
| 1 | Página inicial, "Abra um pack grátis antes" | 1 | É o terceiro botão. A frase promete "batalhas de repositório", que não existem |
| 2 | Pack de visitante | 2 | Espera sem indicação de progresso |
| 3 | "Revelar todas" | **3** | Primeira carta vista. **Bom: sem cadastro** |
| 4 | "Ficar com estas cartas" | 4 | No playtest, o botão ficou a 1.665 px do topo, numa tela de 780 px |
| 5 | "Criar minha conta" | 5 | A tela anterior já mostrou as mesmas cartas |
| 6 | E-mail e senha | 6 | Dois campos sem rótulo e sem recuperação de senha |
| 7 | Escolher apelido | 7 | Primeira janela obrigatória |
| 8 | Boas-vindas, "Abrir agora" | 8 | Leva ao inventário; não abre o pack |
| 9 e 10 | Tocar no pack e confirmar "Rasgar!" | 10 | Dois toques para uma intenção já declarada |
| 11 | Minigame, "Pular" | 11 | Não diz que é opcional |
| 12 e 13 | "Revelar todas" e "Adicionar à coleção" | 13 | As cartas já são da pessoa. No playtest em celular, o botão ficou a 2.769 px do topo; desde 24/12/2026 fica sempre na tela |
| 14 | Menu, Batalha | 14 | Nada na revelação aponta para o próximo passo |
| 15 a 17 | Escolher 3 cartas | 17 | No celular, a primeira carta começa em 1.754 px. Não há sugestão de time |
| 18 e 19 | "Batalha aleatória" e "Batalhar!" | 19 | Confirmação para uma luta sem custo em BITS |
| 20 | Pular o replay | **20** | Um toque, desde 24/12/2026 |

**Total: 20 toques, 2 campos e 4 janelas.** Depois de enviar o cadastro são 14 toques, contando o apelido. Virando e guardando carta por carta, o total chega a 40.

**A própria carta fica mais longe ainda.** Pelo caminho sugerido numa página de carta, são 10 passos. Pelo atalho "Entrar", cerca de 6 ou 7. Quando a Signature entra na coleção, nenhuma tela comemora.

---

## 2. O que acontece em cada momento

Os tempos de hoje são estimativas a partir dos passos e das durações do código. "Meta" combina a fase F2 com o Repo do Dia, que depende da D-04 e do playtest.

| Momento | Hoje | Meta |
|---|---|---|
| **5 s** | Vê logo, uma frase e três botões | Vê uma carta real e entende: "devs de verdade viram cartas" |
| **30 s** | Procura o que fazer sem conta | Digitou o @ e vê a própria carta, com o motivo da raridade. Sem GitHub, já está no Repo do Dia |
| **1 min** | Vê 5 desconhecidos, alguns com avatar padrão e frase genérica em inglês | Olha as três fases do repositório e escolhe três devs |
| **3 min** | Está em cadastro, apelido e boas-vindas | Terminou uma tentativa e sabe por que venceu ou perdeu |
| **5 min** | Abre o pack inicial. No celular, a lista cobre o pack | Ganhou um pack. Só agora o jogo pede uma conta, para guardar as cartas |
| **10 min** | Assiste à primeira luta. Se só tem o pack inicial, é provável que perca | Abriu o pack inicial e terminou a primeira batalha com as próprias cartas |
| **15 min** | Volta à Arena com o time vazio. Se refaz o mesmo time, vence 31% em vez de 50% contra um time igual, sem aviso claro (simulação) | Repetiu a luta com o mesmo time e força cheia |
| **1 h** | Cinco lutas esgotam a stamina e somam cerca de 14 min de replay | Terminou o que havia de novo. Um convite discreto diz o que muda amanhã |
| **Dia 1 (volta no dia seguinte)** | Encontra missões e um resgate de login que só abre 24 h depois do anterior | Encontra outro repositório, a sequência e um resgate que abre depois de 16 h |
| **Semana 1** | Encontra os mesmos sistemas, todos já abertos | Jogou 3 dias diferentes, abriu um ou dois sistemas novos e tem algo para mostrar |

A última linha é a North Star: terminar 3 desafios em dias diferentes na mesma semana. Definições em [`ANALYTICS.md`](../product/ANALYTICS.md). As regras do login estão em [`RETENTION_AND_SOCIAL.md`](RETENTION_AND_SOCIAL.md).

---

## 3. A primeira sessão que queremos

```mermaid
flowchart TD
  A["Página inicial: uma carta real"] --> B["Ver a minha carta: digitar o @"]
  A --> P["Abrir um pack grátis"]
  B --> P
  P --> C["Jogar o Repo do Dia"]
  C --> D["Resultado explicado em uma frase"]
  D --> E{"Guardar o pack de prêmio?"}
  E -- "sim" --> F["Conta e apelido"]
  E -- "agora não" --> G["Tentar de novo ou compartilhar"]
  F --> H["Abrir o pack inicial"]
  H --> I["Time sugerido com as cartas novas"]
  I --> J["Primeira batalha, vencível"]
  J --> K["Um só convite para amanhã"]
```

### Limites de toques

| Trecho | Hoje | Máximo | De onde sai a diferença |
|---|---:|---:|---|
| Página inicial até a própria carta | cerca de 10 | **1**, mais digitar o @ | GG-GROWTH-002 |
| Página inicial até a primeira carta de pack | 3 | **3** | Já é bom. Muda o destaque do botão |
| Página inicial até o fim do primeiro desafio | não existe | **5** | Abrir, escolher 3 devs e confirmar (GG-PVE-002) |
| Conta criada até o fim da primeira batalha | 14 | **10** | GG-UI-005 |

Orçamento da última linha, como proposta para a GG-UI-005:

| Ação | Toques |
|---|---:|
| Confirmar o apelido | 1 |
| "Abrir agora", que abre mesmo | 1 |
| Revelar todas | 1 |
| "Montar meu time", no resumo do pack | 1 |
| Aceitar a sugestão ou escolher 3 cartas | 0 a 3 |
| Lutar | 1 |
| Ver ou pular | 0 a 1 |
| **Total** | **5 a 9** |

### Regras da primeira sessão

1. **Uma ação principal por tela.** O resto é texto ou botão discreto.
2. **Nenhuma janela em cima de outra.** O apelido é a única obrigatória.
3. **O próximo passo mora no fim do anterior.** O resumo do pack leva ao time. O resultado da luta leva a outra luta.
4. **O convite guarda o destino.** Quem chegou por um desafio termina no desafio.
5. **A primeira luta ensina.** O rival tem força parecida, com meta de 60 a 70% de vitória nas três primeiras.
6. **Signature tem palco.** Se a pessoa entrou com GitHub, a própria carta abre com cerimônia, antes do pack inicial.
7. **Recarregar não repete.** O pack de visitante preserva as cartas, mas hoje pode tocar a abertura outra vez.
8. **Pico não é culpa de quem chegou.** Se não houver pack disponível, o jogo diz a verdade e oferece o Repo do Dia (GG-INFRA-002).

O pack grátis vem antes do desafio (D-12): abrir e descobrir é a promessa do jogo, e o desafio dá o motivo para voltar.

A ordem de entrega importa: a fase F2 melhora o caminho atual sem esperar decisão nova. A própria carta vem na F3 e o Repo do Dia na F4. Regras em [`MODES.md`](../experimental/MODES.md).

---

## 4. Um sistema por vez

Hoje quase tudo está aberto no minuto zero. Só presentes, trocas e Só Legendary têm bloqueio. A proposta é **esconder sem apagar dados** (D-05), em dois grupos: uns aparecem por progresso; Liga Dev, ligas privadas, trocas, presentes e Sprints ficam fora do menu até haver população.

| Sistema | Quando aparece | Observação |
|---|---|---|
| Pack, carta e saldo de BITS | Desde o início | |
| Repo do Dia | Desde o início, sem conta | Depende da D-04 |
| Coleção | Depois do primeiro pack | Abre em grade, não em tabela |
| Batalha Aberta | Com 3 cartas | Única liga visível no começo |
| Vantagem de tipo | Dentro da primeira luta | Mostrar só os tipos em campo |
| Missões e login diário | No fim da primeira sessão | É o convite para amanhã |
| Desafio por link | Depois da primeira batalha | Quem recebeu um link entra direto |
| Torre | Depois da primeira batalha | Fica dentro de Batalha |
| Stamina | Quando a primeira carta chega a 40 | Antes disso não há penalidade (GG-BATTLE-002) |
| Forja e fragmentos | No primeiro fragmento | Sem fragmentos é uma tela vazia |
| Ranked, Common e Equilibrada | Depois de 5 batalhas | |
| Diversidade | Com cartas de 3 linguagens e 5 batalhas | |
| Só Legendary | Com 3 Legendary | Já pede cartas e BITS |
| Rankings | Depois de 5 batalhas | Sem a parte de Sprints |
| Treino, vitrine e conjuntos | Com 10 cartas | |
| Presentes e trocas | Fora do menu até haver população | Depois, nível 5, como hoje. A mediana dos jogadores é nível 2 |
| Liga Dev, ligas privadas e Sprints | Fora do menu até haver população | Condições em [`RETENTION_AND_SOCIAL.md`](RETENTION_AND_SOCIAL.md) |

As ligas de batalha citadas são as seis atuais. A GG-ECON-003 reduz para três, e os gatilhos acompanham essa mudança. Os números são hipóteses. O [funil](../product/ANALYTICS.md) deve corrigi-los.

**Regras:**
- Quem já usou ou já tinha acesso a um sistema não perde nada.
- Esconder é tirar do menu. O endereço direto continua funcionando.
- No máximo uma novidade por sessão, com uma frase e um botão.
- O menu do primeiro dia tem até 5 itens: Hoje, Packs, Coleção, Batalha e Perfil. "Hoje" só entra com o Repo do Dia. Packs reúne loja e inventário. A Wiki vai para Ajuda, dentro do Perfil.
- "Comprar BITS, em breve" sai. Promete algo que não está decidido (D-10).

---

## 5. Abertura de pack

É a melhor parte do jogo. A regra é **não redesenhar**: tirar o que está na frente.

### Manter

- Rasgar com gesto ou toque, com som e vibração.
- A melhor carta por último.
- Suspense que cresce: 0,45 s na Rare, 1,3 s na Epic e 1,9 s na Legendary.
- "Revelar todas" sempre à mão.
- Chances reais antes de comprar e de abrir.
- Versão curta para quem pede menos movimento no sistema.

### Corrigir

| Problema | Como deve ficar | Tarefa |
|---|---|---|
| **Feito em 24/12/2026.** Durante a abertura, a lista, a barra de abas e os avisos somem, e o pack encolhe até os botões caberem | Nada sobre o pack durante a abertura | GG-UI-002 |
| **Feito em 24/12/2026.** O primeiro passo pede o pack inicial aberto; carta de visitante não conta | Só completa ao abrir o pack inicial | GG-UI-002 |
| **Feito em 24/12/2026.** Conquista e desejo esperam o fim da abertura; nível já esperava | Avisos só depois da última carta | GG-UI-002 |
| A garantia de Legendary pendente mostra 15% em vez de 100% | "Legendary garantida neste pack" | GG-PACK-001 |
| A carta não diz por que é rara | Uma linha: seguidores, estrelas e projeto principal | GG-CARD-003 |
| Frase genérica em inglês, sem relação com a pessoa | Projeto em destaque ou frase honesta sobre o perfil | GG-CARD-003 |
| O melhor momento não tem botão de compartilhar | Botão no resumo, com imagem da carta | GG-GROWTH-003 |
| O resumo mostra "+50 XP" a quem não tem conta | Mostrar só o que a pessoa recebe | GG-UI-005 |
| "Adicionar à coleção" sugere que a carta ainda não é da pessoa | "Continuar", fixo na parte de baixo da tela | GG-UI-005 |

### Regras para pular

1. **Pular é permitido desde a primeira vez.** O botão fica visível durante toda a abertura.
2. **Pular nunca muda o sorteio** e nunca esconde o resumo.
3. **O minigame é opcional.** Aparece uma vez, com a opção de não ver mais, e a escolha fica guardada.
4. **Comprar e abrir é um toque só.** Sem segunda confirmação.
5. **Em lote de até 5 packs**, "Revelar todas" passa direto pelas cartas comuns e para em Epic, Legendary, Signature e desejos.
6. **Todo atalho de toque tem tecla.** Falta um para "Revelar todas".

Hoje cada pack custa 5 toques no inventário ou 7 comprando. A meta da GG-PACK-002 é abrir 5 packs em até 6 toques. Preços e chances ficam em [`PACKS_AND_ECONOMY.md`](PACKS_AND_ECONOMY.md).

---

## 6. Replay da batalha

**Hoje o replay é longo, entrega o final e não explica o resultado.** Regras do combate em [`BATTLE.md`](BATTLE.md).

| Ponto | Hoje | Meta |
|---|---|---|
| Duração padrão, mediana | 2 min 52 s (600 batalhas simuladas) | 30 a 40 s |
| Botão "2×" | Acelera perto de 9 vezes e corta golpe e som | Rótulo igual ao efeito |
| Velocidade escolhida | Volta ao normal a cada luta | Fica guardada |
| Vida e placar | Mudam antes do golpe | Mudam no impacto |
| Saldo no topo | No playtest, subiu no turno 3 e revelou a vitória | Só muda no resultado |
| Resultado | Dano, passivas e momentum por carta | Causa, carta decisiva e próximo passo |
| No celular | Todos os botões visíveis em 320 px, desde 24/12/2026 (GG-UI-001) | Cumprida. Falta um aparelho físico |

### Como caber em 35 segundos

Proposta inicial para a GG-BATTLE-003. Precisa ser medida com 600 batalhas simuladas.

| Trecho | Tempo | O que aparece |
|---|---:|---|
| Apresentação | 4 s | Os dois times, a ordem e a vantagem de tipo principal |
| Cada duelo | até 5 s | Golpes repetidos viram um só movimento. Crítico, passiva decisiva e virada ficam |
| Cada nocaute | 1,5 s | Pausa curta e entrada da próxima carta |
| Golpe final | 4 s | Câmera próxima, som e silêncio breve |

Uma luta 3 contra 3 tem de 3 a 5 duelos. A conta dá de 27,5 a 40,5 s.

**Três modos:** *Resumo* (padrão), *Completo* e *Pular*. O log detalhado continua, fechado no celular.

**O resultado responde três perguntas** (GG-BATTLE-004):
1. **Por quê?** "O Python deles tinha vantagem sobre o seu JavaScript."
2. **Quem decidiu?** Uma carta em destaque, com o que ela fez.
3. **E agora?** "Lutar de novo", com o mesmo time e a mesma ordem.

---

## 7. Celular

A base é boa: barra de abas com área segura, instalação como aplicativo, zoom liberado e vibração. O problema está nas telas densas.

| Tela | Medido em 375 px | Meta |
|---|---|---|
| Replay | **Feito em 24/12/2026 (GG-UI-001).** Botões de 44 px inteiros na tela a partir de 320 px | Duas linhas: banco de cartas em cima, controles embaixo. As cartas em luta encolhem com a altura da tela |
| Log da batalha | **Feito em 24/12/2026.** Fechado por padrão; aberto, cobre 280 px até a pessoa fechar | Abrir de baixo, até metade da tela |
| Montar time | Primeira carta em 1.754 px e botão de lutar em 723 px | Três espaços lado a lado, cartas logo abaixo e botão fixo no rodapé |
| Loja | Primeiro pack em 840 px, fora de uma tela de 812 | Um pack inteiro visível sem rolar |
| Coleção | Abre em tabela de 9 colunas | Grade de 2 colunas, com a escolha guardada |
| Boas-vindas | 1.755 px de conteúdo numa janela de 672 px | Cabe sem rolar |
| Textos | 36 usos de 7 a 9 px | Mínimo de 13 px na interface e 11 px dentro da carta |
| Alvos de toque | Remover carta tem 24 px; filtros, cerca de 28 px | 44 px, ou 24 px com espaço livre em volta |

**Regra de aceite:** toda tela do caminho principal funciona em 320, 375 e 430 px, com uma mão e sem rolagem lateral. Falta testar em aparelhos reais, principalmente no Safari.

---

## 8. Acessibilidade

**O que já é bom:** foco preso nas janelas, anel de foco visível, abertura jogável pelo teclado, contraste ajustado nos textos secundários e raridade reconhecível pela forma, não só pela cor.

| Falha | Quem fica de fora | Critério de aceite | Tarefa |
|---|---|---|---|
| Replay e resultado não se apresentam como janela. O Tab alcança a página de trás | Teclado e leitor de tela | Foco entra, fica e volta | GG-UI-007 |
| A batalha é muda para leitor de tela | Pessoas cegas | Anunciar nocautes, placar e resultado, não cada golpe | GG-UI-007 |
| Só o contador de cartas é anunciado na revelação | Pessoas cegas | Anunciar nome, raridade e linguagem ao virar | GG-UI-007 |
| E-mail e senha só têm texto de exemplo dentro do campo | Leitor de tela e memória curta | Rótulo sempre visível | GG-UI-007 |
| O minigame e partículas da batalha ignoram "reduzir movimento" | Sensibilidade a movimento | Sem repetição infinita nem piscar rápido | GG-UI-007 |
| No replay, a raridade é só cor de borda | Daltonismo | Usar a mesma gema da carta | GG-UI-007, GG-ART-001 |
| Explicações só aparecem ao passar o mouse | Quem usa toque | Abrir com um toque | GG-CARD-003 |
| Abas e filtros não dizem qual está ativo | Leitor de tela | Estado informado e visível sem depender de cor | GG-UI-007 |

A grade compartilhável do Repo do Dia usa 🟩 para fase vencida e ⬛ para fase perdida, nunca vermelho contra verde. As duas se distinguem pelo brilho. Leitores de tela reais ainda não foram testados.

---

## 9. Áudio

A estrutura é boa: um só controlador, volume e mudo guardados no navegador, som liberado no primeiro toque. **O que falta é ligar o que já existe:** 24 sons no projeto, 7 em uso e 17 parados. Não há música.

| Momento | Hoje | Proposta |
|---|---|---|
| Rasgar, suspense, Epic e Legendary | Tem som próprio | Manter |
| Golpe, crítico e nocaute | Som sintetizado | Manter. No Resumo, tocar só nos momentos que ficam |
| Vitória | Som sintetizado | Comparar com `battle_win` e ficar com um |
| Comprar pack | Silêncio | `purchase` |
| Resgatar BITS | Silêncio | `currency_gain` |
| Pôr e tirar carta do time | Silêncio | `deck_add` e `deck_remove` |
| Subir de nível e conquista | Silêncio | `success_chime`, já em uso em outro lugar |
| Passar o mouse, abrir e fechar janela | Silêncio | Continuar em silêncio e apagar os arquivos |

**Regras:** som confirma uma ação ou marca um momento raro. Nada toca sem um toque anterior. Nenhuma informação existe só no som. O volume inicial deve cair de 100% para cerca de 60%. A única música prevista é um tema curto de batalha, com volume separado (GG-AUDIO-001).

---

## 10. Direção de arte

### Auditoria: a carta é de um jogo, a página é de um painel

O conjunto foi avaliado no código e em imagens locais. O juízo estético é do auditor. A meta é que uma pessoa de fora diga "é um jogo" em 5 segundos.

| Funciona e vira base | Enfraquece |
|---|---|
| Moldura chanfrada da carta | Quase todo o resto usa caixa arredondada com borda cinza |
| Material próprio para cada raridade | Na batalha, a carta vira outro retângulo, sem moldura, título nem passiva |
| Grafo de commits como medidor de raridade | O grafo não aparece fora da carta e do logo |
| Código de série e frase em formato de commit | Emoji faz papel de arte em telas principais |
| Logo: cápsula cortada por uma linha de git | 6 gradientes diferentes em títulos de página |
| Quatro fontes com papéis claros | O botão principal muda de cor conforme a tela |
| | 30 packs usam o mesmo desenho com outra cor |

O estudo original da carta está em [`visual-proposta.html`](../visual-proposta.html).

### Três direções comparadas

| Critério | Terminal | Loja de cartas | **Mesa de Commits** |
|---|---|---|---|
| Ideia | Tudo parece linha de comando | Vitrine quente, papel, feltro e embalagem | O grafo de commits é a mesa onde as cartas são jogadas |
| Primeira impressão | "Ferramenta de dev" | "Jogo de cartas" | "Jogo de cartas sobre código" |
| Quem não programa | Afasta | Acolhe | Entende: pontos ligados por linhas |
| Celular | Fraca: texto pequeno e denso | Boa | Boa, se o grafo ficar no fundo |
| Aproveita o que existe | Pouco | A carta e o pack | Carta, logo, raridade e pack |
| Risco | Virar piada interna | Perder o tema | Poluir a tela com linhas |
| **Veredito** | Usar só em detalhes, como o código de série | Usar só a sensação de objeto físico | **Recomendada** |

### Mesa de Commits: princípios

1. **A carta é o objeto mais bonito da tela.** O resto recua.
2. **O grafo mostra estado.** Ponto aceso é feito, ponto vazio falta, linha é ordem. Se não informa nada, sai.
3. **Uma forma para tudo.** O chanfro da carta vale para painel, botão e pack.
4. **Uma cor de ação.** Violeta quer dizer "toque aqui" em todas as telas.
5. **Raridade é material, não enfeite.** Dourado e roxo de raridade nunca pintam botão ou título.
6. **O tema aparece nas coisas, não nas frases.** Quem não programa entende sem conhecer git.
7. **Quieto por padrão, intenso no raro.** Brilho e tremor ficam para Epic, Legendary e golpe final.

### Como a ideia aparece no jogo

| Peça | Tradução |
|---|---|
| **Mesa** | Fundo quase preto com um grafo muito discreto. A linha principal guia o olhar até a ação |
| **Carta** | A mesma em pack, coleção, time, batalha e imagem compartilhada. Três tamanhos: completa, compacta e ficha |
| **Pack** | Um lote de commits fechado. Cada família tem emblema e textura próprios: linguagem, região, época, repositório e evento |
| **Montar time** | Três pontos na linha: Abertura, Meio e Fechamento. A carta encaixa no ponto |
| **Batalha** | Dois ramos frente a frente. Cada nocaute fecha um ponto. O vencedor entra na linha principal |
| **Repo do Dia** | Três fases são três pontos no caminho até o lançamento |
| **Resultado** | A linha mostra onde a luta virou, com a frase de causa ao lado |
| **Sequência** | Um ponto por dia. Dia perdido fica vazio e a linha continua |

### O que parar de fazer

- Gradiente em título de página.
- Cor nova de botão para cada área.
- Emoji como ícone ou ilustração.
- Caixa dentro de caixa.
- Redesenhar a carta para cada tela.
- Brilho, pulso ou partícula em item comum.
- Informação essencial em texto de 7 a 10 px.
- Piada em inglês no lugar de um fato sobre a pessoa.

---

## 11. Design system resumido

Base para a GG-ART-001. As cores da marca e as fontes já existem em `src/app/globals.css` e `src/app/layout.tsx`. Os contrastes foram calculados pela fórmula da WCAG.

### Cor

| Papel | Valor | Uso | Contraste |
|---|---|---|---|
| Mesa | `#06060b` | Fundo da página | |
| Painel | `#0d0d16` | Superfície principal | |
| Painel elevado | `#151522` | Janela, item ativo | |
| Texto | `#faf9fc` | Títulos e corpo | 18,4:1 no painel |
| Texto secundário | `#a19eb6` | Apoio | 7,4:1 no painel |
| **Ação** | `#7c4dff` | Fundo do botão principal | 4,8:1 com texto branco |
| Ação em texto | `#a684ff` | Link e item ativo | 6,8:1 no painel |
| Marca | `#ff4fa3` | Logo, foco e Signature | 6,4:1 no painel |
| Progresso | `#3ddc97` | Ponto aceso, ganho, concluído | 10,9:1 no painel |
| Perda (novo) | `#ff6b6b` | Vida baixa, derrota, erro | 7,0:1 no painel |

Dois ajustes saem desta conta:
- **Botão:** o gradiente atual termina em rosa, onde o texto branco cai para 3,0:1. Violeta liso passa no mínimo de 4,5:1. É uma recomendação: muda a marca e pede o aval do dono.
- **Texto violeta:** `#7c4dff` como texto fica em 4,0:1 no painel. Usar `#a684ff`.

As cores de raridade continuam as da carta: `#9aa3b5`, `#4ade80`, `#4f9dff`, `#c56bff` e `#ffc83d`. O verde de Uncommon é próximo do verde de progresso, por isso raridade sempre leva gema ou nome. Cor de linguagem só aparece no emblema da linguagem.

### Tipografia

| Papel | Fonte | Tamanho no celular / desktop |
|---|---|---|
| Título de página | Unbounded 800 | 24 / 36 px |
| Título de bloco | Chakra Petch 700 | 18 / 22 px |
| Corpo e botão | Chakra Petch 400 a 600 | 16 / 16 px |
| Apoio | Chakra Petch 500 | 13 / 14 px |
| Números e código de série | JetBrains Mono | 13 px ou mais |
| Autógrafo da Signature | Caveat 700 | Só na carta |

### Forma, espaço e movimento

| Item | Regra |
|---|---|
| Chanfro | 6 px em selo, 10 px em botão, 16 px em carta e painel grande |
| Espaço | Múltiplos de 4. Entre blocos, 24 px no celular e 40 px no desktop |
| Toque | 44 px de altura mínima nos botões |
| Grafo de fundo | Até 12% de opacidade e sem animação contínua |
| Resposta ao toque | 120 ms |
| Troca de estado | 240 ms |
| Entrada de carta | 500 ms, exceto na revelação |
| Reduzir movimento | Troca simples de opacidade, sem tremor nem partícula |

### Componentes

| Componente | Regra |
|---|---|
| `Card` | Um desenho em três tamanhos. Hoje existem 4 versões |
| `Pack` | Um desenho para loja, inventário, visitante e abertura. Hoje existem 4 |
| Botão | Principal (violeta liso), secundário (contorno) e texto. Um principal por tela |
| Painel | Fundo `#0d0d16`, chanfro e uma borda. Sem painel dentro de painel |
| Linha de pontos | Time, passos, fases, sequência e raridade |
| Gema de raridade | A forma muda com a raridade. Sempre com nome acessível |
| Estado vazio | Uma frase e uma ação. "O cofre está vazio" não pode aparecer logo depois de ganhar cartas |
| Aviso | Um por vez e nunca durante revelação ou batalha |

### Ordem de adoção

1. **Junto com a F2:** cor de ação (se o dono aprovar), título de página e controles do replay. É barato e já aparece.
2. **Junto com a F4:** a tela do Repo do Dia nasce na nova direção e serve de prova.
3. **Na F8:** carta única na batalha, packs por família e o resto das telas (GG-ART-001).

Não vale redesenhar tudo antes do teste com pessoas. A arte não resolve a falta de motivo para voltar.

---

## 12. Leitura crítica por persona

**Tudo aqui é inferência**, cruzando o caminho atual com o que cada perfil costuma buscar. Serve para escolher quem convidar e o que observar.

| Persona | O que provavelmente pensa hoje | Onde pode sair | O que a meta resolve | O que continua em risco |
|---|---|---|---|---|
| **Visitante do Reddit** | "Mais um gerador de cartas? Por que preciso entrar?" | Na página inicial, em segundos | Carta visível, @ sem login e desafio sem conta | Resistência a gacha e ao uso de perfis reais. A página precisa dizer que nada é vendido e como sair do jogo |
| **Convidado por um amigo** | "Cadê o desafio que ele mandou?" | No cadastro, ao cair na Loja | O destino sobrevive e há time emprestado | Se o amigo parar, falta motivo próprio para ficar |
| **Sem GitHub** | "Quem são essas pessoas? Isso é para mim?" | Na primeira carta sem contexto | Linha que explica a pessoa e o projeto; linguagens como tipos | A própria carta não existe para esse perfil. O Repo do Dia precisa bastar |
| **Dev iniciante** | "Conheço Python, mas não estes nomes" | Ao ver a própria carta como Common | Descobrir projetos e ver Common útil no desafio | Raridade por seguidores pode soar como julgamento. O texto deve falar de alcance, nunca de competência |
| **Dev sênior** | "Bem feito. Qual é a decisão?" | No replay longo ou no minigame | Rival visível, causa do resultado e sessão curta | Atributos fictícios incomodam quem espera precisão. A tela deve dizer que é ficção |
| **Jogador de TCG** | "Escolho três cartas e assisto?" | Depois de 2 ou 3 lutas | Rival à vista e ordem que importa; sinergias depois | Profundidade ainda não provada. Sem decisões novas, chega ao fim rápido |
| **Competitivo** | "Perdi para tempo de jogo ou para estratégia?" | No Ranked vazio ou ao enfrentar bônus de lealdade | Mesmo desafio para todos e lealdade fora do Ranked (D-08) | Não há população para um ranking vivo. Não prometer isso agora |
| **Colecionador** | "Bonitas. O que completa um álbum?" | Quando a coleção abre em tabela | Grade, motivo da carta, retratos e conjuntos que terminam | 54% das cartas já criadas são Epic ou Legendary, herança das regras de março. Isso tira peso da raridade |
| **Casual** | "Muita coisa. O que faço agora?" | Nas boas-vindas ou no menu | Uma ação por tela e uma novidade por vez | Pode gostar do pack e nunca querer batalhar |
| **Só celular** | "Não consigo pular isto" | Na primeira batalha | Replay curto com controles visíveis e time montado com uma mão | Falta teste em aparelho real e não há aviso fora do jogo |
| **Veterano** | "Já vi tudo. Por que abrir hoje?" | No quinto toque de mais um pack | Desafio diário, abertura em lote e velocidade guardada | Vai notar qualquer coisa escondida. O acesso antigo precisa ser preservado |

**O que se repete:** quase todos perguntam "o que eu decido aqui?" ou "por que volto amanhã?". Melhorar a primeira sessão reduz perdas. A resposta às duas perguntas depende do Repo do Dia.

**Quem observar primeiro:** a GG-QA-001 pede metade devs e metade não devs. Vale incluir uma pessoa que joga TCG e duas que usem só o celular.

---

## 13. Como saber se melhorou

| Pergunta | Sinal | Meta |
|---|---|---|
| Entendem o jogo? | A pessoa explica em voz alta depois de 5 s | 4 de 5 no playtest (hipótese) |
| Chegam à batalha? | Toques da conta criada ao fim da luta | Até 10 |
| A primeira luta é justa? | Vitória nas 3 primeiras lutas | 60 a 70% |
| O replay cabe na sessão? | Mediana da duração padrão | 30 a 40 s |
| Jogam de novo? | Segunda batalha ou segundo desafio na mesma sessão | Medir a base antes de fixar |
| Voltam? | D1 e D7 no soft launch | D1 ≥ 20% e D7 ≥ 6% (D-06) |

O roteiro das sessões está em [`QA_AND_PLAYTESTS.md`](../testing/QA_AND_PLAYTESTS.md). A ordem de execução está no [Master Roadmap](../GIT_GACHA_MASTER_ROADMAP.md).
