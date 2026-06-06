import { useState } from "react";
import { STATUSES, INITIAL_LEADS } from "./constants";
import LoginScreen from "./components/LoginScreen";
import StatsBar from "./components/StatsBar";
import LeadsTable from "./components/LeadsTable";
import LeadModal from "./components/LeadModal";
import DeleteConfirm from "./components/DeleteConfirm";

// Global counter for unique IDs (in a real app this comes from the database)
let nextId = INITIAL_LEADS.length + 1;

/**
 * App — root component that manages all global state.
 * Think of this as the "brain" that connects all sub-components.
 */
function App() {
  const [isAdmin, setIsAdmin]     = useState(false);
  const [leads, setLeads]         = useState(INITIAL_LEADS);
  const [search, setSearch]       = useState("");
  const [filterStatus, setFilter] = useState("All");
  const [modal, setModal]         = useState(null);   // null | "add" | lead object
  const [deleteId, setDeleteId]   = useState(null);   // null | lead id

  // ─── Auth ──────────────────────────────────────────────
  function handleLogin()  { setIsAdmin(true);  }
  function handleLogout() { setIsAdmin(false); }

  // ─── CRUD ──────────────────────────────────────────────
  function saveLead(form) {
    if (modal === "add") {
      // CREATE — add new lead with auto ID and today's date
      setLeads((prev) => [
        ...prev,
        { ...form, id: nextId++, createdAt: new Date().toISOString().split("T")[0] },
      ]);
    } else {
      // UPDATE — replace the matching lead in the array
      setLeads((prev) =>
        prev.map((l) => (l.id === modal.id ? { ...modal, ...form } : l))
      );
    }
    setModal(null);
  }

  function deleteLead(id) {
    setLeads((prev) => prev.filter((l) => l.id !== id));
    setDeleteId(null);
  }

  // ─── Status Cycle ──────────────────────────────────────
  function cycleStatus(lead) {
    const currentIndex = STATUSES.indexOf(lead.status);
    const nextStatus   = STATUSES[(currentIndex + 1) % STATUSES.length];
    setLeads((prev) =>
      prev.map((l) => (l.id === lead.id ? { ...l, status: nextStatus } : l))
    );
  }

  // ─── Filtering ─────────────────────────────────────────
  const filtered = leads.filter((l) => {
    const matchesStatus = filterStatus === "All" || l.status === filterStatus;
    const query         = search.toLowerCase();
    const matchesSearch =
      l.name.toLowerCase().includes(query) ||
      l.email.toLowerCase().includes(query);
    return matchesStatus && matchesSearch;
  });

  // ─── Render ────────────────────────────────────────────
  if (!isAdmin) {
    return <LoginScreen onLogin={handleLogin} />;
  }

  return (
    <div style={{ minHeight: "100vh", background: "#020817", color: "#f1f5f9" }}>

      {/* ── Header ── */}
      <header
        style={{
          borderBottom: "1px solid #1e293b",
          padding: "18px 32px",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
          <div
            style={{
              width: 38, height: 38, borderRadius: 10,
              background: "linear-gradient(135deg, #3b82f6, #6366f1)",
              display: "flex", alignItems: "center", justifyContent: "center",
              fontSize: 18,
            }}
          >
            📋
          </div>
          <div>
            <h1 style={{ fontFamily: "'Syne', sans-serif", fontSize: 20 }}>
              LeadFlow CRM
            </h1>
            <p style={{ color: "#64748b", fontSize: 12, marginTop: 2 }}>
              Client Lead Management System
            </p>
          </div>
        </div>

        <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
          <span style={{ color: "#64748b", fontSize: 13 }}>👤 Admin</span>
          <button onClick={handleLogout} style={logoutBtnStyle}>
            Logout
          </button>
        </div>
      </header>

      {/* ── Main Content ── */}
      <main style={{ padding: "24px 32px" }}>

        {/* Stats cards */}
        <StatsBar leads={leads} />

        {/* Search + Filter + Add Lead controls */}
        <div style={{ display: "flex", gap: 12, marginBottom: 20, flexWrap: "wrap" }}>
          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="🔍  Search by name or email..."
            style={searchStyle}
          />

          {/* Status filter buttons */}
          <div style={{ display: "flex", gap: 8 }}>
            {["All", ...STATUSES].map((s) => (
              <button
                key={s}
                onClick={() => setFilter(s)}
                style={{
                  padding: "9px 16px", borderRadius: 8, fontSize: 13,
                  cursor: "pointer", fontWeight: 600,
                  border: filterStatus === s ? "none" : "1px solid #1e293b",
                  background:
                    filterStatus === s
                      ? "linear-gradient(135deg, #3b82f6, #6366f1)"
                      : "#0f172a",
                  color: filterStatus === s ? "#fff" : "#64748b",
                }}
              >
                {s}
              </button>
            ))}
          </div>

          <button onClick={() => setModal("add")} style={addBtnStyle}>
            + Add Lead
          </button>
        </div>

        {/* Leads table */}
        <LeadsTable
          leads={filtered}
          onCycleStatus={cycleStatus}
          onEdit={(lead) => setModal(lead)}
          onDelete={(id) => setDeleteId(id)}
        />

        <p style={{ color: "#334155", fontSize: 12, marginTop: 12, textAlign: "right" }}>
          💡 Tip: Click any status badge to advance it to the next stage
        </p>
      </main>

      {/* ── Modals ── */}
      {modal && (
        <LeadModal
          lead={modal === "add" ? null : modal}
          onClose={() => setModal(null)}
          onSave={saveLead}
        />
      )}

      {deleteId && (
        <DeleteConfirm
          onCancel={() => setDeleteId(null)}
          onConfirm={() => deleteLead(deleteId)}
        />
      )}
    </div>
  );
}

const logoutBtnStyle = {
  padding: "7px 16px", borderRadius: 8,
  border: "1px solid #334155", background: "transparent",
  color: "#94a3b8", cursor: "pointer", fontSize: 13,
};

const searchStyle = {
  flex: 1, minWidth: 200,
  background: "#0f172a", border: "1px solid #1e293b",
  borderRadius: 10, padding: "10px 16px",
  color: "#f1f5f9", fontSize: 14, outline: "none",
};

const addBtnStyle = {
  padding: "10px 20px", borderRadius: 10, border: "none",
  background: "linear-gradient(135deg, #3b82f6, #6366f1)",
  color: "#fff", fontSize: 14, fontWeight: 700, cursor: "pointer",
};

export default App;
