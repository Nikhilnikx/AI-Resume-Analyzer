export default function SkillGapAnalysis({ skillGap }) {
  if (!skillGap) return null;
  const { matched_skills = [], missing_skills = [], coverage_percent = 0 } = skillGap;

  return (
    <div className="card">
      <div className="label" style={{ marginBottom: 4 }}>SKILL GAP ANALYSIS</div>
      <h3 style={{ marginBottom: 16 }}>{coverage_percent}% of required skills covered</h3>

      <div style={{ marginBottom: 18 }}>
        <p style={{ color: "var(--teal)", fontSize: 13, marginBottom: 6 }}>
          MATCHED ({matched_skills.length})
        </p>
        <div>
          {matched_skills.length === 0 && <span style={{ color: "var(--muted)" }}>None yet</span>}
          {matched_skills.map((s) => (
            <span key={s} className="pill pill-matched">{s}</span>
          ))}
        </div>
      </div>

      <div>
        <p style={{ color: "var(--rose)", fontSize: 13, marginBottom: 6 }}>
          MISSING ({missing_skills.length})
        </p>
        <div>
          {missing_skills.length === 0 && <span style={{ color: "var(--muted)" }}>Nothing missing — great fit!</span>}
          {missing_skills.map((s) => (
            <span key={s} className="pill pill-missing">{s}</span>
          ))}
        </div>
      </div>
    </div>
  );
}
