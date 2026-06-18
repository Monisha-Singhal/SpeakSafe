import { useState } from "react";

const CATEGORIES = [
  { id: "harassment", label: "Harassment", icon: "🚨" },
  { id: "infrastructure", label: "Infrastructure", icon: "🏗️" },
  { id: "academics", label: "Academics", icon: "📚" },
  { id: "ragging", label: "Ragging", icon: "⚠️" },
  { id: "discrimination", label: "Discrimination", icon: "⚖️" },
  { id: "other", label: "Other", icon: "📝" },
];

const SAMPLE_COMPLAINTS = [
  { id: "SPK-001", category: "Infrastructure", status: "Under Review", date: "2024-12-10", preview: "Water leakage in Block C hostel..." },
  { id: "SPK-002", category: "Academics", status: "Resolved", date: "2024-12-08", preview: "Attendance marked incorrectly in..." },
  { id: "SPK-003", category: "Harassment", status: "In Progress", date: "2024-12-05", preview: "Reported an incident in the library..." },
];

function StatusBadge({ status }) {
  const map = {
    "Under Review": { bg: "#FEF3C7", color: "#92400E", dot: "#F59E0B" },
    "Resolved": { bg: "#D1FAE5", color: "#065F46", dot: "#10B981" },
    "In Progress": { bg: "#DBEAFE", color: "#1E40AF", dot: "#3B82F6" },
    "Submitted": { bg: "#EDE9FE", color: "#5B21B6", dot: "#7C3AED" },
  };
  const s = map[status] || map["Submitted"];
  return (
    <span style={{
      display: "inline-flex", alignItems: "center", gap: "5px",
      background: s.bg, color: s.color,
      padding: "3px 10px", borderRadius: "20px", fontSize: "12px", fontWeight: 600
    }}>
      <span style={{ width: "6px", height: "6px", borderRadius: "50%", background: s.dot, display: "inline-block" }} />
      {status}
    </span>
  );
}

function ProgressStep({ step, current }) {
  const steps = ["Category", "Details", "Review", "Submitted"];
  return (
    <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 0, marginBottom: "32px" }}>
      {steps.map((s, i) => (
        <div key={s} style={{ display: "flex", alignItems: "center" }}>
          <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: "4px" }}>
            <div style={{
              width: "32px", height: "32px", borderRadius: "50%",
              background: i < current ? "#10B981" : i === current ? "#2563EB" : "#E5E7EB",
              color: i <= current ? "#fff" : "#9CA3AF",
              display: "flex", alignItems: "center", justifyContent: "center",
              fontWeight: 700, fontSize: "13px", transition: "all 0.3s"
            }}>
              {i < current ? "✓" : i + 1}
            </div>
            <span style={{ fontSize: "10px", color: i === current ? "#2563EB" : "#9CA3AF", fontWeight: i === current ? 700 : 400, whiteSpace: "nowrap" }}>
              {s}
            </span>
          </div>
          {i < steps.length - 1 && (
            <div style={{
              width: "60px", height: "2px", margin: "0 4px", marginBottom: "18px",
              background: i < current ? "#10B981" : "#E5E7EB",
              transition: "background 0.3s"
            }} />
          )}
        </div>
      ))}
    </div>
  );
}

export default function SpeakSafe() {
  const [tab, setTab] = useState("submit"); // submit | track
  const [step, setStep] = useState(0);
  const [form, setForm] = useState({ category: "", title: "", description: "", location: "", anonymous: true });
  const [submitted, setSubmitted] = useState(null);
  const [trackId, setTrackId] = useState("");
  const [trackedResult, setTrackedResult] = useState(null);
  const [errors, setErrors] = useState({});

  function generateId() {
    return "SPK-" + Math.floor(100 + Math.random() * 900);
  }

  function validate() {
    const e = {};
    if (step === 0 && !form.category) e.category = "Please select a category";
    if (step === 1) {
      if (!form.title.trim()) e.title = "Please enter a title";
      if (!form.description.trim() || form.description.length < 20) e.description = "Description must be at least 20 characters";
    }
    setErrors(e);
    return Object.keys(e).length === 0;
  }

  function handleNext() {
    if (validate()) setStep(s => s + 1);
  }

  function handleSubmit() {
    const id = generateId();
    setSubmitted(id);
    setStep(3);
  }

  function handleTrack() {
    const found = SAMPLE_COMPLAINTS.find(c => c.id === trackId.toUpperCase());
    setTrackedResult(found || "not_found");
  }

  function handleReset() {
    setStep(0);
    setForm({ category: "", title: "", description: "", location: "", anonymous: true });
    setSubmitted(null);
    setErrors({});
  }

  return (
    <div style={{
      minHeight: "100vh",
      background: "#F8FAFF",
      fontFamily: "'Segoe UI', sans-serif",
    }}>
      <style>{`
        * { box-sizing: border-box; }
        @keyframes fadeIn { from { opacity: 0; transform: translateY(12px); } to { opacity: 1; transform: translateY(0); } }
        textarea:focus, input:focus, select:focus { outline: none; border-color: #2563EB !important; box-shadow: 0 0 0 3px #2563EB18; }
        textarea::placeholder, input::placeholder { color: #9CA3AF; }
      `}</style>

      {/* Top Nav */}
      <nav style={{
        background: "#fff", borderBottom: "1px solid #E5E7EB",
        padding: "0 24px", display: "flex", alignItems: "center", justifyContent: "space-between",
        height: "64px", boxShadow: "0 1px 3px #0001"
      }}>
        <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
          <div style={{ background: "#1E3A8A", borderRadius: "10px", width: "36px", height: "36px", display: "flex", alignItems: "center", justifyContent: "center", fontSize: "18px" }}>🛡️</div>
          <div>
            <div style={{ fontWeight: 800, fontSize: "16px", color: "#111827", letterSpacing: "-0.3px" }}>SpeakSafe</div>
            <div style={{ fontSize: "10px", color: "#6B7280", letterSpacing: "0.05em" }}>SECURE COMPLAINT PORTAL</div>
          </div>
        </div>
        <div style={{ display: "flex", gap: "4px", background: "#F3F4F6", borderRadius: "10px", padding: "4px" }}>
          {["submit", "track"].map(t => (
            <button key={t} onClick={() => { setTab(t); setTrackedResult(null); }} style={{
              padding: "6px 16px", borderRadius: "8px", border: "none",
              background: tab === t ? "#fff" : "transparent",
              color: tab === t ? "#1E3A8A" : "#6B7280",
              fontWeight: tab === t ? 700 : 500,
              cursor: "pointer", fontSize: "13px",
              boxShadow: tab === t ? "0 1px 3px #0001" : "none",
              transition: "all 0.2s", textTransform: "capitalize"
            }}>
              {t === "submit" ? "📝 Submit" : "🔍 Track"}
            </button>
          ))}
        </div>
      </nav>

      <div style={{ maxWidth: "600px", margin: "40px auto", padding: "0 20px", animation: "fadeIn 0.4s ease" }}>

        {/* ── SUBMIT TAB ── */}
        {tab === "submit" && (
          <div>
            <div style={{ textAlign: "center", marginBottom: "28px" }}>
              <h1 style={{ fontSize: "24px", fontWeight: 800, color: "#111827", margin: "0 0 6px" }}>Submit a Complaint</h1>
              <p style={{ color: "#6B7280", margin: 0, fontSize: "14px" }}>Your identity is protected. Speak up safely.</p>
            </div>

            <ProgressStep current={step} />

            <div style={{ background: "#fff", borderRadius: "20px", padding: "28px", boxShadow: "0 2px 16px #0000000A", border: "1px solid #F3F4F6" }}>

              {/* Step 0 - Category */}
              {step === 0 && (
                <div style={{ animation: "fadeIn 0.3s ease" }}>
                  <h2 style={{ fontSize: "17px", fontWeight: 700, color: "#111827", marginTop: 0 }}>Select a Category</h2>
                  <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "10px", marginBottom: "8px" }}>
                    {CATEGORIES.map(cat => (
                      <button key={cat.id} onClick={() => { setForm(f => ({ ...f, category: cat.id })); setErrors({}); }} style={{
                        padding: "14px 12px", borderRadius: "12px", border: "2px solid",
                        borderColor: form.category === cat.id ? "#2563EB" : "#E5E7EB",
                        background: form.category === cat.id ? "#EFF6FF" : "#fff",
                        cursor: "pointer", textAlign: "left", transition: "all 0.2s",
                        display: "flex", alignItems: "center", gap: "8px"
                      }}>
                        <span style={{ fontSize: "20px" }}>{cat.icon}</span>
                        <span style={{ fontSize: "13px", fontWeight: 600, color: form.category === cat.id ? "#1D4ED8" : "#374151" }}>{cat.label}</span>
                      </button>
                    ))}
                  </div>
                  {errors.category && <p style={{ color: "#EF4444", fontSize: "13px", margin: "4px 0 0" }}>{errors.category}</p>}
                </div>
              )}

              {/* Step 1 - Details */}
              {step === 1 && (
                <div style={{ animation: "fadeIn 0.3s ease" }}>
                  <h2 style={{ fontSize: "17px", fontWeight: 700, color: "#111827", marginTop: 0 }}>Describe the Issue</h2>

                  <div style={{ marginBottom: "16px" }}>
                    <label style={{ display: "block", fontSize: "13px", fontWeight: 600, color: "#374151", marginBottom: "6px" }}>Title *</label>
                    <input value={form.title} onChange={e => setForm(f => ({ ...f, title: e.target.value }))}
                      placeholder="Brief summary of the issue"
                      style={{ width: "100%", padding: "11px 14px", border: `1px solid ${errors.title ? "#EF4444" : "#E5E7EB"}`, borderRadius: "10px", fontSize: "14px", color: "#111827", transition: "border 0.2s" }}
                    />
                    {errors.title && <p style={{ color: "#EF4444", fontSize: "12px", margin: "4px 0 0" }}>{errors.title}</p>}
                  </div>

                  <div style={{ marginBottom: "16px" }}>
                    <label style={{ display: "block", fontSize: "13px", fontWeight: 600, color: "#374151", marginBottom: "6px" }}>Description * <span style={{ color: "#9CA3AF", fontWeight: 400 }}>({form.description.length}/500)</span></label>
                    <textarea value={form.description} onChange={e => setForm(f => ({ ...f, description: e.target.value.slice(0, 500) }))}
                      placeholder="Describe what happened in detail. The more detail you provide, the faster we can help."
                      rows={5}
                      style={{ width: "100%", padding: "11px 14px", border: `1px solid ${errors.description ? "#EF4444" : "#E5E7EB"}`, borderRadius: "10px", fontSize: "14px", resize: "vertical", color: "#111827", transition: "border 0.2s", fontFamily: "inherit" }}
                    />
                    {errors.description && <p style={{ color: "#EF4444", fontSize: "12px", margin: "4px 0 0" }}>{errors.description}</p>}
                  </div>

                  <div style={{ marginBottom: "16px" }}>
                    <label style={{ display: "block", fontSize: "13px", fontWeight: 600, color: "#374151", marginBottom: "6px" }}>Location (optional)</label>
                    <input value={form.location} onChange={e => setForm(f => ({ ...f, location: e.target.value }))}
                      placeholder="e.g. Block B, Lab 301, Library..."
                      style={{ width: "100%", padding: "11px 14px", border: "1px solid #E5E7EB", borderRadius: "10px", fontSize: "14px", color: "#111827" }}
                    />
                  </div>

                  <div style={{ display: "flex", alignItems: "center", gap: "10px", background: "#F0FDF4", border: "1px solid #BBF7D0", borderRadius: "10px", padding: "12px 14px" }}>
                    <input type="checkbox" id="anon" checked={form.anonymous} onChange={e => setForm(f => ({ ...f, anonymous: e.target.checked }))}
                      style={{ width: "16px", height: "16px", cursor: "pointer", accentColor: "#16A34A" }} />
                    <label htmlFor="anon" style={{ fontSize: "13px", color: "#15803D", fontWeight: 500, cursor: "pointer" }}>
                      🔒 Submit anonymously (your identity will not be stored)
                    </label>
                  </div>
                </div>
              )}

              {/* Step 2 - Review */}
              {step === 2 && (
                <div style={{ animation: "fadeIn 0.3s ease" }}>
                  <h2 style={{ fontSize: "17px", fontWeight: 700, color: "#111827", marginTop: 0 }}>Review Your Complaint</h2>
                  {[
                    ["Category", CATEGORIES.find(c => c.id === form.category)?.label || ""],
                    ["Title", form.title],
                    ["Description", form.description],
                    ["Location", form.location || "Not specified"],
                    ["Anonymity", form.anonymous ? "✅ Anonymous" : "Named submission"],
                  ].map(([label, value]) => (
                    <div key={label} style={{ borderBottom: "1px solid #F3F4F6", padding: "10px 0" }}>
                      <div style={{ fontSize: "11px", color: "#9CA3AF", fontWeight: 600, textTransform: "uppercase", letterSpacing: "0.05em" }}>{label}</div>
                      <div style={{ fontSize: "14px", color: "#111827", marginTop: "3px", wordBreak: "break-word" }}>{value}</div>
                    </div>
                  ))}
                  <div style={{ background: "#FEF3C7", border: "1px solid #FDE68A", borderRadius: "10px", padding: "12px 14px", marginTop: "16px", fontSize: "13px", color: "#92400E" }}>
                    ⚠️ Once submitted, your complaint cannot be edited. Please review carefully.
                  </div>
                </div>
              )}

              {/* Step 3 - Submitted */}
              {step === 3 && (
                <div style={{ textAlign: "center", padding: "16px 0", animation: "fadeIn 0.4s ease" }}>
                  <div style={{ fontSize: "56px", marginBottom: "12px" }}>✅</div>
                  <h2 style={{ fontSize: "20px", fontWeight: 800, color: "#065F46", margin: "0 0 8px" }}>Complaint Submitted!</h2>
                  <p style={{ color: "#6B7280", fontSize: "14px", margin: "0 0 20px" }}>Your complaint has been received and will be reviewed by the administration.</p>
                  <div style={{ background: "#F0FDF4", border: "2px solid #BBF7D0", borderRadius: "14px", padding: "20px", marginBottom: "20px" }}>
                    <div style={{ fontSize: "12px", color: "#6B7280", marginBottom: "4px" }}>YOUR TRACKING ID</div>
                    <div style={{ fontSize: "28px", fontWeight: 800, color: "#065F46", letterSpacing: "2px" }}>{submitted}</div>
                    <div style={{ fontSize: "12px", color: "#6B7280", marginTop: "6px" }}>Save this ID to track your complaint status</div>
                  </div>
                  <button onClick={handleReset} style={{
                    padding: "12px 28px", background: "#1E3A8A", color: "#fff", border: "none",
                    borderRadius: "10px", fontWeight: 700, fontSize: "14px", cursor: "pointer"
                  }}>Submit Another</button>
                </div>
              )}

              {/* Navigation buttons */}
              {step < 3 && (
                <div style={{ display: "flex", justifyContent: "space-between", marginTop: "24px", gap: "12px" }}>
                  {step > 0 ? (
                    <button onClick={() => setStep(s => s - 1)} style={{
                      padding: "12px 20px", background: "#F9FAFB", border: "1px solid #E5E7EB",
                      borderRadius: "10px", color: "#374151", fontWeight: 600, fontSize: "14px", cursor: "pointer"
                    }}>← Back</button>
                  ) : <div />}
                  {step < 2 ? (
                    <button onClick={handleNext} style={{
                      padding: "12px 24px", background: "#1E3A8A", border: "none",
                      borderRadius: "10px", color: "#fff", fontWeight: 700, fontSize: "14px", cursor: "pointer"
                    }}>Continue →</button>
                  ) : (
                    <button onClick={handleSubmit} style={{
                      padding: "12px 24px", background: "#16A34A", border: "none",
                      borderRadius: "10px", color: "#fff", fontWeight: 700, fontSize: "14px", cursor: "pointer"
                    }}>Submit Complaint 🔒</button>
                  )}
                </div>
              )}
            </div>
          </div>
        )}

        {/* ── TRACK TAB ── */}
        {tab === "track" && (
          <div style={{ animation: "fadeIn 0.4s ease" }}>
            <div style={{ textAlign: "center", marginBottom: "28px" }}>
              <h1 style={{ fontSize: "24px", fontWeight: 800, color: "#111827", margin: "0 0 6px" }}>Track Your Complaint</h1>
              <p style={{ color: "#6B7280", margin: 0, fontSize: "14px" }}>Enter your tracking ID to check the status</p>
            </div>

            <div style={{ background: "#fff", borderRadius: "20px", padding: "28px", boxShadow: "0 2px 16px #0000000A", border: "1px solid #F3F4F6", marginBottom: "20px" }}>
              <div style={{ display: "flex", gap: "10px" }}>
                <input
                  value={trackId}
                  onChange={e => { setTrackId(e.target.value); setTrackedResult(null); }}
                  onKeyDown={e => e.key === "Enter" && handleTrack()}
                  placeholder="e.g. SPK-001"
                  style={{ flex: 1, padding: "12px 14px", border: "1px solid #E5E7EB", borderRadius: "10px", fontSize: "15px", color: "#111827", letterSpacing: "1px" }}
                />
                <button onClick={handleTrack} style={{
                  padding: "12px 20px", background: "#1E3A8A", border: "none",
                  borderRadius: "10px", color: "#fff", fontWeight: 700, fontSize: "14px", cursor: "pointer"
                }}>Search</button>
              </div>
              <p style={{ fontSize: "12px", color: "#9CA3AF", margin: "8px 0 0" }}>
                💡 Try: SPK-001, SPK-002, or SPK-003 for demo
              </p>
            </div>

            {trackedResult && trackedResult !== "not_found" && (
              <div style={{ background: "#fff", borderRadius: "20px", padding: "24px", boxShadow: "0 2px 16px #0000000A", border: "1px solid #F3F4F6", animation: "fadeIn 0.3s ease" }}>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: "16px" }}>
                  <div>
                    <div style={{ fontWeight: 800, fontSize: "18px", color: "#111827", letterSpacing: "1px" }}>{trackedResult.id}</div>
                    <div style={{ color: "#6B7280", fontSize: "13px", marginTop: "2px" }}>Submitted on {trackedResult.date}</div>
                  </div>
                  <StatusBadge status={trackedResult.status} />
                </div>
                <div style={{ background: "#F9FAFB", borderRadius: "10px", padding: "14px", fontSize: "14px", color: "#374151" }}>
                  <strong>Category:</strong> {trackedResult.category}<br />
                  <span style={{ display: "block", marginTop: "6px", color: "#6B7280" }}>{trackedResult.preview}</span>
                </div>
              </div>
            )}

            {trackedResult === "not_found" && (
              <div style={{ textAlign: "center", padding: "40px 20px", color: "#6B7280", animation: "fadeIn 0.3s ease" }}>
                <div style={{ fontSize: "40px", marginBottom: "10px" }}>🔍</div>
                <p style={{ margin: 0 }}>No complaint found with ID <strong>{trackId.toUpperCase()}</strong></p>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}