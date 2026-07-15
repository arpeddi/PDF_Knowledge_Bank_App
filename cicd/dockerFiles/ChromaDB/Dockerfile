# ---- ChromaDB server Dockerfile ----
FROM python:3.11-slim

ENV PYTHONDONTWRITEBYTECODE=1 \
    PYTHONUNBUFFERED=1 \
    CHROMA_HOST=0.0.0.0 \
    CHROMA_PORT=8000 \
    CHROMA_DATA_DIR=/data

WORKDIR /app

RUN apt-get update && apt-get install -y --no-install-recommends \
        build-essential curl \
    && rm -rf /var/lib/apt/lists/*

# Pin a known-good chromadb release
RUN pip install --no-cache-dir chromadb==0.5.5

RUN mkdir -p ${CHROMA_DATA_DIR}
VOLUME ["/data"]

EXPOSE 8000

# The chromadb package ships a CLI that starts the server
CMD ["chroma", "run", "--host", "0.0.0.0", "--port", "8000", "--path", "/data"]
