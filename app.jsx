import { useState } from "react";

export default function App() {
  const [resume, setResume] = useState("");
  const [score, setScore] = useState(null);
  const [feedback, setFeedback] = useState("");

  const analyzeResume = () => {
    let s = 50;
    let f = [];

    if (resume.length > 300) s += 10;
    else f.push("Add more detail to your resume.");

    if (resume.match(/\d+/)) s += 20;
    else f.push("Include measurable achievements.");

    if (resume.toLowerCase().includes("led")) s += 10;
    if (resume.toLowerCase().includes("managed")) s += 10;

    if (s > 95) s = 95;

    setScore(s);
    setFeedback(f.join(" ") || "Strong resume with minor improvements.");
  };

  return (
    <div style={{ padding: 20, maxWidth: 800, margin: "auto", fontFamily: "Arial" }}>
      <h1>Beat AI Resumes. Get More Interviews.</h1>
      <p>I help professionals stand out with human-written, results-driven resumes.</p>

      <h2>Free Resume Analyzer</h2>
      <textarea
        rows={10}
        style={{ width: "100%", padding: 10 }}
        placeholder="Paste your resume here..."
        value={resume}
        onChange={(e) => setResume(e.target.value)}
      />

      <br /><br />
      <button onClick={analyzeResume} style={{ padding: 10, cursor: "pointer" }}>
        Analyze Resume
      </button>

      {score && (
        <div style={{ marginTop: 20 }}>
          <h3>Score: {score}/100</h3>
          <p>{feedback}</p>
        </div>
      )}

      <hr style={{ margin: "40px 0" }} />

      <h2>Services</h2>
      <ul>
        <li>$199 – Resume + Cover Letter</li>
        <li>$349 – Resume + Cover Letter + LinkedIn</li>
        <li>$499 – Full package + coaching</li>
      </ul>

      <hr style={{ margin: "40px 0" }} />

      <h2>Ready to Land Interviews?</h2>
      <p>Email me to get started.</p>
    </div>
  );
}
