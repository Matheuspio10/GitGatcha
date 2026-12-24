# Backup diário do banco

O workflow [`.github/workflows/backup.yml`](../.github/workflows/backup.yml) roda todo dia às 06:30 UTC e também pode ser disparado à mão pela aba **Actions → Database backup → Run workflow**.

1. Ele faz um `pg_dump` do banco de **produção**.
2. Comprime o dump com gzip.
3. Criptografa com [age](https://github.com/FiloSottile/age) **antes de gravar no disco**.
4. Guarda o arquivo `gitgacha-<data>.sql.gz.age` como artifact do Actions por 30 dias.
5. Carrega o mesmo dump num Postgres vazio, em memória, e confere se voltaram jogadores, cartas e histórico de BITS.

O horário é só uma referência: o GitHub costuma começar de 6 a 11 horas depois e às vezes pula um dia.

O repositório é público e qualquer pessoa logada no GitHub pode baixar os artifacts. Por isso o dump, que tem e-mails e hashes de senha, só é guardado criptografado. Só quem tem a chave privada consegue abrir.

## Configuração (uma vez)

1. **Instalar o age** (Windows):
   ```
   winget install FiloSottile.age
   ```
2. **Gerar o par de chaves:**
   ```
   age-keygen -o gitgacha-backup.key
   ```
   O comando mostra a chave pública (`age1…`). O arquivo `gitgacha-backup.key` é a **chave privada**:
   - guarde em um lugar seguro, como um gerenciador de senhas, fora do repositório;
   - sem ela, os backups não abrem.
3. **Variável no GitHub:** em Settings → Secrets and variables → Actions → **Variables**, crie `BACKUP_AGE_RECIPIENT` com a chave pública `age1…`. Ela não é segredo.
4. **Secret no GitHub:** na aba **Secrets**, crie `BACKUP_DATABASE_URL` com a URL de produção do Neon.
   - O workflow troca o host `-pooler.` pelo direto sozinho.
   - O ideal é um usuário só de leitura. No SQL Editor do Neon, na branch `production`:
     ```sql
     CREATE ROLE backup_reader WITH LOGIN PASSWORD '<senha forte>';
     GRANT pg_read_all_data TO backup_reader;
     ```
   - Se o Neon não aceitar o `GRANT`, use o usuário normal da produção.
5. Rode o workflow à mão uma vez e confira se o artifact apareceu.

## Quando algo dá errado

| O que aconteceu | Quem percebe | Como você fica sabendo |
|---|---|---|
| O backup falhou, ou foi salvo mas não carrega | O próprio workflow | Uma issue **O backup do banco falhou**, atribuída a você. O GitHub manda e-mail. Ela fecha sozinha quando voltar a funcionar |
| O backup não rodou por mais de 48 horas | O cron diário da Vercel, que olha de fora do GitHub | Mensagem no webhook. **Sem o webhook configurado, só aparece no log da Vercel** |

O segundo caso importa porque o GitHub desliga tarefas agendadas depois de 60 dias sem commits, e um workflow desligado não avisa nada.

**O que fazer:** abra o link da mensagem. Se foi rede, rode de novo em Actions → Database backup → Run workflow. Se o workflow estiver desligado, a mesma página tem o botão para reativar.

### Ligar o webhook (uma vez, uns 3 minutos)

1. No Discord, num servidor seu: Configurações do canal → Integrações → Webhooks → Novo webhook → **Copiar URL**. Quem tem essa URL consegue escrever no canal: trate como senha.
2. No GitHub: Settings → Secrets and variables → Actions → **Secrets** → `ALERT_WEBHOOK_URL`.
3. Na Vercel: Settings → Environment Variables → `ALERT_WEBHOOK_URL`, só em **Production**. Vale a partir do próximo deploy.

As mensagens nunca levam dado de jogador. O mesmo webhook avisa quando algo quebra no jogo: veja [`alerts.md`](alerts.md).

## Provar que o backup restaura (a cada 3 meses)

O teste diário não usa a chave privada, que só existe com você. Este usa, e é o único que prova o caminho inteiro:

```powershell
node scripts/restore-test.mjs --key C:\caminho\gitgacha-backup.key
```

Precisa do Docker Desktop aberto, do `age` e do `gh` conectado. O comando baixa o último backup, decifra direto para um Postgres descartável neste computador, conta o que voltou e apaga tudo. Não conecta na produção nem no Neon, e o conteúdo aberto não vai para o disco. No fim ele imprime a linha para esta tabela:

| Data do teste | Backup | Tempo | Jogadores | Cartas de jogadores | Linhas de BITS | Saldos errados |
|---|---|---:|---:|---:|---:|---:|

Nenhum teste registrado ainda.

## Restaurar

Restaure sempre numa **branch nova do Neon**, nunca direto em cima da produção. Depois confira os dados e só então decida o que fazer.

1. Baixe o artifact em Actions → execução do dia → Artifacts e descompacte o `.zip` do GitHub.
2. Descriptografe (use `-o`, não `>`: no PowerShell do Windows o `>` corrompe arquivos binários):
   ```
   age --decrypt -i gitgacha-backup.key -o dump.sql.gz gitgacha-<data>.sql.gz.age
   ```
   Para baixar sem abrir o navegador: `gh run download <id da execução> --repo Matheuspio10/GitGatcha -D backup-teste` (o `.zip` já vem descompactado).
3. Carregue numa branch vazia (precisa do `psql`, versão 18 ou mais nova):
   ```
   gzip -dc dump.sql.gz | psql "<URL da branch nova>"
   ```
4. Apague o `dump.sql.gz` depois de usar: ele está em texto puro.
