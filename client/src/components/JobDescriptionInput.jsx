import { useState } from "react";

export default function JobDescriptionInput({ onAnalyze, analyzing }) {
  const [jd, setJd] = useState("");

  const examples = [
    "Backend Developer",
    "Machine Learning Engineer",
    "Cyber Security Analyst",
    "Full Stack Developer"
  ];

  function loadExample(role) {

    const templates = {

      "Backend Developer":
      `
      We are looking for a Backend Developer.

      Required skills:
      Node.js, Express.js, MongoDB, REST API,
      JavaScript, Docker, AWS.

      Responsibilities:
      Build scalable APIs,
      design databases,
      write clean backend services.
      `,


      "Machine Learning Engineer":
      `
      Looking for Machine Learning Engineer.

      Required skills:
      Python, Machine Learning,
      TensorFlow, NLP, Data Science,
      SQL.

      Responsibilities:
      Develop ML models,
      analyze datasets,
      deploy AI solutions.
      `,


      "Cyber Security Analyst":
      `
      Cyber Security Analyst role.

      Required skills:
      Networking,
      SIEM,
      Linux,
      Python,
      Threat Detection,
      Vulnerability Assessment.

      Responsibilities:
      Monitor security events,
      investigate incidents,
      analyze logs.
      `,


      "Full Stack Developer":
      `
      Full Stack Developer position.

      Required skills:
      React,
      Node.js,
      Express,
      MongoDB,
      REST API,
      Git.

      Responsibilities:
      Build frontend and backend applications.
      `
    };


    setJd(templates[role]);
  }


  return (
    <div className="card">

      <div className="label">
        JOB DESCRIPTION
      </div>


      <div style={{marginBottom:15}}>
        {examples.map((e)=>(
          <button
            key={e}
            className="pill pill-neutral"
            style={{marginRight:8}}
            onClick={()=>loadExample(e)}
          >
            {e}
          </button>
        ))}
      </div>


      <textarea
        rows={10}
        placeholder="Paste complete job description here..."
        value={jd}
        onChange={(e)=>setJd(e.target.value)}
      />


      <button
        className="btn btn-primary"
        style={{marginTop:15}}
        disabled={jd.trim().length < 50 || analyzing}
        onClick={()=>onAnalyze(jd)}
      >

      {analyzing ? "Analyzing..." : "Analyze Match"}

      </button>

    </div>
  );
}
