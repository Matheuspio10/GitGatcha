# GitGacha · Development Center

Ferramenta administrativa local em português. Requer Git, Node 22+ e as dependências normais do projeto. Não usa credencial, banco ou serviço de IA. Não fica em uma rota do jogo.

## Uso diário

1. Na raiz, abra Iniciar-Central.cmd ou execute `npm run central`. O atalho abre o navegador. No terminal use o endereço impresso, a partir de http://127.0.0.1:47854. Encerre com Ctrl+C no terminal original ou Encerrar-Central.cmd.
2. Veja a origem e a data dos números. Em Retenção e F5 informe só coortes externas maduras. Salve a leitura. Registre a decisão em Decisão F5 e confirme a resposta do dono em Decisões. O cálculo não libera fases. Na tarefa GG-GROWTH-004 registre o veredito explícito do dono no campo verdict. Só DONE com SEGUIR libera a fila posterior a F5.
3. Abra uma missão, gere o prompt e copie para Codex ou Claude Code. A integração usa arquivos e terminal. Não envia nada a provedores. Ctrl+K procura em documentação, registros e tarefas.
4. Em Backlog edite ou crie tarefas. Use um ID como GG-AREA-001. Coloque um item por linha em arquivos, dependências e critérios. Ordem vazia mantém a tarefa fora da fila. Arraste no Kanban e confirme no editor. No celular abra a tarefa e mude o estado. Para concluir registre evidência pública depois de verificar todo o aceite.
5. Registre bugs, observações, testes e sessões nas seções correspondentes. Nunca cole credenciais, dados individuais ou nomes nos formulários. A edição do plano e das decisões é pública. Os registros complementares ficam privados.
6. Consulte o histórico local e exporte em Dados e backups. JSON contém plano e registros, CSV apenas tarefas e Markdown traz o relatório privado. Imprimir usa o diálogo do navegador. Guarde os arquivos privados em local protegido.

## Arquivos e recuperação

A autoridade do plano é docs/planning/roadmap.json. O campo opcional evidence registra a conferência. A central executa scripts/roadmap.mjs em cópia temporária e confere o Markdown após gravar. Edição externa requer npm run roadmap. O aviso de revisão aparece em até 12 segundos com a tela visível. Recarregue e reaplique alterações em conflito. Fechar um formulário descarta alterações não salvas.

docs/private/central/ guarda records.json, history.jsonl, server.json e snapshots anteriores às gravações. Cada backup contém plano e registros com checksum SHA-256. O checksum detecta corrupção acidental. O histórico registra revisão anterior, posterior, ação e nome do backup. Nenhuma cópia inclui o banco ou o código. Não há expiração automática. Se o projeto estiver numa pasta sincronizada com a nuvem, estes arquivos também serão sincronizados. Privado aqui significa excluído do Git e da interface pública. Não existe criptografia adicional nem autenticação entre usuários locais. Use só em computador confiável e feche após usar.

Use Criar backup e Restaurar em Dados e backups. Importar recebe o JSON exportado e substitui os dois conjuntos após confirmação. O servidor cria outra cópia antes da troca. Limite de 3,6 MB para o estado. O diário pending.json permite voltar à versão anterior após interrupção. Se houver divergência externa durante a recuperação, preserve uma cópia da pasta e confira os arquivos manualmente antes de reconciliar. Caso lock permaneça após uma falha, confira o PID e só remova o arquivo com todos os processos da central encerrados. Para JSON oficial ilegível, preserve o original, recupere uma cópia válida do controle de versão, regenere o Markdown e só então restaure o snapshot desejado.

## Terminal

Rode na raiz. Os arquivos de entrada são JSON UTF-8.

```sh
npm run central:status
npm run central:next
npm run central:validate
npm run central:test
npm run central:report
npm run central:backup
npm run central:cli -- docs
npm run central:cli -- search retenção
npm run central:cli -- show GG-INFRA-001
npm run central:cli -- note GG-INFRA-001 "Evidência, pendência e próxima ação"
npm run central:cli -- update GG-INFRA-001 docs/private/patch.json
npm run central:cli -- backups
npm run central:cli -- restore NOME REVISAO
npm run central:cli -- lab tools/dev-center/scenario.json
```

O patch tem a forma `{"revision":"HASH_DE_STATUS","fields":{"status":"IN_PROGRESS"}}`. O comando note grava um registro privado. O relatório também é privado. Comece a sessão conferindo estado, missão, decisões e dependências. Termine com testes, documentação, evidências, validação e a próxima ação. A alteração manual por agente deve respeitar a mesma revisão e evitar gravações simultâneas com o editor.

## Interpretação

As simulações não acessam jogadores. Cartas usam computeRarity e computeCardStats. Batalhas usam syntheticDeveloper, statInputsOf, toBattleCard e resolve3v3Battle. A data sintética é fixa. Cada trio usa três cartas distintas de um conjunto de 180 por lado, condicionadas à faixa de seguidores e à raridade final, com linguagem imposta. O IC de Wilson mede a variação entre partidas condicionada aos conjuntos. Mude a semente para investigar sensibilidade. As contagens de passivas incluem ambos os lados. O cenário de ATK arredonda antes do treino. Comparações reutilizam os sorteios e a semente de combate, mas os eventos podem consumir números aleatórios diferentes.

Packs usam as definições locais, rarityForSlot, packAtLeastOdds e applyPity. O mínimo substitui a posição mais baixa como no serviço. Frequências contam cartas, probabilidades analíticas contam packs. Não há amostragem de perfis, promoção por estrelas, duplicatas, estoque ou falhas de rede. A primeira espera começa no início da simulação. Economia é um fluxo hipotético com gastos antes de compras. Custos são cenários. GitHub e meta usam contagens manuais. Não representam monitoramento contínuo.

A central aceita um cálculo pesado por vez, até 100 mil repetições e quatro minutos. Cancelar ou sair da página encerra o processo filho. Consulte REPORT.md para diagnóstico e limites.
