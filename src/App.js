import { useState } from "react";

const WEEK_COLORS = [
  { bg: "rgba(108,99,255,.12)", border: "rgba(108,99,255,.35)", text: "#a89fff", bar: "#6c63ff" },
  { bg: "rgba(255,101,132,.10)", border: "rgba(255,101,132,.35)", text: "#ff9ab2", bar: "#ff6584" },
  { bg: "rgba(0,212,170,.10)",  border: "rgba(0,212,170,.35)",  text: "#00d4aa", bar: "#00d4aa" },
  { bg: "rgba(255,209,102,.10)", border: "rgba(255,209,102,.35)", text: "#ffd166", bar: "#ffd166" },
  { bg: "rgba(168,237,234,.10)", border: "rgba(168,237,234,.35)", text: "#a8edea", bar: "#a8edea" },
  { bg: "rgba(247,151,30,.10)", border: "rgba(247,151,30,.35)", text: "#f7971e", bar: "#f7971e" },
];

const SKILL_CHIPS = ["Python basics", "HTML/CSS", "JavaScript", "No coding yet", "Some ML theory"];
const GOAL_CHIPS  = ["AI/ML Engineer", "Full Stack Developer", "Data Scientist", "Product Manager"];
const DURATION_OPTIONS = [4, 8, 12];

const S = {
  wrap: { position: "relative", zIndex: 1, maxWidth: 760, margin: "0 auto", padding: "2rem 1.5rem 4rem" },
  bgGrid: {
    position: "fixed", inset: 0,
    backgroundImage: "linear-gradient(rgba(108,99,255,.04) 1px,transparent 1px),linear-gradient(90deg,rgba(108,99,255,.04) 1px,transparent 1px)",
    backgroundSize: "40px 40px", pointerEvents: "none", zIndex: 0,
  },
  header: { textAlign: "center", padding: "2.5rem 0 2rem" },
  tag: {
    display: "inline-block", background: "rgba(108,99,255,.15)", border: "1px solid rgba(108,99,255,.3)",
    color: "#a89fff", fontSize: ".7rem", fontFamily: "Syne, sans-serif", letterSpacing: ".12em",
    textTransform: "uppercase", padding: ".3rem .8rem", borderRadius: 20, marginBottom: "1.2rem",
  },
  h1: {
    fontFamily: "Syne, sans-serif", fontSize: "clamp(2rem,6vw,3.2rem)", fontWeight: 800, lineHeight: 1.1,
    background: "linear-gradient(135deg,#f0eeff 30%,#a89fff)", WebkitBackgroundClip: "text",
    WebkitTextFillColor: "transparent", backgroundClip: "text", marginBottom: ".8rem",
  },
  subtitle: { color: "var(--muted)", fontSize: ".95rem", fontWeight: 300, lineHeight: 1.6, maxWidth: 480, margin: "0 auto" },
  formCard: {
    background: "var(--card)", border: "1px solid var(--border)", borderRadius: 20,
    padding: "2rem", marginBottom: "2rem", position: "relative", overflow: "hidden",
  },
  fieldLabel: {
    display: "block", fontSize: ".78rem", fontFamily: "Syne, sans-serif", fontWeight: 600,
    letterSpacing: ".08em", textTransform: "uppercase", color: "var(--muted)", marginBottom: ".5rem",
  },
  input: {
    width: "100%", background: "var(--surface)", border: "1px solid var(--border)", borderRadius: 10,
    color: "var(--text)", fontFamily: "DM Sans, sans-serif", fontSize: ".95rem",
    padding: ".8rem 1rem", outline: "none", resize: "none", transition: "border .2s",
  },
  chips: { display: "flex", flexWrap: "wrap", gap: ".5rem", marginTop: ".6rem" },
  chip: {
    background: "rgba(108,99,255,.1)", border: "1px solid rgba(108,99,255,.25)", color: "#a89fff",
    fontSize: ".75rem", padding: ".25rem .7rem", borderRadius: 20, cursor: "pointer",
    fontFamily: "Syne, sans-serif", transition: "all .15s",
  },
  chipActive: { background: "rgba(108,99,255,.3)", borderColor: "rgba(108,99,255,.6)", color: "#c4bfff" },
  btn: {
    width: "100%", background: "linear-gradient(135deg,#6c63ff,#8b5cf6)", border: "none",
    color: "#fff", fontFamily: "Syne, sans-serif", fontSize: "1rem", fontWeight: 700,
    letterSpacing: ".04em", padding: "1rem", borderRadius: 12, cursor: "pointer", marginTop: "1rem",
  },
  errorBox: {
    background: "rgba(255,101,132,.08)", border: "1px solid rgba(255,101,132,.25)", color: "#ff9ab2",
    borderRadius: 10, padding: ".8rem 1rem", fontSize: ".85rem", marginTop: ".8rem",
  },
  status: { textAlign: "center", color: "var(--muted)", fontSize: ".85rem", marginTop: ".8rem" },
  weekCard: { borderRadius: 16, padding: "1.4rem 1.4rem 1.4rem 1.7rem", marginBottom: "1rem", position: "relative", overflow: "hidden", transition: "transform .2s" },
  weekBadge: { display: "inline-block", fontFamily: "Syne, sans-serif", fontSize: ".7rem", fontWeight: 700, letterSpacing: ".1em", textTransform: "uppercase", padding: ".25rem .7rem", borderRadius: 20, marginBottom: ".8rem" },
  weekTopic: { fontFamily: "Syne, sans-serif", fontSize: "1.05rem", fontWeight: 700, marginBottom: ".4rem" },
  weekGoal: { color: "var(--muted)", fontSize: ".88rem", lineHeight: 1.6, marginBottom: ".9rem" },
  resource: { display: "flex", alignItems: "center", gap: ".5rem", fontSize: ".82rem", borderRadius: 8, padding: ".4rem .8rem", marginBottom: ".4rem" },
  roadmapHeader: { textAlign: "center", marginBottom: "2rem" },
  roadmapTitle: { fontFamily: "Syne, sans-serif", fontSize: "1.5rem", fontWeight: 800, marginBottom: ".4rem" },
  skillsToGain: { display: "flex", flexWrap: "wrap", gap: ".4rem", justifyContent: "center", marginTop: ".7rem" },
  skillChip: { background: "rgba(0,212,170,.08)", border: "1px solid rgba(0,212,170,.2)", color: "#00d4aa", fontSize: ".72rem", padding: ".2rem .6rem", borderRadius: 12, fontFamily: "Syne, sans-serif" },
  resetBtn: { display: "block", margin: "1.5rem auto 0", background: "none", border: "1px solid var(--border)", color: "var(--muted)", fontFamily: "Syne, sans-serif", fontSize: ".8rem", padding: ".5rem 1.2rem", borderRadius: 8, cursor: "pointer" },
};

// ── STEP 1: Paste your Groq API key below (starts with gsk_) ─────────────────
const GROQ_API_KEY = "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";
// ─────────────────────────────────────────────────────────────────────────────

async function fetchRoadmap(skills, goal, weeks) {
  const prompt = `You are a career coach AI. A user wants to become a "${goal}".
Their current skills: "${skills}"
Create a ${weeks}-week personalized learning roadmap.

Return ONLY valid JSON (no markdown, no backticks, no extra text) in this exact format:
{
  "title": "short roadmap title",
  "overview": "1-2 sentence summary of the journey",
  "skills_to_gain": ["skill1","skill2","skill3","skill4"],
  "weeks": [
    {
      "week": 1,
      "topic": "Topic name",
      "goal": "What the learner will achieve this week",
      "resources": [
        {"name":"Resource name","type":"Course/YouTube/Docs/Book"},
        {"name":"Resource name","type":"Course/YouTube/Docs/Book"}
      ]
    }
  ]
}
Make all ${weeks} weeks. Be specific and practical.`;

  const res = await fetch("/openai/v1/chat/completions", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "Authorization": `Bearer ${GROQ_API_KEY}`,
    },
    body: JSON.stringify({
      model: "llama-3.3-70b-versatile",
      temperature: 0.7,
      max_tokens: 2000,
      messages: [{ role: "user", content: prompt }],
    }),
  });

  if (!res.ok) {
    const err = await res.json();
    throw new Error(err.error?.message || "Groq API error — check your API key");
  }

  const data = await res.json();
  const raw = data.choices?.[0]?.message?.content || "";
  const cleaned = raw.replace(/```json|```/g, "").trim();
  return JSON.parse(cleaned);
}

function WeekCard({ week, index }) {
  const c = WEEK_COLORS[index % WEEK_COLORS.length];
  return (
    <div style={{ ...S.weekCard, background: c.bg, border: `1px solid ${c.border}` }}>
      <div style={{ position: "absolute", left: 0, top: 0, bottom: 0, width: 3, background: c.bar, borderRadius: "3px 0 0 3px" }} />
      <div style={{ ...S.weekBadge, background: c.bg, border: `1px solid ${c.border}`, color: c.text }}>Week {week.week}</div>
      <div style={S.weekTopic}>{week.topic}</div>
      <div style={S.weekGoal}>{week.goal}</div>
      <div>
        {(week.resources || []).map((r, i) => (
          <div key={i} style={{ ...S.resource, background: c.bg, border: `1px solid ${c.border}`, color: c.text }}>
            <div style={{ width: 6, height: 6, borderRadius: "50%", background: c.text, flexShrink: 0 }} />
            <span>{r.name}</span>
            <span style={{ marginLeft: "auto", opacity: .5, fontSize: ".75rem" }}>{r.type}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

function RoadmapView({ data, onReset }) {
  return (
    <div>
      <div style={S.roadmapHeader}>
        <div style={S.roadmapTitle}>{data.title}</div>
        <div style={{ color: "var(--muted)", fontSize: ".9rem" }}>{data.overview}</div>
        {data.skills_to_gain && (
          <div style={S.skillsToGain}>
            {data.skills_to_gain.map((s, i) => <span key={i} style={S.skillChip}>{s}</span>)}
          </div>
        )}
      </div>
      {(data.weeks || []).map((w, i) => <WeekCard key={i} week={w} index={i} />)}
      <button style={S.resetBtn} onClick={onReset}>← Generate another roadmap</button>
    </div>
  );
}

export default function App() {
  const [skills, setSkills]     = useState("");
  const [goal, setGoal]         = useState("");
  const [duration, setDuration] = useState(4);
  const [loading, setLoading]   = useState(false);
  const [status, setStatus]     = useState("");
  const [error, setError]       = useState("");
  const [roadmap, setRoadmap]   = useState(null);

  const addSkillChip = (t) => setSkills((s) => s ? `${s}, ${t}` : t);

  const generate = async () => {
    if (!skills.trim() || !goal.trim()) { setError("Please fill in both fields!"); return; }
    setError(""); setLoading(true);
    const steps = ["Analyzing your skill gaps...", "Finding best resources...", "Building your plan...", "Almost done..."];
    let i = 0; setStatus(steps[0]);
    const interval = setInterval(() => { i = (i + 1) % steps.length; setStatus(steps[i]); }, 2200);
    try {
      const data = await fetchRoadmap(skills, goal, duration);
      setRoadmap(data);
    } catch (err) {
      setError(err.message || "Something went wrong. Please try again.");
    } finally {
      clearInterval(interval); setLoading(false); setStatus("");
    }
  };

  const reset = () => { setRoadmap(null); setSkills(""); setGoal(""); setError(""); };

  return (
    <>
      <div style={S.bgGrid} />
      <div style={S.wrap}>
        <div style={S.header}>
          <div style={S.tag}>✦ AI-Powered</div>
          <h1 style={S.h1}>Career Roadmap<br />Generator</h1>
          <p style={S.subtitle}>Tell us where you are and where you want to go — we'll build your personalized week-by-week learning plan.</p>
        </div>

        {!roadmap && (
          <div style={S.formCard}>
            <div style={{ marginBottom: "1.4rem" }}>
              <label style={S.fieldLabel}>Your current skills</label>
              <textarea rows={3} value={skills} onChange={(e) => setSkills(e.target.value)}
                placeholder="e.g. Basic Python, some HTML/CSS..." style={S.input} />
              <div style={S.chips}>
                {SKILL_CHIPS.map((c) => <span key={c} style={S.chip} onClick={() => addSkillChip(c)}>{c}</span>)}
              </div>
            </div>

            <div style={{ marginBottom: "1.4rem" }}>
              <label style={S.fieldLabel}>Your dream job / goal</label>
              <input type="text" value={goal} onChange={(e) => setGoal(e.target.value)}
                placeholder="e.g. AI/ML Engineer, Full Stack Developer..." style={S.input} />
              <div style={S.chips}>
                {GOAL_CHIPS.map((c) => <span key={c} style={S.chip} onClick={() => setGoal(c)}>{c}</span>)}
              </div>
            </div>

            <div style={{ marginBottom: "1rem" }}>
              <label style={S.fieldLabel}>Roadmap duration</label>
              <div style={S.chips}>
                {DURATION_OPTIONS.map((d) => (
                  <span key={d} style={duration === d ? { ...S.chip, ...S.chipActive } : S.chip} onClick={() => setDuration(d)}>
                    {d} weeks
                  </span>
                ))}
              </div>
            </div>

            <button style={{ ...S.btn, opacity: loading ? .6 : 1, cursor: loading ? "not-allowed" : "pointer" }}
              onClick={generate} disabled={loading}>
              {loading ? "⏳ Generating..." : "Generate my roadmap →"}
            </button>
            {status && <div style={S.status}>{status}</div>}
            {error  && <div style={S.errorBox}>⚠ {error}</div>}
          </div>
        )}

        {roadmap && <RoadmapView data={roadmap} onReset={reset} />}
      </div>
    </>
  );
}
