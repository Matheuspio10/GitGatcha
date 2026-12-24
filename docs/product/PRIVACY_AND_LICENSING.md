# Privacidade, marcas e licença

> Como o jogo trata os dados de quem vira carta e de quem joga, que marcas ele respeita e como o código é licenciado.
> **Data:** 23/12/2026. Este texto orienta o projeto. Não é parecer jurídico nem substitui a página de privacidade do jogo.

## O essencial

- **As cartas usam só dados públicos do GitHub,** para celebrar quem desenvolve software.
- **Qualquer dev pode sair,** sem precisar explicar o motivo: página [`/remove-my-card`](../../src/app/remove-my-card/page.tsx) do jogo.
- **Dados de pessoas não são vendidos.** A proposta em D-10, ainda sem resposta, é que nenhum item pago use o nome ou o rosto de um dev.
- **Projeto independente.** Não é afiliado, patrocinado nem aprovado pelo GitHub.
- **No ar:** página [`/privacy`](../../src/app/privacy/page.tsx), nos dois idiomas.
- **Próximas entregas:** responsável e canal de contato na página de privacidade, termos e exclusão de conta (GG-SEC-002).

## Princípios

São os compromissos do projeto. Os que ainda dependem de trabalho trazem o ID da tarefa.

1. **Celebrar, nunca avaliar.** A carta conta por que a pessoa importa. O jogo não serve para seleção de emprego nem para medir desempenho.
2. **Usar o mínimo.** Só entra o que a carta ou o modo de jogo precisa.
3. **Ser transparente.** Toda carta deve dizer de onde vêm os dados e como pedir a remoção (GG-SEC-002).
4. **Sair deve ser fácil.** Sem justificativa e sem custo.
5. **Não falar por ninguém.** A carta não sugere que a pessoa apoia o jogo, uma marca ou um patrocinador.
6. **Não gerar incômodo no GitHub.** Nenhuma recompensa por commit, issue, PR, comentário ou estrela (GG-GITHUB-001). Nenhum e-mail a devs com dados obtidos no GitHub.
7. **Respeitar a API.** Coletar só pela API oficial e dentro dos limites dela.

## Dados usados

### De quem aparece em uma carta

| Dado | Para quê |
|---|---|
| Login, nome público, foto e bio | Identificar a carta e escrever a frase dela |
| Seguidores, estrelas, forks, repositórios e gists públicos | Calcular raridade, atributos e título |
| Linguagens dos repositórios públicos | Definir a linguagem da carta |
| Data de criação da conta no GitHub | Calcular atributos e título |
| Contagem semanal de commits, PRs, revisões, issues e dias ativos | Pontuar a Liga Dev |
| Localização pública do perfil | Só como filtro de busca nos packs regionais. Não fica gravada na carta |
| Participação pública em organizações do GitHub | Só como filtro do pack de grandes empresas. A lista fica guardada à parte, não na carta |

As fotos do GitHub são carregadas dos servidores do próprio GitHub.

### De quem joga

| Dado | Para quê |
|---|---|
| E-mail, nome de usuário e foto | Conta e login |
| Senha, só para quem se cadastrou por e-mail | Login. Guardada como hash, nunca em texto |
| Autorização dada pelo GitHub ou pelo Google | Login e consultas do jogo à API do GitHub |
| Coleção, times, batalhas, BITS e progresso | Funcionamento do jogo |
| Bio e imagens que a pessoa coloca no perfil | Perfil público |
| Endereço IP, por cerca de um dia | Limitar excesso de pedidos |
| Visitas e poucas ações, por 180 dias, com um número aleatório para quem não tem conta | Saber se as pessoas voltam. Pode ser desligado em `/privacy` |

### O que o jogo não usa

- E-mail, telefone ou campo "empresa" do perfil de quem aparece em carta.
- Conteúdo de repositórios privados.
- Texto de commits, issues ou comentários para montar cartas.
- Dados sensíveis, como saúde, religião ou opinião política.
- Anúncios ou rastreadores de publicidade.

A medição de uso segue os mesmos princípios: fica no banco do jogo, respeita o pedido de não rastrear e some com a conta. Ver [ANALYTICS.md](ANALYTICS.md).

### Quem ajuda a operar

| Serviço | Papel |
|---|---|
| Vercel | Hospeda o site |
| Neon | Hospeda o banco de dados |
| GitHub | Fonte dos dados públicos, login e guarda das cópias de segurança |
| Google | Login opcional |

As cópias de segurança são criptografadas e ficam guardadas por 30 dias. O processo está em [backup.md](../backup.md).

## Como um dev sai do jogo

1. Abrir a página "Remover minha carta" e entrar com a conta do GitHub da carta. Isso prova que o pedido vem da própria pessoa.
2. Confirmar.

O que acontece depois:

- Nome, foto, login e números do perfil saem da carta e dos replays de batalha.
- Quem já tinha a carta fica com uma versão anônima, com os mesmos atributos.
- A pessoa não sai mais em packs, na Forja nem nas listas de desejos.
- O jogo guarda o login e o número da conta do GitHub para impedir que ela volte a ser sorteada. Guarda também qual conta do jogo fez o pedido.

O canal de contato previsto em GG-SEC-002 vai atender também quem não quer ou não consegue entrar com o GitHub.

Novas funções seguem a mesma regra. Os retratos de carta (GG-CARD-002), por exemplo, só ficam prontos quando a remoção também os limpar.

## Direitos das pessoas

A referência principal é a Lei Geral de Proteção de Dados (LGPD). Para quem está na União Europeia, o projeto toma o GDPR como referência.

| Direito | Como será atendido |
|---|---|
| Saber que dados existem e para que servem | Página de privacidade e canal de contato |
| Corrigir | A carta acompanha o perfil público. Corrigir no GitHub atualiza a carta na próxima leitura |
| Opor-se ao uso | Página de remoção, sem justificativa |
| Apagar | Remoção da carta e exclusão da conta de jogador (GG-SEC-002) |
| Receber cópia dos dados | Pelo canal de contato |

**Dado público continua sendo dado pessoal.** Por isso o projeto trata os dados de perfis públicos com finalidade clara, uso mínimo e saída fácil.

**Menores de idade.** O GitHub exige 13 anos ou mais. Se houver sinal de que uma carta retrata um menor, a remoção será imediata, sem pedir documento. A idade mínima para jogar será definida nos termos, com orientação jurídica.

## Marcas e atribuição

| Marca | O jogo pode | O jogo não faz |
|---|---|---|
| **Palavra "GitHub"** | Citar o fato: "dados públicos do GitHub" | Sugerir parceria ou produto oficial |
| **Logo do GitHub** | Usar em link para o GitHub ou no botão de login, menor que a marca do jogo | Usar como ícone do jogo, mudar cor ou forma, misturar com outros desenhos |
| **Octocat e Mona** | Link para o GitHub | Usar em arte, carta, ícone ou produto, mesmo redesenhados |
| **"Git"** | Citar a ferramenta | Usar fora da política de marca do projeto Git, que restringe o termo dentro de nomes compostos |
| **Linguagens e projetos** | Citar o nome para descrever a carta | Sugerir apoio oficial |

**Nome público do jogo:** decisão D-01, tratada em GG-CORE-001. A recomendação é escolher um nome novo antes do soft launch.

**Textos padrão:**

- *Rodapé:* "Projeto independente. Não é afiliado, patrocinado nem aprovado pelo GitHub. GitHub é marca da GitHub, Inc."
- *Carta:* "Dados públicos do GitHub, atualizados em [data]. É você? Peça a remoção."

**Repositórios no Repo do Dia (planejado):** cada desafio mostrará o nome do projeto, os autores e o link para o original. A lista será curada e registrará a licença de cada repositório (GG-PVE-002).

## O que o jogo vai publicar

Tudo em português e inglês, dentro de GG-SEC-002, antes do soft launch.

| Página | O que precisa dizer |
|---|---|
| **Privacidade** | Quem é o responsável, que dados são usados, para quê, por quanto tempo, com quem são compartilhados, direitos e contato |
| **Termos** | Idade mínima, regras de conduta, itens sem valor em dinheiro, proibição de vender conta ou carta, como a conta termina |
| **Contato** | Um canal simples para remoção, correção e dúvidas, com meta de resposta em 7 dias |
| **Excluir conta** | O que é apagado, o que fica anônimo e o prazo das cópias de segurança |
| **Conexão com o GitHub** | Que permissão é pedida, para que serve e como desconectar |

A página de privacidade deve estar a um toque de cada carta pública.

## Licença do repositório

**Estado em 23/12/2026:** repositório público, sem arquivo de licença. Outras pessoas podem ver o código e copiá-lo dentro do GitHub, como preveem os termos da plataforma, mas não recebem permissão geral de uso.

**Decisão D-11, pendente com o dono.** A recomendação registrada é continuar público, com licença escolhida e documentos sensíveis fora do git.

| Opção | Efeito | Quando faz sentido |
|---|---|---|
| **AGPL-3.0** | Qualquer um pode usar e mudar. Quem publicar uma versão modificada na internet precisa abrir o código dela | Comunidade aberta, sem cópia fechada do jogo |
| **MIT** | Qualquer um pode usar, inclusive em produto fechado | Máxima adoção, sem se importar com cópias |
| **Código visível, uso comercial restrito** | Pode ler e estudar, não pode explorar | Se a prioridade for proteger receita futura. Não é código aberto |
| **Sem licença** | Todos os direitos reservados | Se não houver interesse em contribuições |

**Proposta deste documento: AGPL-3.0 para o código.** Ela convida contribuições, protege contra cópia fechada e é uma licença de código aberto, o que combina com o GitHub Sponsors.

A licença do código **não cobre**:

- nome, logo e identidade visual do jogo;
- nome, foto e dados de pessoas;
- marcas de terceiros;
- sons, ícones e bibliotecas, que seguem as próprias licenças.

Passos para aplicar, depois da resposta a D-11:

1. Conferir a origem e a licença de sons, ícones e bibliotecas.
2. Adicionar o arquivo `LICENSE` e um aviso no README com as exceções acima.
3. Escrever uma regra curta para contribuições externas, com a licença que vale para elas.
4. Não copiar código de projetos com licença incompatível.

## Perguntas para um advogado

1. Que base legal melhor descreve o uso de perfis públicos em um jogo gratuito? Como registrar essa avaliação?
2. O que muda se o jogo passar a aceitar apoio voluntário? E se vender cosméticos que não envolvem os devs?
3. Que forma de aviso é adequada para quem vira carta sem ter conta no jogo?
4. Há exigência adicional para devs e jogadores na União Europeia, como representante local?
5. Uma foto de perfil envolve direito de imagem e direito autoral ao mesmo tempo? Que cuidado basta para exibi-la?
6. Qual idade mínima faz sentido, e que deveres do ECA Digital (Lei 15.211/2025) valem para um projeto deste porte?
7. Packs obtidos com moeda que só se ganha jogando entram na definição legal de caixa de recompensa?
8. Jogo gratuito só no navegador precisa de classificação indicativa?
9. Que cláusulas cobrem o uso de serviços hospedados fora do Brasil?
10. Como aplicar o direito de arrependimento a um item digital?
11. Que termo de adesão usar em edições para eventos e empresas?
12. O nome escolhido pode ser registrado? Em que classes?
13. A licença proposta e as exceções dela estão bem escritas?

O detalhamento jurídico fica em documento privado local, fora do git.

## Fontes

Todas acessadas em 23/12/2026.

- **GitHub:** [termos de serviço](https://docs.github.com/en/site-policy/github-terms/github-terms-of-service) (27/04/2026), [uso aceitável](https://docs.github.com/en/site-policy/acceptable-use-policies/github-acceptable-use-policies) (01/12/2026), [privacidade](https://docs.github.com/en/site-policy/privacy-policies/github-general-privacy-statement) (27/04/2026), [uso do logo](https://brand.github.com/foundations/logo), [política de logo](https://docs.github.com/en/site-policy/other-site-policies/github-logo-policy), [Octodex](https://octodex.github.com/faq).
- **Git:** [política de marca](https://git-scm.com/about/trademark).
- **Brasil:** [LGPD](https://www.planalto.gov.br/ccivil_03/_ato2015-2018/2018/lei/l13709.htm), [Lei 15.211/2025](https://www.planalto.gov.br/ccivil_03/_ato2023-2026/2025/lei/L15211.htm), [ANPD, ECA Digital](https://www.gov.br/anpd/pt-br/assuntos/eca-digital), [Código Civil](https://www.planalto.gov.br/ccivil_03/leis/2002/l10406compilada.htm), [Código de Defesa do Consumidor](https://www.planalto.gov.br/ccivil_03/leis/l8078compilado.htm).
- **União Europeia:** [GDPR, art. 14](https://gdpr-info.eu/art-14-gdpr/), [art. 21](https://gdpr-info.eu/art-21-gdpr/) e [art. 27](https://gdpr-info.eu/art-27-gdpr/), em reprodução privada do texto.

As descrições das licenças de software são conhecimento geral e não foram conferidas em fonte nesta data.

## Ver também

[MONETIZATION.md](MONETIZATION.md) · [Cartas e GitHub](../systems/CARDS_AND_GITHUB.md) · [ANALYTICS.md](ANALYTICS.md) · [Roadmap](../GIT_GACHA_MASTER_ROADMAP.md)
