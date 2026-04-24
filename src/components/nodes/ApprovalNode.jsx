import { Handle, Position } from "reactflow";

export default function ApprovalNode({ data, selected }) {
  return (
    <div
      style={{
        padding: 12,
        border: selected ? "2px solid blue" : "1px solid #ddd",
        borderRadius: 10,
        background: "#f0f5ff",
        minWidth: 150,
      }}
    >
      <Handle type="target" position={Position.Top} />

      <b>Approval</b>
      <div>{data.label}</div>
      <small>{data.role}</small>

      <Handle type="source" position={Position.Bottom} />
    </div>
  );
}