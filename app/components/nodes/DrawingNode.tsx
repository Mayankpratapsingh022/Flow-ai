'use client';

import React from 'react';
import { NodeProps } from '@xyflow/react';
import { useNodeResize } from '../../hooks/useNodeResize';

interface DrawingNodeData {
  path: string;
  color: string;
  width: number;
  nodeWidth?: number;
  nodeHeight?: number;
}

interface DrawingNodeProps extends NodeProps<DrawingNodeData> {
  setNodes?: (nodes: any) => void;
}

export const DrawingNode: React.FC<DrawingNodeProps> = ({ data, selected, id, setNodes }) => {
  const nodeWidth = data.nodeWidth || 200;
  const nodeHeight = data.nodeHeight || 150;
  
  // Use the resize hook
  const { startResize, isResizing } = useNodeResize(setNodes || (() => {}));


  // Check visibility and lock states
  const isVisible = data.visible !== false;
  const isLocked = data.locked === true;

  if (!isVisible) {
    return null;
  }

  return (
    <div
      className={`relative ${isResizing ? 'cursor-resize' : ''} ${isLocked ? 'opacity-75' : ''}`}
      style={{
        width: `${nodeWidth}px`,
        height: `${nodeHeight}px`,
        minWidth: '50px',
        minHeight: '50px',
        pointerEvents: isLocked ? 'none' : 'auto',
      }}
    >
      <svg
        width="100%"
        height="100%"
        style={{ 
          position: 'absolute',
          top: 0,
          left: 0,
          pointerEvents: 'none',
        }}
      >
        <path
          d={data.path}
          stroke={data.color}
          strokeWidth={data.width}
          fill="none"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
      
      {/* Resize Handles */}
      {selected && (
        <>
          {/* Bottom Right Resize Handle */}
          <div
            className="absolute bottom-0 right-0 w-3 h-3 bg-blue-500 border border-white cursor-se-resize"
            onMouseDown={(e) => startResize(e, id || '', nodeWidth, nodeHeight)}
          />
          {/* Bottom Left Resize Handle */}
          <div
            className="absolute bottom-0 left-0 w-3 h-3 bg-blue-500 border border-white cursor-sw-resize"
            onMouseDown={(e) => startResize(e, id || '', nodeWidth, nodeHeight)}
          />
          {/* Top Right Resize Handle */}
          <div
            className="absolute top-0 right-0 w-3 h-3 bg-blue-500 border border-white cursor-ne-resize"
            onMouseDown={(e) => startResize(e, id || '', nodeWidth, nodeHeight)}
          />
          {/* Top Left Resize Handle */}
          <div
            className="absolute top-0 left-0 w-3 h-3 bg-blue-500 border border-white cursor-nw-resize"
            onMouseDown={(e) => startResize(e, id || '', nodeWidth, nodeHeight)}
          />
        </>
      )}
    </div>
  );
};
