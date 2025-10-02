'use client';

import React from 'react';
import { EdgeProps, getSmoothStepPath } from '@xyflow/react';

export const DefaultEdge: React.FC<EdgeProps> = ({
  id,
  sourceX,
  sourceY,
  targetX,
  targetY,
  sourcePosition,
  targetPosition,
  style = {},
  data,
  markerEnd,
}) => {
  const [edgePath, labelX, labelY] = getSmoothStepPath({
    sourceX,
    sourceY,
    sourcePosition,
    targetX,
    targetY,
    targetPosition,
  });

  const strokeColor = data?.color || '#b1b1b7';
  const strokeWidth = data?.width || 2;
  const strokeDasharray = data?.strokeDasharray;

  return (
    <>
      <path
        id={id}
        style={{
          stroke: strokeColor,
          strokeWidth,
          strokeDasharray,
          ...style,
        }}
        className="react-flow__edge-path"
        d={edgePath}
        markerEnd={markerEnd}
      />
      {data?.label && (
        <text>
          <textPath href={`#${id}`} style={{ fontSize: 12, fill: strokeColor }}>
            {data.label}
          </textPath>
        </text>
      )}
    </>
  );
};
