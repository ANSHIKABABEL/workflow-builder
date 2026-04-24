import { Handle, Position } from "reactflow";

export default function StartNode({ data, selected }) {
  return (
    <div
      style={{
        padding: 12,
        border: selected ? "2px solid blue" : "1px solid #ddd",
        borderRadius: 10,
        background: "#e6f7ff",
        textAlign: "center",
        minWidth: 120,
        fontWeight: "bold",
      }}
    >
      {/* Output only */}
      <Handle type="source" position={Position.Bottom} />

      Start
      <div>{data.label}</div>
    </div>
  );
}