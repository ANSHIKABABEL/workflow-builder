import { useWorkflowStore } from "../../store/useWorkflowStore";
import { useState, useEffect } from "react";

export default function NodePanel() {
  const { selectedNode } = useWorkflowStore();
  const [label, setLabel] = useState("");

  useEffect(() => {
    if (selectedNode) {
      setLabel(selectedNode.data.label || "");
    }
  }, [selectedNode]);

  if (!selectedNode) {
    return (
      <div style={{ width: 250, padding: 10 }}>
        <h3>Select Node</h3>
      </div>
    );
  }

  return (
    <div
      style={{
        width: 250,
        borderLeft: "1px solid #ddd",
        padding: 10,
        background: "#fff",
      }}
    >
      <h3>Edit Node</h3>

      <input
        value={label}
        onChange={(e) => {
          setLabel(e.target.value);
          selectedNode.data.label = e.target.value;
        }}
        style={{ width: "100%", padding: "6px" }}
      />
    </div>
  );
}