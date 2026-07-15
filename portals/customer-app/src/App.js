import React, { useState } from "react";

// Point this at the ask-API service
const ASK_API_URL = process.env.REACT_APP_ASK_API_URL || "http://localhost:5002/ask";

export default function App() {
  const [question, setQuestion] = useState("");
  const [answer, setAnswer] = useState(null);
  const [loading, setLoading] = useState(false);

  const handleAsk = async (e) => {
    e.preventDefault();
    if (!question.trim()) return;

    setLoading(true);
    setAnswer(null);
    try {
      const res = await fetch(ASK_API_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ question }),
      });
      const data = await res.json();
      setAnswer(data.answer || "No answer returned.");
    } catch (err) {
      setAnswer("Something went wrong reaching the ask-API.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ maxWidth: 640, margin: "60px auto", fontFamily: "sans-serif" }}>
      <h1>PDF Knowledge Bank</h1>
      <p>Ask a question about the documents in the knowledge bank.</p>
      <form onSubmit={handleAsk}>
        <input
          type="text"
          value={question}
          onChange={(e) => setQuestion(e.target.value)}
          placeholder="e.g. What does section 3 say about liability?"
          style={{ width: "100%", padding: 10, fontSize: 16 }}
        />
        <button type="submit" style={{ marginTop: 12, padding: "10px 20px" }} disabled={loading}>
          {loading ? "Asking..." : "Ask"}
        </button>
      </form>
      {answer && (
        <div style={{ marginTop: 24, padding: 16, background: "#f5f5f5", borderRadius: 8 }}>
          {answer}
        </div>
      )}
    </div>
  );
}
