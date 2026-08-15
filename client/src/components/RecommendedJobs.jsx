export default function RecommendedJobs({ recommendations }) {
  if (!recommendations || recommendations.length === 0) {
    return (
      <div className="card">
        <div className="label">RECOMMENDED JOBS</div>
        <p style={{ color: "var(--muted)", marginTop: 10 }}>
          No job postings in the system yet — add some via the Jobs API to see recommendations here.
        </p>
      </div>
    );
  }

  return (
    <div className="card">
      <div className="label" style={{ marginBottom: 12 }}>RECOMMENDED JOBS</div>
      {recommendations.map((job) => (
        <div
          key={job.job_id}
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            padding: "14px 0",
            borderBottom: "1px solid var(--border)",
          }}
        >
          <div>
            <strong>{job.title}</strong>
            <div style={{ marginTop: 4 }}>
              {job.matched_skills.slice(0, 4).map((s) => (
                <span key={s} className="pill pill-matched">{s}</span>
              ))}
            </div>
          </div>
          <div
            style={{
              fontFamily: "var(--font-mono)",
              color: job.match_score >= 60 ? "var(--teal)" : "var(--muted)",
              fontSize: 20,
              fontWeight: 600,
            }}
          >
            {job.match_score}%
          </div>
        </div>
      ))}
    </div>
  );
}
