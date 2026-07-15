"""
ingest-API
----------
Receives PDF uploads, extracts + chunks text, stores embeddings in
ChromaDB, and stores document metadata in MongoDB.

This is a scaffold: wire in your PDF-parsing, chunking, and embedding
logic where indicated.
"""
from flask import Flask, request, jsonify

app = Flask(__name__)


@app.route("/health", methods=["GET"])
def health():
    return jsonify(status="ok"), 200


@app.route("/ingest", methods=["POST"])
def ingest():
    if "file" not in request.files:
        return jsonify(error="No file part named 'file' in request"), 400

    file = request.files["file"]
    if file.filename == "":
        return jsonify(error="No file selected"), 400

    # TODO:
    #  1. Save/stream the PDF
    #  2. Extract text (e.g. pypdf, pdfplumber)
    #  3. Chunk text
    #  4. Generate embeddings
    #  5. Upsert vectors into ChromaDB
    #  6. Store document metadata in MongoDB

    return jsonify(message=f"Received '{file.filename}' for ingestion"), 202


if __name__ == "__main__":
    app.run(host="0.0.0.0", port=5001, debug=True)
