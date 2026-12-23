# Crescimento: ciclo viral, textos e plano de lançamento

> Para que serve: dizer o que precisa existir antes de divulgar, o que as pessoas vão compartilhar, onde publicar e quando parar. Data: 23/12/2026.
> Quem já ocupa cada espaço está em [`MARKET.md`](MARKET.md). A definição das métricas é de [`ANALYTICS.md`](ANALYTICS.md). Tarefas em [`roadmap.json`](../planning/roadmap.json).

## O que importa

1. **Não divulgar ainda.** Desde março não entrou nenhuma conta nova, e quem chega hoje encontra barreiras no primeiro pack. Uma primeira impressão só acontece uma vez.
2. **O maior buraco é não responder "e a minha carta?".** `/card/<login>` dá 404 para quase todo dev, e chegar à própria carta leva 10 passos. Os projetos parecidos que cresceram pedem só o usuário do GitHub.
3. **A carta traz a visita. O Repo do Dia dá motivo para voltar.** O lançamento espera os dois (GG-GROWTH-002 e GG-PVE-002).
4. **As etapas dependem de tarefas prontas, não de datas.** O lançamento pequeno no Brasil decide se existe um lançamento grande.
5. **Um lançamento bom não resolve a falta de retorno.** Em um cálculo hipotético, cada 100 contas trariam só mais 11 por convite. O que sustenta o jogo é voltar amanhã.

**Como ler:** código entre colchetes, como [G1], é fonte externa. *Medido* é leitura nossa em 23/12/2026. *Proposta* é escolha nossa, sem fonte que a garanta.

---

## 1. Ciclo viral

```mermaid
flowchart LR
  A["Vê um link, uma grade ou um README"] --> B["Digita o usuário do GitHub"]
  B --> C["Vê a própria carta"]
  C --> P["Abre um pack grátis"]
  P --> D["Joga o Repo do Dia"]
  D --> E["Compara e compartilha"]
  E --> A
  D --> F["Cria conta para guardar"]
  F --> G["Volta amanhã"]
  G --> D
```

| Passo | Como está hoje | Tarefa que resolve |
|---|---|---|
| 1. Ver o link | Início, `/try` e `/challenge` não têm imagem de prévia. Carta, perfil e replay têm | GG-UI-004 |
| 2. Chegar | O botão principal é "Entrar". O pack grátis é o terceiro. A frase promete "batalhas de repositório", que não existem | GG-UI-004 |
| 3. Se ver | Não há campo para digitar o usuário. A página de carta leva 3,1 s e a imagem de 3,7 a 4,2 s (*medido*) | GG-GROWTH-002, GG-INFRA-003 |
| 4. Jogar | O pack de visitante para em 120 por hora. No celular, a lista "Primeiros passos" cobre o pack | GG-INFRA-002, GG-UI-002, GG-PVE-002 |
| 5. Entender e comparar | O resultado não explica por que a pessoa perdeu | GG-BATTLE-004 |
| 6. Compartilhar | A revelação do pack não tem botão. Nenhum link diz de onde veio a visita | GG-GROWTH-003 |
| 7. Entrar | O convite se perde no cadastro, e a pessoa termina na Loja | GG-GROWTH-001 |
| 8. Voltar | Não há motivo diário que independa da coleção | GG-PVE-002 |

---

## 2. O que construir antes de divulgar

### Condição de entrada

O lançamento só começa com tudo isto pronto. A lista vem das dependências da GG-GROWTH-004 e do caminho até ela.

| Pronto? | Tarefa | Por que segura o lançamento |
|:---:|---|---|
| Não | GG-CORE-001, nome público (D-01) | Trocar de nome depois custa links, imagens e memória das pessoas |
| Não | GG-GITHUB-001, missões só dentro do jogo | O jogo depende do login e da API do GitHub |
| Não | GG-SEC-001 e GG-SEC-002, dependências, conta e privacidade | Pessoas novas precisam de contato, exclusão e política de dados |
| Não | GG-UI-001, GG-UI-002 e GG-UI-003, celular e time | Quase todo link de rede social abre no celular (*suposição nossa*) |
| Não | GG-UI-004, página inicial com prévia | É o que aparece em cada link colado |
| Não | GG-GROWTH-002, própria carta sem login | É a porta de entrada |
| Não | GG-INFRA-002 e GG-INFRA-003, pico e cache | Ver a [seção 8](#8-modo-pico) |
| Não | GG-ANALYTICS-001, medição | Sem ela, o portão não pode ser calculado |
| Não | GG-PVE-001 e GG-QA-001, protótipo e playtest com 5 a 8 pessoas | Descobre as travas antes de 100 pessoas passarem por elas |
| Não | GG-PVE-002, Repo do Dia | É o motivo para voltar |

**Recomendação extra:** incluir também GG-GROWTH-003 (origem dos links) e GG-ADMIN-001 (aviso de falha). Elas não são dependência formal da GG-GROWTH-004. Sem a primeira, não dá para saber qual canal funcionou. Sem a segunda, uma queda à noite só aparece de manhã.

### Ideias que ficam fora por enquanto

| Ideia | Decisão proposta | Motivo |
|---|---|---|
| Página de duelo entre dois perfis | Não fazer antes do portão | Comparar perfis é espaço saturado. A grade do dia e o desafio por link já criam confronto |
| Imagem vertical para Stories | Só se as pessoas publicarem capturas de tela | O texto da grade custa menos |
| Ação do GitHub que grava a carta no repositório da pessoa | Depois do portão | Boa ideia de custo zero, mas serve a quem já ficou |
| Retrospectiva anual | GG-GROWTH-005, no ar até 01/12/2027 | A janela de 2026 já está ocupada |

---

## 3. O que as pessoas compartilham

`{jogo}` é o nome que sair da decisão D-01. Os textos valem em português. O inglês sai junto com cada tarefa.

### 3.1 Campo da página inicial

| Elemento | Texto |
|---|---|
| Título | Qual é a sua carta? |
| Campo | seu usuário do GitHub |
| Botão | Ver minha carta |
| Nota abaixo | Sem login. Ver a prévia não coloca você no jogo. |
| Próximo passo, depois da carta | Abrir um pack grátis |
| Segundo passo | Entrar e guardar minha carta |

### 3.2 Mensagens quando não dá certo

Culpar a pessoa errada derruba o teste. Em um projeto parecido, os dois primeiros comentários no Hacker News foram de gente que não conseguiu usar o próprio usuário [G1].

| Situação | Texto |
|---|---|
| Usuário não existe | Não achamos esse usuário no GitHub. Confira se digitou certo. |
| Organização | Isso é uma organização. Aqui as cartas são de pessoas. |
| Carta retirada | Esta carta não está disponível. |
| GitHub fora do ar ou no limite | O GitHub não respondeu agora. Seu usuário pode estar certo. Enquanto isso, jogue o Repo do Dia. |
| Perfil com poucos dados | Perfil discreto, carta pronta. Todo mundo começa em algum commit. |

### 3.3 Textos prontos para compartilhar

| Momento | Texto |
|---|---|
| Própria carta | Sou uma carta {raridade} no {jogo}. Qual é a sua? {link} |
| Própria carta, com projeto | Virei carta no {jogo}, com o projeto {projeto}. Qual é a sua? {link} |
| Repo do Dia vencido | Venci o {repo} na {n}ª tentativa. Consegue em menos? {link} |
| Vencido de primeira | Venci o {repo} de primeira. Sua vez: {link} |
| Repo do Dia perdido | O {repo} me segurou hoje. Três tentativas e nada. Sua vez: {link} |
| Pack | Acabei de tirar {nome}, do projeto {projeto}, no {jogo}. {link} |
| Desafio a um amigo | Montei um time de três devs e duvido que você passe. Abre no navegador: {link} |
| Replay | Olha o golpe que decidiu esta luta: {link} |

Regras para todos:

- Falar da **própria** conquista ou da carta de outra pessoa em tom positivo. Nunca "fraco" ou "ruim" sobre alguém real.
- Não mencionar automaticamente o dev retratado. Avisar pessoas de que "viraram carta" é spam.
- Nada de texto livre dentro das imagens.

### 3.4 A grade do Repo do Dia

O formato é definido em [`MODES.md`](../experimental/MODES.md). Exemplo:

```text
Repo do Dia #12 · curl
⬛🟩⬛
🟩🟩🟩  2/3
Sequência: 5
```

- Cada linha é uma tentativa. Cada quadrado é uma fase.
- Não mostra devs, linguagens nem ordem, porque isso entregaria a solução.
- **Dois botões: "Copiar resultado" e "Copiar com link".** O criador do Wordle deixou o link de fora de propósito, por estética e para não empurrar o compartilhamento [G2]. Medir qual botão as pessoas usam.
- Verde é fase vencida e preto é fase perdida, para não depender de separar vermelho de verde. Conferir a leitura no playtest, nos temas claro e escuro.

### 3.5 Postagens do dono

| Lugar | Texto ou roteiro |
|---|---|
| X, com vídeo de 15 a 20 s | Digite seu usuário do GitHub e veja sua carta. Depois, tente vencer o repositório do dia com oito devs emprestados. Sem login. {link} |
| LinkedIn, com imagem | Fiz um jogo em que devs reais do GitHub são cartas. Todo dia, um projeto open source vira um desafio de dois minutos, igual para todo mundo. Quero saber onde você travou. {link} |
| Grupo de WhatsApp ou Discord | Pessoal, preciso de gente para testar meu jogo. É no navegador, leva dois minutos e não pede cadastro. Me conta onde ficou confuso? {link} |
| TabNews | Escrever à mão. Roteiro: por que fiz, como garanto chance igual para todo dev, um erro que cometi, quanto custa, uma pergunta no fim |
| Show HN | Escrever à mão, em inglês. A moderação pede para não usar IA nem para revisar [G3] |

O vídeo mostra três coisas, nesta ordem: digitar o usuário, a carta aparecer, vencer o desafio. Usar a carta do próprio dono, não a de famosos.

### 3.6 Bônus por compartilhar

Hoje o primeiro compartilhamento paga 100 BITS, uma vez por conta. Isso inclui copiar o código para o README. As regras do GitHub tratam de atividade incentivada por créditos e brindes [G4]. Por isso, o bônus do README sai em GG-GROWTH-003. **Nunca** premiar estrela, voto ou comentário em outra plataforma.

---

## 4. Carta no README: regras técnicas

O README é um canal lento e duradouro. Também é o que mais derruba projetos pequenos: endereços de dois geradores conhecidos responderam erro 402 no nosso teste (*medido*). Um README que ainda aponte para eles deve mostrar imagem quebrada.

### Como o GitHub trata a imagem

- As imagens passam por um intermediário chamado Camo, que esconde quem está vendo [G5]. **Não dá para contar pessoas pela imagem.** Contar cliques no link em volta dela.
- O Camo respeitou o `max-age` da origem nas 16 imagens que lemos (*medido*). Não é garantia do GitHub.
- A Vercel consome o `s-maxage` e não o repassa quando `Cache-Control` é o único cabeçalho de cache [G6]. A nossa rota declara `max-age=3600, s-maxage=86400`. O GitHub enxerga **1 hora**, não 24.

### Regras

| Regra | Motivo |
|---|---|
| Usar `max-age=86400` | A carta muda pouco. A folga cresce 24 vezes |
| Mudar o endereço quando algo importante mudar, por exemplo `?v=temporada` | Atualiza sem baixar o tempo de cache |
| Nunca devolver erro: para carta inexistente ou banco fora, uma imagem genérica com código 200 e cache curto | Hoje a rota devolve 404, que vira imagem quebrada no perfil da pessoa |
| Usar PNG | SVG no Camo fica sem script e sem imagem externa. A foto teria de ir embutida |
| Não consultar o GitHub a cada visita | Protege a cota |
| Invalidar a imagem na hora quando uma carta for retirada | Critério já previsto em GG-INFRA-003 |
| O link em volta da imagem leva a origem: `/card/<login>?src=readme` | É a única forma de medir o canal |

**Conta de capacidade** (*estimativa*: README sempre visto, uma cópia no Camo, imagem de 150 KB e limites do plano grátis da Vercel [G7]):

| `max-age` | Buscas por README por mês | READMEs até 1 milhão de requisições | READMEs até 100 GB |
|---|---:|---:|---:|
| 1 hora, atual | 720 | 1.390 | 930 |
| 24 horas | 30 | 33.300 | 22.200 |

As duas primeiras regras e a da imagem genérica cabem como critério extra da GG-INFRA-003, que já mexe no cache da carta.

---

## 5. Prévia de link: regras técnicas

| Lugar | Exigência que importa | Fonte |
|---|---|---|
| WhatsApp | Imagem de até **600 KB**, com pelo menos 300 px de largura. Tags nos primeiros 300 KB da página | [G8] |
| LinkedIn | Pelo menos 1200×627, até 5 MB | [G9] |
| Discord | Aceita PNG, JPG, GIF, WebP e AVIF. SVG não está na lista. Guarda por cerca de 30 minutos | [G10] |
| X | Proporção 2:1 no cartão grande. A página oficial antiga saiu do ar, e o dado veio de resumo de busca | [G11] |

**Padrão único (*proposta*):** PNG ou JPEG de 1200×630, com **menos de 300 KB**.

- Tags: `og:title`, `og:description`, `og:url`, `og:image` com endereço completo, largura, altura, texto alternativo e `twitter:card=summary_large_image`.
- Deixar os 5% de cima e de baixo sem nada essencial, porque o X corta.
- Texto legível com 400 px de largura: nome, raridade e um número.
- Liberar os robôs de prévia no `robots.txt` e no firewall.
- **Medir o peso real.** O PNG público de um concorrente tinha 667.916 bytes (*medido*), acima do limite do WhatsApp. O nosso ainda não foi medido.

| Página | Título | Descrição |
|---|---|---|
| `/` | Um repositório por dia. Devs de verdade como cartas. | Digite seu usuário do GitHub, veja sua carta e jogue. Sem login. |
| `/try` | Abra um pack grátis de devs reais | Cinco cartas sorteadas do GitHub. Sem cadastro. |
| `/challenge/<id>` | {nome} desafiou você | Monte um time de três devs e responda. |
| Repo do Dia | Repo do Dia #{n}: {repo} | Oito devs emprestados, três tentativas. Igual para todo mundo. |

O texto de `/` só vale com o Repo do Dia no ar. Antes disso: "Colecione devs de verdade do GitHub".

**Mapa do site:** listar páginas do jogo. Não listar a prévia de quem não joga e marcar essa prévia como `noindex`.

---

## 6. Regras das comunidades

Ler a regra na página oficial no dia de publicar. Regras mudam.

| Lugar | Pode | Derruba | Fonte |
|---|---|---|---|
| **TabNews** | Projeto próprio, com "Pitch" no título e explicação de como foi feito | Texto só comercial, manipular votos, apagar e publicar de novo | [G12] |
| **Show HN** | Algo que se testa na hora, de preferência sem cadastro, com o autor presente | Página de espera, pedir voto ou comentário a amigos | [G13] |
| **Hacker News em geral** | Publicar o próprio trabalho parte do tempo | Texto gerado ou editado por IA | [G14] |
| **Product Hunt** | Pedir opinião | **Pedir voto**, premiar voto, mensagem em massa | [G15] |
| **dev.to** | `#showdev`, em tom de comunidade | Post que só aponta para outro lugar. Texto de IA para promover | [G16], [G17] |
| **Lobsters** | Quem já participa. Entrada por convite | Autopromoção de conta nova | [G18] |
| **GitHub** | Imagem e link no próprio README | Atividade ligada a brindes, propaganda em issues dos outros | [G4] |
| **r/webdev** | Projeto próprio no sábado, segundo um espelho não oficial | Outros dias | A confirmar no site |
| **r/programming, r/brdev e Discords brasileiros** | Regra não encontrada | Tratar como "não postar" até ler e, no Discord, falar com a moderação | — |

### O que rendeu no TabNews

Amostra de 11 posts, escolhida pela busca. Não prova causa.

| Post | TabCoins | Gancho |
|---|---:|---|
| Quanto vale o seu código no GitHub? [G19] | 48 | Pergunta pessoal com número em reais |
| Jogo de luta entre devs [G20] | 35 | Derrota do próprio autor e convite para desafiar |
| Git City: a queda do banco [G21] | 30 | Bastidor técnico |
| Perfil vira carta [G22] | 1 | Texto curto, sem bastidor |

**Lição:** "transformei perfis do GitHub em cartas" já não é novidade lá. Levar uma pergunta, um conflito ou um número concreto.

---

## 7. Plano de lançamento

Nenhuma etapa tem data fixa. Cada uma abre quando a anterior fecha.

```mermaid
flowchart TD
  A["Etapa A: preparar"] --> B["Etapa B: playtest com 5 a 8 pessoas"]
  B -- "pedem o próximo" --> C["Etapa C: soft launch no Brasil"]
  B -- "ninguém pede" --> X["Mudar ou abandonar o Repo do Dia"]
  C --> D{"Portão D-06"}
  D -- "D1 de 20% ou mais e D7 de 6% ou mais" --> E["Etapa D: abertura internacional"]
  D -- "D1 entre 10% e 20%" --> F["Iterar uma vez e repetir"]
  F --> C
  D -- "D1 abaixo de 10%" --> P["Parar de adicionar recursos"]
  E --> G["Etapa E: manter"]
```

### Etapa A: preparar

- **Tarefas:** fases F1, F2 e F3, mais o protótipo GG-PVE-001.
- **Fecha quando:** a lista da [seção 2](#2-o-que-construir-antes-de-divulgar) que não depende do playtest está pronta.

### Etapa B: playtest

- **Tarefa:** GG-QA-001, com o roteiro de [`QA_AND_PLAYTESTS.md`](../testing/QA_AND_PLAYTESTS.md).
- **Pessoas:** 5 a 8, metade devs. Assistir em silêncio.
- **Fecha quando:** há pelo menos 5 sessões anotadas e uma decisão sobre o Repo do Dia. Se seguir, construir a GG-PVE-002.

### Etapa C: soft launch no Brasil

- **Tarefa:** GG-GROWTH-004. Custo previsto de R$ 160 a R$ 240 por mês no período. Detalhes em [`COSTS.md`](COSTS.md).
- **Antes de abrir:** planos pagos e avisos de falha ligados. Teste de carga com 500 pessoas em ambiente de desenvolvimento.

| Onda | Onde | Só avança se |
|---|---|---|
| 1 | Conhecidos do dono e comunidades em que ele já participa, com regra lida | Erros na prévia abaixo de 5%. Nenhuma trava que impeça terminar o desafio |
| 2 | X com vídeo e LinkedIn com imagem | O jogo aguentou o pico sem perder visitante |
| 3 | TabNews, um post, de preferência terça ou quarta (*proposta*) | Fim da etapa |

- **Meta de amostra:** 100 a 300 pessoas de fora que terminaram um desafio. Conhecidos do dono testam na onda 1, mas não entram na conta do portão. Se 30% dos visitantes terminarem, são cerca de 330 a 1.000 visitas (*hipótese*).
- **Fecha quando:** 100 ou mais pessoas terminaram e já se passaram 7 dias para o grupo medido.

### O portão

| Resultado | Decisão |
|---|---|
| D1 de 20% ou mais **e** D7 de 6% ou mais | Seguir para a etapa D e as fases F6 e F7 |
| D1 entre 10% e 20% | Iterar uma vez, com uma hipótese escrita, e repetir a etapa C |
| D1 abaixo de 10% | Parar de adicionar recursos |

**Cuidado com a amostra.** Com 100 pessoas, 20 que voltam dão D1 de 20%, com intervalo de 95% entre 13% e 29%. Com 6 que voltam no dia 7, o intervalo vai de 3% a 12% (*cálculo nosso*). Perto da linha, juntar mais gente antes de decidir. D1 acima de 20% com D7 abaixo de 6% conta como "iterar", porque só um dos dois passou.

### Etapa D: abertura internacional

Só depois do portão.

| Canal | Como | Expectativa honesta |
|---|---|---|
| **Show HN** | Conta pessoal com histórico. Título literal. Link direto para jogar. Ficar 4 horas respondendo | Mediana histórica de 2 pontos. Em novembro de 2026, 2,7% passaram de 50 [G23], [G24] |
| **dev.to** | Artigo técnico sobre sortear com chance igual entre milhões de contas | Leitura lenta, sem pico |
| **Reddit** | Só onde a regra permitir | Foi o motor do GitFut, segundo o autor |
| **Product Hunt** | Por último, com material visual pronto | Votos em projetos parecidos foram de 0 a 123 |

Um estudo de 188 mil posts viu a maior chance de passar de 50 pontos na segunda-feira às 00:00 UTC, que é domingo às 21 h de Brasília [G23]. É correlação. Se o post não andar, não apagar nem repetir logo.

### Etapa E: manter

- Um bastidor por mês, com números reais.
- Temas da semana escolhidos por arquivo (GG-EVENT-001).
- Retrospectiva de 2027 (GG-GROWTH-005): dados fechados até 20/11 (*proposta*) e no ar até 01/12/2027. Depende dos retratos de carta (GG-CARD-002), que precisam começar cedo.

---

## 8. Modo pico

**O que quebra primeiro não é o dinheiro.** São o limite de 120 packs de visitante por hora e a cota do GitHub. Cem mil visitas em um dia custariam menos de US$ 2 com cache de borda. A conta está em [`COSTS.md`](COSTS.md).

| Limite | Número | Efeito |
|---|---:|---|
| Pack de visitante | 120 por hora | O visitante seguinte é recusado |
| Cota do GitHub | 5.000 requisições por hora por usuário autenticado [G25] | Com 2 a 4 chamadas por usuário novo, de 1.250 a 2.500 prévias novas por hora, gastando tudo (*cálculo*) |
| Reserva de packs | Cobre cerca de 3 packs | Depois disso, cada pack espera o GitHub |

O Git City mostra o risco: com cerca de 500 pessoas ao mesmo tempo, o banco caiu duas vezes. O autor resolveu com um retrato estático gerado a cada 5 minutos e servido da borda [G21].

### Preparar (GG-INFRA-002 e GG-INFRA-003)

1. Repo do Dia servido como página em cache. É igual para todos, então não precisa de consulta por pessoa.
2. Prévia de cada usuário guardada por 24 h.
3. Reserva de 500 a 2.000 sorteios para os packs de entrada.
4. Recusa por limite geral não gasta a tentativa da pessoa.

### Durante o pico

| Sinal | Ação | Texto para a pessoa |
|---|---|---|
| Packs no limite | Levar ao Repo do Dia | Muita gente abrindo packs agora. O Repo do Dia está livre. |
| Cota do GitHub perto do fim | Só mostrar cartas já guardadas | O GitHub pediu uma pausa. Novas cartas voltam às {hora}. |
| Banco lento | Servir só páginas em cache e desligar a prévia nova | Estamos com muita gente. O desafio de hoje continua no ar. |
| Limite da hospedagem perto do fim | Aumentar o cache e avaliar o plano | Nenhum |

**Nunca criar contas extras no GitHub para somar cota.** A Star History fez isso em 2025. O GitHub revogou tokens antigos legítimos e bloqueou as contas envolvidas [G26].

---

## 9. Respostas às críticas esperadas

São pontos para o dono responder com as próprias palavras. Não colar texto pronto no Hacker News.

| Crítica | Pontos da resposta | Só vale depois de |
|---|---|---|
| "Commits e seguidores não medem qualidade" | Concordar. É um jogo, não avaliação profissional. A raridade vem de seguidores, com bônus por estrelas, e a carta mostra o motivo | GG-CARD-003 |
| "Vocês pediram permissão a essas pessoas?" | Não uma a uma. O jogo usa perfis públicos, e qualquer dev pode sair pela página de remoção. Informar o contato | GG-SEC-002 |
| "Isso é gacha, logo é aposta?" | Nada é vendido. Pack e moeda só se ganham jogando. O Repo do Dia não tem sorteio de carta. Não entrar em debate jurídico | — |
| "Isso incentiva spam no GitHub" | Nenhuma recompensa depende de commit, PR, issue ou estrela | GG-GITHUB-001 |
| "Meu trabalho é privado e a carta sai fraca" | Reconhecer o limite. O jogo só vê o que é público. No Repo do Dia todos usam os mesmos devs emprestados | GG-PVE-002 |
| "É mais um perfil que vira carta" | A carta é a entrada. O jogo é o desafio diário | GG-PVE-002 |
| "Parece feito por IA" | Contar o que foi feito e como. Mostrar uma decisão difícil, como a do sorteio com chance igual | GG-ART-001 ajuda |
| "Minha carta está errada" | Agradecer, conferir e corrigir em público | — |
| "Não quero aparecer" | **Remover primeiro, conversar depois** | — |

As perguntas legais têm dono próprio: [`PRIVACY_AND_LICENSING.md`](PRIVACY_AND_LICENSING.md).

### Pessoas reais

- O link de remoção aparece em toda carta pública, não só no rodapé.
- A prévia não guarda dado além do cache e respeita quem pediu para sair.
- Rótulos descrevem a carta, nunca a pessoa.
- Divulgação usa a carta do dono e de amigos que aceitaram.

---

## 10. Métricas

**A métrica que manda:** jogadores por semana que terminam pelo menos 3 desafios em dias diferentes (WAC3). O resto do funil serve para achar o gargalo.

| Métrica | Conta | Bom | Parar e corrigir |
|---|---|---:|---:|
| Prévia concluída | Prévias prontas ÷ visitantes | 50% ou mais | menos de 30% |
| Tempo até a carta | 3 em cada 4 pessoas | até 5 s | mais de 10 s |
| Erro na prévia | Falhas ÷ tentativas | menos de 1% | mais de 5% |
| Compartilhamento | Prévias compartilhadas ÷ prévias | 8% ou mais | menos de 3% |
| Visita por compartilhamento | Visitas com origem ÷ compartilhamentos | 1,5 ou mais | menos de 0,5 |
| Visitante vira conta | Contas ÷ visitantes | 10% ou mais | menos de 4% |
| **D1 e D7** | Quem voltou ÷ quem terminou o primeiro desafio | **20% e 6%** | **D1 abaixo de 10%** |
| Pedidos de remoção | Pedidos ÷ 1.000 prévias | Acompanhar | Qualquer aumento |

As metas são *proposta*, exceto D1 e D7, que são o portão (D-06). O tempo de 5 s é o que toleramos em um dia real. A GG-GROWTH-002 pede até 3 s com o GitHub normal. Referência para a conversão: o Git City declarou 5.700 logins para 21.669 visitantes, ou 26% [G27]. Tratar como teto.

**Eventos:** os da GG-ANALYTICS-001: `landing_view`, `own_card_preview`, `signup_completed`, `battle_finished`, `daily_finished`, `share_clicked` e `session_start`. A origem do link entra com a GG-GROWTH-003. Não registrar o usuário digitado, só o resultado. Pagamento automático não conta como atividade.

### Quanto o compartilhamento ajuda

`K = compartilhamentos por conta × visitas por compartilhamento × contas por visita`

| Cenário hipotético | K | 100 contas viram |
|---|---:|---:|
| 0,5 × 2 × 0,10 | 0,10 | cerca de 111 |
| 0,5 × 3 × 0,20 | 0,30 | cerca de 143 |

Com K abaixo de 1, o jogo não cresce sozinho. O compartilhamento amplia cada pico. Por isso o retorno vale mais que um canal a mais.

### Depois de cada onda

1. Qual canal trouxe gente que **terminou** um desafio, não só visita?
2. Em que passo mais gente saiu?
3. Quais foram as três frases mais repetidas nos comentários?
4. O que muda antes da próxima onda?

---

## 11. Limites deste plano

- As taxas de bom e ruim são escolhas nossas. Não encontramos referência pública de retenção para jogos parecidos.
- Os números do Git City e do GitFut são declarados pelos autores.
- Regras de r/programming, r/brdev e Discords brasileiros não foram lidas.
- O peso das nossas imagens e o uso atual da carta em READMEs não foram medidos.
- O comportamento do Camo é observação de um dia.
- O plano supõe que o Repo do Dia passe no playtest. Se não passar, este documento muda.

---

## 12. Fontes

Todas acessadas em **23/12/2026**. Clique no código para abrir.

| Código | Fonte | Data da página |
|---|---|---|
| [G1] | Hacker News, Epic Dev Battles | 07/04/2025 |
| [G2] | Game Developer, palestra do criador do Wordle na GDC | 2022 |
| [G3] | Hacker News, dicas da moderação para Show HN | Editado em 28/03/2026 |
| [G4] | GitHub, políticas de uso aceitável | Sem data |
| [G5] | GitHub, endereços anônimos de imagem | Sem data |
| [G6] | Vercel, cabeçalhos de cache | Sem data |
| [G7] | Vercel, plano Hobby | 12/11/2026 |
| [G8] | Meta, prévia de links no WhatsApp | Sem data |
| [G9] | LinkedIn, ajuda sobre imagens de link | Revisão "há 3 anos" |
| [G10] | Discord, prévia de links | Sem data |
| [G11] | X, cartão com imagem grande. Página antiga, lida por resumo de busca | Sem data |
| [G12] | TabNews, perguntas frequentes. Ver também os [termos de uso](https://www.tabnews.com.br/termos-de-uso) | Sem data |
| [G13] | Hacker News, regras do Show HN | Sem data |
| [G14] | Hacker News, diretrizes | Sem data |
| [G15] | Product Hunt, como promover | 01/11/2026 |
| [G16] | dev.to, etiqueta `showdev`. Ver também os [termos](https://dev.to/terms) | Sem data |
| [G17] | dev.to, regras para textos com IA | Sem data |
| [G18] | Lobsters, sobre | Sem data |
| [G19] | TabNews, quanto vale o seu código | 05/08/2025 |
| [G20] | TabNews, jogo de luta entre devs | 21/02/2026 |
| [G21] | TabNews, autor do Git City: a queda do banco | 28/03/2026 |
| [G22] | TabNews, perfis em cartas | 02/03/2026 |
| [G23] | Análise de Show HN com 188 mil posts | 23/04/2026 |
| [G24] | API de busca do Hacker News, contagem própria | 23/12/2026 |
| [G25] | GitHub, limites da API REST | Sem data |
| [G26] | Star History, mensagem aos usuários | 28/03/2025 |
| [G27] | TabNews, autor do Git City: 12 primeiros dias | 03/03/2026 |

Os dados do GitFut e dos votos no Product Hunt têm fonte em [`MARKET.md`](MARKET.md#7-fontes).

[G1]: https://news.ycombinator.com/item?id=43609758
[G2]: https://www.gamedeveloper.com/marketing/josh-wardle-reflects-on-the-the-unconventional-road-to-wordle-s-success
[G3]: https://news.ycombinator.com/item?id=22336638
[G4]: https://docs.github.com/en/site-policy/acceptable-use-policies/github-acceptable-use-policies
[G5]: https://docs.github.com/en/authentication/keeping-your-account-and-data-secure/about-anonymized-urls
[G6]: https://vercel.com/docs/caching/cache-control-headers
[G7]: https://vercel.com/docs/plans/hobby
[G8]: https://developers.facebook.com/documentation/business-messaging/whatsapp/link-previews/
[G9]: https://www.linkedin.com/help/linkedin/answer/46687
[G10]: https://docs.discord.com/developers/link-previews/overview
[G11]: https://dev.twitter.com/cards/types/summary-large-image
[G12]: https://www.tabnews.com.br/faq
[G13]: https://news.ycombinator.com/showhn.html
[G14]: https://news.ycombinator.com/newsguidelines.html
[G15]: https://help.producthunt.com/en/articles/17734384-5-how-to-promote-your-launch-and-what-to-avoid
[G16]: https://dev.to/t/showdev
[G17]: https://dev.to/guidelines-for-ai-assisted-articles-on-dev
[G18]: https://lobste.rs/about
[G19]: https://www.tabnews.com.br/AndreVsemR/pitch-ja-parou-pra-pensar-quanto-vale-o-seu-codigo-no-github
[G20]: https://www.tabnews.com.br/samdeoliveira/criei-um-mortal-kombat-de-devs-e-o-filipe-deschamps-e-um-boss-impossivel
[G21]: https://www.tabnews.com.br/shrizzon/500-pessoas-online-banco-offline-a-historia-de-como-quase-perdi-a-git-city
[G22]: https://www.tabnews.com.br/felizardo27/git-card-seu-perfis-do-github-em-cartas-colecionaveis-retro
[G23]: https://danfking.github.io/blog/2026/04/23/show-hn-by-the-numbers/
[G24]: https://hn.algolia.com/api/v1/search?tags=show_hn
[G25]: https://docs.github.com/en/rest/using-the-rest-api/rate-limits-for-the-rest-api
[G26]: https://www.star-history.com/blog/a-message-to-github-star-history-users
[G27]: https://www.tabnews.com.br/shrizzon/12-mil-devs-r1-586-de-receita-0-de-marketing-os-12-primeiros-dias-da-git-city
