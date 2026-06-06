import { useState } from "react";
import { STATUSES, SOURCES } from "../constants";

/**
 * LeadModal component — handles both ADD and EDIT in one reusable modal.
 * Props:
 *   lead     → existing lead object for edit mode, or null for add mode
 *   onClose  → called when user cancels or clicks backdrop
 *   onSave   → called with the final form data when user saves
 */
function LeadModal({ lead, onClose, onSave }) {
  const [form, setForm] = useState(
    lead || { name: "", email: "", source: "Website Form", status: "New", notes: "" }
  );

  const set = (key, value) => setForm((f) => ({ ...f, [key]: value }));

  function handleSave() {
    if (!form.name.trim() || !form.email.trim()) {
      alert("Name and Email are required.");
      return;
    }
    onSave(form);
  }

  return (
    /* Backdrop */
    <div
      onClick={onClose}
      style={{
        position: "fixed",
        inset: 0,
        background: "#00000099",
        zIndex: 100,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        padding: 20,
      }}
    >
      {/* Modal box — stopPropagation prevents backdrop click from closing when clicking inside */}
      <div
        onClick={(e) => e.stopPropagation()}
        style={{
          background: "#0f172a",
          border: "1px solid #1e293b",
          borderRadius: 16,
          padding: 32,
          width: "100%",
          maxWidth: 480,
          boxShadow: "0 25px 60px #000a",
        }}
      >
        <h2
          style={{
            margin: "0 0 24px",
            color: "#f1f5f9",
            fontSize: 20,
            fontFamily: "'Syne', sans-serif",
          }}
        >
          {lead ? "✏️ Edit Lead" : "➕ Add New Lead"}
        </h2>

        {/* Name */}
        <div style={{ marginBottom: 16 }}>
          <label style={labelStyle}>Name</label>
          <input
            type="text"
            placeholder="e.g. Suresh Kumar"
            value={form.name}
            onChange={(e) => set("name", e.target.value)}
            style={inputStyle}
          />
        </div>

        {/* Email */}
        <div style={{ marginBottom: 16 }}>
          <label style={labelStyle}>Email</label>
          <input
            type="email"
            placeholder="e.g. suresh@email.com"
            value={form.email}
            onChange={(e) => set("email", e.target.value)}
            style={inputStyle}
          />
        </div>

        {/* Source + Status in a 2-col grid */}
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16, marginBottom: 16 }}>
          <div>
            <label style={labelStyle}>Source</label>
            <select value={form.source} onChange={(e) => set("source", e.target.value)} style={selectStyle}>
              {SOURCES.map((o) => <option key={o}>{o}</option>)}
            </select>
          </div>
          <div>
            <label style={labelStyle}>Status</label>
            <select value={form.status} onChange={(e) => set("status", e.target.value)} style={selectStyle}>
              {STATUSES.map((o) => <option key={o}>{o}</option>)}
            </select>
          </div>
        </div>

        {/* Notes */}
        <div style={{ marginBottom: 24 }}>
          <label style={labelStyle}>Notes / Follow-up</label>
          <textarea
            value={form.notes}
            onChange={(e) => set("notes", e.target.value)}
            rows={3}
            placeholder="Any notes or follow-up reminders..."
            style={{ ...inputStyle, resize: "vertical", fontFamily: "inherit" }}
          />
        </div>

        {/* Action buttons */}
        <div style={{ display: "flex", gap: 12, justifyContent: "flex-end" }}>
          <button onClick={onClose} style={cancelBtnStyle}>Cancel</button>
          <button onClick={handleSave} style={saveBtnStyle}>Save Lead</button>
        </div>
      </div>
    </div>
  );
}

const labelStyle = {
  color: "#94a3b8",
  fontSize: 12,
  fontWeight: 600,
  display: "block",
  marginBottom: 6,
};

const inputStyle = {
  width: "100%",
  background: "#1e293b",
  border: "1px solid #334155",
  borderRadius: 8,
  padding: "10px 14px",
  color: "#f1f5f9",
  fontSize: 14,
  outline: "none",
  boxSizing: "border-box",
};

const selectStyle = {
  ...inputStyle,
};

const cancelBtnStyle = {
  padding: "10px 20px",
  borderRadius: 8,
  border: "1px solid #334155",
  background: "transparent",
  color: "#94a3b8",
  cursor: "pointer",
  fontSize: 14,
};

const saveBtnStyle = {
  padding: "10px 24px",
  borderRadius: 8,
  border: "none",
  background: "linear-gradient(135deg, #3b82f6, #6366f1)",
  color: "#fff",
  cursor: "pointer",
  fontSize: 14,
  fontWeight: 700,
};

export default LeadModal;
