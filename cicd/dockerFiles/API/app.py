"""
Minimal Flask API used to demonstrate the container build.
Replace with the real service logic (or point the Dockerfile at your
existing app package) when wiring this into ingest-API / ask-API.
"""
from flask import Flask, jsonify

app = Flask(__name__)


@app.route("/health", methods=["GET"])
def health():
    return jsonify(status="ok"), 200


@app.route("/", methods=["GET"])
def index():
    return jsonify(message="PDF Knowledge Bank API is running"), 200


if __name__ == "__main__":
    # Only used for local debugging; gunicorn serves this in the container.
    app.run(host="0.0.0.0", port=5000, debug=True)
