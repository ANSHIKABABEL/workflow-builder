import { simulateWorkflow } from "../../api/mockApi";

export default function SandboxPanel() {
  const run = async () => {
    const res = await simulateWorkflow();
    alert(res.steps.join("\n"));
  };

  return (
    <button
      onClick={run}
      style={{ position: "absolute", bottom: 20, right: 20 }}
    >
      Run Workflow
    </button>
  );
}