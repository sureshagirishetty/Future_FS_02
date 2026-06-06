import { STATUSES } from "../constants";

/**
 * StatsBar component — shows 4 stat cards at the top of the dashboard.
 * Receives total leads count and per-status counts as props.
 */
function StatsBar({ leads }) {
  const counts = STATUSES.reduce(
    (acc, s) => ({ ...acc, [s]: leads.filter((l) => l.status === s).length }),
    {}
  );

  const stats = [
    { label: "Total Leads", value: leads.length, icon: "👥", color: "#3b82f6" },
    { label: "New",         value: counts.New,       icon: "🆕", color: "#3b82f6" },
    { label: "Contacted",   value: counts.Contacted,  icon: "📞", color: "#f59e0b" },
    { label: "Converted",   value: counts.Converted,  icon: "✅", color: "#10b981" },
  ];

  return (
    <div
      style={{
        display: "grid",
        gridTemplateColumns: "repeat(4, 1fr)",
        gap: 16,
        marginBottom: 28,
      }}
    >
      {stats.map((s) => (
        <div
          key={s.label}
          style={{
            background: "#0f172a",
            border: "1px solid #1e293b",
            borderRadius: 14,
            padding: "20px 24px",
            display: "flex",
            alignItems: "center",
            gap: 16,
          }}
        >
          <div
            style={{
              width: 44,
              height: 44,
              borderRadius: 12,
              fontSize: 20,
              background: s.color + "22",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            {s.icon}
          </div>
          <div>
            <div
              style={{
                fontSize: 26,
                fontWeight: 800,
                fontFamily: "'Syne', sans-serif",
                color: s.color,
              }}
            >
              {s.value}
            </div>
            <div style={{ fontSize: 12, color: "#64748b" }}>{s.label}</div>
          </div>
        </div>
      ))}
    </div>
  );
}

export default StatsBar;
