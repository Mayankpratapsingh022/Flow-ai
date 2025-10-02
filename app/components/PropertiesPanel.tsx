'use client';

import React from 'react';
import { Node, Edge } from '@xyflow/react';
import { 
  Palette, 
  Type, 
  Square, 
  Circle, 
  Triangle, 
  Zap,
  Move,
  RotateCw,
  AlignLeft,
  AlignCenter,
  AlignRight,
  Bold,
  Italic,
  Underline,
  GitBranch,
  Minus,
  Activity
} from 'lucide-react';

interface PropertiesPanelProps {
  selectedNode: Node | null;
  selectedEdge: Edge | null;
  onUpdateNode: (nodeId: string, updates: any) => void;
  onUpdateEdge: (edgeId: string, updates: any) => void;
  isOpen: boolean;
  onClose: () => void;
}

export const PropertiesPanel: React.FC<PropertiesPanelProps> = ({
  selectedNode,
  selectedEdge,
  onUpdateNode,
  onUpdateEdge,
  isOpen,
  onClose,
}) => {
  if (!isOpen || (!selectedNode && !selectedEdge)) {
    return null;
  }

  const selectedItem = selectedNode || selectedEdge;
  const { data, id } = selectedItem!;
  
  // Ensure we have proper data structure
  const edgeData = selectedEdge ? {
    width: data?.width || 2,
    color: data?.color || '#b1b1b7',
    strokeDasharray: data?.strokeDasharray,
    label: data?.label || '',
    animation: data?.animation || 'pulse'
  } : null;

  // Debug logging
  if (selectedEdge) {
    console.log('Properties Panel - Edge Data:', {
      edgeId: selectedEdge.id,
      edgeType: selectedEdge.type,
      data: data,
      edgeData: edgeData
    });
  }

  const handleUpdate = (updates: any) => {
    if (selectedNode) {
      onUpdateNode(id, updates);
    } else if (selectedEdge) {
      onUpdateEdge(id, updates);
    }
  };

  const renderSizeControls = () => (
    <div className="space-y-4">
      <h3 className="text-sm font-semibold text-gray-700 flex items-center gap-2">
        <Square size={16} />
        Size
      </h3>
      
      <div className="grid grid-cols-2 gap-3">
        <div>
          <label className="block text-xs font-medium text-gray-600 mb-1">
            Width
          </label>
          <div className="flex items-center gap-2">
            <input
              type="range"
              min="40"
              max="500"
              value={data.width || data.nodeWidth || 120}
              onChange={(e) => {
                const value = parseInt(e.target.value);
                if (selectedNode.type === 'drawing') {
                  handleUpdate({ nodeWidth: value });
                } else {
                  handleUpdate({ width: value });
                }
              }}
              className="flex-1 h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer slider"
              style={{
                background: `linear-gradient(to right, #3b82f6 0%, #3b82f6 ${((data.width || data.nodeWidth || 120) - 40) * 0.217}%, #e5e7eb ${((data.width || data.nodeWidth || 120) - 40) * 0.217}%, #e5e7eb 100%)`
              }}
            />
            <input
              type="number"
              min="40"
              max="500"
              value={data.width || data.nodeWidth || 120}
              onChange={(e) => {
                const value = parseInt(e.target.value);
                if (selectedNode.type === 'drawing') {
                  handleUpdate({ nodeWidth: value });
                } else {
                  handleUpdate({ width: value });
                }
              }}
              className="w-16 px-2 py-1 text-xs border border-gray-300 rounded"
            />
          </div>
        </div>
        
        <div>
          <label className="block text-xs font-medium text-gray-600 mb-1">
            Height
          </label>
          <div className="flex items-center gap-2">
            <input
              type="range"
              min="40"
              max="500"
              value={data.height || data.nodeHeight || 80}
              onChange={(e) => {
                const value = parseInt(e.target.value);
                if (selectedNode.type === 'drawing') {
                  handleUpdate({ nodeHeight: value });
                } else {
                  handleUpdate({ height: value });
                }
              }}
              className="flex-1 h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer slider"
              style={{
                background: `linear-gradient(to right, #3b82f6 0%, #3b82f6 ${((data.height || data.nodeHeight || 80) - 40) * 0.217}%, #e5e7eb ${((data.height || data.nodeHeight || 80) - 40) * 0.217}%, #e5e7eb 100%)`
              }}
            />
            <input
              type="number"
              min="40"
              max="500"
              value={data.height || data.nodeHeight || 80}
              onChange={(e) => {
                const value = parseInt(e.target.value);
                if (selectedNode.type === 'drawing') {
                  handleUpdate({ nodeHeight: value });
                } else {
                  handleUpdate({ height: value });
                }
              }}
              className="w-16 px-2 py-1 text-xs border border-gray-300 rounded"
            />
          </div>
        </div>
      </div>
    </div>
  );

  const renderColorControls = () => (
    <div className="space-y-4">
      <h3 className="text-sm font-semibold text-gray-700 flex items-center gap-2">
        <Palette size={16} />
        Colors
      </h3>
      
      <div className="space-y-3">
        <div>
          <label className="block text-xs font-medium text-gray-600 mb-2">
            Background Color
          </label>
          <div className="grid grid-cols-6 gap-1">
            {[
              '#ffffff', '#f3f4f6', '#e5e7eb', '#d1d5db',
              '#9ca3af', '#6b7280', '#374151', '#1f2937',
              '#ef4444', '#f97316', '#eab308', '#22c55e',
              '#06b6d4', '#3b82f6', '#8b5cf6', '#ec4899'
            ].map((color) => (
              <button
                key={color}
                onClick={() => handleUpdate({ backgroundColor: color })}
                className={`w-6 h-6 rounded border-2 ${
                  data.backgroundColor === color ? 'border-gray-400' : 'border-gray-200'
                }`}
                style={{ backgroundColor: color }}
                title={color}
              />
            ))}
          </div>
        </div>
        
        <div>
          <label className="block text-xs font-medium text-gray-600 mb-2">
            Text Color
          </label>
          <div className="grid grid-cols-6 gap-1">
            {[
              '#000000', '#374151', '#6b7280', '#9ca3af',
              '#ef4444', '#f97316', '#eab308', '#22c55e',
              '#06b6d4', '#3b82f6', '#8b5cf6', '#ec4899',
              '#ffffff', '#f3f4f6', '#e5e7eb', '#d1d5db'
            ].map((color) => (
              <button
                key={color}
                onClick={() => handleUpdate({ color: color })}
                className={`w-6 h-6 rounded border-2 ${
                  data.color === color ? 'border-gray-400' : 'border-gray-200'
                }`}
                style={{ backgroundColor: color }}
                title={color}
              />
            ))}
          </div>
        </div>
      </div>
    </div>
  );

  const renderTextControls = () => {
    if (!['text', 'animated'].includes(selectedNode.type)) return null;

    return (
      <div className="space-y-4">
        <h3 className="text-sm font-semibold text-gray-700 flex items-center gap-2">
          <Type size={16} />
          Text
        </h3>
        
        <div className="space-y-3">
          <div>
            <label className="block text-xs font-medium text-gray-600 mb-1">
              Font Size
            </label>
            <div className="flex items-center gap-2">
            <input
              type="range"
              min="8"
              max="48"
              value={data.fontSize || 14}
              onChange={(e) => {
                const value = parseInt(e.target.value);
                handleUpdate({ fontSize: value });
              }}
              className="flex-1 h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer slider"
              style={{
                background: `linear-gradient(to right, #3b82f6 0%, #3b82f6 ${((data.fontSize || 14) - 8) * 2.5}%, #e5e7eb ${((data.fontSize || 14) - 8) * 2.5}%, #e5e7eb 100%)`
              }}
            />
              <span className="text-xs text-gray-500 w-8">
                {data.fontSize || 14}px
              </span>
            </div>
          </div>
          
          <div>
            <label className="block text-xs font-medium text-gray-600 mb-2">
              Text Alignment
            </label>
            <div className="flex gap-1">
              <button
                onClick={() => handleUpdate({ textAlign: 'left' })}
                className={`p-2 rounded ${data.textAlign === 'left' ? 'bg-blue-100' : 'bg-gray-100'}`}
                title="Align Left"
              >
                <AlignLeft size={14} />
              </button>
              <button
                onClick={() => handleUpdate({ textAlign: 'center' })}
                className={`p-2 rounded ${data.textAlign === 'center' ? 'bg-blue-100' : 'bg-gray-100'}`}
                title="Align Center"
              >
                <AlignCenter size={14} />
              </button>
              <button
                onClick={() => handleUpdate({ textAlign: 'right' })}
                className={`p-2 rounded ${data.textAlign === 'right' ? 'bg-blue-100' : 'bg-gray-100'}`}
                title="Align Right"
              >
                <AlignRight size={14} />
              </button>
            </div>
          </div>
          
          <div>
            <label className="block text-xs font-medium text-gray-600 mb-2">
              Text Style
            </label>
            <div className="flex gap-1">
              <button
                onClick={() => handleUpdate({ fontWeight: data.fontWeight === 'bold' ? 'normal' : 'bold' })}
                className={`p-2 rounded ${data.fontWeight === 'bold' ? 'bg-blue-100' : 'bg-gray-100'}`}
                title="Bold"
              >
                <Bold size={14} />
              </button>
              <button
                onClick={() => handleUpdate({ fontStyle: data.fontStyle === 'italic' ? 'normal' : 'italic' })}
                className={`p-2 rounded ${data.fontStyle === 'italic' ? 'bg-blue-100' : 'bg-gray-100'}`}
                title="Italic"
              >
                <Italic size={14} />
              </button>
              <button
                onClick={() => handleUpdate({ textDecoration: data.textDecoration === 'underline' ? 'none' : 'underline' })}
                className={`p-2 rounded ${data.textDecoration === 'underline' ? 'bg-blue-100' : 'bg-gray-100'}`}
                title="Underline"
              >
                <Underline size={14} />
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  };

  const renderShapeControls = () => {
    if (selectedNode.type !== 'shape') return null;

    return (
      <div className="space-y-4">
        <h3 className="text-sm font-semibold text-gray-700 flex items-center gap-2">
          <Square size={16} />
          Shape
        </h3>
        
        <div>
          <label className="block text-xs font-medium text-gray-600 mb-2">
            Shape Type
          </label>
          <div className="grid grid-cols-3 gap-1">
            <button
              onClick={() => handleUpdate({ shape: 'rectangle' })}
              className={`p-2 rounded text-xs ${data.shape === 'rectangle' ? 'bg-blue-100' : 'bg-gray-100'}`}
            >
              <Square size={16} className="mx-auto mb-1" />
              Rectangle
            </button>
            <button
              onClick={() => handleUpdate({ shape: 'circle' })}
              className={`p-2 rounded text-xs ${data.shape === 'circle' ? 'bg-blue-100' : 'bg-gray-100'}`}
            >
              <Circle size={16} className="mx-auto mb-1" />
              Circle
            </button>
            <button
              onClick={() => handleUpdate({ shape: 'triangle' })}
              className={`p-2 rounded text-xs ${data.shape === 'triangle' ? 'bg-blue-100' : 'bg-gray-100'}`}
            >
              <Triangle size={16} className="mx-auto mb-1" />
              Triangle
            </button>
          </div>
        </div>
      </div>
    );
  };

  const renderAnimationControls = () => {
    if (selectedNode.type !== 'animated') return null;

    return (
      <div className="space-y-4">
        <h3 className="text-sm font-semibold text-gray-700 flex items-center gap-2">
          <Zap size={16} />
          Animation
        </h3>
        
        <div>
          <label className="block text-xs font-medium text-gray-600 mb-2">
            Animation Type
          </label>
          <select
            value={data.animation || 'pulse'}
            onChange={(e) => handleUpdate({ animation: e.target.value })}
            className="w-full px-3 py-2 text-sm border border-gray-300 rounded-md"
          >
            <option value="pulse">Pulse</option>
            <option value="bounce">Bounce</option>
            <option value="shake">Shake</option>
            <option value="glow">Glow</option>
            <option value="rotate">Rotate</option>
          </select>
        </div>
      </div>
    );
  };

  const renderDrawingControls = () => {
    if (selectedNode.type !== 'drawing') return null;

    return (
      <div className="space-y-4">
        <h3 className="text-sm font-semibold text-gray-700 flex items-center gap-2">
          <Square size={16} />
          Drawing
        </h3>
        
        <div className="space-y-3">
          <div>
            <label className="block text-xs font-medium text-gray-600 mb-1">
              Stroke Width
            </label>
            <div className="flex items-center gap-2">
            <input
              type="range"
              min="1"
              max="20"
              value={data.width || 3}
              onChange={(e) => {
                const value = parseInt(e.target.value);
                handleUpdate({ width: value });
              }}
              className="flex-1 h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer slider"
              style={{
                background: `linear-gradient(to right, #3b82f6 0%, #3b82f6 ${((data.width || 3) - 1) * 5.26}%, #e5e7eb ${((data.width || 3) - 1) * 5.26}%, #e5e7eb 100%)`
              }}
            />
              <span className="text-xs text-gray-500 w-8">
                {data.width || 3}px
              </span>
            </div>
          </div>
          
          <div>
            <label className="block text-xs font-medium text-gray-600 mb-2">
              Stroke Color
            </label>
            <div className="grid grid-cols-6 gap-1">
              {[
                '#000000', '#ef4444', '#f97316', '#eab308', '#22c55e',
                '#06b6d4', '#3b82f6', '#8b5cf6', '#ec4899', '#6b7280'
              ].map((color) => (
                <button
                  key={color}
                  onClick={() => handleUpdate({ color: color })}
                  className={`w-6 h-6 rounded border-2 ${
                    data.color === color ? 'border-gray-400' : 'border-gray-200'
                  }`}
                  style={{ backgroundColor: color }}
                  title={color}
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    );
  };

  const renderFrameControls = () => {
    if (selectedNode?.type !== 'frame') return null;

    return (
      <div className="space-y-4">
        <h3 className="text-sm font-semibold text-gray-700 flex items-center gap-2">
          <Square size={16} />
          Frame
        </h3>
        <div className="space-y-3">
          <div>
            <label className="block text-xs font-medium text-gray-600 mb-1">
              Background Color
            </label>
            <div className="grid grid-cols-6 gap-1">
              {[
                '#ffffff', '#f8fafc', '#f1f5f9', '#e2e8f0', '#cbd5e1', '#94a3b8',
                '#ef4444', '#f97316', '#eab308', '#22c55e', '#06b6d4', '#3b82f6',
                '#8b5cf6', '#ec4899', '#000000', '#64748b'
              ].map((color) => (
                <button
                  key={color}
                  onClick={() => handleUpdate({ backgroundColor: color })}
                  className={`w-6 h-6 rounded border-2 ${
                    data.backgroundColor === color ? 'border-gray-400' : 'border-gray-200'
                  }`}
                  style={{ backgroundColor: color }}
                  title={color}
                />
              ))}
            </div>
          </div>
          <div>
            <label className="block text-xs font-medium text-gray-600 mb-1">
              Border Color
            </label>
            <div className="grid grid-cols-6 gap-1">
              {[
                '#d1d5db', '#9ca3af', '#6b7280', '#374151', '#1f2937', '#111827',
                '#ef4444', '#f97316', '#eab308', '#22c55e', '#06b6d4', '#3b82f6',
                '#8b5cf6', '#ec4899', '#000000', '#ffffff'
              ].map((color) => (
                <button
                  key={color}
                  onClick={() => handleUpdate({ borderColor: color })}
                  className={`w-6 h-6 rounded border-2 ${
                    data.borderColor === color ? 'border-gray-400' : 'border-gray-200'
                  }`}
                  style={{ backgroundColor: color }}
                  title={color}
                />
              ))}
            </div>
          </div>
          <div>
            <label className="block text-xs font-medium text-gray-600 mb-1">
              Border Width
            </label>
            <div className="flex items-center gap-2">
              <input
                type="range"
                min="0"
                max="10"
                value={data.borderWidth || 2}
                onChange={(e) => {
                  const value = parseInt(e.target.value);
                  handleUpdate({ borderWidth: value });
                }}
                className="flex-1 h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer slider"
                style={{
                  background: `linear-gradient(to right, #3b82f6 0%, #3b82f6 ${((data.borderWidth || 2) - 0) * 10}%, #e5e7eb ${((data.borderWidth || 2) - 0) * 10}%, #e5e7eb 100%)`
                }}
              />
              <span className="text-xs text-gray-500 w-8">
                {data.borderWidth || 2}px
              </span>
            </div>
          </div>
          <div>
            <label className="block text-xs font-medium text-gray-600 mb-1">
              Border Radius
            </label>
            <div className="flex items-center gap-2">
              <input
                type="range"
                min="0"
                max="50"
                value={data.borderRadius || 8}
                onChange={(e) => {
                  const value = parseInt(e.target.value);
                  handleUpdate({ borderRadius: value });
                }}
                className="flex-1 h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer slider"
                style={{
                  background: `linear-gradient(to right, #3b82f6 0%, #3b82f6 ${((data.borderRadius || 8) - 0) * 2}%, #e5e7eb ${((data.borderRadius || 8) - 0) * 2}%, #e5e7eb 100%)`
                }}
              />
              <span className="text-xs text-gray-500 w-8">
                {data.borderRadius || 8}px
              </span>
            </div>
          </div>
          <div className="flex items-center space-x-2">
            <input
              type="checkbox"
              id="showGrid"
              checked={data.showGrid || false}
              onChange={(e) => handleUpdate({ showGrid: e.target.checked })}
              className="rounded"
            />
            <label htmlFor="showGrid" className="text-sm text-gray-700">
              Show Grid
            </label>
          </div>
          {data.showGrid && (
            <div>
              <label className="block text-xs font-medium text-gray-600 mb-1">
                Grid Size
              </label>
              <div className="flex items-center gap-2">
                <input
                  type="range"
                  min="10"
                  max="50"
                  value={data.gridSize || 20}
                  onChange={(e) => {
                    const value = parseInt(e.target.value);
                    handleUpdate({ gridSize: value });
                  }}
                  className="flex-1 h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer slider"
                  style={{
                    background: `linear-gradient(to right, #3b82f6 0%, #3b82f6 ${((data.gridSize || 20) - 10) * 2.5}%, #e5e7eb ${((data.gridSize || 20) - 10) * 2.5}%, #e5e7eb 100%)`
                  }}
                />
                <span className="text-xs text-gray-500 w-8">
                  {data.gridSize || 20}px
                </span>
              </div>
            </div>
          )}
        </div>
      </div>
    );
  };

  const renderEdgeControls = () => {
    if (!selectedEdge) return null;

    return (
      <div className="space-y-4">
        <h3 className="text-sm font-semibold text-gray-700 flex items-center gap-2">
          <GitBranch size={16} />
          Edge
        </h3>
        
        <div className="space-y-3">
          <div>
            <label className="block text-xs font-medium text-gray-600 mb-2">
              Edge Type
            </label>
            <select
              value={selectedEdge.type || 'default'}
              onChange={(e) => {
                const newType = e.target.value;
                handleUpdate({ type: newType });
              }}
              className="w-full px-3 py-2 text-sm border border-gray-300 rounded-md"
            >
              <option value="default">Default</option>
              <option value="straight">Straight</option>
              <option value="step">Step</option>
              <option value="curved">Curved</option>
              <option value="animated">Animated</option>
            </select>
          </div>
          
          <div>
            <label className="block text-xs font-medium text-gray-600 mb-1">
              Stroke Width
            </label>
          <div className="flex items-center gap-2">
            <input
              type="range"
              min="1"
              max="10"
              value={edgeData?.width || 2}
              onChange={(e) => {
                const value = parseInt(e.target.value);
                handleUpdate({ width: value });
              }}
              className="flex-1 h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer slider"
              style={{
                background: `linear-gradient(to right, #3b82f6 0%, #3b82f6 ${((edgeData?.width || 2) - 1) * 11.11}%, #e5e7eb ${((edgeData?.width || 2) - 1) * 11.11}%, #e5e7eb 100%)`
              }}
            />
            <span className="text-xs text-gray-500 w-8">
              {edgeData?.width || 2}px
            </span>
          </div>
          </div>
          
          <div>
            <label className="block text-xs font-medium text-gray-600 mb-2">
              Stroke Color
            </label>
            <div className="grid grid-cols-6 gap-1">
              {[
                '#b1b1b7', '#ef4444', '#f97316', '#eab308', '#22c55e',
                '#06b6d4', '#3b82f6', '#8b5cf6', '#ec4899', '#6b7280',
                '#000000', '#ffffff'
              ].map((color) => (
                <button
                  key={color}
                  onClick={() => handleUpdate({ color: color })}
                  className={`w-6 h-6 rounded border-2 ${
                    edgeData?.color === color ? 'border-gray-400' : 'border-gray-200'
                  }`}
                  style={{ backgroundColor: color }}
                  title={color}
                />
              ))}
            </div>
          </div>
          
          <div>
            <label className="block text-xs font-medium text-gray-600 mb-1">
              Label
            </label>
            <input
              type="text"
              value={edgeData?.label || ''}
              onChange={(e) => handleUpdate({ label: e.target.value })}
              placeholder="Edge label"
              className="w-full px-3 py-2 text-sm border border-gray-300 rounded-md"
            />
          </div>
          
          {selectedEdge.type === 'animated' && (
            <div>
              <label className="block text-xs font-medium text-gray-600 mb-2">
                Animation Type
              </label>
              <select
                value={edgeData?.animation || 'pulse'}
                onChange={(e) => handleUpdate({ animation: e.target.value })}
                className="w-full px-3 py-2 text-sm border border-gray-300 rounded-md"
              >
                <option value="pulse">Pulse</option>
                <option value="flow">Flow</option>
                <option value="glow">Glow</option>
              </select>
            </div>
          )}
          
          <div>
            <label className="block text-xs font-medium text-gray-600 mb-2">
              Stroke Style
            </label>
            <div className="flex gap-1">
              <button
                onClick={() => handleUpdate({ strokeDasharray: null })}
                className={`p-2 rounded text-xs ${!edgeData?.strokeDasharray ? 'bg-blue-100' : 'bg-gray-100'}`}
                title="Solid"
              >
                <Minus size={14} />
              </button>
              <button
                onClick={() => handleUpdate({ strokeDasharray: '5,5' })}
                className={`p-2 rounded text-xs ${edgeData?.strokeDasharray === '5,5' ? 'bg-blue-100' : 'bg-gray-100'}`}
                title="Dashed"
              >
                <Minus size={14} />
              </button>
              <button
                onClick={() => handleUpdate({ strokeDasharray: '10,5' })}
                className={`p-2 rounded text-xs ${edgeData?.strokeDasharray === '10,5' ? 'bg-blue-100' : 'bg-gray-100'}`}
                title="Dotted"
              >
                <Minus size={14} />
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  };

  return (
    <>
      <style jsx>{`
        .slider::-webkit-slider-thumb {
          appearance: none;
          height: 16px;
          width: 16px;
          border-radius: 50%;
          background: #3b82f6;
          cursor: pointer;
          border: 2px solid #ffffff;
          box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
        }
        
        .slider::-moz-range-thumb {
          height: 16px;
          width: 16px;
          border-radius: 50%;
          background: #3b82f6;
          cursor: pointer;
          border: 2px solid #ffffff;
          box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
        }
        
        .slider::-webkit-slider-track {
          height: 8px;
          border-radius: 4px;
          background: transparent;
        }
        
        .slider::-moz-range-track {
          height: 8px;
          border-radius: 4px;
          background: transparent;
        }
      `}</style>
      <div className="w-80 bg-white border-l border-gray-200 shadow-lg flex flex-col h-full">
      {/* Header */}
      <div className="p-4 border-b border-gray-200">
        <div className="flex items-center justify-between">
          <h2 className="text-lg font-semibold text-gray-800">Properties</h2>
          <button
            onClick={onClose}
            className="text-gray-400 hover:text-gray-600"
          >
            ×
          </button>
        </div>
        <p className="text-sm text-gray-500 mt-1">
          {selectedNode 
            ? `${selectedNode.type.charAt(0).toUpperCase() + selectedNode.type.slice(1)} Node`
            : `Edge (${selectedEdge?.type || 'default'})`
          }
        </p>
      </div>

      {/* Content */}
      <div className="flex-1 overflow-y-auto p-4 space-y-6">
            {selectedNode && (
              <>
                {renderSizeControls()}
                {renderColorControls()}
                {renderTextControls()}
                {renderShapeControls()}
                {renderAnimationControls()}
                {renderDrawingControls()}
                {renderFrameControls()}
              </>
            )}
        {renderEdgeControls()}
      </div>
      </div>
    </>
  );
};
