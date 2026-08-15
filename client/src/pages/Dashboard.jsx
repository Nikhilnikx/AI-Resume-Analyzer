import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import ResumeUpload from "../components/ResumeUpload";
import { resumeApi } from "../services/api";

export default function Dashboard() {
  const [resumes, setResumes] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    resumeApi.list().then(setResumes).finally(() => setLoading(false));
  }, []);

  function handleUploaded(result) {
    navigate(`/resumes/${result.resumeId}`);
  }

  return (
    <div className="container" style={{ padding: "48px 24px" }}>
      <h2 style={{ marginBottom: 24 }}>Your resumes</h2>
      <ResumeUpload onUploaded={handleUploaded} />

      <div style={{ marginTop: 32 }}>
        {loading && <p style={{ color: "var(--muted)" }}>Loading…</p>}
        {!loading && resumes.length === 0 && (
          <p style={{ color: "var(--muted)" }}>No resumes uploaded yet — drop one above to get started.</p>
        )}
        {resumes.map((r) => (
          <div
            key={r._id}
            className="card"
            style={{ marginBottom: 12, cursor: "pointer", display: "flex", justifyContent: "space-between" }}
            onClick={() => navigate(`/resumes/${r._id}`)}
          >
            <div>
              <strong>{r.filename}</strong>
              <p style={{ color: "var(--muted)", margin: "4px 0 0", fontSize: 13 }}>
                {r.wordCount} words · uploaded {new Date(r.createdAt).toLocaleDateString()}
              </p>
            </div>
            <div style={{ fontFamily: "var(--font-mono)", fontSize: 20, color: "var(--brass)" }}>
              {Math.round(r.baseAtsScore)}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
