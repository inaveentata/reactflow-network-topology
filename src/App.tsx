import { ReactFlow, Background, BackgroundVariant, Controls, MiniMap } from '@xyflow/react';
import '@xyflow/react/dist/style.css';
import { mockNodes } from './mock-data/nodes';
import { CustomNode } from './components/flow-ui/CustomNode';

function App() {
  return (
    <div style={{ width: '100vw', height: '100vh' }}>
      <ReactFlow
        nodes={mockNodes}
        edges={[]}
        fitView
        nodeTypes={{ custom: CustomNode }}
      >
        <Background variant={BackgroundVariant.Lines} gap={70} size={10} />
        <Controls />
        <MiniMap />
      </ReactFlow>
    </div>
  );
}

export default App;
