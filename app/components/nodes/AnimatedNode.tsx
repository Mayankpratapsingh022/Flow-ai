'use client';

import React, { useState } from 'react';
import { Handle, Position, NodeProps } from '@xyflow/react';
import { useNodeResize } from '../../hooks/useNodeResize';

interface AnimatedNodeData {
  label: string;
  animation: 'pulse' | 'bounce' | 'shake' | 'glow' | 'rotate';
  width?: number;
  height?: number;
}

interface AnimatedNodeProps extends NodeProps<AnimatedNodeData> {
  setNodes?: (nodes: any) => void;
}

export const AnimatedNode: React.FC<AnimatedNodeProps> = ({ data, selected, id, setNodes }) => {
  const [isEditing, setIsEditing] = useState(false);
  const [label, setLabel] = useState(data.label);
  
  const width = data.width || 120;
  const height = data.height || 60;
  
  // Use the resize hook
  const { startResize, isResizing } = useNodeResize(setNodes || (() => {}));

  const getAnimationClass = () => {
    switch (data.animation) {
      case 'pulse':
        return 'animate-pulse';
      case 'bounce':
        return 'animate-bounce';
      case 'shake':
        return 'animate-pulse'; // Using pulse as fallback for shake
      case 'glow':
        return 'animate-pulse shadow-lg shadow-purple-500/50';
      case 'rotate':
        return 'animate-spin';
      default:
        return 'animate-pulse';
    }
  };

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


  // Check visibility and lock states
  const isVisible = data.visible !== false;
  const isLocked = data.locked === true;

  if (!isVisible) {
    return null;
  }

  return (
    <div
      className={`
        bg-gradient-to-br from-purple-400 to-purple-600 text-white px-4 py-3 rounded-lg shadow-lg
        flex items-center justify-center relative
        border-2 transition-all duration-200
        ${selected ? 'border-purple-300 shadow-xl' : 'border-transparent'}
        ${getAnimationClass()}
        ${isResizing ? 'cursor-resize' : ''}
        ${isLocked ? 'opacity-75' : ''}
      `}
      onDoubleClick={isLocked ? undefined : handleDoubleClick}
      style={{
        width: `${width}px`,
        height: `${height}px`,
        minWidth: '60px',
        minHeight: '40px',
        pointerEvents: isLocked ? 'none' : 'auto',
      }}
    >
      <Handle
        type="target"
        position={Position.Top}
        className="w-3 h-3 bg-white border-2 border-purple-600"
      />
      
      <div className="text-center">
        {isEditing ? (
          <input
            type="text"
            value={label}
            onChange={(e) => setLabel(e.target.value)}
            onBlur={handleBlur}
            onKeyPress={handleKeyPress}
            className="bg-transparent text-white text-center font-medium outline-none border-b border-white/50"
            autoFocus
          />
        ) : (
          <span 
            className="font-medium text-sm"
            style={{
              fontSize: data.fontSize || 14,
              fontWeight: data.fontWeight || 'normal',
              fontStyle: data.fontStyle || 'normal',
              textDecoration: data.textDecoration || 'none',
              textAlign: data.textAlign || 'center',
            }}
          >
            {label}
          </span>
        )}
        
        <div className="text-xs opacity-75 mt-1">
          {data.animation}
        </div>
      </div>
      
      <Handle
        type="source"
        position={Position.Bottom}
        className="w-3 h-3 bg-white border-2 border-purple-600"
      />
      
      {/* Resize Handles */}
      {selected && (
        <>
          {/* Bottom Right Resize Handle */}
          <div
            className="absolute bottom-0 right-0 w-3 h-3 bg-white border border-purple-600 cursor-se-resize"
            onMouseDown={(e) => startResize(e, id || '', width, height)}
          />
          {/* Bottom Left Resize Handle */}
          <div
            className="absolute bottom-0 left-0 w-3 h-3 bg-white border border-purple-600 cursor-sw-resize"
            onMouseDown={(e) => startResize(e, id || '', width, height)}
          />
          {/* Top Right Resize Handle */}
          <div
            className="absolute top-0 right-0 w-3 h-3 bg-white border border-purple-600 cursor-ne-resize"
            onMouseDown={(e) => startResize(e, id || '', width, height)}
          />
          {/* Top Left Resize Handle */}
          <div
            className="absolute top-0 left-0 w-3 h-3 bg-white border border-purple-600 cursor-nw-resize"
            onMouseDown={(e) => startResize(e, id || '', width, height)}
          />
        </>
      )}
    </div>
  );
};
