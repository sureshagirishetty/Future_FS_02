/**
 * DeleteConfirm component — a simple confirmation dialog before deleting a lead.
 * Props:
 *   onCancel → close without deleting
 *   onConfirm → proceed with deletion
 */
function DeleteConfirm({ onCancel, onConfirm }) {
  return (
    <div
      style={{
        position: "fixed",
        inset: 0,
        background: "#00000099",
        zIndex: 100,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
      }}
    >
      <div
        style={{
          background: "#0f172a",
          border: "1px solid #334155",
          borderRadius: 16,
          padding: 32,
          maxWidth: 360,
          width: "90%",
        }}
      >
        <h3 style={{ margin: "0 0 12px", color: "#f1f5f9" }}>🗑️ Delete Lead?</h3>
        <p style={{ color: "#94a3b8", fontSize: 14, margin: "0 0 24px" }}>
          This action is permanent and cannot be undone.
        </p>
        <div style={{ display: "flex", gap: 12, justifyContent: "flex-end" }}>
          <button onClick={onCancel} style={cancelStyle}>Cancel</button>
          <button onClick={onConfirm} style={deleteStyle}>Yes, Delete</button>
        </div>
      </div>
    </div>
  );
}

const cancelStyle = {
  padding: "10px 20px",
  borderRadius: 8,
  border: "1px solid #334155",
  background: "transparent",
  color: "#94a3b8",
  cursor: "pointer",
};

const deleteStyle = {
  padding: "10px 20px",
  borderRadius: 8,
  border: "none",
  background: "#dc2626",
  color: "#fff",
  cursor: "pointer",
  fontWeight: 700,
};

export default DeleteConfirm;
