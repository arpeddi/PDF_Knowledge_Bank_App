# PDF Knowledge Bank App

A RAG-style application for ingesting PDFs and answering questions
against them, backed by ChromaDB (vectors) and MongoDB (metadata).

## Structure

```
cicd
|--> dockerFiles
|     |--> API           # simple Flask API container (base/reference)
|     |--> ChromaDB       # ChromaDB server container
|     |--> MongoDB        # MongoDB container
|--> middleware
|     |--> ingest-API     # PDF upload -> chunk -> embed -> store
|     |--> ask-API        # question -> retrieve -> answer
|--> portals
|     |--> customer-app   # React app: ask questions
|     |--> admin-app      # React app: upload PDFs
```

## Running locally

Each `cicd/dockerFiles/<service>` folder has its own `Dockerfile` and
`docker-compose.yml` so the data stores and the reference API can be
built/run independently. They share a common external Docker network
so services can reach each other by container name.

```bash
docker network create pdf-kb-network

# Data stores
cd cicd/dockerFiles/MongoDB && docker compose up -d --build
cd ../ChromaDB && docker compose up -d --build

# Reference API
cd ../API && docker compose up -d --build
```

### Middleware

`middleware/ingest-API` and `middleware/ask-API` are Flask services
with their own `Dockerfile` + `requirements.txt`, ready to be built
the same way as the reference API image:

```bash
cd middleware/ingest-API && docker build -t pdf-kb/ingest-api .
cd ../ask-API && docker build -t pdf-kb/ask-api .
```

### Portals (React)

`portals/customer-app` (ask questions) and `portals/admin-app`
(upload PDFs) are React apps built with Create React App conventions.
Install dependencies and run locally with:

```bash
cd portals/customer-app && npm install && npm start
cd portals/admin-app && npm install && npm start
```

Or build the production containers:

```bash
docker build -t pdf-kb/customer-app ./portals/customer-app
docker build -t pdf-kb/admin-app ./portals/admin-app
```

## Notes

- Default credentials in the MongoDB compose file are placeholders —
  replace with secrets/env vars before deploying anywhere real.
- `ingest-API` and `ask-API` contain `TODO`s marking where PDF parsing,
  chunking, embedding, and retrieval logic should be plugged in.
