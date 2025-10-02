'use client';

import React, { useState } from 'react';
import { Handle, Position, NodeProps } from '@xyflow/react';
import { useNodeResize } from '../../hooks/useNodeResize';

interface ShapeNodeData {
  label: string;
  shape: 'rectangle' | 'circle' | 'triangle';
  width: number;
  height: number;
  color?: string;
  backgroundColor?: string;
}

interface ShapeNodeProps extends NodeProps<ShapeNodeData> {
  setNodes?: (nodes: any) => void;
}

export const ShapeNode: React.FC<ShapeNodeProps> = ({ data, selected, id, setNodes }) => {
  const [isEditing, setIsEditing] = useState(false);
  const [label, setLabel] = useState(data.label);
  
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


  const getShapeStyle = () => {
    const baseStyle = {
      width: data.width,
      height: data.height,
      backgroundColor: data.backgroundColor || '#f3f4f6',
      borderColor: data.color || '#d1d5db',
      color: data.color || '#374151',
    };

    switch (data.shape) {
      case 'circle':
        return {
          ...baseStyle,
          borderRadius: '50%',
        };
      case 'triangle':
        return {
          ...baseStyle,
          clipPath: 'polygon(50% 0%, 0% 100%, 100% 100%)',
          borderRadius: 0,
        };
      default: // rectangle
        return {
          ...baseStyle,
          borderRadius: '8px',
        };
    }
  };

  // Check visibility and lock states
  const isVisible = data.visible !== false;
  const isLocked = data.locked === true;

  if (!isVisible) {
    return null;
  }

  const shapeStyle = getShapeStyle();
  const updatedShapeStyle = {
    ...shapeStyle,
    pointerEvents: isLocked ? 'none' : 'auto',
    opacity: isLocked ? 0.75 : 1,
  };

  return (
    <div
      className={`
        border-2 shadow-sm flex items-center justify-center
        transition-all duration-200 relative
        ${selected ? 'border-blue-400 shadow-md' : 'border-gray-200 hover:border-gray-300'}
        ${isResizing ? 'cursor-resize' : ''}
      `}
      style={updatedShapeStyle}
      onDoubleClick={isLocked ? undefined : handleDoubleClick}
    >
      <Handle
        type="target"
        position={Position.Top}
        className="w-3 h-3 bg-gray-400 border-2 border-white"
      />
      
      <div className="text-center px-2 py-1">
        {isEditing ? (
          <input
            type="text"
            value={label}
            onChange={(e) => setLabel(e.target.value)}
            onBlur={handleBlur}
            onKeyPress={handleKeyPress}
            className="bg-transparent text-center font-medium outline-none border-b border-gray-400 w-full"
            style={{
              color: data.color || '#374151',
            }}
            autoFocus
          />
        ) : (
          <div
            className="font-medium text-sm"
            style={{
              color: data.color || '#374151',
              fontSize: data.fontSize || 14,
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
            onMouseDown={(e) => startResize(e, id || '', data.width, data.height)}
          />
          {/* Bottom Left Resize Handle */}
          <div
            className="absolute bottom-0 left-0 w-3 h-3 bg-blue-500 border border-white cursor-sw-resize"
            onMouseDown={(e) => startResize(e, id || '', data.width, data.height)}
          />
          {/* Top Right Resize Handle */}
          <div
            className="absolute top-0 right-0 w-3 h-3 bg-blue-500 border border-white cursor-ne-resize"
            onMouseDown={(e) => startResize(e, id || '', data.width, data.height)}
          />
          {/* Top Left Resize Handle */}
          <div
            className="absolute top-0 left-0 w-3 h-3 bg-blue-500 border border-white cursor-nw-resize"
            onMouseDown={(e) => startResize(e, id || '', data.width, data.height)}
          />
        </>
      )}
    </div>
  );
};
