import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import ATSGauge from "../components/ATSGauge";
import JobDescriptionInput from "../components/JobDescriptionInput";
import SkillGapAnalysis from "../components/SkillGapAnalysis";
import RecommendedJobs from "../components/RecommendedJobs";
import { resumeApi } from "../services/api";

export default function ResumeDetail() {
  const { id } = useParams();
  const [resume, setResume] = useState(null);
  const [analysis, setAnalysis] = useState(null);
  const [analyzing, setAnalyzing] = useState(false);
  const [recommendations, setRecommendations] = useState(null);
  const [error, setError] = useState("");

  useEffect(() => {
    resumeApi.get(id).then(setResume);
    resumeApi.recommendations(id).then((r) => setRecommendations(r.recommendations)).catch(() => {});
  }, [id]);

  async function handleAnalyze(jobDescription) {
    setAnalyzing(true);
    setError("");
    try {
      const result = await resumeApi.analyze(id, jobDescription);
      setAnalysis(result);
    } catch (err) {
      setError(err.response?.data?.message || "Analysis failed");
    } finally {
      setAnalyzing(false);
    }
  }

  if (!resume) return <div className="container" style={{ padding: 48 }}>Loading…</div>;

  const displayedScore = analysis ? analysis.atsScore : resume.baseAtsScore;

  return (
    <div className="container" style={{ padding: "48px 24px" }}>
      <div className="label" style={{ marginBottom: 4 }}>{resume.filename}</div>
      <h2 style={{ marginBottom: 28 }}>Resume analysis</h2>

      <div style={{ display: "grid", gridTemplateColumns: "280px 1fr", gap: 24, marginBottom: 24 }}>
        <div className="card" style={{ display: "flex", flexDirection: "column", alignItems: "center" }}>
          <ATSGauge score={displayedScore} />
          {analysis && (
            <div style={{ marginTop: 10, fontFamily: "var(--font-mono)", color: "var(--teal)" }}>
              {analysis.matchScore}% match to this JD
            </div>
          )}
        </div>

        <div className="card">
          <div className="label" style={{ marginBottom: 12 }}>DETECTED SKILLS ({resume.skills.length})</div>
          <div>
            {resume.skills.map((s) => (
              <span key={s.skill} className="pill pill-neutral">{s.skill}</span>
            ))}
          </div>
        </div>
      </div>

      <div style={{ marginBottom: 24 }}>
        <JobDescriptionInput onAnalyze={handleAnalyze} analyzing={analyzing} />
        {error && <p className="error-text" style={{ marginTop: 10 }}>{error}</p>}
      </div>

      {analysis && (
        <div style={{ marginBottom: 24 }}>
          <SkillGapAnalysis skillGap={analysis.skillGap} />
        </div>
      )}

      <RecommendedJobs recommendations={recommendations} />
    </div>
  );
}
