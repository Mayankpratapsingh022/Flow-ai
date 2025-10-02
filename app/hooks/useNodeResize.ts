'use client';

import React, { useCallback, useState, useRef } from 'react';
import { Node, useNodesState } from '@xyflow/react';

interface ResizeState {
  isResizing: boolean;
  startPoint: { x: number; y: number };
  startSize: { width: number; height: number };
  nodeId: string;
}

export const useNodeResize = (setNodes: ReturnType<typeof useNodesState>[1]) => {
  const [resizeState, setResizeState] = useState<ResizeState | null>(null);
  const nodeRef = useRef<HTMLDivElement>(null);

  const startResize = useCallback((
    e: React.MouseEvent,
    nodeId: string,
    currentWidth: number,
    currentHeight: number
  ) => {
    e.stopPropagation();
    e.preventDefault();
    
    setResizeState({
      isResizing: true,
      startPoint: { x: e.clientX, y: e.clientY },
      startSize: { width: currentWidth, height: currentHeight },
      nodeId,
    });
  }, []);

  const handleResize = useCallback((e: MouseEvent) => {
    if (!resizeState) return;
    
    const deltaX = e.clientX - resizeState.startPoint.x;
    const deltaY = e.clientY - resizeState.startPoint.y;
    
    const newWidth = Math.max(40, resizeState.startSize.width + deltaX);
    const newHeight = Math.max(40, resizeState.startSize.height + deltaY);
    
    // Update the specific node
    setNodes((nodes) =>
      nodes.map((node) => {
        if (node.id === resizeState.nodeId) {
          // Handle different node types
          if (node.type === 'drawing') {
            return {
              ...node,
              data: {
                ...node.data,
                nodeWidth: newWidth,
                nodeHeight: newHeight,
              },
            };
          } else {
            return {
              ...node,
              data: {
                ...node.data,
                width: newWidth,
                height: newHeight,
              },
            };
          }
        }
        return node;
      })
    );
  }, [resizeState, setNodes]);

  const endResize = useCallback(() => {
    setResizeState(null);
  }, []);

  // Set up global event listeners when resizing
  React.useEffect(() => {
    if (resizeState?.isResizing) {
      document.addEventListener('mousemove', handleResize);
      document.addEventListener('mouseup', endResize);
      
      return () => {
        document.removeEventListener('mousemove', handleResize);
        document.removeEventListener('mouseup', endResize);
      };
    }
  }, [resizeState?.isResizing, handleResize, endResize]);

  return {
    startResize,
    isResizing: resizeState?.isResizing || false,
    nodeRef,
  };
};
