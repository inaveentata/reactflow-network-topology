import {
  ReactFlow, Background, BackgroundVariant, Controls, MiniMap, applyEdgeChanges,
  applyNodeChanges, type NodeChange, type EdgeChange, addEdge, type Connection, type Edge
} from '@xyflow/react';
import '@xyflow/react/dist/style.css';
import { mockEdges, mockNodes } from './mock-data/nodes';
import { CustomNode } from './components/flow-ui/CustomNode';
import { CustomEdge } from './components/flow-ui/CustomEdges/CustomEdge';
import { useCallback, useState } from 'react';

function App() {
  const [nodes, setNodes] = useState(mockNodes);
  const [edges, setEdges] = useState<Edge[]>(mockEdges);
  const onNodesChange = useCallback(
    (changes: NodeChange[]) => setNodes((nodesSnapshot) => applyNodeChanges(changes, nodesSnapshot)),
    [],
  );
  const onEdgesChange = useCallback(
    (changes: EdgeChange[]) => setEdges((edgesSnapshot) => applyEdgeChanges(changes, edgesSnapshot)),
    [],
  );
  const onConnect = useCallback(
    (params: Connection) => setEdges((edgesSnapshot) => addEdge({ ...params, type: 'custom' }, edgesSnapshot)),
    [],
  );
  return (
    <div style={{ width: '100vw', height: '100vh' }}>
      <ReactFlow
        onNodesChange={onNodesChange}
        onEdgesChange={onEdgesChange}
        onConnect={onConnect}
        nodes={nodes}
        edges={edges}
        fitView
        nodeTypes={{ custom: CustomNode }}
        edgeTypes={{ custom: CustomEdge }}
      >
        <Background variant={BackgroundVariant.Lines} gap={70} size={10} />
        <Controls />
        <MiniMap />
      </ReactFlow>
    </div>
  );
}

export default App;
