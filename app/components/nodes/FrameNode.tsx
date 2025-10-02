'use client';

import React, { useState } from 'react';
import { Handle, Position, NodeProps } from '@xyflow/react';
import { useNodeResize } from '../../hooks/useNodeResize';

interface FrameNodeData {
  label: string;
  width: number;
  height: number;
  backgroundColor?: string;
  borderColor?: string;
  borderWidth?: number;
  borderRadius?: number;
  showGrid?: boolean;
  gridSize?: number;
  children?: string[]; // IDs of nodes inside this frame
}

interface FrameNodeProps extends NodeProps<FrameNodeData> {
  setNodes?: (nodes: any) => void;
}

export const FrameNode: React.FC<FrameNodeProps> = ({ data, selected, id, setNodes }) => {
  const [isEditing, setIsEditing] = useState(false);
  const [label, setLabel] = useState(data.label);

  const width = data.width || 800;
  const height = data.height || 600;

  // Use the resize hook
  const { startResize, isResizing } = useNodeResize(setNodes || (() => {}));

  const handleDoubleClick = () => {
    setIsEditing(true);
  };

  const handleBlur = () => {
    setIsEditing(false);
    data.label = label;
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') {
      handleBlur();
    }
  };

  const gridPattern = data.showGrid ? (
    <defs>
      <pattern
        id={`grid-${id}`}
        width={data.gridSize || 20}
        height={data.gridSize || 20}
        patternUnits="userSpaceOnUse"
      >
        <path
          d={`M ${data.gridSize || 20} 0 L 0 0 0 ${data.gridSize || 20}`}
          fill="none"
          stroke="#e5e7eb"
          strokeWidth="1"
          opacity="0.3"
        />
      </pattern>
    </defs>
  ) : null;

  // Check visibility and lock states
  const isVisible = data.visible !== false;
  const isLocked = data.locked === true;

  if (!isVisible) {
    return null;
  }

  return (
    <div
      className={`
        relative border-2 shadow-lg
        transition-all duration-200
        ${selected ? 'border-blue-400 shadow-xl' : 'border-gray-300 hover:border-gray-400'}
        ${isResizing ? 'cursor-resize' : ''}
        ${isLocked ? 'opacity-75' : ''}
      `}
      style={{
        width: `${width}px`,
        height: `${height}px`,
        minWidth: '200px',
        minHeight: '150px',
        backgroundColor: data.backgroundColor || '#ffffff',
        borderColor: data.borderColor || '#d1d5db',
        borderWidth: `${data.borderWidth || 2}px`,
        borderRadius: `${data.borderRadius || 8}px`,
        pointerEvents: isLocked ? 'none' : 'auto',
      }}
      onDoubleClick={isLocked ? undefined : handleDoubleClick}
    >
      {/* Grid Background */}
      {data.showGrid && (
        <svg
          className="absolute inset-0 w-full h-full pointer-events-none"
          style={{ borderRadius: `${data.borderRadius || 8}px` }}
        >
          {gridPattern}
          <rect
            width="100%"
            height="100%"
            fill={`url(#grid-${id})`}
            style={{ borderRadius: `${data.borderRadius || 8}px` }}
          />
        </svg>
      )}

      {/* Frame Label */}
      <div className="absolute top-2 left-2 bg-white/90 backdrop-blur-sm px-2 py-1 rounded text-xs font-medium text-gray-700 shadow-sm">
        {isEditing ? (
          <input
            type="text"
            value={label}
            onChange={(e) => setLabel(e.target.value)}
            onBlur={handleBlur}
            onKeyPress={handleKeyPress}
            className="bg-transparent text-xs font-medium outline-none border-b border-gray-300"
            autoFocus
          />
        ) : (
          <span className="text-xs font-medium">{label}</span>
        )}
      </div>

      {/* Frame Dimensions */}
      <div className="absolute bottom-2 right-2 bg-white/90 backdrop-blur-sm px-2 py-1 rounded text-xs text-gray-500 shadow-sm">
        {width} × {height}
      </div>

      {/* Resize Handles */}
      {selected && (
        <>
          {/* Bottom Right Resize Handle */}
          <div
            className="absolute bottom-0 right-0 w-3 h-3 bg-blue-500 border border-white cursor-se-resize"
            onMouseDown={(e) => startResize(e, id || '', width, height)}
          />
          {/* Bottom Left Resize Handle */}
          <div
            className="absolute bottom-0 left-0 w-3 h-3 bg-blue-500 border border-white cursor-sw-resize"
            onMouseDown={(e) => startResize(e, id || '', width, height)}
          />
          {/* Top Right Resize Handle */}
          <div
            className="absolute top-0 right-0 w-3 h-3 bg-blue-500 border border-white cursor-ne-resize"
            onMouseDown={(e) => startResize(e, id || '', width, height)}
          />
          {/* Top Left Resize Handle */}
          <div
            className="absolute top-0 left-0 w-3 h-3 bg-blue-500 border border-white cursor-nw-resize"
            onMouseDown={(e) => startResize(e, id || '', width, height)}
          />
        </>
      )}

      {/* Frame Content Area - This is where child nodes will be rendered */}
      <div className="absolute inset-0 pointer-events-none" style={{ borderRadius: `${data.borderRadius || 8}px` }}>
        {/* This div acts as a container for frame content */}
      </div>
    </div>
  );
};
