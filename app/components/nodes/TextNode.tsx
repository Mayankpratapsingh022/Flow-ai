'use client';

import React, { useState } from 'react';
import { Handle, Position, NodeProps } from '@xyflow/react';
import { useNodeResize } from '../../hooks/useNodeResize';

interface TextNodeData {
  label: string;
  fontSize?: number;
  color?: string;
  backgroundColor?: string;
  width?: number;
  height?: number;
}

interface TextNodeProps extends NodeProps<TextNodeData> {
  setNodes?: (nodes: any) => void;
}

export const TextNode: React.FC<TextNodeProps> = ({ data, selected, id, setNodes }) => {
  const [isEditing, setIsEditing] = useState(false);
  const [label, setLabel] = useState(data.label);
  
  const width = data.width || 120;
  const height = data.height || 60;
  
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


  // Check visibility and lock states
  const isVisible = data.visible !== false;
  const isLocked = data.locked === true;

  if (!isVisible) {
    return null;
  }

  return (
    <div
      className={`
        bg-white border-2 border-gray-200 rounded-lg shadow-sm
        flex items-center justify-center relative
        transition-all duration-200
        ${selected ? 'border-blue-400 shadow-md' : 'hover:border-gray-300'}
        ${isResizing ? 'cursor-resize' : ''}
        ${isLocked ? 'opacity-75' : ''}
      `}
      onDoubleClick={isLocked ? undefined : handleDoubleClick}
      style={{
        backgroundColor: data.backgroundColor || '#ffffff',
        color: data.color || '#374151',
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
        className="w-3 h-3 bg-gray-400 border-2 border-white"
      />
      
      <div className="text-center px-3 py-2">
        {isEditing ? (
          <textarea
            value={label}
            onChange={(e) => setLabel(e.target.value)}
            onBlur={handleBlur}
            onKeyPress={handleKeyPress}
            className="bg-transparent text-center font-medium outline-none resize-none border-none w-full"
            style={{
              fontSize: data.fontSize || 14,
              color: data.color || '#374151',
            }}
            autoFocus
            rows={Math.max(1, label.split('\n').length)}
          />
        ) : (
          <div
            className="font-medium whitespace-pre-wrap"
            style={{
              fontSize: data.fontSize || 14,
              color: data.color || '#374151',
              fontWeight: data.fontWeight || 'normal',
              fontStyle: data.fontStyle || 'normal',
              textDecoration: data.textDecoration || 'none',
              textAlign: data.textAlign || 'center',
            }}
          >
            {label}
          </div>
        )}
      </div>
      
      <Handle
        type="source"
        position={Position.Bottom}
        className="w-3 h-3 bg-gray-400 border-2 border-white"
      />
      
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
    </div>
  );
};
