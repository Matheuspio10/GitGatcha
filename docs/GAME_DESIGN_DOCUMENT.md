# Documento de Game Design

> Como o jogo deve funcionar, sistema por sistema. Alvo, não retrato: o que já existe está em [`CURRENT_STATE_AUDIT.md`](CURRENT_STATE_AUDIT.md). 23/12/2026.
> Cada sistema diz se é **hoje**, **ajuste** ou **novo**.

## 1. O jogo em um minuto

Um gacha: devs reais do GitHub são cartas, e você abre packs para descobrir quem vem. Repositórios reais são desafios. Todo dia, um repositório aparece com três fases à vista, e você escolhe três devs, na ordem certa, para vencê-lo. Com o que descobre, monta sua coleção e sua stack para as batalhas permanentes.

```mermaid
flowchart TD
  V["Vejo a minha carta"] --> P["Abro um pack"]
  P --> D["Repo do Dia: 2 a 3 min"]
  D --> A["Descubro um projeto"]
  A -- "pack de prêmio" --> P
  P --> C["Coleção e álbuns"]
  C --> S["Monto minha stack"]
  S --> B["Batalhas e Torre, com rival à vista"]
  B --> P
  D --> G["Compartilho a grade"]
  G --> V
  D -- amanhã --> D
```

## 2. Ciclos

| Ciclo | Duração | Decisão central | Recompensa | Motivo para continuar | Estado |
|---|---|---|---|---|---|
| **Micro** | 1 min | Qual carta resolve este problema? | Resultado explicado | "Quase deu" | ajuste |
| **Diário** | 3 a 5 min | Três devs contra o Repo do Dia | Projeto novo, sequência, 1 pack | O próximo é amanhã | novo |
| **Estratégico** | 5 a 10 min | Que stack montar para este rival? | BITS, XP | Testar outra composição | ajuste |
| **Semanal** | 20 a 30 min | Até onde subo a Torre com o tema da semana? | BITS, selo | Tema novo na segunda | ajuste |
| **Temporada** | 8 semanas | Em que stack me especializar? | Edição da temporada | Elo e álbum | ajuste |
| **Permanente** | meses | O que vale a pena colecionar? | Álbuns, edições, história | "Eu tinha esta antes" | novo |

Hoje o jogo depende demais do pack: de duas a três das três missões diárias exigem abrir um. No alvo, o pack é **prêmio** do ciclo diário, não o ciclo.

## 3. Cartas

### Anatomia
Cada campo precisa ajudar a **decidir**, a **lembrar** ou a **descobrir**. O que não faz nenhum dos três sai.

| Campo | Serve para | Estado |
|---|---|---|
| Nome, @, foto | Lembrar | hoje |
| **Projeto em destaque** e uma linha sobre ele | Descobrir | novo |
| **Motivo da raridade** ("Epic: 1.800 seguidores") | Entender | novo |
| Linguagem com ícone e cor | Decidir | hoje |
| Passiva com números | Decidir | hoje |
| ATK, DEF, HP | Decidir | hoje |
| Título | Lembrar, com humor gentil | ajuste |
| Edição e data do retrato | Lembrar | novo |
| Frase genérica em inglês | Nada | remover |

Não entram agora: velocidade, iniciativa, custo, resistências, habilidade ativa. Cada um somaria leitura sem somar escolha enquanto a batalha é automática.

### Raridade
Cinco níveis, por faixa de seguidores, com bônus por estrelas. **Fica como está**, porque a raridade precisa caber num filtro de busca do GitHub para o sorteio ser justo.

O que muda é separar conceitos que hoje se confundem:

| Conceito | De onde vem | Onde aparece |
|---|---|---|
| Notoriedade | Seguidores e estrelas | Raridade |
| Chance no pack | Tabela por posição | Tela do pack |
| Força em batalha | Fórmula de status e, acima dela, o encaixe na stack | Montador |
| Valor de coleção | Edição, data, álbum | Coleção |
| Beleza | Acabamento e moldura | Carta |

### Classes e arquétipos
Não atribuir profissão. Um perfil público não diz se alguém é de backend ou de segurança, e errar isso sobre uma pessoa real incomoda. O papel em batalha vem da **família da linguagem**, que é um fato. Quem quiser um arquétipo escolhe o próprio ao reivindicar a carta.

Detalhes, dados e modelo: [`CARDS_AND_GITHUB.md`](systems/CARDS_AND_GITHUB.md).

## 4. Batalha

Três contra três, automática, com ataques simultâneos. **O motor fica.** A escolha acontece antes da luta e passa a ter informação.

| Regra | Hoje | Alvo |
|---|---|---|
| Rival | Secreto | Três opções, com linguagem, raridade e ordem à vista |
| Sinergia | 4 linguagens | 6 famílias: +8% com duas, +16% com três. Time misto como alternativa |
| Ordem | Se perde | Salva, e explicada |
| Stamina | Pune a segunda luta | Só abaixo de 40, com aviso |
| Lealdade | Até +25% | Cosmética no Ranked, teto de +5% fora |
| Resultado | Tabela de dano | Uma causa em uma frase |
| Replay | Quase 3 min | De 30 a 40 s |
| Ligas | 6 | 3 com propósito: Common, Open e Ranked (GG-ECON-003, a simular) |

### Build Your Stack

| Família | Linguagens | Identidade |
|---|---|---|
| Web | JavaScript, TypeScript, HTML, CSS | Rajadas e resistência |
| Sistemas | C, C++, Rust, Go | Abertura forte e dano que ignora defesa |
| Dados | Python, Jupyter | Recuperação |
| JVM e .NET | Java, Kotlin, C# | Cresce com o tempo |
| Scripts | Ruby, PHP, Shell | Viradas |
| Mobile | Swift, Dart | Esquiva e segunda chance |

São as famílias usadas na simulação. Stacks famosas (MERN, LAMP) dependem de framework e banco, que o perfil não informa com segurança. Entram como **desafios** ("monte uma equipe web com scripts"), não como regra de sinergia.

Cartas neutras ganham um papel: contam como curinga de qualquer família, mas nunca como a segunda carta dela sozinhas. *Hipótese, a simular em GG-SYNERGY-001. Na regra testada até aqui, neutras não têm família.*

Matemática, passivas e o que foi testado e rejeitado: [`BATTLE.md`](systems/BATTLE.md).

## 5. PvE

| Modo | Papel | Estado |
|---|---|---|
| **Repo do Dia** | Ritual e porta de entrada | novo |
| **Torre** | Desafio da semana com a própria coleção. Ganha destaque na Arena | hoje |
| **Batalha rápida** | Treino da stack | ajuste |
| **Hackathon** | Partida longa sem coleção | depois do portão |

Especificação dos modos novos: [`MODES.md`](experimental/MODES.md).

## 6. PvP

- **Assíncrono sempre.** O rival é um time gravado. Funciona com cinco pessoas.
- **Times gerados completam** quando faltar gente, e o jogo avisa.
- **Ranked por draft** é o formato competitivo de longo prazo: todos escolhem do mesmo conjunto, sem vantagem de coleção.
- Ranked atual continua, com rival à vista e lealdade desligada.

## 7. Packs, duplicatas e economia

- **Sorteio uniforme** dentro do filtro. Regra que não muda.
- **Chance na tela = chance na regra**, com garantia e bônus incluídos.
- **Duplicata quase não acontece** num universo de milhões. Por isso não há proteção contra ela: vira fragmento e soma um contador.
- **Escolher alguém específico** é papel da Forja. Ela precisa ficar alcançável para quem joga pouco.
- **Uma moeda (BITS) e um recurso (fragmentos).** Nada de moeda nova.
- **Só recebe quem aparece.** Prêmio fica guardado e vira convite de volta.
- **Sequência pausa, não zera.**

Tabelas, garantia, simulação por tipo de jogador e valores-alvo: [`PACKS_AND_ECONOMY.md`](systems/PACKS_AND_ECONOMY.md).

## 8. Progressão

| Escala | O que a pessoa percebe |
|---|---|
| Uma luta | Entendi por que ganhei |
| Um pack | Conheci alguém |
| Um dia | Venci o repositório e a sequência subiu |
| Uma semana | Subi a Torre e completei uma página do álbum |
| Uma temporada | Minha stack tem nome, e tenho a edição do período |
| Meses | Tenho cartas de antes da fama |

Os títulos de nível podem brincar com carreira (*Hello World, First Commit, Maintainer, Open Source Legend*), mas evitam cargos como Junior e Senior, para ninguém ler como avaliação.

## 9. Coleção (GitDex)

- Abre em **cartas**, não em tabela.
- **Álbuns finitos** de 8 a 12 espaços, ligados a repositórios vencidos ou a temas. Cada espaço aceita qualquer dev que cumpra a condição, para nunca depender de uma pessoa específica.
- Busca por projeto, linguagem e edição. Favoritos e trava contra troca.
- Página pública opcional.

## 10. Primeira sessão

| Momento | O que acontece |
|---|---|
| 5 s | Uma carta real na tela e o campo "digite seu @" |
| 30 s | Minha carta |
| 1 min | **Abro um pack grátis**, sem conta |
| 2 min | "Um repositório precisa de você": Repo do Dia, com time emprestado |
| 4 min | Resultado, projeto apresentado e outro pack de prêmio. Só aqui o jogo pede uma conta |
| 5 a 10 min | Primeira batalha com as próprias cartas, vencível |
| Amanhã | Novo repositório |

Quem não tem GitHub pula a própria carta e começa pelo pack. **O pack vem primeiro porque é a cara do jogo** (D-12). Detalhes e regra de aparição dos sistemas: [`PLAYER_EXPERIENCE.md`](systems/PLAYER_EXPERIENCE.md).

## 11. Social e comunidade

Primeiro o que funciona sozinho: grade, carta, replay e desafio por link. Liga Dev, ligas privadas, trocas e presentes continuam prontos, escondidos até haver gente. Sem chat livre. Critérios para reabrir: [`RETENTION_AND_SOCIAL.md`](systems/RETENTION_AND_SOCIAL.md).

## 12. Regras sobre pessoas reais

1. Atributos são ficção inspirada em números públicos. A tela diz isso.
2. Título e texto sobre alguém são positivos ou neutros.
3. Sair é simples e definitivo.
4. Nenhuma recompensa por atividade no GitHub.
5. Nunca vender item com nome ou rosto de dev.

Mais em [`PRIVACY_AND_LICENSING.md`](product/PRIVACY_AND_LICENSING.md).

## 13. Teste de toda ideia nova

Uma ideia só entra no roadmap se responder bem a cinco perguntas:

1. Que decisão interessante ela cria?
2. Funciona com um jogador?
3. Só faz sentido neste tema?
4. Qual é a versão de papel ou de uma rodada?
5. O que sai para ela entrar?

As 40 mecânicas avaliadas estão no [laboratório de inovação](experimental/INNOVATION_LAB.md).
