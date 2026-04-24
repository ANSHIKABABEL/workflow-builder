import { create } from "zustand";

export const useWorkflowStore = create((set) => ({
  nodes: [],
  edges: [],
  selectedNode: null,

  addNode: (node) =>
    set((state) => ({ nodes: [...state.nodes, node] })),

  setEdges: (edges) => set({ edges }),

  setSelectedNode: (node) => set({ selectedNode: node }),

  updateNodeData: (id, newData) =>
  set((state) => ({
    nodes: state.nodes.map((n) =>
      n.id === id ? { ...n, data: { ...n.data, ...newData } } : n
    ),
  })),
}));