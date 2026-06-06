## API DE GERENCIAMENTO DE PODCASTS COM NODE.JS E TYPESCRIPT

**Podcast Manager:** 

API REST desenvolvida com Node.js e TypeScript para gerenciamento e consulta de episódios de podcasts.

O projeto foi criado com fins de estudo para praticar conceitos fundamentais de desenvolvimento backend, incluindo:

* Criação de servidor HTTP utilizando Node.js nativo
* Arquitetura em camadas
* Manipulação de arquivos JSON
* Tipagem estática com TypeScript
* Tratamento de rotas e query parameters
* Desenvolvimento de APIs REST sem frameworks

## Sobre o Projeto

O Podcast Manager é uma API que centraliza episódios de diferentes podcasts em vídeo.

A ideia é fornecer dados para aplicações frontend, permitindo listar episódios por categorias e realizar filtros pelo nome do podcast.

Inspirado em plataformas de streaming como Netflix, onde o conteúdo é organizado por temas e categorias.

## Arquitetura

![Arquitetura](docs/arch/arquitetura.svg)

### Camadas
---
**Controllers:**
- Responsáveis por receber requisições HTTP e retornar respostas.

**Services:**
- Contêm as regras de negócio da aplicação.

**Repositories:**
- Realizam o acesso e leitura dos dados.

**Data:**
- Armazena os episódios cadastrados em formato JSON.


## Tecnologias Utilizadas

- Node.js
- TypeScript
- HTTP Module (Node.js)
- TSX
- TSUP

### Dependências de Desenvolvimento

```json
{
  "@types/node": "^25.9.1",
  "tsup": "^8.5.1",
  "tsx": "^4.22.4",
  "typescript": "^6.0.3"
}
```

## Estrutura do Projeto

```text
src/
├── controllers/
├── services/
├── repositories/
├── routes/
├── utils/
├── models/
├── app.ts
└── server.ts

data/
└── podcasts.json
```

## Instalação

Clone o repositório:

```bash
git clone <url-do-repositorio>
```

Entre na pasta do projeto:

```bash
cd api-node-podcast
```

Instale as dependências:

```bash
npm install
```

## Executando o Projeto

### Desenvolvimento

```bash
npm run start:dev
```

### Modo Watch

```bash
npm run start:watch
```

### Gerar Build

```bash
npm run dist
```

## Endpoints

### Listar episódios

```http
GET /api/list
```

**Exemplo:**

```http
http://localhost:3333/api/list
```

---

### Filtrar episódios por nome do podcast

```http
GET /api/podcasts?p=flow
```

**Exemplo:**

```http
http://localhost:3333/api/podcasts?p=debyte
```

## Funcionalidades

* Listagem de episódios
* Organização por categorias
* Filtro por nome do podcast
* Retorno de dados em JSON
* Arquitetura em camadas

## Conceitos Praticados

* APIs REST
* Node.js HTTP Server
* TypeScript
* Async/Await
* Query Parameters
* Separação de responsabilidades
* Arquitetura Controller → Service → Repository

## Autora

Desenvolvido por Letícia Vitória como projeto de estudos em desenvolvimento backend utilizando Node.js e TypeScript.
