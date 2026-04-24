import { Handle, Position } from "reactflow";

export default function AutomatedNode({ data, selected }) {
  return (
    <div
      style={{
        padding: 12,
        border: selected ? "2px solid blue" : "1px solid #ddd",
        borderRadius: 10,
        background: "#fff7e6",
        minWidth: 150,
      }}
    >
      <Handle type="target" position={Position.Top} />

      <b>Automated</b>
      <div>{data.label}</div>
      <small>{data.action}</small>

      <Handle type="source" position={Position.Bottom} />
    </div>
  );
}