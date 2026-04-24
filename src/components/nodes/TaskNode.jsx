import { Handle, Position } from "reactflow";

export default function TaskNode({ data, selected }) {
  return (
    <div
      style={{
        padding: 12,
        border: selected ? "2px solid blue" : "1px solid #ddd",
        borderRadius: 10,
        background: "#ffffff",
        minWidth: 150,
        boxShadow: "0 2px 6px rgba(0,0,0,0.1)",
      }}
    >
      <Handle type="target" position={Position.Top} />

      <b>Task</b>
      <div>{data.label}</div>
      <small>{data.description}</small>

      <Handle type="source" position={Position.Bottom} />
    </div>
  );
}