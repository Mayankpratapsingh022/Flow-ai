'use client';

import React from 'react';
import {
  MousePointer2,
  Hand,
  Pen,
  Type,
  Square,
  Circle,
  Triangle,
  Zap,
  Download,
  Save,
  Undo,
  Redo,
  Grid3X3,
  MoreHorizontal,
  Eraser,
  MousePointer,
  Settings,
  Frame,
  Layers
} from 'lucide-react';
import { Tool } from './Whiteboard';

interface ToolbarProps {
  selectedTool: Tool;
  onToolChange: (tool: Tool) => void;
  onExport: () => void;
  onToggleProperties?: () => void;
  onToggleLayers?: () => void;
  penColor?: string;
  penWidth?: number;
  onPenColorChange?: (color: string) => void;
  onPenWidthChange?: (width: number) => void;
}

export const Toolbar: React.FC<ToolbarProps> = ({ 
  selectedTool, 
  onToolChange, 
  onExport, 
  onToggleProperties,
  onToggleLayers,
  penColor = '#000000', 
  penWidth = 3,
  onPenColorChange,
  onPenWidthChange 
}) => {
  const tools = [
    { id: 'select' as Tool, icon: MousePointer2, label: 'Select' },
    { id: 'hand' as Tool, icon: Hand, label: 'Hand' },
    { id: 'pen' as Tool, icon: Pen, label: 'Pen' },
    { id: 'eraser' as Tool, icon: Eraser, label: 'Eraser' },
    { id: 'lasso' as Tool, icon: MousePointer, label: 'Lasso' },
    { id: 'frame' as Tool, icon: Frame, label: 'Frame' },
    { id: 'text' as Tool, icon: Type, label: 'Text' },
    { id: 'rectangle' as Tool, icon: Square, label: 'Rectangle' },
    { id: 'circle' as Tool, icon: Circle, label: 'Circle' },
    { id: 'triangle' as Tool, icon: Triangle, label: 'Triangle' },
    { id: 'animated' as Tool, icon: Zap, label: 'Animated' },
  ];

  return (
    <div className="bg-white border-b border-gray-200 shadow-sm">
      <div className="flex items-center justify-between px-4 py-2">
        {/* Left side - Project info */}
        <div className="flex items-center space-x-4">
          <div className="flex items-center space-x-2">
            <div className="w-8 h-8 bg-purple-600 rounded-lg flex items-center justify-center">
              <span className="text-white font-bold text-sm">F</span>
            </div>
            <span className="font-semibold text-gray-800">FlowBoard</span>
          </div>
          <div className="text-sm text-gray-500">Free</div>
        </div>

        {/* Center - Tools */}
        <div className="flex items-center space-x-1 bg-gray-100 rounded-lg p-1">
          {tools.map((tool) => {
            const Icon = tool.icon;
            const isSelected = selectedTool === tool.id;
            
            return (
              <button
                key={tool.id}
                onClick={() => {
                  console.log('Tool selected:', tool.id);
                  onToolChange(tool.id);
                }}
                className={`
                  flex items-center justify-center w-10 h-10 rounded-md transition-all duration-200
                  ${isSelected 
                    ? 'bg-white shadow-sm border border-gray-200' 
                    : 'hover:bg-gray-200'
                  }
                `}
                title={tool.label}
              >
                <Icon 
                  size={18} 
                  className={isSelected ? 'text-purple-600' : 'text-gray-600'} 
                />
              </button>
            );
          })}
          
          <div className="w-px h-6 bg-gray-300 mx-1" />
          
          <button
            onClick={onExport}
            className="flex items-center justify-center w-10 h-10 rounded-md hover:bg-gray-200 transition-colors"
            title="Export"
          >
            <Download size={18} className="text-gray-600" />
          </button>
          
              <button
                onClick={onToggleProperties}
                className="flex items-center justify-center w-10 h-10 rounded-md hover:bg-gray-200 transition-colors"
                title="Properties"
              >
                <Settings size={18} className="text-gray-600" />
              </button>
              
              <button
                onClick={onToggleLayers}
                className="flex items-center justify-center w-10 h-10 rounded-md hover:bg-gray-200 transition-colors"
                title="Layers"
              >
                <Layers size={18} className="text-gray-600" />
              </button>
        </div>

        {/* Pen Settings - Show when pen tool is selected */}
        {selectedTool === 'pen' && (
          <div className="absolute top-16 left-1/2 transform -translate-x-1/2 bg-white rounded-lg shadow-lg border border-gray-200 p-3 z-20">
            <div className="flex items-center space-x-4">
              <div className="flex items-center space-x-2">
                <span className="text-sm font-medium text-gray-700">Color:</span>
                <div className="flex space-x-1">
                  {['#000000', '#FF0000', '#00FF00', '#0000FF', '#FFFF00', '#FF00FF'].map((color) => (
                    <button
                      key={color}
                      onClick={() => onPenColorChange?.(color)}
                      className={`w-6 h-6 rounded border-2 ${
                        penColor === color ? 'border-gray-400' : 'border-gray-200'
                      }`}
                      style={{ backgroundColor: color }}
                    />
                  ))}
                </div>
              </div>
              <div className="flex items-center space-x-2">
                <span className="text-sm font-medium text-gray-700">Width:</span>
                <input
                  type="range"
                  min="1"
                  max="10"
                  value={penWidth}
                  onChange={(e) => onPenWidthChange?.(parseInt(e.target.value))}
                  className="w-20"
                />
                <span className="text-xs text-gray-500">{penWidth}px</span>
              </div>
            </div>
          </div>
        )}

        {/* Right side - Actions */}
        <div className="flex items-center space-x-2">
          <button className="flex items-center space-x-2 px-3 py-1.5 text-sm text-gray-600 hover:bg-gray-100 rounded-md transition-colors">
            <Save size={16} />
            <span>Save</span>
          </button>
          
          <button className="flex items-center space-x-2 px-3 py-1.5 text-sm text-gray-600 hover:bg-gray-100 rounded-md transition-colors">
            <Undo size={16} />
          </button>
          
          <button className="flex items-center space-x-2 px-3 py-1.5 text-sm text-gray-600 hover:bg-gray-100 rounded-md transition-colors">
            <Redo size={16} />
          </button>
          
          <div className="w-px h-6 bg-gray-300" />
          
          <button className="flex items-center space-x-2 px-3 py-1.5 text-sm text-gray-600 hover:bg-gray-100 rounded-md transition-colors">
            <Grid3X3 size={16} />
          </button>
          
          <button className="px-4 py-1.5 bg-purple-600 text-white text-sm font-medium rounded-md hover:bg-purple-700 transition-colors">
            Share
          </button>
        </div>
      </div>
    </div>
  );
};
