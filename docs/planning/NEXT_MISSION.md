# Próxima missão

> Cole o bloco abaixo numa sessão nova. Vale para qualquer agente. Reescreva este arquivo ao terminar a missão.

```text
Você vai fechar a base da fase F1 no Git Gacha, começando por GG-INFRA-001 e depois GG-GITHUB-001.

ANTES DE COMEÇAR
Leia AGENTS.md, docs/PROJECT_STATUS.md e as duas tarefas em docs/planning/roadmap.json. Confira a branch
e se há trabalho de outra sessão na pasta. Se houver, use uma cópia isolada (git worktree).
Pergunte ao dono se ele já jogou a segunda versão do protótipo em /lab/daily-repo e o que achou. A resposta entra em
GG-PVE-001: com graça, a tarefa vira DONE; sem graça, uma rodada de ajuste vem antes desta missão.

OBJETIVO
O jogo não perder dados em silêncio e não premiar atividade no GitHub.

O QUE ENTREGAR (uma branch e uma PR em português por tarefa, merge só com OK do dono)
- GG-INFRA-001: aviso quando o backup falhar ou parar de rodar, e uma restauração de teste em banco
  descartável, anotada em docs/backup.md. A chave privada fica com o dono: ele roda o passo que a usa.
- GG-GITHUB-001: trocar as missões que pagam por commit, PR, issue ou estrela por missões do próprio jogo,
  sem tirar nada que alguém já ganhou.

LIMITES
- Produção só com OK do dono, a cada vez, para escrever ou ler.
- Nunca passar uma URL de banco real em --shadow-database-url.
- BITS só por addBits e spendBits. Prazo: 21/02/2027, quando o GitHub pode desativar o backup agendado.

PRONTO QUANDO
- Os critérios de aceitação das duas tarefas foram cumpridos e conferidos.
- tsc, lint e testes passam. test:concurrency também, se BITS foi tocado.

AO TERMINAR
Atualize roadmap.json, rode npm run roadmap, atualize docs/PROJECT_STATUS.md e reescreva este arquivo
para GG-ADMIN-001 e GG-ANALYTICS-001. Diga o que não foi testado.
```
