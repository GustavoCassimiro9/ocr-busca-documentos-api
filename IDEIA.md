# Ideia do projeto: OCR + busca de documentos

## Em resumo

Um sistema web onde a pessoa envia **PDFs, imagens ou arquivos TXT** e depois consegue **pesquisar pelo texto que está dentro deles**, mesmo quando o documento é uma foto ou um PDF escaneado.

O sistema lê o texto de cada arquivo sozinho, em segundo plano, guarda esse texto e mostra, na busca, o documento, a página e o trecho onde a palavra aparece. Ele também organiza os arquivos por tipo (extensão) e mostra estatísticas de cada documento, como as palavras mais frequentes.

**Problema que resolve:** fotos e documentos escaneados não têm texto pesquisável. Não dá para achar um documento pelo que está escrito nele, só pelo nome do arquivo. O sistema extrai esse texto e permite buscar.

---

## Como chegamos nessa ideia

1. O enunciado pede um projeto com **frontend e backend rodando localmente**, que **resolva algum problema** usando **linguagens de script**, e dá uma lista de temas sugeridos.
2. O tema escolhido foi **OCR + busca de documentos**, que é diferente dos temas mais comuns e rende uma boa demonstração ao vivo.
3. O OCR é uma **evolução do tema 5 (Analisador de textos)**: em vez de só TXT, aceita também PDF e imagem. Por isso não deve haver problema de viabilidade com o professor.
4. Também trouxemos um pedaço do **tema 6 (Organizador de arquivos)**: os arquivos são organizados em pastas por extensão.
5. Sobre "linguagem de script": o projeto usa **TypeScript**, que vira **JavaScript** e roda no navegador e no Node.js. Consideramos que atende ao enunciado.

---

## O que o sistema faz

### Envio de arquivos
- Aceita **PDF** (digital ou escaneado), **imagens** (JPG, PNG...) e **TXT**.
- Cada arquivo é salvo numa pasta de acordo com a extensão: `uploads/pdf/`, `uploads/png/`, `uploads/txt/`...

### Leitura do texto (em segundo plano)
- **TXT:** lê o texto direto.
- **PDF digital** (gerado pelo Word, por exemplo): lê o texto direto do PDF.
- **Imagem:** passa pelo OCR.
- **PDF escaneado:** cada página vira imagem e passa pelo OCR. **Entra desde o começo.**
- Como o OCR é lento (alguns segundos por página), o arquivo entra numa **fila** e ganha um status: `pendente → processando → concluído / erro`. A tela acompanha esse status.

### Busca
- A pessoa digita uma palavra ou frase e vê os documentos que a contêm, com **trecho em destaque** e **número da página**.
- A busca deve ignorar maiúsculas/minúsculas e acentos ("certidao" encontra "certidão").
- Filtro por tipo de arquivo (extensão).

### Estatísticas de cada documento (vindas do tema 5)
- Total de palavras, linhas e páginas.
- Palavras mais frequentes, ignorando palavras comuns como "de", "a", "o", "que" (chamadas de *stopwords*).
- São calculadas **uma única vez**, no fim do processamento, e ficam salvas. Não pesam no sistema.

### Fora do escopo
- **Sem login:** um único usuário local.

---

## Como o projeto vai ser organizado

### Frontend (a parte que a pessoa vê)
- **Angular 17**, rodando direto na máquina com `ng serve`.
- Componentes **standalone** (sem NgModules).
- **Sem Signals:** dados e estado com **Observables (RxJS)**, como nas versões anteriores do Angular.
- Cada componente com **três arquivos separados**: `.ts`, `.html` e `.scss` (nada de template ou estilo dentro do decorator).
- **Tipagens** sempre em arquivos próprios, usando **interfaces**, dentro da pasta `models/`.

```
src/app/
├── core/          # infraestrutura (interceptors etc.) e componentes genéricos globais
├── services/      # services que conversam com a API
├── models/        # todas as interfaces
└── pages/
    └── <tela>/
        ├── <tela>.component.ts / .html / .scss
        └── components/          # componentes filhos (o padrão se repete em qualquer nível)
```

### Backend (a parte que processa e guarda os dados)
- **NestJS** com **TypeORM** e banco **SQLite** (um arquivo, sem instalar nada; dá para trocar de banco depois).
- Roda num container com **Docker Compose** (só o backend; o frontend fica fora).
- Cada funcionalidade é um **módulo** dentro de `src/modulos/`.
- Cada módulo segue as camadas **controller → service → repository**:
  - **controller:** recebe a requisição e devolve a resposta;
  - **service:** regras de negócio;
  - **repository:** único ponto que fala com o banco. É uma classe própria que **estende o `Repository` do TypeORM**, para já ter todas as ferramentas dele quando precisarmos de algo mais complexo.
- **Métodos estáticos** ficam em **classes utilitárias**: em `src/common/utils/` quando servem a vários módulos, ou em `src/modulos/<modulo>/utils/` quando servem só a um.
- **Tipagens** no backend sempre como **classes** (DTOs, entidades).

### Padrão de rotas (igual para todos os módulos)

| Ação | Método | Rota |
|---|---|---|
| Listar | `GET` | `/nome-modulo/` |
| Buscar por id | `GET` | `/nome-modulo/:id` |
| Criar | `POST` | `/nome-modulo` |
| Atualizar | `PUT` | `/nome-modulo/:id` |
| Deletar | `DELETE` | `/nome-modulo/:id` |

---

## O que ainda falta decidir

- **Como os módulos do backend vão ser divididos** (quais módulos, tabelas e campos).
- Quais telas o frontend vai ter e o que aparece em cada uma.
- Extras opcionais, para depois do básico: etiquetas, mostrar a confiança do OCR, baixar o texto extraído como .txt, destacar o termo pesquisado dentro do documento.

---

## Glossário

- **OCR** (*Optical Character Recognition*): tecnologia que "lê" o texto de uma imagem e o transforma em texto digitado.
- **PDF digital x escaneado:** o digital já tem o texto dentro dele; o escaneado é só uma foto da página, sem texto, e precisa de OCR.
- **Frontend / backend:** frontend é a tela no navegador; backend é o programa que recebe os arquivos, processa e guarda os dados.
- **Fila / segundo plano:** o arquivo é processado "por trás", sem a pessoa ficar esperando na tela.
- **Stopwords:** palavras muito comuns ("de", "a", "o") que são ignoradas nas estatísticas.
- **Docker / Docker Compose:** ferramenta que roda o backend numa "caixa" isolada, com tudo já instalado, igual em qualquer computador.
- **SQLite:** banco de dados que fica num único arquivo.

---

## Detalhes técnicos (previstos, ainda podem mudar)

- **OCR:** Tesseract.js, com modelo em português.
- **Texto de PDF digital:** `pdf-parse`.
- **PDF escaneado → imagem:** `pdfjs-dist` + `canvas` ou `pdf-to-img` (instalados dentro do container Linux, o que evita problemas no Windows).
- **Upload:** Multer (já integrado ao NestJS).
- **Busca:** FTS5, a busca full-text que vem no SQLite, com uma coluna de texto sem acentos.
- **Banco e uploads:** em volumes do Docker, para não se perderem quando o container é recriado.
