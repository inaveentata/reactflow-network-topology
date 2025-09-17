import {
  ReactFlow, Background, BackgroundVariant, Controls, MiniMap, applyEdgeChanges,
  applyNodeChanges, type NodeChange, type EdgeChange, addEdge, type Connection,
  type ReactFlowInstance
} from '@xyflow/react';
import '@xyflow/react/dist/style.css';
import { mockNodes, mockEdges } from './mock-data';
import { CustomNode } from './components/flow-ui/CustomNode';
import { CustomEdge } from './components/flow-ui/CustomEdges/CustomEdge';
import { useElkLayout } from './hooks/useElkLayout';
import { useCallback, useState } from 'react';
import CustomConnectionLine from './components/flow-ui/CustomConnectionLine';
import { ExpandableEdge } from './components/flow-ui/ExpandableEdge';

function App() {
  const [reactFlowInstance, setReactFlowInstance] = useState<ReactFlowInstance | null>(null);
  const { nodes, setNodes, edges, setEdges, isLayouting } = useElkLayout(mockNodes, mockEdges);

  const onNodesChange = useCallback(
    (changes: NodeChange[]) => setNodes((nodesSnapshot) => applyNodeChanges(changes, nodesSnapshot)),
    [setNodes],
  );
  const onEdgesChange = useCallback(
    (changes: EdgeChange[]) => setEdges((edgesSnapshot) => applyEdgeChanges(changes, edgesSnapshot)),
    [setEdges],
  );
  const onConnect = useCallback(
    (params: Connection) => setEdges((edgesSnapshot) => addEdge({
      ...params,
      type: 'custom',
      data: { status: 'idle' } // Default status for new edges
    }, edgesSnapshot)),
    [setEdges],
  );

  setTimeout(() => {
    if (reactFlowInstance) {
      reactFlowInstance.fitView({ padding: 0.1 });
    }
  }, 100);

  return (
    <div style={{ width: '100vw', height: '100vh' }}>
      {isLayouting && (
        <div style={{
          position: 'absolute',
          top: 10,
          left: 10,
          zIndex: 1000,
          padding: '8px 16px',
          backgroundColor: '#22C55E',
          color: 'white',
          borderRadius: '4px',
          fontSize: '14px'
        }}>
          Auto-layouting...
        </div>
      )}
      <ReactFlow
        onNodesChange={onNodesChange}
        onEdgesChange={onEdgesChange}
        onConnect={onConnect}
        nodes={nodes}
        edges={edges}
        onInit={setReactFlowInstance}
        nodeTypes={{ custom: CustomNode }}
        edgeTypes={{ custom: CustomEdge, expandable: ExpandableEdge }}
        connectionLineComponent={CustomConnectionLine}
        maxZoom={5}
      >
        <Background variant={BackgroundVariant.Lines} gap={40} />
        <Controls />
        <MiniMap />
      </ReactFlow>
    </div>
  );
}

export default App;
