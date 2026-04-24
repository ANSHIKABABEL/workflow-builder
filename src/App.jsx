import Canvas from "./components/layout/Canvas";
import NodePanel from "./components/layout/NodePanel";

export default function App() {
  return (
    <div style={{ height: "100vh", display: "flex", flexDirection: "column" }}>
      
      {/* Header */}
      <div
        style={{
          height: "50px",
          background: "#001529",
          color: "white",
          display: "flex",
          alignItems: "center",
          paddingLeft: "20px",
          fontWeight: "bold",
        }}
      >
        Workflow Builder
      </div>

      {/* Main Layout */}
      <div style={{ display: "flex", flex: 1 }}>
        <Canvas />
        <NodePanel />
      </div>
    </div>
  );
}