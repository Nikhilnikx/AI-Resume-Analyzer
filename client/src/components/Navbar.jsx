import { Link, useNavigate } from "react-router-dom";

export default function Navbar({ isAuthed, onLogout }) {
  const navigate = useNavigate();

  return (
    <div style={{ borderBottom: "1px solid var(--border)" }}>
      <div
        className="container"
        style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "18px 24px" }}
      >
        <Link to="/" style={{ textDecoration: "none" }}>
          <span style={{ fontFamily: "var(--font-display)", fontSize: 20, fontWeight: 700 }}>
            Resume<span style={{ color: "var(--brass)" }}>Analyzer</span>
          </span>
        </Link>
        <div style={{ display: "flex", gap: 12 }}>
          {isAuthed ? (
            <>
              <Link to="/dashboard" className="btn btn-ghost">Dashboard</Link>
              <button
                className="btn btn-ghost"
                onClick={() => {
                  onLogout();
                  navigate("/");
                }}
              >
                Log out
              </button>
            </>
          ) : (
            <>
              <Link to="/login" className="btn btn-ghost">Log in</Link>
              <Link to="/register" className="btn btn-primary">Sign up</Link>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
