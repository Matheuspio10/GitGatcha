# GitGacha · Relatório da central local

23/12/2026 · branch feat/central-local · base fb634b7 · GG-ADMIN-002 em TESTING. Retrato daquela data. Em 24/12/2026 a branch foi atualizada para a main na PR #89, com 337 testes do jogo e 5 da central passando.

## Decisão executiva

A primeira pergunta é se alguém volta por vontade própria. No retrato de 23/12 havia 20 contas da leva de março, uma com ação voluntária desde outubro e nenhum cadastro novo no período de 60 PRs de outubro e novembro. A pequena amostra não permite atribuir causas. Esses números vêm de docs/RELATORIO_EXECUTIVO.md e docs/product/ANALYTICS.md, não de uma leitura atual. Os pagamentos automáticos invalidam a movimentação de BITS como indicador de atividade.

A aquisição pode estar sofrendo com a necessidade de explicar o jogo antes de mostrar algo pessoal. Teste a identificação com a própria carta e meça a passagem de prévia para desafio. Na retenção, a hipótese é que a pessoa não identifica qual decisão mudaria uma derrota. Observe cinco a oito pessoas sem orientá-las, registre o primeiro atrito e pergunte o que fariam diferente. Uma troca de carta consciente e o retorno espontâneo no dia seguinte têm mais valor diagnóstico que minutos na tela. Referências em docs/testing/QA_AND_PLAYTESTS.md e docs/experimental/MODES.md.

### Cinco pontos fortes

1. Identidade ligada a pessoas e projetos reais, documentada em GAME_VISION.
2. Sorteio uniforme com cobertura estatística em devSampler.test.ts.
3. Motor reproduzível e independente do banco em battleResolver.ts e balanceSim.ts.
4. Histórico de moeda protegido por bitsLedger e testes de invariantes.
5. Plano com dependências, critérios e geração verificável em scripts/roadmap.mjs.

### Cinco riscos prioritários

1. O agendamento de backup e a restauração precisam de evidência recente. A PR local #79 é posterior ao retrato usado na justificativa de GG-INFRA-001. Reconfira a data no remoto autorizado antes de tratar 02/01 como prazo certo.
2. Dependências e autenticação com pendências de revisão em GG-SEC-001.
3. Atividade automática confundida com retorno, tratada em GG-ANALYTICS-001 e GG-ECON-001.
4. Primeira sessão móvel, preservação da equipe e replay com atritos registrados em GG-UI-001 a 003.
5. A busca do GitHub limita aquisição sob pico. Preço e capacidade atuais continuam desconhecidos. Veja docs/product/COSTS.md e GG-INFRA-002.

### Cinco oportunidades e como medir

1. Mostrar a própria carta cedo e medir prévia → primeira partida.
2. Corrigir a jornada móvel e medir término sem ajuda.
3. Explicar a derrota e medir se a pessoa consegue propor outra escalação.
4. Testar Repo do Dia com equipe emprestada e medir D1, D7 e WAC3.
5. Comparar composições em várias sementes e confrontar as previsões com escolhas humanas.

Medir ações voluntárias e observar primeiras sessões deveria ter precedido a expansão social. Ligas, eventos, mercado e monetização carecem de evidência de público recorrente. Adie novas expansões até a decisão de F5. D-04 aprovou o foco no Repo do Dia, sem comprovar diversão. D-01 e D-10 dependem do dono antes de divulgação e cobrança. As demais decisões mantêm as recomendações do plano, incluindo os limiares de D-06.

## Próximas dez tarefas em ordem oficial no retrato

1. GG-INFRA-001 · comprovar o backup, alertas e restauração isolada.
2. GG-SEC-001 · revisar Next e autenticação.
3. GG-GITHUB-001 · retirar recompensas por atividade externa.
4. GG-ADMIN-001 · alertar sobre falhas.
5. GG-ANALYTICS-001 · contar pessoas com ação voluntária.
6. GG-ECON-001 · corrigir pagamentos a inativos.
7. GG-UI-001 · tornar o replay utilizável no celular.
8. GG-UI-002 · desobstruir o pack no tutorial.
9. GG-UI-003 · preservar equipe e ordem.
10. GG-BATTLE-001 · tornar as primeiras batalhas vencíveis.

A fila em Missões recalcula dependências ao vivo. A primeira ação recomendada é conferir a evidência de backup e preparar o ensaio de restauração em ambiente descartável. A central nunca opera o banco. Qualquer acesso à produção exige autorização específica.

## Experimento reproduzido

Rode npm run central:cli -- lab tools/dev-center/scenario.json. A amostra sintética usou 100.000 partidas, semente 1234, fórmula fame, três lendárias neutras contra três raras Python, sem treino ou lealdade, stamina cheia, mesmo motor 3v3. A equipe A venceu 75.630 vezes (IC 95% de 75,36% a 75,90%). A equipe B venceu 24.370 (24,10% a 24,64%). Com B neutra, A venceu 92,08%. O ganho de B foi de 16,45 pontos percentuais. Houve 100 mil eventos de sinergia de tipo. A troca inclui passivas, tipo e sinergia. Atribuir todo o ganho à sinergia isolada seria indevido. O intervalo é condicional ao conjunto de cartas. Não use uma semente para determinar o equilíbrio real. Teste outros conjuntos, inverta os lados e examine escolhas de jogadores antes de mudar fórmulas.

## Implementação e cobertura

O manual explica abertura, encerramento, agentes, edição, exportação e recuperação. O servidor Node usa HTTP local, Zod, tsx, React para ícones Lucide e módulos JavaScript. Nenhuma dependência nova no projeto. A documentação da central e o registro arquitetural descrevem o isolamento.

Arquivos novos em tools/dev-center incluem index.mjs, store.mjs, model.mjs, lab.mjs, app.mjs, style.css, index.html, test.mjs, scenario.json, README.md e REPORT.md. Também foram criados .vercelignore, os dois atalhos .cmd e docs/decisions/ADR-0002-local-center.md. Alterações em package.json, AGENTS.md, CLAUDE.md, docs/PROJECT_STATUS.md, docs/architecture/DEV_CENTER.md, docs/planning/roadmap.json e no Markdown gerado. O jogo permaneceu intacto.

A revisão local incluiu código dos simuladores, catálogo, garantia, regras de sorteio, documentos selecionados, inventário de rotas e testes. Não foi uma revisão linha a linha de todo o repositório e dos projetos de referência. O inventário Sistemas vincula evidências e o estado de validação. A referência histórica é a auditoria de 23/12 baseada em 075c6ea.

## Verificação e limites

- 283 testes do jogo passaram. A suíte local da central cobre CLI, arquivos temporários, revisão obsoleta, recuperação, ciclos, IDs duplicados, limiares e reprodutibilidade.
- Chrome headless em cópia temporária. Painel em 1920, 1366, 1280, 768, 390, 375 e 320 px. Navegação em 375 e 1280 px, criação e edição, troca de coluna pelo editor, filtro, busca, recarga, bug, cálculo F5, batalha, gravação e cancelamento. Importação, restauração e recusas de origem e revisão foram exercitadas pela API local.
- Next build com o compilador padrão gerou 66 páginas na cópia isolada sem arquivos de ambiente e sem a central. Não foram encontradas referências administrativas nos arquivos estáticos examinados. A tentativa alternativa com Webpack falhou na cadeia de importação de node:crypto do perfil. Não houve alteração no jogo para esse compilador.
- A central administrativa usa português. Não foram testados o jogo bilíngue no navegador, dispositivo físico, leitor de tela, impressão, execução por duplo clique, arraste físico ou o site publicado. Não houve acesso a produção, CI remoto, credenciais ou teste de concorrência do jogo. Nenhuma regra transacional do jogo mudou.
- A coleta de GitHub, custos, analytics e meta é manual. Não há ingestão contínua, simulação jogável do Repo do Dia, avaliação causal de habilidades isoladas, execução autônoma de agentes ou teste de carga com milhares de tarefas. Os backups são locais. Confira retenção e proteção da pasta no computador.
- Permanecem pendentes validação no ambiente publicado com autorização e revisão humana. Sem push, PR, merge ou deploy.
