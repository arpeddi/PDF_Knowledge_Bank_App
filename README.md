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

`middleware/ingest-API` and `middleware/ask-API` are Flask services,
each with its own `Dockerfile`, `requirements.txt`, and
`docker-compose.yml` so they build/run independently:

```bash
cd middleware/ingest-API && docker compose up -d --build
cd ../ask-API && docker compose up -d --build
```

Or with plain `docker build`:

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

Each also has its own `Dockerfile` (multi-stage Node build → nginx
serve) and `docker-compose.yml` for an independent build/run:

```bash
cd portals/customer-app && docker compose up -d --build
cd ../admin-app && docker compose up -d --build
```

The API URLs the portals call are baked in at build time via
`REACT_APP_ASK_API_URL` (customer-app) and `REACT_APP_INGEST_API_URL`
(admin-app) — override them as build args or env vars before
building if your services live somewhere other than `localhost`.

## CI

`.github/workflows/ci.yml` builds every image independently via a
matrix strategy:

- `lint-dockerfiles` — hadolint on all 7 Dockerfiles (non-blocking by
  default; flip `no-fail` to `false` once you want it to gate merges).
- `build` — builds each of the 7 images (`api`, `chromadb`, `mongodb`,
  `ingest-api`, `ask-api`, `customer-app`, `admin-app`). On pull
  requests it only builds (no push); on pushes to `main` it also pushes
  to GitHub Container Registry (`ghcr.io/<owner>/pdf-kb-<name>`) tagged
  `latest` and the short commit SHA, using the built-in
  `GITHUB_TOKEN` (no extra secrets needed as long as the repo's Actions
  package permissions allow it).
- `build-react-portals` — a fast Node-only build of each React app
  (outside Docker) for quicker feedback before the full image build.

## Notes

- Default credentials in the MongoDB compose file are placeholders —
  replace with secrets/env vars before deploying anywhere real.
- `ingest-API` and `ask-API` contain `TODO`s marking where PDF parsing,
  chunking, embedding, and retrieval logic should be plugged in.
