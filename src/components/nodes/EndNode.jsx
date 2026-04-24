import { Handle, Position } from "reactflow";

export default function EndNode({ data, selected }) {
  return (
    <div
      style={{
        padding: 12,
        border: selected ? "2px solid blue" : "1px solid #ddd",
        borderRadius: 10,
        background: "#ffe6e6",
        textAlign: "center",
        minWidth: 120,
        fontWeight: "bold",
      }}
    >
      {/* Input only */}
      <Handle type="target" position={Position.Top} />

      End
      <div>{data.label}</div>
    </div>
  );
}