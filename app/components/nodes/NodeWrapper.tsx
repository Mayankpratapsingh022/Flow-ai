'use client';

import React from 'react';
import { NodeProps } from '@xyflow/react';
import { TextNode } from './TextNode';
import { ShapeNode } from './ShapeNode';
import { AnimatedNode } from './AnimatedNode';
import { DrawingNode } from './DrawingNode';
import { FrameNode } from './FrameNode';

interface NodeWrapperProps extends NodeProps {
  setNodes?: (nodes: any) => void;
}

export const NodeWrapper: React.FC<NodeWrapperProps> = ({ setNodes, ...props }) => {
  const { type } = props;

  switch (type) {
    case 'text':
      return <TextNode {...props} setNodes={setNodes} />;
    case 'shape':
      return <ShapeNode {...props} setNodes={setNodes} />;
    case 'animated':
      return <AnimatedNode {...props} setNodes={setNodes} />;
    case 'drawing':
      return <DrawingNode {...props} setNodes={setNodes} />;
    case 'frame':
      return <FrameNode {...props} setNodes={setNodes} />;
    default:
      return null;
  }
};
