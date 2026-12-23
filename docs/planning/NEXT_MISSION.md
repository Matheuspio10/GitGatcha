# Próxima missão

> Cole o bloco abaixo numa sessão nova. Vale para qualquer agente. Reescreva este arquivo ao terminar a missão.

```text
Você vai executar a fase F1 do Git Gacha: "Integridade e confiança".

ANTES DE COMEÇAR
Leia, nesta ordem: AGENTS.md, docs/PROJECT_STATUS.md, docs/planning/roadmap.json (tarefas com
phase "F1") e docs/private/SECURITY_AUDIT.md (só existe neste computador; não copie detalhes
dele para PR, commit ou documento público). Confira se o git está limpo e se a main está
atualizada. Rode tsc, lint e testes para ter um ponto de partida.

OBJETIVO
Fechar o que tem prazo, risco de plataforma ou número enganoso, sem recurso novo.

RODADAS (uma branch e uma PR em português para cada; não faça merge sem meu OK)

1. GG-INFRA-001, prazo 02/01/2027. Aviso quando o backup falhar ou atrasar. Prepare o roteiro da
   restauração numa branch descartável do Neon e me diga exatamente o que só eu posso fazer
   (chave privada e console). Um commit na main já reinicia a contagem de inatividade.
2. GG-SEC-001. Atualize next e next-auth para as versões corrigidas mais próximas. Gere o lock com
   npm 10.9.2. Liste o que mudou e o que preciso conferir no login em preview.
3. GG-GITHUB-001 (decisão D-02). Troque as missões de atividade no GitHub por missões dentro do
   jogo. Quem já tem uma missão antiga aberta não pode perder o prêmio do dia.
4. GG-ADMIN-001. Aviso por webhook para erro 500, etapa do cron com falha e reserva vazia. O cron
   responde erro quando uma etapa falhar. Nenhum dado pessoal no aviso.
5. GG-ANALYTICS-001. Tabela de eventos conforme docs/product/ANALYTICS.md, com expurgo, e um
   script de leitura agregada. Pagamento automático não conta como atividade. É tamanho M: pode
   virar mais de uma PR.
6. GG-ECON-001 (decisão D-03). Prêmio de Sprint, Liga e temporada guardado por 7 dias e pago no
   resgate. Fechamento continua idempotente. Conta que não aparece não recebe.

GG-SEC-002 também é da F1, mas fica fora desta missão: tem prazo de 30 dias e é a 14ª da fila.

REGRAS
- Só a branch dev do Neon. Produção, nem leitura, sem meu OK naquele momento.
- Migrações aditivas. Nunca use --shadow-database-url com banco real.
- Se uma decisão D-xx não estiver respondida, use a recomendação do roadmap.json e me avise.
- Rode npm run test:concurrency nas rodadas 3 e 6.
- Confira as telas em 375 e 1280 px, nos dois idiomas.

AO FIM DE CADA RODADA
Atualize roadmap.json, rode npm run roadmap, atualize docs/PROJECT_STATUS.md e o documento do
sistema. DONE só com todos os critérios de aceitação conferidos.

AO FIM DA MISSÃO
Me diga: o que mudou, o que foi testado e como, o que não foi, o que depende de mim e qual é a
próxima tarefa. Reescreva docs/planning/NEXT_MISSION.md para a fase F2 (primeira sessão sem
quebras), começando por GG-UI-001, GG-UI-002 e GG-UI-003.
```
