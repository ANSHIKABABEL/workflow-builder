# Workflow Builder (React Flow)

## Overview
This project is a visual workflow builder built using React and React Flow. It allows users to create, connect, and manage workflow nodes interactively on a canvas.

## Features
- Add different types of nodes:
  - Start
  - Task
  - Approval
  - Automated
  - End
- Drag and reposition nodes freely
- Connect nodes with edges (arrows)
- Select nodes with visual highlight
- Edit node labels dynamically
- Delete nodes using the Delete key
- "Show Workflow" button to display the workflow sequence

## Tech Stack
- React.js (Vite)
- React Flow (for graph visualization)
- Zustand (for state management)

## Project Structure
src/
├── api/
│   └── mockApi.js
├── components/
│   ├── layout/
│   │   ├── Canvas.jsx
│   │   ├── NodePanel.jsx
│   │   └── SandboxPanel.jsx
│   ├── nodes/
│   │   ├── StartNode.jsx
│   │   ├── TaskNode.jsx
│   │   ├── ApprovalNode.jsx
│   │   ├── AutomatedNode.jsx
│   │   └── EndNode.jsx
├── store/
│   └── useWorkflowStore.js
├── styles/
├── App.jsx
├── main.jsx
├── index.css

root/
├── .gitignore
├── eslint.config.js
├── index.html
├── package-lock.json
├── package.json
├── README.md
└── vite.config.js


## How to Run

1. Install dependencies:

2. Start development server:

3. Open in browser:
http://localhost:5173


## Approach
- React Flow is used to render and manage nodes and edges
- Custom node components are created for different workflow types
- Zustand is used to manage selected node state
- UI is designed to be simple and interactive for workflow creation

## Future Improvements
- Save and load workflows
- Backend integration
- Advanced workflow validation
- Improved UI/UX design