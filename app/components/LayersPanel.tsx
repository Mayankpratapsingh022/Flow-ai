'use client';

import React from 'react';
import { Node, Edge } from '@xyflow/react';
import {
  DndContext,
  closestCenter,
  KeyboardSensor,
  PointerSensor,
  useSensor,
  useSensors,
  DragEndEvent,
} from '@dnd-kit/core';
import {
  arrayMove,
  SortableContext,
  sortableKeyboardCoordinates,
  verticalListSortingStrategy,
} from '@dnd-kit/sortable';
import {
  useSortable,
} from '@dnd-kit/sortable';
import { CSS } from '@dnd-kit/utilities';
import { 
  Eye, 
  EyeOff, 
  Lock, 
  Unlock, 
  ChevronDown, 
  ChevronRight,
  Square,
  Type,
  Zap,
  Pen,
  Frame,
  GitBranch,
  MoveUp,
  MoveDown,
  Trash2,
  ArrowUp,
  ArrowDown,
  GripVertical
} from 'lucide-react';

interface LayerItem {
  id: string;
  name: string;
  type: 'node' | 'edge';
  nodeType?: string;
  visible: boolean;
  locked: boolean;
  selected: boolean;
  children?: LayerItem[];
}

interface SortableLayerItemProps {
  item: LayerItem;
  node?: Node;
  edge?: Edge;
  onNodeSelect: (node: Node) => void;
  onEdgeSelect: (edge: Edge) => void;
  onNodeVisibilityToggle: (nodeId: string) => void;
  onNodeLockToggle: (nodeId: string) => void;
  onNodeDelete: (nodeId: string) => void;
  onNodeMoveUp: (nodeId: string) => void;
  onNodeMoveDown: (nodeId: string) => void;
  onNodeBringToFront: (nodeId: string) => void;
  onNodeSendToBack: (nodeId: string) => void;
  onEdgeVisibilityToggle: (edgeId: string) => void;
  onEdgeDelete: (edgeId: string) => void;
  onEdgeMoveUp: (edgeId: string) => void;
  onEdgeMoveDown: (edgeId: string) => void;
  onEdgeBringToFront: (edgeId: string) => void;
  onEdgeSendToBack: (edgeId: string) => void;
  getNodeIcon: (nodeType: string) => React.ReactNode;
  getNodeDisplayName: (node: Node) => string;
  getEdgeDisplayName: (edge: Edge) => string;
}

const SortableLayerItem: React.FC<SortableLayerItemProps> = ({
  item,
  node,
  edge,
  onNodeSelect,
  onEdgeSelect,
  onNodeVisibilityToggle,
  onNodeLockToggle,
  onNodeDelete,
  onNodeMoveUp,
  onNodeMoveDown,
  onNodeBringToFront,
  onNodeSendToBack,
  onEdgeVisibilityToggle,
  onEdgeDelete,
  onEdgeMoveUp,
  onEdgeMoveDown,
  onEdgeBringToFront,
  onEdgeSendToBack,
  getNodeIcon,
  getNodeDisplayName,
  getEdgeDisplayName,
}) => {
  const {
    attributes,
    listeners,
    setNodeRef,
    transform,
    transition,
    isDragging,
  } = useSortable({ id: item.id });

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
    opacity: isDragging ? 0.5 : 1,
  };

  const handleClick = () => {
    if (item.type === 'node' && node && !item.locked) {
      onNodeSelect(node);
    } else if (item.type === 'edge' && edge) {
      onEdgeSelect(edge);
    }
  };

  return (
    <div
      ref={setNodeRef}
      style={style}
      className={`
        flex items-center gap-2 p-2 rounded-md cursor-pointer transition-colors
        ${item.selected 
          ? 'bg-blue-100 border border-blue-200' 
          : 'hover:bg-gray-50'
        }
        ${!item.visible ? 'opacity-50' : ''}
        ${item.locked ? 'bg-gray-100' : ''}
        ${isDragging ? 'shadow-lg z-50' : ''}
      `}
      onClick={handleClick}
    >
      {/* Drag Handle */}
      <div
        {...attributes}
        {...listeners}
        className="flex-shrink-0 p-1 hover:bg-gray-200 rounded cursor-grab active:cursor-grabbing"
      >
        <GripVertical size={12} className="text-gray-400" />
      </div>

      {/* Icon */}
      <div className="flex-shrink-0">
        {item.type === 'node' ? getNodeIcon(item.nodeType || '') : <GitBranch size={14} className="text-gray-500" />}
      </div>

      {/* Name */}
      <div className="flex-1 min-w-0">
        <div className="text-sm font-medium text-gray-800 truncate">
          {item.name}
          {item.locked && <span className="ml-1 text-xs text-orange-600">🔒</span>}
          {!item.visible && <span className="ml-1 text-xs text-gray-500">👁️‍🗨️</span>}
        </div>
        <div className="text-xs text-gray-500">
          {item.type === 'node' && node 
            ? `${node.type} • ${Math.round(node.position.x)}, ${Math.round(node.position.y)}`
            : item.type === 'edge' && edge
            ? `${edge.type || 'default'} • ${edge.source} → ${edge.target}`
            : ''
          }
        </div>
      </div>

      {/* Controls */}
      <div className="flex items-center gap-1">
        {item.type === 'node' ? (
          <>
            {/* Bring to Front */}
            <button
              onClick={(e) => {
                e.stopPropagation();
                onNodeBringToFront(item.id);
              }}
              className="p-1 hover:bg-gray-200 rounded text-gray-500 hover:text-gray-700"
              title="Bring to front"
            >
              <ArrowUp size={12} />
            </button>

            {/* Send to Back */}
            <button
              onClick={(e) => {
                e.stopPropagation();
                onNodeSendToBack(item.id);
              }}
              className="p-1 hover:bg-gray-200 rounded text-gray-500 hover:text-gray-700"
              title="Send to back"
            >
              <ArrowDown size={12} />
            </button>

            {/* Move Up */}
            <button
              onClick={(e) => {
                e.stopPropagation();
                onNodeMoveUp(item.id);
              }}
              className="p-1 hover:bg-gray-200 rounded text-gray-500 hover:text-gray-700"
              title="Move up one layer"
            >
              <MoveUp size={12} />
            </button>

            {/* Move Down */}
            <button
              onClick={(e) => {
                e.stopPropagation();
                onNodeMoveDown(item.id);
              }}
              className="p-1 hover:bg-gray-200 rounded text-gray-500 hover:text-gray-700"
              title="Move down one layer"
            >
              <MoveDown size={12} />
            </button>

            {/* Visibility Toggle */}
            <button
              onClick={(e) => {
                e.stopPropagation();
                onNodeVisibilityToggle(item.id);
              }}
              className="p-1 hover:bg-gray-200 rounded text-gray-500 hover:text-gray-700"
              title={item.visible ? "Hide" : "Show"}
            >
              {item.visible ? <Eye size={12} /> : <EyeOff size={12} />}
            </button>

            {/* Lock Toggle */}
            <button
              onClick={(e) => {
                e.stopPropagation();
                onNodeLockToggle(item.id);
              }}
              className="p-1 hover:bg-gray-200 rounded text-gray-500 hover:text-gray-700"
              title={item.locked ? "Unlock" : "Lock"}
            >
              {item.locked ? <Lock size={12} /> : <Unlock size={12} />}
            </button>

            {/* Delete */}
            <button
              onClick={(e) => {
                e.stopPropagation();
                onNodeDelete(item.id);
              }}
              className="p-1 hover:bg-red-100 rounded text-gray-500 hover:text-red-600"
              title="Delete"
            >
              <Trash2 size={12} />
            </button>
          </>
        ) : (
          <>
            {/* Bring to Front */}
            <button
              onClick={(e) => {
                e.stopPropagation();
                onEdgeBringToFront(item.id);
              }}
              className="p-1 hover:bg-gray-200 rounded text-gray-500 hover:text-gray-700"
              title="Bring to front"
            >
              <ArrowUp size={12} />
            </button>

            {/* Send to Back */}
            <button
              onClick={(e) => {
                e.stopPropagation();
                onEdgeSendToBack(item.id);
              }}
              className="p-1 hover:bg-gray-200 rounded text-gray-500 hover:text-gray-700"
              title="Send to back"
            >
              <ArrowDown size={12} />
            </button>

            {/* Move Up */}
            <button
              onClick={(e) => {
                e.stopPropagation();
                onEdgeMoveUp(item.id);
              }}
              className="p-1 hover:bg-gray-200 rounded text-gray-500 hover:text-gray-700"
              title="Move up one layer"
            >
              <MoveUp size={12} />
            </button>

            {/* Move Down */}
            <button
              onClick={(e) => {
                e.stopPropagation();
                onEdgeMoveDown(item.id);
              }}
              className="p-1 hover:bg-gray-200 rounded text-gray-500 hover:text-gray-700"
              title="Move down one layer"
            >
              <MoveDown size={12} />
            </button>

            {/* Visibility Toggle */}
            <button
              onClick={(e) => {
                e.stopPropagation();
                onEdgeVisibilityToggle(item.id);
              }}
              className="p-1 hover:bg-gray-200 rounded text-gray-500 hover:text-gray-700"
              title={item.visible ? "Hide" : "Show"}
            >
              {item.visible ? <Eye size={12} /> : <EyeOff size={12} />}
            </button>

            {/* Delete */}
            <button
              onClick={(e) => {
                e.stopPropagation();
                onEdgeDelete(item.id);
              }}
              className="p-1 hover:bg-red-100 rounded text-gray-500 hover:text-red-600"
              title="Delete"
            >
              <Trash2 size={12} />
            </button>
          </>
        )}
      </div>
    </div>
  );
};

interface LayersPanelProps {
  nodes: Node[];
  edges: Edge[];
  selectedNode: Node | null;
  selectedEdge: Edge | null;
  onNodeSelect: (node: Node) => void;
  onEdgeSelect: (edge: Edge) => void;
  onNodeVisibilityToggle: (nodeId: string) => void;
  onNodeLockToggle: (nodeId: string) => void;
  onNodeDelete: (nodeId: string) => void;
  onNodeMoveUp: (nodeId: string) => void;
  onNodeMoveDown: (nodeId: string) => void;
  onNodeBringToFront: (nodeId: string) => void;
  onNodeSendToBack: (nodeId: string) => void;
  onEdgeVisibilityToggle: (edgeId: string) => void;
  onEdgeDelete: (edgeId: string) => void;
  onEdgeMoveUp: (edgeId: string) => void;
  onEdgeMoveDown: (edgeId: string) => void;
  onEdgeBringToFront: (edgeId: string) => void;
  onEdgeSendToBack: (edgeId: string) => void;
  onLayerReorder: (activeId: string, overId: string) => void;
  isOpen: boolean;
  onClose: () => void;
}

export const LayersPanel: React.FC<LayersPanelProps> = ({
  nodes,
  edges,
  selectedNode,
  selectedEdge,
  onNodeSelect,
  onEdgeSelect,
  onNodeVisibilityToggle,
  onNodeLockToggle,
  onNodeDelete,
  onNodeMoveUp,
  onNodeMoveDown,
  onNodeBringToFront,
  onNodeSendToBack,
  onEdgeVisibilityToggle,
  onEdgeDelete,
  onEdgeMoveUp,
  onEdgeMoveDown,
  onEdgeBringToFront,
  onEdgeSendToBack,
  onLayerReorder,
  isOpen,
  onClose,
}) => {
  if (!isOpen) return null;

  const sensors = useSensors(
    useSensor(PointerSensor),
    useSensor(KeyboardSensor, {
      coordinateGetter: sortableKeyboardCoordinates,
    })
  );

  const handleDragEnd = (event: DragEndEvent) => {
    const { active, over } = event;

    if (over && active.id !== over.id) {
      onLayerReorder(active.id as string, over.id as string);
    }
  };

  const getNodeIcon = (nodeType: string) => {
    switch (nodeType) {
      case 'text':
        return <Type size={14} className="text-blue-500" />;
      case 'shape':
        return <Square size={14} className="text-green-500" />;
      case 'animated':
        return <Zap size={14} className="text-purple-500" />;
      case 'drawing':
        return <Pen size={14} className="text-orange-500" />;
      case 'frame':
        return <Frame size={14} className="text-gray-500" />;
      default:
        return <Square size={14} className="text-gray-400" />;
    }
  };

  const getNodeDisplayName = (node: Node) => {
    if (node.data?.label) {
      return node.data.label;
    }
    return `${node.type.charAt(0).toUpperCase() + node.type.slice(1)} ${node.id}`;
  };

  const getEdgeDisplayName = (edge: Edge) => {
    if (edge.data?.label) {
      return edge.data.label;
    }
    return `Edge ${edge.id}`;
  };

  // Create unified layer items from nodes and edges
  const layerItems: LayerItem[] = [
    ...nodes.map(node => ({
      id: node.id,
      name: getNodeDisplayName(node),
      type: 'node' as const,
      nodeType: node.type,
      visible: (node.data as any)?.visible !== false,
      locked: (node.data as any)?.locked === true,
      selected: selectedNode?.id === node.id,
    })),
    ...edges.map(edge => ({
      id: edge.id,
      name: getEdgeDisplayName(edge),
      type: 'edge' as const,
      visible: (edge.data as any)?.visible !== false,
      locked: false, // Edges don't have lock functionality
      selected: selectedEdge?.id === edge.id,
    }))
  ];

  const itemIds = layerItems.map(item => item.id);

  return (
    <div className="w-80 bg-white border-l border-gray-200 shadow-lg flex flex-col h-full">
      {/* Header */}
      <div className="p-4 border-b border-gray-200">
        <div className="flex items-center justify-between">
          <h2 className="text-lg font-semibold text-gray-800">Layers</h2>
          <button
            onClick={onClose}
            className="text-gray-400 hover:text-gray-600"
          >
            ×
          </button>
        </div>
        <p className="text-sm text-gray-500 mt-1">
          {nodes.length} nodes, {edges.length} edges
        </p>
      </div>

      {/* Content */}
      <div className="flex-1 overflow-y-auto p-2">
        <DndContext
          sensors={sensors}
          collisionDetection={closestCenter}
          onDragEnd={handleDragEnd}
        >
          <SortableContext items={itemIds} strategy={verticalListSortingStrategy}>
            <div className="space-y-1">
              {layerItems.map((item) => {
                const node = nodes.find(n => n.id === item.id);
                const edge = edges.find(e => e.id === item.id);

                return (
                  <SortableLayerItem
                    key={item.id}
                    item={item}
                    node={node}
                    edge={edge}
                    onNodeSelect={onNodeSelect}
                    onEdgeSelect={onEdgeSelect}
                    onNodeVisibilityToggle={onNodeVisibilityToggle}
                    onNodeLockToggle={onNodeLockToggle}
                    onNodeDelete={onNodeDelete}
                    onNodeMoveUp={onNodeMoveUp}
                    onNodeMoveDown={onNodeMoveDown}
                    onNodeBringToFront={onNodeBringToFront}
                    onNodeSendToBack={onNodeSendToBack}
                    onEdgeVisibilityToggle={onEdgeVisibilityToggle}
                    onEdgeDelete={onEdgeDelete}
                    onEdgeMoveUp={onEdgeMoveUp}
                    onEdgeMoveDown={onEdgeMoveDown}
                    onEdgeBringToFront={onEdgeBringToFront}
                    onEdgeSendToBack={onEdgeSendToBack}
                    getNodeIcon={getNodeIcon}
                    getNodeDisplayName={getNodeDisplayName}
                    getEdgeDisplayName={getEdgeDisplayName}
                  />
                );
              })}

              {/* Empty State */}
              {layerItems.length === 0 && (
                <div className="text-center py-8 text-gray-500">
                  <div className="text-sm">No layers yet</div>
                  <div className="text-xs mt-1">Create some elements to see them here</div>
                </div>
              )}
            </div>
          </SortableContext>
        </DndContext>
      </div>
    </div>
  );
};
