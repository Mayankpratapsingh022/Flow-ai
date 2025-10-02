import { ReactFlowProvider } from '@xyflow/react';
import Whiteboard from './components/Whiteboard';
import '@xyflow/react/dist/style.css';

export default function Home() {
  return (
    <ReactFlowProvider>
      <Whiteboard />
    </ReactFlowProvider>
  );
}
