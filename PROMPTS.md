# Prompts usados no trabalho

O professor pediu para mostrar os prompts de IA usados e explicar, na apresentação, o que pensei em cada um.
Aqui ficam todos os prompts, **na ordem e com o texto exato** que mandei para a IA (Claude Code), mais um resumo do que eu queria e do que a IA fez.

O arquivo tem duas partes:
- **Planejamento:** conversa inicial para entender o trabalho e escolher o tema (ainda vou decidir se envio essa parte).
- **Desenvolvimento:** prompts da construção do projeto.

> Dica para a apresentação: o campo "O que eu pensei" é um rascunho. Ajuste com as suas palavras antes de apresentar.

---

# Planejamento

## Prompt P1 — Entender o trabalho

**Texto do prompt:**

> tenho um trabalho da faculdade pra fazer, la na pasta download ta o pdf da explicacao"C:\Users\gusta\Downloads\Trabalho final.pdf"

**O que eu pensei:** em vez de copiar o enunciado, passei o PDF direto para a IA ler e resumir os requisitos.

**O que a IA fez:** leu o PDF, resumiu os requisitos (frontend + backend local, linguagem de script, entrega por GitHub/zip, mostrar os prompts) e listou os temas sugeridos.

---

## Prompt P2 — Guardar os prompts

**Texto do prompt:**

> Eu preciso que guarde os prompts ne, então ja começa a juntar ai os prompts

**O que eu pensei:** como o professor exige mostrar os prompts, pedi para a IA registrar tudo desde o começo.

**O que a IA fez:** criou este arquivo (`PROMPTS.md`) na pasta do projeto.

---

## Prompt P3 — Separar o que vai para o registro

**Texto do prompt:**

> eu nao gostaria que voce colocasse la essa primeira etapa de discusão do tema, gostaria que colocasse so da etapa de desenvolvimento, entao nao faça nada agora sem antes eu pedir

**O que eu pensei:** quis manter controle sobre o que entra no registro e evitar que a IA saísse fazendo coisas antes de eu decidir.

**O que a IA fez:** não alterou nada e esperou meu pedido.

---

## Prompt P4 — Começar o registro

**Texto do prompt:**

> pode começar a registrar, coloque esses prompts no topico de planejamento pra depois eu decidir se vou ou não enviar tudo bem? vou apresentar aqui uma ideia a voce embrionaria e vamos melhorando

**O que eu pensei:** guardar a fase de planejamento separada, para decidir depois se entra na entrega, e começar a refinar a minha própria ideia de projeto junto com a IA.

**O que a IA fez:** organizou este arquivo nas seções Planejamento e Desenvolvimento.

---

## Prompt P5 — Arquitetura do frontend

**Texto do prompt:**

> o projeto sera utilizado no front angular 17, não usaremos signals, vamos usar observables igual nas versoes passadas. Vai ter uma pasta core, para servicos em comum. Cada componente vai ser alocado na pasta pages. Se um componente tiver um componente filho, sera adicionado uma pasta / components dentro da propria pasta do components. Vamos usar componentes standAlone, vai ter uma pasta service com todos os services. Cada componente tera o seu scss, html e ts, não coloque tudo dentro do decorator componente que existe no Ts. Tipagem sempre em arquivos distintos.

**O que eu pensei:** definir antes de codar as regras de organização do frontend, para a IA seguir um padrão que eu conheço e consigo explicar (Angular 17 com Observables/RxJS em vez de Signals, componentes standalone, arquivos separados, tipos em arquivos próprios).

**O que a IA fez:** resumiu as regras e tirou dúvidas sobre a estrutura antes de começar.

---

## Prompt P6 — Ajustes na estrutura de pastas

**Texto do prompt:**

> isso o core sera para infraestrutura, também usaremos para componentes genericos globais (se existir). Prefiro a tipagem segregada dos componentes dentro da pasta model, e para a terceira pergunta, sim.

**O que eu pensei:** responder as dúvidas da IA para fechar o padrão de pastas: `core` para infraestrutura e componentes genéricos globais, tipos separados em `models`, e o padrão `components/` repetido em qualquer nível.

**O que a IA fez:** consolidou a estrutura final de pastas do frontend.

---

## Prompt P7 — Arquitetura do backend

**Texto do prompt:**

> agora o backend, quero que utilize nestJs com typeORM para comunicacao com o banco de dados. segregue em modulos dentro da pasta modulos. Siga o padrão de rota listagem: get "nome-modulo/", by id: get "nome-modulo/:id", deletar

**O que eu pensei:** definir a stack do backend (NestJS + TypeORM), a organização em módulos e um padrão único de rotas REST para todos os módulos.

**O que a IA fez:** resumiu as regras e pediu o restante do padrão de rotas e a escolha do banco.

---

## Prompt P8 — Padrão de rotas completo

**Texto do prompt:**

> deletar: delete "nome-modulo/:id", criar: post "nome-modulo", atualizar: put: "nome-modulo/:id"

**O que eu pensei:** completar o padrão REST das rotas, para todo módulo seguir as mesmas cinco operações.

**O que a IA fez:** consolidou o padrão de rotas do backend.

---

## Prompt P9 — Banco de dados

**Texto do prompt:**

> vamos usar o sqlLite por enquanto para ficar mais simplificado

**O que eu pensei:** começar com SQLite porque é só um arquivo, não precisa instalar servidor de banco e roda direto na apresentação. Como o TypeORM abstrai o banco, dá para trocar depois sem reescrever o código.

**O que a IA fez:** registrou a escolha do SQLite.

---

## Prompt P10 — Camadas do backend

**Texto do prompt:**

> o backend seguira no padrao controller, service e repository para seus modulos. Metodos estaticos jogue dentro de classes utilitarias, tipagens de preferencia a classes

**O que eu pensei:** separar responsabilidades em camadas (controller recebe a requisição, service tem a regra de negócio, repository acessa o banco), isolar funções auxiliares em classes utilitárias e usar classes para tipagem.

**O que a IA fez:** consolidou o padrão de camadas e tirou dúvidas pontuais.

---

## Prompt P11 — Repositórios próprios

**Texto do prompt:**

> opte por criar repositorios proprios, extendendo a classe Repository pois quando quisermos algo mais complexo a respeito de banco de dados, ja termos as ferramentas a disposição

**O que eu pensei:** criar uma classe de repositório por módulo que estende o `Repository` do TypeORM. Assim ela já herda todos os métodos prontos (find, save, delete, query builder) e, quando precisar de uma consulta mais complexa, é só criar um método novo nela.

**O que a IA fez:** definiu o padrão de repositório customizado.

---

## Prompt P12 — Utilitários e tipagem

**Texto do prompt:**

> utilitario pode ser os 2, a tipagem por classes so no backend

**O que eu pensei:** utilitários usados por vários módulos ficam numa pasta global e os específicos ficam dentro do próprio módulo. Classes como tipagem só no backend (DTOs e entidades); no frontend seguem as interfaces, que é o padrão do Angular.

**O que a IA fez:** consolidou as regras de utilitários e tipagem.

---

> _Entre o P12 e o P13 houve uma conversa sobre o tema e o escopo que, por decisão minha, não foi registrada aqui. O resultado dela está resumido em `IDEIA.md`._

---

## Prompt P13 — Resumo da ideia

**Texto do prompt:**

> desde o começo, mas vamos descidir posteriormente como vamos fazer o modulo, podemos começar a resgistar. registre em um arquivo separado um resumo desse nosso papo para criar a ideia

**O que eu pensei:** fechar a última decisão (PDF escaneado desde o começo), deixar a divisão dos módulos para depois e ter um documento único com tudo o que foi decidido, para consultar e mostrar na apresentação.

**O que a IA fez:** criou o arquivo `IDEIA.md` com o resumo da ideia, das funcionalidades, da arquitetura e do que ainda falta decidir.

---

# Desenvolvimento

## Prompt D1 — Boilerplate do backend e módulo de OCR

**Texto do prompt:**

> vamos começar pelo backend, crie boilerplate de acordo com o as instrucoes que lhe dei e o controller e service do modulo de ocr e abra no vscode pra mim

**O que eu pensei:** começar pela base do backend seguindo as regras de arquitetura definidas no planejamento (NestJS + TypeORM + SQLite, módulos em `src/modulos`, Docker Compose) e já criar o esqueleto do módulo principal, o de OCR, com o padrão de rotas.

**O que a IA fez:** gerou o projeto NestJS em `backend/`, configurou TypeORM com SQLite, criou o `Dockerfile` e o `docker-compose.yml` (com volumes para banco e uploads), a pasta `src/common/utils` e o módulo `ocr` com controller e service seguindo as cinco rotas padrão (`GET /ocr`, `GET /ocr/:id`, `POST /ocr` com upload do arquivo, `PUT /ocr/:id`, `DELETE /ocr/:id`). Os métodos do service ainda respondem "não implementado" até definirmos a entidade e o repository. Também removeu o serviço de telemetria (NestJS Observe) que o gerador do Nest adiciona por padrão.

---

## Prompt D2 — Tabelas de documentos e detalhes

**Texto do prompt:**

> gostaria de uma tabela de documentos, onde eu guardaria nesse momento o nome do documento, o mimetipe, o seu local no storage (no momento sera no projeto). Gostaria de outra tabela de detalhes documento, onde salvo o texto dele, e as suas estatisticas. Vamos usar chave inversa aqui com a fk da estatisticas na tabela de documento. existe algum tipo clob no sqlite para guardar a descricao do texto do documento?

**O que eu pensei:** separar os dados básicos do arquivo (leves, usados em listagens) do texto extraído e das estatísticas (pesados, só usados no detalhe). A FK fica em `documentos` apontando para `detalhes_documento`, já que o detalhe só existe depois do processamento. Também quis saber qual tipo usar no SQLite para textos grandes.

**O que a IA fez:** criou as entidades `Documento` e `DetalheDocumento` com relação um-para-um (FK `detalhe_documento_id` em `documentos`, nula até o texto ser extraído), os repositórios próprios estendendo `Repository` e a classe `PalavraFrequente` para tipar as palavras mais frequentes. Explicou que o SQLite não tem CLOB e que o tipo `TEXT` já guarda textos longos. Subiu o container e conferiu que as tabelas foram criadas.

---

## Prompt D3 — Mudança para um-para-muitos (detalhe por página)

**Texto do prompt:**

> vamos mudar o plano. teremos uma tabela de one to many onde teremos a fk de documento na detalhes documento, na detalhes teremos a coluna pagina tambem e adicionaremos a coluna extensão. Não tinha definido antes mas as entidades ficaram em uma pasta entities dentro do modulo em questão. A fila vamos pensar depois faremos primeiro sincrono

**O que eu pensei:** guardar o texto separado por página, para a busca poder mostrar em qual página o termo aparece. Para isso, um documento passa a ter vários detalhes (um por página), com a FK em `detalhes_documento`. Também adicionei a extensão (organização por tipo), defini a regra das entidades ficarem na pasta `entities` de cada módulo e decidi fazer o processamento síncrono primeiro, deixando a fila para depois.

**O que a IA fez:** trocou a relação para um-para-muitos (`documento_id` em `detalhes_documento`, com exclusão em cascata), adicionou `pagina` aos detalhes e `extensao` aos documentos, e recriou o banco de desenvolvimento (vazio) para aplicar a nova estrutura.

---

## Prompt D4 — Módulo de arquivos

**Texto do prompt:**

> certo, quero mudar de documentos para arquivos, e quero criar um modulo de arquivos, com controller, service e repository no padrao especificado

**O que eu pensei:** "arquivo" descreve melhor o que o sistema recebe (PDF, imagem, TXT), e a gestão dos arquivos merece um módulo próprio, separado do OCR, seguindo as camadas controller → service → repository.

**O que a IA fez:** renomeou as entidades para `Arquivo` e `DetalheArquivo` (tabelas `arquivos` e `detalhes_arquivo`) e as moveu para o novo módulo `src/modulos/arquivos`, com controller, service e repository nas cinco rotas padrão (`/arquivos`). O módulo de OCR ficou só com o controller e o service.

---

## Prompt D5 — Sem atualização de arquivo

**Texto do prompt:**

> nao precisamos de update de arquivo so criar e excluir por enquanto

**O que eu pensei:** o arquivo enviado não precisa ser editado; se estiver errado, basta excluir e enviar de novo. Menos código para manter e explicar.

**O que a IA fez:** removeu a rota `PUT /arquivos/:id`, o método de atualização do service e o DTO de atualização.

---

## Prompt D6 — Nome do arquivo com hash

**Texto do prompt:**

> o arquivo tem que gerar um nome rasheado, para nao sobrescreverem um ao outro, no banco precisamos de mais uma coluna para salvar esse codigo alem da coluna do caminho do arquivo

**O que eu pensei:** se dois arquivos com o mesmo nome forem enviados, um não pode sobrescrever o outro no disco. Cada arquivo ganha um nome único (hash), e esse código fica salvo no banco junto com o caminho.

**O que a IA fez:** criou o método `gerarHash` na classe utilitária (SHA-256 de um UUID aleatório), passou a salvar o arquivo como `<hash>.<extensao>` e adicionou a coluna `hash` (única) na tabela `arquivos`. Testou enviando o mesmo arquivo duas vezes: cada um ficou com um hash diferente.

---

## Prompt D7 — Extração de texto (OCR)

**Texto do prompt:**

> vamos fazer o seguinte agora, lá no service de ocr vamos criar um metodo onde verifique qual tipo de arquivo ta chegando, a principio vamos trabalhar com txt, tipos de imagens e pdf. O pdf que chegar vamos transformar em imagem para fazer o OCR, nao use libs de leituras de PDF pois ela não vao cobrir caso o pdf venha com imagens dentro, para o texto padrao do pdf vim identificavel e com precisão use uma boa resolucao, escala 2x, e mais ou menos 150 a 200 DPI. Gere essas imagens em uma pasta separada com o nome do arquivo e no final do processamento delete essas imagens, salve o arquivo no storage local, seu dado na tabela arquivo e seus respectivos detalhes.

**O que eu pensei:** usar um único caminho para tudo o que é visual: todo PDF vira imagem e passa pelo OCR, assim também pego o texto de imagens dentro do PDF. Escolhi uma resolução boa para o OCR ter precisão, e as imagens temporárias ficam numa pasta própria que é apagada no fim. Aceitei que fica mais lento em troca da simplicidade e da cobertura.

**O que a IA fez:** no `OcrService`, criou `identificarTipo` (TXT, imagens PNG/JPEG/BMP/WEBP/TIFF e PDF pelo mime type; outros tipos dão erro 400) e `extrairTexto`: TXT é lido direto; imagem vai para o Tesseract (português); PDF é convertido em uma imagem PNG por página a 150 DPI com o `pdftoppm` (só renderiza, não lê texto), numa pasta `temp/<hash do arquivo>` apagada no fim, e cada imagem passa pelo Tesseract. O upload em `POST /arquivos` agora salva o arquivo, extrai o texto e grava o arquivo com um detalhe por página. Testado com TXT, PDF de duas páginas e PNG.

---

## Prompt D8 — Enum de mime types

**Texto do prompt:**

> Crie um enum para os mimetypes

**O que eu pensei:** tirar os textos soltos (`'image/png'`, `'application/pdf'`...) do código e concentrar os tipos aceitos num enum, o que evita erro de digitação e deixa claro quais formatos o sistema suporta.

**O que a IA fez:** criou o enum `MimeType` em `src/modulos/ocr/enums/mime-type.enum.ts` (TXT, PDF, PNG, JPEG, BMP, WEBP, TIFF) e trocou os textos fixos do `OcrService` pelo enum.

---

## Prompt D9 — Reduce sequencial no OCR das imagens

**Texto do prompt:**

> ao inves de usar um for para percorrer as imagens, utilize um reduce e espere a ultima promise acabar para partir para a proxima

**O que eu pensei:** trocar o `for` por um `reduce` encadeando as promises: cada página só começa o OCR depois que a anterior terminou, mantendo a ordem das páginas e sem sobrecarregar o worker do Tesseract.

**O que a IA fez:** reescreveu o `reconhecerImagens` com `reduce`, começando de `Promise.resolve([])`; a cada imagem espera a promise acumulada, faz o OCR e devolve a lista com a nova página. Testou com um PDF de 3 páginas e as páginas saíram na ordem certa.

---

## Prompt D10 — Fila de processamento

**Texto do prompt:**

> certo agora vamos implementar a fila de processamento, crie um modulo separado pra ela. e chamaremos o service dela no ocr. A tabela vai ter basicamente o payload onde vamos guardar as informacoes para identificar o arquivo, o status pendente, em processamento, concluido e erro como enum. e a data da criacao. Crie a entidade e um método para adicionar registros à fila. Além Crie um cron que execute a cada 5 segundos e consuma os registros pendentes da tabela caso nao exista nenhum registro em processamento.

**O que eu pensei:** o OCR é lento, então o upload não deve ficar esperando. O arquivo é salvo e entra numa fila no banco; um cron a cada 5 segundos processa os pendentes, um de cada vez, e só começa se nada estiver em processamento. O status (pendente, processando, concluído, erro) mostra em que pé está cada arquivo.

**O que a IA fez:** antes de implementar, perguntou o que o cron deve fazer com cada registro (respondi: rodar o OCR e salvar os detalhes) e o que vai no payload (respondi: só o id do arquivo). Criou o módulo `fila` com a entidade `RegistroFila` (tabela `fila`: payload JSON, status como enum `StatusFila` e data de criação), o repositório com os métodos da fila, o `FilaService.adicionar` e o cron `consumirPendentes` (`@nestjs/schedule`, a cada 5 segundos) que processa os pendentes em sequência com `reduce`. O `OcrService` ganhou `enfileirar` (chama a fila) e `processarArquivo` (faz o OCR e salva os detalhes); o `POST /arquivos` agora salva o arquivo, coloca na fila e responde na hora. Testou com um PDF de 2 páginas e um TXT: os dois entraram como pendentes e, segundos depois, estavam concluídos com o texto salvo.

---

## Prompt D11 — Comunicação só entre services

**Texto do prompt:**

> nunca chame repository de um modulo em um service de outro modulo, faça a comunicacao service <-> service

**O que eu pensei:** cada módulo é dono dos seus dados. Outro módulo só conversa com ele pelo service, nunca acessando o repository diretamente. Isso mantém as regras de cada módulo num lugar só.

**O que a IA fez:** tirou o `ArquivoRepository` do `OcrService` e do `OcrModule`. Para não criar dependência circular (Arquivos já chama o OCR), quem salva os detalhes passou a ser o `ArquivosService.processarArquivo`: ele é registrado como processador da fila, pede ao `OcrService` o tipo e o texto extraído e salva com o próprio repository. O OCR ficou responsável só por extrair texto e colocar na fila. Também deixou de exportar o `ArquivoRepository` do `ArquivosModule`. Testou o upload pela fila de novo.

---

## Prompt D12 — Cron no controller

**Texto do prompt:**

> crie um controller para por o @cron e chame o servico

**O que eu pensei:** o cron é um ponto de entrada, igual a uma rota HTTP: algo de fora (o relógio) dispara uma ação. Por isso ele fica no controller, e a regra da fila continua no service.

**O que a IA fez:** criou o `FilaController` com o `@Cron('*/5 * * * * *')`, que só chama `filaService.consumirPendentes()`. Tirou o `@Cron` do `FilaService` e registrou o controller no `FilaModule`. Testou: o cron continuou processando o upload.

---

## Prompt D13 — Tratamento de erro em cada etapa

**Texto do prompt:**

> coloque o try catch em todas as etapas de processar o arquivo, para caso ocorra um erro ser lançado a exception para ser capturado no processamento e a fila em processamento consiga mudar o status para Erro

**O que eu pensei:** se qualquer etapa do processamento falhar, a fila precisa saber, para marcar o registro como Erro em vez de ficar travada em "processando". Com uma mensagem por etapa, também fica fácil saber onde falhou.

**O que a IA fez:** dividiu o `ArquivosService.processarArquivo` em quatro etapas (buscar o arquivo, identificar o tipo, extrair o texto e salvar os detalhes), cada uma com try/catch, lançando uma exceção com mensagem própria ("Falha ao extrair o texto do arquivo 6") e o erro original como causa. A fila captura e muda o status para `erro`. Testou enviando um arquivo falso como PDF: o registro foi para `erro` e o log mostrou a etapa que falhou.

---

## Prompt D14 — Coluna de log na fila

**Texto do prompt:**

> quero mais uma coluna na fila chamado log, para salvar esses logs de erro

**O que eu pensei:** o motivo do erro só aparecia no terminal do container e se perdia. Guardando na própria tabela da fila, dá para consultar depois (e mostrar no frontend) por que um arquivo falhou.

**O que a IA fez:** adicionou a coluna `log` (texto, opcional) na tabela `fila` e o método `marcarComoErro` no repositório, que muda o status para `erro` e grava o log. O log junta a mensagem da etapa com o erro original. Testou com um PDF falso: o log salvo foi "Falha ao extrair o texto do arquivo 7: Command failed: pdftoppm ... Couldn't read xref table".

---

## Prompt D15 — FK do arquivo na fila

**Texto do prompt:**

> coloque a fk do arquivoId na fila ao inves do payload

**O que eu pensei:** com o id do arquivo dentro de um JSON, não dá para relacionar a fila com o arquivo de forma simples (para mostrar o status de cada arquivo, por exemplo). Uma chave estrangeira deixa a relação explícita e garante que a fila só aponte para arquivos que existem.

**O que a IA fez:** trocou a coluna `payload` pela coluna `arquivo_id`, chave estrangeira para `arquivos` (relação muitos-para-um, com exclusão em cascata: apagar o arquivo apaga os registros dele na fila). Removeu a classe `PayloadFila`; a fila agora recebe e repassa só o `arquivoId`. Recriou o banco de desenvolvimento, que só tinha registros de teste, e testou o upload, o processamento e a exclusão.

---

## Prompt D16 — Listagem paginada com filtro e status

**Texto do prompt:**

> preciso que a lista dos arquivos tenha paginacao. tambem preciso do filtro por tipo de arquivo. Nessa lista tem que vim o nome to arquivo, tipo, status do processamento

**O que eu pensei:** com muitos arquivos, a lista não pode trazer tudo de uma vez, então precisa de paginação. O filtro por tipo usa a organização por extensão. Na lista vem só o necessário para a tela inicial (nome, tipo e status), sem o texto pesado de cada página.

**O que a IA fez:** `GET /arquivos` passou a aceitar `pagina` (padrão 1), `limite` (padrão 10, máximo 100) e `tipo` (a extensão, sem diferenciar maiúsculas), validados por um DTO. A resposta vem no formato `{ itens, total, pagina, limite, totalPaginas }`, e cada item tem `id`, `nome`, `tipo` e `status`. O status vem da fila pelo `FilaService.buscarStatusPorArquivos` (comunicação service ↔ service), pegando o registro mais recente de cada arquivo. Criou a classe genérica `Pagina<T>` em `src/common/models`. Testou a paginação, o filtro, os status (pendente, concluído, erro) e parâmetros inválidos (erro 400).

---

## Prompt D17 — Texto normalizado para a busca

**Texto do prompt:**

> salve a coluna de texto do ocr normalizado tudo minusculo e sem acentos

**O que eu pensei:** decidi usar a própria listagem de arquivos como busca. Como o `LIKE` do SQLite não ignora acentos, guardo uma cópia do texto em minúsculas e sem acentos; na busca, o termo digitado passa pela mesma normalização. Assim "certidao" encontra "CERTIDÃO".

**O que a IA fez:** criou a classe utilitária global `TextoUtil` (`src/common/utils/texto.util.ts`) com o método estático `normalizar`, adicionou a coluna `texto_normalizado` em `detalhes_arquivo` e passou a preenchê-la ao salvar os detalhes no processamento. Testou com um TXT: "CERTIDÃO de Nascimento — Ação Judicial Ç" foi salvo como "certidao de nascimento — acao judicial c".

---

## Prompt D18 — Listagem com QueryBuilder e busca por texto

**Texto do prompt:**

> agora eu quero que a listagem paginada do arquivo seja toda com o queryBuilder, e quero filtrar pelo texto da descricao atravez de um like, use o exists/join em detalhes_arquivo

**O que eu pensei:** usar a própria listagem como busca. O QueryBuilder dá controle sobre o SQL gerado e facilita montar filtros opcionais. O `EXISTS` em `detalhes_arquivo` traz cada arquivo uma vez só, mesmo que o termo apareça em várias páginas (com um `JOIN` simples, o arquivo se repetiria e a contagem da paginação ficaria errada).

**O que a IA fez:** reescreveu o `listarPaginado` do `ArquivoRepository` com `createQueryBuilder` (select, ordenação, paginação e filtro por extensão) e adicionou o parâmetro `termo`: uma subconsulta `EXISTS` em `detalhes_arquivo` com `texto_normalizado LIKE '%termo%'`. O termo passa pela mesma normalização (minúsculas e sem acentos), e os caracteres especiais do LIKE (`%`, `_`) são escapados pelo novo método `TextoUtil.escaparLike`. Testou: "certidao" e "CERTIDÃO" encontram "CERTIDÃO de Nascimento"; "100%" só encontra o texto com "100%"; o filtro por tipo e a paginação continuam funcionando junto com o termo.

---

## Prompt D19 — Status da fila por join (relação um-para-um)

**Texto do prompt:**

> nao pode so criar a relacao da fila OneToOne no arquivo e puxar o status por join?

**O que eu pensei:** cada arquivo tem um registro na fila, então a relação é um-para-um. Com ela mapeada na entidade, o status vem na mesma consulta da listagem, por join, sem precisar de uma segunda consulta via service.

**O que a IA fez:** trocou a relação da fila para `@OneToOne` (a coluna `arquivo_id` virou única) e adicionou o lado inverso `fila` na entidade `Arquivo`. A listagem passou a fazer `leftJoin('arquivo.fila', 'fila')` e selecionar `fila.status`. Removeu o `buscarStatusPorArquivos` do `FilaService` e o `buscarPorArquivos` do repositório, que ficaram sem uso. Trocou `skip`/`take` por `offset`/`limit`, porque com join o TypeORM monta uma subconsulta que quebrava a ordenação no SQLite (e o join um-para-um não duplica linhas). Recriou o banco de desenvolvimento e testou a listagem, a paginação, o termo e o tipo, com os status vindo pelo join.

---

## Prompt D20 — Detalhe do arquivo com status e log

**Texto do prompt:**

> preicso de um endpoint para recuperar o detalhe do arquivo, utilize esse que voce fez de esborço, volte nele tambem o status e o log da fila

**O que eu pensei:** a tela de detalhe precisa, além do texto de cada página, saber em que pé está o processamento e, se deu erro, o motivo. Reaproveitei a rota `GET /arquivos/:id` que já existia.

**O que a IA fez:** no `buscarComDetalhes` do `ArquivoRepository`, passou a carregar também a relação `fila`, então `GET /arquivos/:id` devolve o arquivo, as páginas (em ordem) e `fila` com `status` e `log`. Testou com um TXT (status `concluido`, sem log), um PDF falso (status `erro`, com o log do erro) e um id inexistente (404).

---

## Prompt D21 — Estatísticas de cada página

**Texto do prompt:**

> agora quero calcular as estatisticas de cada pagina no processamento do arquivo, antes de salvar os detalhes. Para cada pagina calcule o total de palavras, o total de linhas e as 10 palavras mais frequentes com a quantidade de vezes que aparecem. Para as palavras mais frequentes, use o texto normalizado, ignore numeros, pontuacao, palavras com menos de 3 letras e as stopwords em portugues (de, a, o, que, e, para, com, etc). Crie uma classe utilitaria com metodos estaticos para esses calculos e deixe a lista de stopwords nela. Salve os valores nas colunas que ja existem em detalhes_arquivo.

**O que eu pensei:** trazer as estatísticas do tema 5 (Analisador de textos) para cada página. Calcular uma vez no processamento e salvar evita refazer a conta toda vez que alguém abre o detalhe. Para o ranking de palavras ser útil, tirei o que não diz nada sobre o conteúdo: números, pontuação, palavras muito curtas e stopwords. Usar o texto normalizado faz "Ação" e "acao" contarem como a mesma palavra.

**O que a IA fez:** criou a classe utilitária `EstatisticaTextoUtil` (`src/modulos/arquivos/utils`) com `contarPalavras`, `contarLinhas` (linhas com texto) e `palavrasMaisFrequentes` (top 10, empate desfeito em ordem alfabética), e a lista de stopwords em português sem acento. No processamento, criou a etapa `montarDetalhes`, com try/catch próprio ("Falha ao calcular as estatísticas"), que calcula tudo antes da etapa de salvar. Testou com um texto controlado: 26 palavras, 3 linhas e o ranking `contrato` (3), `acao` (2), `aluguel` (2)..., sem números nem stopwords.

---

## Prompt D22 — Endpoint de estatísticas

**Texto do prompt:**

> agora preciso de um endpoint para recuperar essas estatisticas

**O que eu pensei:** a tela de detalhe precisa mostrar as estatísticas sem carregar o texto inteiro de cada página. Uma rota própria devolve só os números.

**O que a IA fez:** criou `GET /arquivos/:id/estatisticas`, que devolve uma lista por página com `pagina`, `totalPalavras`, `totalLinhas` e `palavrasFrequentes` (classe `EstatisticaPagina`), sem o texto. A consulta usa QueryBuilder em `detalhes_arquivo`, selecionando só essas colunas. Se o arquivo não existir, devolve 404; se ainda não foi processado, devolve lista vazia. Testou antes e depois do processamento e com id inexistente.

---

## Prompt D23 — Arquivo original

**Texto do prompt:**

> preciso de um endpoint para recuperar o arquivo original do storage, para o front conseguir exibir a imagem ou o pdf na tela de detalhe. Devolva o arquivo com o mimetype correto e o nome original. Se o arquivo nao existir no banco ou no storage retorne 404

**O que eu pensei:** a tela de detalhe mostra o arquivo original ao lado do texto extraído. O navegador precisa do mime type certo para saber exibir a imagem ou o PDF, e o nome original aparece se a pessoa salvar o arquivo (no disco ele está com o nome em hash).

**O que a IA fez:** criou `GET /arquivos/:id/arquivo`, que envia o arquivo do storage em stream (`StreamableFile`) com o `Content-Type` do mime type salvo e `Content-Disposition: inline` com o nome original (codificado em UTF-8 para aceitar acentos). Devolve 404 se o arquivo não existir no banco ou se tiver sumido do storage. Testou com "relatório final.txt": cabeçalhos corretos, conteúdo idêntico ao enviado e os dois casos de 404.

---

## Prompt D24 — Limpeza do módulo de OCR

**Texto do prompt:**

> remova as rotas de crud do controller de ocr e o UpdateOcrDto, o ocr nao vai ser acessado direto pelo front, so pelo modulo de arquivos e pela fila. Remova tambem os metodos nao implementados do service de ocr

**O que eu pensei:** o OCR virou um serviço interno, usado pelo módulo de arquivos e pela fila. As rotas de CRUD criadas no começo, que só respondiam "não implementado", não fazem mais sentido e confundem quem lê o código.

**O que a IA fez:** removeu as cinco rotas do `OcrController`, a pasta `dto` com o `UpdateOcrDto` e os métodos `listar`, `buscarPorId`, `criar`, `atualizar` e `deletar` do `OcrService`. Testou: `/ocr` agora devolve 404 e o upload continua sendo processado normalmente.

---

## Prompt D25 — Reload do Nest travando no container

**Texto do prompt:**

> o nest em modo watch dentro do container esta dando EADDRINUSE na porta 3000 quando salvo os arquivos e preciso reiniciar o container. Investigue a causa e corrija para o reload funcionar sem precisar reiniciar

**O que eu pensei:** ter que reiniciar o container a cada alteração atrapalhava o desenvolvimento e confundia os testes (às vezes o código antigo continuava respondendo). Pedi para investigar a causa em vez de só contornar.

**O que a IA fez:** reproduziu o erro e descobriu a causa: para reiniciar, o Nest CLI encerra a aplicação antiga procurando os processos filhos com o comando `ps`, que não existe na imagem `node:22-bookworm-slim`. Sem ele, o processo antigo continuava vivo segurando a porta 3000. A correção foi instalar o pacote `procps` no `Dockerfile`. Isso revelou um segundo problema: os processos encerrados ficavam como "zumbis", porque o processo principal do container (`npm`) não os recolhe; foi resolvido com `init: true` no `docker-compose.yml`. Testou seis reloads seguidos: todos subiram, sem `EADDRINUSE` e sem processos zumbis.

---

## Prompt D26 — Modelo de português dentro do projeto

**Texto do prompt:**

> o tesseract esta baixando o modelo de portugues da internet. Quero que o modelo por.traineddata fique dentro do projeto e seja usado localmente, para o ocr funcionar sem internet

**O que eu pensei:** na apresentação pode não ter internet, e o OCR não pode depender de um download na hora. Com o modelo dentro do projeto, quem clonar e rodar já tem tudo.

**O que a IA fez:** baixou uma única vez o mesmo modelo que o tesseract.js usava por padrão (`4.0.0_best_int`, cerca de 2,4 MB) e salvou em `backend/tessdata/por.traineddata`. Configurou o `createWorker` para ler dessa pasta (`langPath`), sem compactação e sem cache (`gzip: false`, `cacheMethod: 'none'`), com o caminho configurável por `TESSDATA_PATH`. Testou com o container desconectado da internet: um PDF foi processado e o texto saiu corretamente.

---

## Prompt F1 — Projeto Angular

**Texto do prompt:**

> agora vamos para o front. Crie o projeto angular 17 na pasta frontend seguindo as regras que definimos no planejamento: componentes standalone, sem signals usando observables, cada componente com seu ts, html e scss separados, pastas core, services, models e pages. Use bootstrap para o visual, instalado pelo npm. Quero o codigo o mais simples e legivel possivel, sem bibliotecas alem do bootstrap. Configure a url da api (http://localhost:3000) no environment. Crie so a estrutura, o layout base com uma navbar e as rotas vazias para a tela de arquivos e a de detalhe do arquivo

**O que eu pensei:** começar o frontend só com a base, seguindo as regras de arquitetura do planejamento. O Bootstrap deixa o visual pronto sem escrever muito CSS, e a URL da API no `environment` evita deixar o endereço espalhado pelo código.

**O que a IA fez:** gerou o projeto Angular 17 em `frontend/` (standalone, SCSS, sem SSR e sem arquivos de teste), instalou o Bootstrap e incluiu o CSS dele no `angular.json`, criou os `environments` com `apiUrl`, registrou o `HttpClient`, criou a navbar em `core/components/navbar`, as páginas vazias `pages/arquivos` e `pages/arquivo-detalhe`, as pastas `services` e `models`, e as rotas (`/arquivos`, `/arquivos/:id`, com `/` e rotas desconhecidas redirecionando para `/arquivos`). Testou o build e as duas rotas no `ng serve`.

---

## Prompt F2 — Models e service de arquivos

**Texto do prompt:**

> crie as interfaces na pasta models de acordo com as respostas do backend: listagem paginada de arquivos, item da listagem, detalhe do arquivo com as paginas e a fila, estatisticas por pagina e o enum de status da fila. Crie o service de arquivos na pasta services com os metodos para listar com filtros e paginacao, buscar o detalhe, buscar as estatisticas, enviar arquivo e excluir, todos retornando observable

**O que eu pensei:** tipar no front exatamente o que o backend devolve, assim o editor avisa se eu usar um campo errado. O service concentra todas as chamadas HTTP, e as telas só se inscrevem nos Observables.

**O que a IA fez:** criou em `models/` uma interface por arquivo: `Pagina<T>`, `ArquivoListagem`, `ArquivoDetalhe`, `DetalheArquivo`, `RegistroFila`, `EstatisticaPagina`, `PalavraFrequente`, o enum `StatusFila`, além de `FiltroArquivos` (parâmetros da listagem) e `ArquivoEnviado` (resposta do upload). Criou o `ArquivosService` com `listar` (monta os parâmetros só com os filtros preenchidos), `buscarPorId`, `buscarEstatisticas`, `enviar` (multipart no campo `arquivo`) e `excluir`, todos devolvendo `Observable`.

---

## Prompt F3 — Tela de arquivos

**Texto do prompt:**

> crie a tela de arquivos na pasta pages. Ela deve ter uma tabela com nome, tipo e status do processamento, com o status em badge colorido (pendente cinza, processando azul, concluido verde, erro vermelho). Coloque a paginacao embaixo da tabela usando a paginacao do bootstrap. Ao clicar no nome vai para a tela de detalhe. Separe a tabela e a paginacao em componentes filhos dentro da pasta components da tela

**O que eu pensei:** a tela inicial mostra os arquivos e em que pé está cada um. A cor do badge deixa o status visível de longe. Separar tabela e paginação em componentes filhos deixa cada parte pequena e fácil de explicar: a página busca os dados e os filhos só exibem.

**O que a IA fez:** criou a tela `pages/arquivos`, que guarda a página atual num `BehaviorSubject` e busca a lista com `switchMap` (o template usa `async`). Criou os filhos `components/tabela-arquivos` (nome com link para o detalhe, tipo e badge colorido do status, com mensagem quando a lista está vazia) e `components/paginacao` (Anterior, números e Próxima do Bootstrap, avisando a página escolhida por `@Output`; some quando só existe uma página). Enviou 12 arquivos de exemplo para conferir a paginação.

---

## Prompt F4 — Filtros e busca

**Texto do prompt:**

> coloca em cima da tabela de arquivos um campo pra buscar pelo texto e um select pra filtrar pelo tipo (pdf, png, jpg, txt). A busca tem que esperar a pessoa parar de digitar pra chamar a api, usa debounceTime e switchMap. Quando mudar o filtro ou a busca volta pra pagina 1. Deixa os filtros num componente filho

**O que eu pensei:** a busca é o coração do sistema, então ela fica na tela principal. Sem o `debounceTime`, cada letra digitada viraria uma chamada pra API; com ele, só busca quando a pessoa para de digitar. O `switchMap` cancela a busca anterior se chegar uma nova, assim nunca aparece resultado velho. Voltar pra página 1 evita ficar numa página que nem existe mais no resultado filtrado.

**O que a IA fez:** criou o componente filho `components/filtros-arquivos`, com o campo de busca e o select de tipo. O texto digitado passa por um `Subject` com `debounceTime(400)` e `distinctUntilChanged`, e esse Observable é o próprio `@Output` (o Angular cuida da inscrição). Na página, o filtro inteiro (página, limite, tipo e termo) virou um `BehaviorSubject`, e a lista é buscada com `switchMap` sempre que ele muda; busca e tipo voltam pra página 1.

---

## Prompt F5 — Enviar e excluir arquivos

**Texto do prompt:**

> agora preciso de um botao pra enviar arquivo, abrindo a selecao de arquivo do computador e aceitando so pdf, imagem e txt. Depois que enviar atualiza a lista. Coloca tambem um botao de excluir em cada linha da tabela, com uma confirmacao simples antes de apagar

**O que eu pensei:** com o envio e a exclusão, a tela de arquivos fica completa. Filtrar os tipos já na janela de seleção evita a pessoa escolher um arquivo que o backend vai recusar, e a confirmação evita apagar algo sem querer.

**O que a IA fez:** colocou o botão "Enviar arquivo" ao lado do título. Ele abre um `<input type="file">` escondido que só aceita PDF, TXT e as imagens suportadas pelo backend; enquanto envia, o botão fica desabilitado com "Enviando...". Depois de enviar, a lista volta pra página 1 e o arquivo novo aparece no topo. Na tabela, cada linha ganhou um botão "Excluir", que avisa a página por `@Output`; a página pede confirmação com o `confirm()` do navegador, exclui e atualiza a lista. Se der erro, aparece um `alert` com a mensagem do backend.

---

## Prompt F6 — Atualização automática do status

**Texto do prompt:**

> enquanto tiver algum arquivo pendente ou processando na lista, atualiza a listagem sozinha a cada 5 segundos com o interval do rxjs. Quando nao tiver mais nenhum pendente ou processando para de atualizar. Nao esquece de cancelar a inscricao quando sair da tela

**O que eu pensei:** como o OCR roda na fila, o status muda sozinho no backend. A tela precisa acompanhar sem a pessoa ficar apertando F5, mas sem ficar chamando a API à toa quando tudo já terminou. Os 5 segundos batem com o intervalo do cron da fila.

**O que a IA fez:** dentro do `switchMap` do filtro, colocou um `interval(5000)` com `startWith(0)` (busca na hora e depois a cada 5 segundos) e um `takeWhile` que continua enquanto algum arquivo da página estiver pendente ou processando, parando logo depois de mostrar o resultado final. Qualquer mudança de filtro, página, envio ou exclusão reinicia o ciclo. A inscrição é cancelada sozinha ao sair da tela porque a lista é exibida com o pipe `async`.

---

## Prompt F7 — Tela de detalhe do arquivo

**Texto do prompt:**

> bora fazer a tela de detalhe do arquivo. Em cima mostra o nome, o tipo e o status, e se deu erro mostra o log num alerta vermelho. Embaixo divide em duas colunas: na esquerda o arquivo original (imagem no img e pdf no iframe, usando o endpoint do arquivo original) e na direita o texto extraido com navegacao por pagina. Mostra tambem as estatisticas da pagina selecionada: total de palavras, total de linhas e as palavras mais frequentes numa lista. Separa o visualizador, o texto e as estatisticas em componentes filhos e coloca um botao pra voltar pra lista

**O que eu pensei:** colocar o arquivo original do lado do texto extraído deixa fácil comparar e ver se o OCR leu certo, o que é ótimo pra demonstrar na apresentação. As estatísticas acompanham a página que está aberta, e o log em vermelho explica na hora por que um arquivo falhou.

**O que a IA fez:** criou a tela `pages/arquivo-detalhe`, que pega o `id` da rota e busca o detalhe com `switchMap`. Em cima ficam o nome, o tipo, o status e, se tiver, o log num alerta vermelho. Criou os filhos `visualizador-arquivo` (imagem no `<img>`, PDF e TXT no `<iframe>`), `texto-paginas` (texto da página com botões Anterior/Próxima) e `estatisticas-pagina` (palavras, linhas e lista das mais frequentes), mais o botão de voltar. Adicionou `urlArquivoOriginal` no service e moveu o badge de status para um componente global em `core/components/status-badge`, usado na lista e no detalhe. Enviou um PDF de 2 páginas e uma imagem de exemplo para testar.

---

## Prompt F8 — Destacar o termo buscado

**Texto do prompt:**

> tem como quando eu clicar num arquivo que veio de uma busca, leva o termo pesquisado pra tela de detalhe e destaca ele no texto extraido

**O que eu pensei:** depois de buscar uma palavra, o natural é querer ver onde ela aparece no documento. Destacar o termo no texto fecha o ciclo da busca: acha o arquivo na lista e já vê o trecho marcado no detalhe.

**O que a IA fez:** a tabela passou a mandar o termo da busca na URL do detalhe (`/arquivos/5?termo=contrato`). A tela de detalhe lê o termo da URL e repassa pro componente do texto, que divide o texto em trechos e marca as ocorrências com `<mark>`. A divisão fica na classe utilitária `DestaqueTextoUtil` (`core/utils`), que compara ignorando maiúsculas e acentos, igual à busca do backend ("certidao" destaca "CERTIDÃO"). Testou a função com acentos, maiúsculas, termo de duas palavras, termo vazio e termo inexistente.

---

## Prompt F9 — Tirar o texto extraído do detalhe

**Texto do prompt:**

> nao precisamos do texto extraido na tela de visualizar detalhes

**O que eu pensei:** testando a tela, vi que o texto extraído ocupava espaço sem acrescentar muito: o arquivo original já aparece do lado e a busca já acha os arquivos pelo texto. A tela fica mais limpa só com o arquivo e as estatísticas.

**O que a IA fez:** antes de mexer, perguntou o que fazer com a navegação por página e com o destaque do termo (F8), que dependiam do texto; escolhi passar a navegação para as estatísticas. Removeu o componente `texto-paginas`, a classe `DestaqueTextoUtil`, a interface `TrechoTexto` e o envio do termo na URL. O card de estatísticas ganhou os botões Anterior/Próxima para trocar de página e uma mensagem quando o arquivo ainda não foi processado.

---

## Prompt F10 — Botões de página sempre visíveis

**Texto do prompt:**

> deixe os botoes aparecendo desabilitados quando tiver so 1 pagina

**O que eu pensei:** com os botões sempre no mesmo lugar, a tela fica igual pra todo arquivo, e o "Página 1 de 1" já deixa claro que o arquivo tem uma página só.

**O que a IA fez:** trocou a condição dos botões de "mais de uma página" para "pelo menos uma página". Com uma página só, Anterior e Próxima aparecem desabilitados e o meio mostra "Página 1 de 1". Sem páginas (arquivo ainda não processado), os botões continuam escondidos.

---

## Prompt F11 — Estatística do arquivo inteiro

**Texto do prompt:**

> faça um endpoint de estatistica total, onde contabiliza todas as paginas e adicione essas informacoes em outro card na tela de detalhes

**O que eu pensei:** as estatísticas por página mostram só um pedaço; pra ter uma visão do documento todo, faltava somar tudo. Assim dá pra ver de cara quantas páginas, palavras e linhas o arquivo tem e quais palavras mais aparecem nele inteiro.

**O que a IA fez:** no backend, criou `GET /arquivos/:id/estatisticas/total`, que devolve total de páginas, palavras e linhas (somando as páginas) e as 10 palavras mais frequentes do arquivo todo. As palavras são recontadas a partir do texto normalizado de todas as páginas, com a mesma `EstatisticaTextoUtil`, porque somar o top 10 de cada página perderia palavras que não entraram no top de nenhuma página. No frontend, criou a interface `EstatisticaTotal`, o método no service e o componente `estatisticas-total`, um card acima das estatísticas por página que só aparece quando o arquivo já foi processado. Testou com o PDF de 2 páginas: 39 palavras (23 + 16) e 7 linhas (4 + 3).

---

## Prompt F12 — Aba "Por página" só com mais de uma página

**Texto do prompt:**

> a aba por pagina nao precisa aparecer se nao tiver mais de uma pagina

**O que eu pensei:** as estatísticas ficam num card com as abas "Arquivo inteiro" e "Por página". Num arquivo de uma página só (imagem, TXT ou PDF curto), as duas abas mostrariam a mesma coisa, então a segunda só atrapalha.

**O que a IA fez:** na tela de detalhe, a aba "Por página" só aparece quando o arquivo tem mais de uma página; com uma página, o card mostra só "Arquivo inteiro".
