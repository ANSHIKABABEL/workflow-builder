import ReactFlow, {
  Background,
  Controls,
  addEdge,
  useNodesState,
  useEdgesState,
} from "reactflow";
import "reactflow/dist/style.css";
import { useWorkflowStore } from "../../store/useWorkflowStore";

import StartNode from "../nodes/StartNode";
import TaskNode from "../nodes/TaskNode";
import ApprovalNode from "../nodes/ApprovalNode";
import AutomatedNode from "../nodes/AutomatedNode";
import EndNode from "../nodes/EndNode";

const nodeTypes = {
  start: StartNode,
  task: TaskNode,
  approval: ApprovalNode,
  automated: AutomatedNode,
  end: EndNode,
};

export default function Canvas() {
  const { setSelectedNode } = useWorkflowStore();

  const [nodes, setNodes, onNodesChange] = useNodesState([]);
  const [edges, setEdges, onEdgesChange] = useEdgesState([]);

  const addNode = (type) => {
    setNodes((nds) => [
      ...nds,
      {
        id: Date.now().toString(),
        type,
        position: {
          x: 100 + Math.random() * 400,
          y: 100 + Math.random() * 300,
        },
        data: { label: type },
      },
    ]);
  };

  const onConnect = (params) =>
    setEdges((eds) =>
      addEdge({ ...params, animated: true }, eds)
    );

  const showWorkflow = () => {
    alert(
      nodes.map((n) => `${n.type.toUpperCase()} → ${n.data.label}`).join("\n")
    );
  };

  return (
    <div style={{ flex: 1, background: "#f0f2f5" }}>
      
      {/* Sidebar Buttons */}
      <div
        style={{
          position: "absolute",
          left: 10,
          top: 60,
          zIndex: 10,
          display: "flex",
          flexDirection: "column",
          gap: "10px",
          background: "#ffffff",
          padding: "12px",
          borderRadius: "10px",
          boxShadow: "0 4px 12px rgba(0,0,0,0.1)",
          width: "140px",
        }}
      >
        <button onClick={() => addNode("start")}>Start</button>
        <button onClick={() => addNode("task")}>Task</button>
        <button onClick={() => addNode("approval")}>Approval</button>
        <button onClick={() => addNode("automated")}>Automated</button>
        <button onClick={() => addNode("end")}>End</button>

        <button
          onClick={showWorkflow}
          style={{
            marginTop: "10px",
            background: "#1890ff",
            color: "white",
            border: "none",
            padding: "8px",
            borderRadius: "6px",
            cursor: "pointer",
          }}
        >
          Show Workflow
        </button>
      </div>

      <ReactFlow
        nodes={nodes}
        edges={edges}
        nodeTypes={nodeTypes}
        onNodesChange={onNodesChange}
        onEdgesChange={onEdgesChange}
        onConnect={onConnect}
        onNodeClick={(e, node) => setSelectedNode(node)}
        deleteKeyCode={["Delete"]}
        fitView
      >
        <Background />
        <Controls />
      </ReactFlow>
    </div>
  );
}