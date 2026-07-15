"""
ask-API
-------
Receives a natural-language question, embeds it, retrieves the most
relevant chunks from ChromaDB, pulls any needed metadata from MongoDB,
and returns an answer (optionally via an LLM call).

This is a scaffold: wire in your retrieval + generation logic where
indicated.
"""
from flask import Flask, request, jsonify

app = Flask(__name__)


@app.route("/health", methods=["GET"])
def health():
    return jsonify(status="ok"), 200


@app.route("/ask", methods=["POST"])
def ask():
    payload = request.get_json(silent=True) or {}
    question = payload.get("question")

    if not question:
        return jsonify(error="Request body must include 'question'"), 400

    # TODO:
    #  1. Embed the question
    #  2. Query ChromaDB for relevant chunks
    #  3. Fetch supporting metadata from MongoDB
    #  4. Build a prompt and call the LLM
    #  5. Return the answer + sources

    return jsonify(
        question=question,
        answer="TODO: implement retrieval + generation",
        sources=[],
    ), 200


if __name__ == "__main__":
    app.run(host="0.0.0.0", port=5002, debug=True)
