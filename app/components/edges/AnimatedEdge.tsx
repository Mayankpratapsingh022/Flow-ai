'use client';

import React from 'react';
import { EdgeProps, getSmoothStepPath } from '@xyflow/react';

export const AnimatedEdge: React.FC<EdgeProps> = ({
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
  const animationType = data?.animation || 'pulse';
  const strokeDasharray = data?.strokeDasharray;

  const getAnimationStyle = () => {
    switch (animationType) {
      case 'pulse':
        return {
          strokeDasharray: strokeDasharray || '5,5',
          animation: 'dash 1s linear infinite',
        };
      case 'flow':
        return {
          strokeDasharray: strokeDasharray || '10,5',
          animation: 'dash 2s linear infinite',
        };
      case 'glow':
        return {
          strokeDasharray: strokeDasharray,
          filter: 'drop-shadow(0 0 3px currentColor)',
          animation: 'glow 2s ease-in-out infinite alternate',
        };
      default:
        return {
          strokeDasharray: strokeDasharray,
        };
    }
  };

  return (
    <>
      <defs>
        <style>
          {`
            @keyframes dash {
              to {
                stroke-dashoffset: -10;
              }
            }
            @keyframes glow {
              from {
                filter: drop-shadow(0 0 3px currentColor);
              }
              to {
                filter: drop-shadow(0 0 8px currentColor);
              }
            }
          `}
        </style>
      </defs>
      <path
        id={id}
        style={{
          stroke: strokeColor,
          strokeWidth,
          ...getAnimationStyle(),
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
