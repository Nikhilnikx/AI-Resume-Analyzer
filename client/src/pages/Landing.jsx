import { Link } from "react-router-dom";
import ATSGauge from "../components/ATSGauge";

export default function Landing() {
  return (
    <div className="container" style={{ padding: "80px 24px" }}>
      <div style={{ display: "flex", alignItems: "center", gap: 48, flexWrap: "wrap" }}>
        <div style={{ flex: "1 1 420px" }}>
          <div className="label" style={{ marginBottom: 16 }}>RESUME · SKILLS · MATCH</div>
          <h1 style={{ fontSize: 48, lineHeight: 1.1, marginBottom: 20 }}>
            Know exactly why your resume gets rejected —
            <span style={{ color: "var(--brass)" }}> before</span> you hit submit.
          </h1>
          <p style={{ color: "var(--muted)", fontSize: 17, lineHeight: 1.6, marginBottom: 28 }}>
            Upload your resume, paste any job description, and get an ATS score,
            a skill-gap breakdown, and job recommendations ranked by how well you
            actually match — powered by real NLP, not a keyword-stuffing gimmick.
          </p>
          <Link to="/register" className="btn btn-primary" style={{ fontSize: 16, padding: "14px 28px" }}>
            Analyze my resume
          </Link>
        </div>
        <div className="card" style={{ flex: "0 0 auto", display: "flex", justifyContent: "center" }}>
          <ATSGauge score={78} size={240} />
        </div>
      </div>
    </div>
  );
}
