import React, { useState } from "react";

// Point this at the ingest-API service
const INGEST_API_URL = process.env.REACT_APP_INGEST_API_URL || "http://localhost:5001/ingest";

export default function App() {
  const [file, setFile] = useState(null);
  const [status, setStatus] = useState(null);
  const [loading, setLoading] = useState(false);

  const handleUpload = async (e) => {
    e.preventDefault();
    if (!file) return;

    const formData = new FormData();
    formData.append("file", file);

    setLoading(true);
    setStatus(null);
    try {
      const res = await fetch(INGEST_API_URL, {
        method: "POST",
        body: formData,
      });
      const data = await res.json();
      setStatus(data.message || "Upload complete.");
    } catch (err) {
      setStatus("Something went wrong reaching the ingest-API.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ maxWidth: 640, margin: "60px auto", fontFamily: "sans-serif" }}>
      <h1>PDF Knowledge Bank — Admin</h1>
      <p>Upload a PDF to add it to the knowledge bank.</p>
      <form onSubmit={handleUpload}>
        <input
          type="file"
          accept="application/pdf"
          onChange={(e) => setFile(e.target.files[0])}
        />
        <button type="submit" style={{ marginTop: 12, padding: "10px 20px" }} disabled={loading}>
          {loading ? "Uploading..." : "Upload"}
        </button>
      </form>
      {status && (
        <div style={{ marginTop: 24, padding: 16, background: "#f5f5f5", borderRadius: 8 }}>
          {status}
        </div>
      )}
    </div>
  );
}
