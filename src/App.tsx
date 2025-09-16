import { ReactFlow, Background, BackgroundVariant, Controls, MiniMap } from '@xyflow/react';
import '@xyflow/react/dist/style.css';

function App() {
  return (
    <div style={{ width: '100vw', height: '100vh' }}>
      <ReactFlow
        nodes={[]}
        edges={[]}
        fitView
      >
        <Background variant={BackgroundVariant.Lines} gap={70} size={10} />
        <Controls />
        <MiniMap />
      </ReactFlow>
    </div>
  );
}

export default App;
