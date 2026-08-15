import { useRef, useState } from "react";
import { resumeApi } from "../services/api";

export default function ResumeUpload({ onUploaded }) {
  const inputRef = useRef(null);
  const [dragActive, setDragActive] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [error, setError] = useState("");

  async function handleFile(file) {
    if (!file) return;
    const okTypes = [".pdf", ".docx", ".txt"];
    if (!okTypes.some((ext) => file.name.toLowerCase().endsWith(ext))) {
      setError("Please upload a PDF, DOCX, or TXT file.");
      return;
    }
    setError("");
    setUploading(true);
    try {
      const result = await resumeApi.upload(file);
      onUploaded(result);
    } catch (err) {
      setError(err.response?.data?.message || "Upload failed. Is the server running?");
    } finally {
      setUploading(false);
    }
  }

  return (
    <div
      className="card"
      onDragOver={(e) => { e.preventDefault(); setDragActive(true); }}
      onDragLeave={() => setDragActive(false)}
      onDrop={(e) => {
        e.preventDefault();
        setDragActive(false);
        handleFile(e.dataTransfer.files?.[0]);
      }}
      style={{
        borderStyle: "dashed",
        borderColor: dragActive ? "var(--brass)" : "var(--border)",
        textAlign: "center",
        padding: "48px 24px",
        cursor: "pointer",
      }}
      onClick={() => inputRef.current?.click()}
    >
      <input
        ref={inputRef}
        type="file"
        accept=".pdf,.docx,.txt"
        hidden
        onChange={(e) => handleFile(e.target.files?.[0])}
      />
      <div className="label" style={{ marginBottom: 12 }}>UPLOAD RESUME</div>
      <h3 style={{ marginBottom: 8 }}>
        {uploading ? "Parsing your resume…" : "Drop your resume here, or click to browse"}
      </h3>
      <p style={{ color: "var(--muted)", margin: 0 }}>PDF, DOCX, or TXT — up to 5MB</p>
      {error && <p className="error-text" style={{ marginTop: 12 }}>{error}</p>}
    </div>
  );
}
