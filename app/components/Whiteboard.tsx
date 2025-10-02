'use client';

import React, { useCallback, useState, useRef, useEffect } from 'react';
import {
  ReactFlow,
  Node,
  Edge,
  addEdge,
  Connection,
  useNodesState,
  useEdgesState,
  Controls,
  Background,
  BackgroundVariant,
  ReactFlowInstance,
  NodeTypes,
  EdgeTypes,
  useReactFlow,
  ReactFlowProvider,
  useStore,
} from '@xyflow/react';
import '@xyflow/react/dist/style.css';

import { Toolbar } from './Toolbar';
import { ExportPanel } from './ExportPanel';
import { PropertiesPanel } from './PropertiesPanel';
import { LayersPanel } from './LayersPanel';
import { NodeWrapper } from './nodes/NodeWrapper';
import { AnimatedEdge } from './edges/AnimatedEdge';
import { CurvedEdge } from './edges/CurvedEdge';
import { StraightEdge } from './edges/StraightEdge';
import { StepEdge } from './edges/StepEdge';
import { DefaultEdge } from './edges/DefaultEdge';

export type Tool = 'select' | 'hand' | 'pen' | 'text' | 'rectangle' | 'circle' | 'triangle' | 'animated' | 'export' | 'eraser' | 'lasso' | 'frame';

interface WhiteboardProps {}

// Drawing state interface
interface DrawingState {
  isDrawing: boolean;
  startPoint: { x: number; y: number } | null;
  currentPath: string;
  currentColor: string;
  currentWidth: number;
}

const WhiteboardInner: React.FC<WhiteboardProps> = () => {
  const [nodes, setNodes, onNodesChange] = useNodesState([
    {
      id: 'frame-1',
      type: 'frame',
      position: { x: 50, y: 50 },
      data: { 
        label: 'Main Frame',
        width: 800,
        height: 600,
        backgroundColor: '#ffffff',
        borderColor: '#d1d5db',
        borderWidth: 2,
        borderRadius: 8,
        showGrid: true,
        gridSize: 20,
        children: [],
      },
    },
    {
      id: '1',
      type: 'text',
      position: { x: 100, y: 100 },
      data: { 
        label: 'Welcome to FlowBoard!',
        width: 150,
        height: 60,
      },
    },
    {
      id: '2',
      type: 'animated',
      position: { x: 300, y: 100 },
      data: { 
        label: 'Animated Node', 
        animation: 'pulse',
        width: 140,
        height: 70,
      },
    },
    {
      id: '3',
      type: 'shape',
      position: { x: 100, y: 250 },
      data: { 
        label: 'Rectangle',
        shape: 'rectangle',
        width: 120,
        height: 80,
      },
    },
  ]);
  const [edges, setEdges, onEdgesChange] = useEdgesState([
    {
      id: 'e1-2',
      source: '1',
      target: '2',
    },
  ]);
  
  const [selectedTool, setSelectedTool] = useState<Tool>('select');
  const [reactFlowInstance, setReactFlowInstance] = useState<ReactFlowInstance | null>(null);
  const [showExportPanel, setShowExportPanel] = useState(false);
  const [showPropertiesPanel, setShowPropertiesPanel] = useState(false);
  const [showLayersPanel, setShowLayersPanel] = useState(false);
  const [selectedNode, setSelectedNode] = useState<Node | null>(null);
  const [selectedEdge, setSelectedEdge] = useState<Edge | null>(null);
  const [penColor, setPenColor] = useState('#000000');
  const [penWidth, setPenWidth] = useState(3);
  
  // Drawing state
  const [drawingState, setDrawingState] = useState<DrawingState>({
    isDrawing: false,
    startPoint: null,
    currentPath: '',
    currentColor: '#000000',
    currentWidth: 3,
  });

  const reactFlowWrapper = useRef<HTMLDivElement>(null);
  const { screenToFlowPosition } = useReactFlow();

      // Custom node types with setNodes access
      const nodeTypes: NodeTypes = {
        animated: (props: any) => <NodeWrapper {...props} setNodes={setNodes} />,
        text: (props: any) => <NodeWrapper {...props} setNodes={setNodes} />,
        shape: (props: any) => <NodeWrapper {...props} setNodes={setNodes} />,
        drawing: (props: any) => <NodeWrapper {...props} setNodes={setNodes} />,
        frame: (props: any) => <NodeWrapper {...props} setNodes={setNodes} />,
      };

  // Custom edge types
  const edgeTypes: EdgeTypes = {
    default: DefaultEdge,
    animated: AnimatedEdge,
    curved: CurvedEdge,
    straight: StraightEdge,
    step: StepEdge,
  };

  const onConnect = useCallback(
    (params: Connection) => setEdges((eds) => addEdge(params, eds)),
    [setEdges]
  );

  const onNodeClick = useCallback((event: React.MouseEvent, node: Node) => {
    console.log('Node clicked:', node);
    
    // Don't allow selection of locked nodes
    if ((node.data as any)?.locked === true) {
      return;
    }
    
    setSelectedNode(node);
    setSelectedEdge(null);
    setShowPropertiesPanel(true);
  }, []);

  const onEdgeClick = useCallback((event: React.MouseEvent, edge: Edge) => {
    console.log('Edge clicked:', edge);
    setSelectedEdge(edge);
    setSelectedNode(null);
    setShowPropertiesPanel(true);
  }, []);

  const onPaneClick = useCallback((event: React.MouseEvent) => {
    console.log('Pane clicked with tool:', selectedTool);
    
    // Close properties panel when clicking on empty space
    setSelectedNode(null);
    setSelectedEdge(null);
    setShowPropertiesPanel(false);
    
    if (selectedTool === 'pen' || selectedTool === 'eraser') {
      return; // Handle drawing separately
    }
    
    const position = screenToFlowPosition({
      x: event.clientX,
      y: event.clientY,
    });
    
    if (selectedTool === 'text') {
      const newNode: Node = {
        id: `text-${Date.now()}`,
        type: 'text',
        position,
        data: { label: 'Double-click to edit' },
      };
      setNodes((nds) => {
        // Insert new node above frames (after all frames)
        const frameCount = nds.filter(n => n.type === 'frame').length;
        const newNodes = [...nds];
        newNodes.splice(frameCount, 0, newNode);
        return newNodes as any;
      });
    } else if (selectedTool === 'rectangle') {
      const newNode: Node = {
        id: `rectangle-${Date.now()}`,
        type: 'shape',
        position,
        data: { 
          label: 'Rectangle',
          shape: 'rectangle',
          width: 120,
          height: 80,
        },
      };
      setNodes((nds) => {
        // Insert new node above frames (after all frames)
        const frameCount = nds.filter(n => n.type === 'frame').length;
        const newNodes = [...nds];
        newNodes.splice(frameCount, 0, newNode);
        return newNodes as any;
      });
    } else if (selectedTool === 'circle') {
      const newNode: Node = {
        id: `circle-${Date.now()}`,
        type: 'shape',
        position,
        data: { 
          label: 'Circle',
          shape: 'circle',
          width: 100,
          height: 100,
        },
      };
      setNodes((nds) => {
        // Insert new node above frames (after all frames)
        const frameCount = nds.filter(n => n.type === 'frame').length;
        const newNodes = [...nds];
        newNodes.splice(frameCount, 0, newNode);
        return newNodes as any;
      });
    } else if (selectedTool === 'triangle') {
      const newNode: Node = {
        id: `triangle-${Date.now()}`,
        type: 'shape',
        position,
        data: { 
          label: 'Triangle',
          shape: 'triangle',
          width: 100,
          height: 100,
        },
      };
      setNodes((nds) => {
        // Insert new node above frames (after all frames)
        const frameCount = nds.filter(n => n.type === 'frame').length;
        const newNodes = [...nds];
        newNodes.splice(frameCount, 0, newNode);
        return newNodes as any;
      });
    } else if (selectedTool === 'animated') {
      const newNode: Node = {
        id: `animated-${Date.now()}`,
        type: 'animated',
        position,
        data: { 
          label: 'Animated Node',
          animation: 'pulse',
        },
      };
      setNodes((nds) => {
        // Insert new node above frames (after all frames)
        const frameCount = nds.filter(n => n.type === 'frame').length;
        const newNodes = [...nds];
        newNodes.splice(frameCount, 0, newNode);
        return newNodes as any;
      });
    } else if (selectedTool === 'frame') {
      const newNode: Node = {
        id: `frame-${Date.now()}`,
        type: 'frame',
        position,
        data: { 
          label: 'Frame',
          width: 800,
          height: 600,
          backgroundColor: '#ffffff',
          borderColor: '#d1d5db',
          borderWidth: 2,
          borderRadius: 8,
          showGrid: true,
          gridSize: 20,
          children: [],
        },
      };
      setNodes((nds) => {
        // Insert new frame at the base layer (beginning of array)
        const newNodes = [...nds];
        newNodes.unshift(newNode);
        return newNodes as any;
      });
    }
  }, [selectedTool, screenToFlowPosition, setNodes]);

  // Handle mouse down for drawing
  const onMouseDown = useCallback((event: React.MouseEvent) => {
    if (selectedTool === 'pen') {
      const position = screenToFlowPosition({
        x: event.clientX,
        y: event.clientY,
      });
      
      setDrawingState({
        isDrawing: true,
        startPoint: position,
        currentPath: `M ${position.x} ${position.y}`,
        currentColor: penColor,
        currentWidth: penWidth,
      });
    }
  }, [selectedTool, screenToFlowPosition, penColor, penWidth]);

  // Handle mouse move for drawing
  const onMouseMove = useCallback((event: React.MouseEvent) => {
    if (selectedTool === 'pen' && drawingState.isDrawing && drawingState.startPoint) {
      const position = screenToFlowPosition({
        x: event.clientX,
        y: event.clientY,
      });
      
      setDrawingState(prev => ({
        ...prev,
        currentPath: `${prev.currentPath} L ${position.x} ${position.y}`,
      }));
    }
  }, [selectedTool, drawingState.isDrawing, drawingState.startPoint, screenToFlowPosition]);

  // Handle mouse up for drawing
  const onMouseUp = useCallback(() => {
    if (selectedTool === 'pen' && drawingState.isDrawing) {
      // Create a drawing node
      const drawingNode: Node = {
        id: `drawing-${Date.now()}`,
        type: 'drawing',
        position: drawingState.startPoint || { x: 0, y: 0 },
        data: {
          path: drawingState.currentPath,
          color: drawingState.currentColor,
          width: drawingState.currentWidth,
          nodeWidth: 200,
          nodeHeight: 150,
        },
        style: {
          background: 'transparent',
          border: 'none',
          width: '200px',
          height: '150px',
        },
      };
      
      setNodes((nds) => {
        // Insert drawing node above frames (after all frames)
        const frameCount = nds.filter(n => n.type === 'frame').length;
        const newNodes = [...nds];
        newNodes.splice(frameCount, 0, drawingNode);
        return newNodes as any;
      });
      
      setDrawingState({
        isDrawing: false,
        startPoint: null,
        currentPath: '',
        currentColor: penColor,
        currentWidth: penWidth,
      });
    }
  }, [selectedTool, drawingState, penColor, penWidth, setNodes]);

  const handleToolChange = (tool: Tool) => {
    console.log('Tool changed to:', tool);
    setSelectedTool(tool);
    if (tool === 'export') {
      setShowExportPanel(true);
    } else {
      setShowExportPanel(false);
    }
  };

  const handleUpdateNode = useCallback((nodeId: string, updates: any) => {
    setNodes((nodes) =>
      nodes.map((node) =>
        node.id === nodeId
          ? {
              ...node,
              data: {
                ...node.data,
                ...updates,
              },
            }
          : node
      ) as any
    );
  }, [setNodes]);

  const handleUpdateEdge = useCallback((edgeId: string, updates: any) => {
    setEdges((edges) =>
      edges.map((edge) => {
        if (edge.id === edgeId) {
          const { type, ...dataUpdates } = updates;
          return {
            ...edge,
            type: type || (edge as any).type,
            data: {
              ...(edge as any).data,
              ...dataUpdates,
            },
          };
        }
        return edge;
      })
    );
  }, [setEdges]);

  // Layer management functions
  const handleNodeVisibilityToggle = useCallback((nodeId: string) => {
    setNodes((nodes) =>
      nodes.map((node) =>
        node.id === nodeId
          ? {
              ...node,
              data: {
                ...node.data,
                visible: (node.data as any)?.visible === false ? true : false,
              },
            }
          : node
      ) as any
    );
  }, [setNodes]);

  const handleNodeLockToggle = useCallback((nodeId: string) => {
    setNodes((nodes) =>
      nodes.map((node) =>
        node.id === nodeId
          ? {
              ...node,
              data: {
                ...node.data,
                locked: (node.data as any)?.locked === true ? false : true,
              },
            }
          : node
      ) as any
    );
  }, [setNodes]);

  const handleNodeDelete = useCallback((nodeId: string) => {
    setNodes((nodes) => nodes.filter((node) => node.id !== nodeId) as any);
    setEdges((edges) => edges.filter((edge) => edge.source !== nodeId && edge.target !== nodeId));
    if (selectedNode?.id === nodeId) {
      setSelectedNode(null);
    }
  }, [setNodes, setEdges, selectedNode]);

  const handleNodeMoveUp = useCallback((nodeId: string) => {
    setNodes((nodes) => {
      const nodeIndex = nodes.findIndex((node) => node.id === nodeId);
      if (nodeIndex < nodes.length - 1) {
        const newNodes = [...nodes];
        // Move up = move to higher z-index (later in array)
        [newNodes[nodeIndex], newNodes[nodeIndex + 1]] = [newNodes[nodeIndex + 1], newNodes[nodeIndex]];
        return newNodes as any;
      }
      return nodes;
    });
  }, [setNodes]);

  const handleNodeMoveDown = useCallback((nodeId: string) => {
    setNodes((nodes) => {
      const nodeIndex = nodes.findIndex((node) => node.id === nodeId);
      if (nodeIndex > 0) {
        const newNodes = [...nodes];
        // Move down = move to lower z-index (earlier in array)
        [newNodes[nodeIndex], newNodes[nodeIndex - 1]] = [newNodes[nodeIndex - 1], newNodes[nodeIndex]];
        return newNodes as any;
      }
      return nodes;
    });
  }, [setNodes]);

  const handleNodeBringToFront = useCallback((nodeId: string) => {
    setNodes((nodes) => {
      const nodeIndex = nodes.findIndex((node) => node.id === nodeId);
      if (nodeIndex !== -1 && nodeIndex < nodes.length - 1) {
        const newNodes = [...nodes];
        const [node] = newNodes.splice(nodeIndex, 1);
        
        // If it's a frame, don't bring it to front - frames should stay as base layer
        if (node.type === 'frame') {
          // Just move it to the end but don't bring it above other elements
          newNodes.push(node);
        } else {
          // For non-frame nodes, bring them to the front
          newNodes.push(node);
        }
        
        return newNodes as any;
      }
      return nodes;
    });
  }, [setNodes]);

  const handleNodeSendToBack = useCallback((nodeId: string) => {
    setNodes((nodes) => {
      const nodeIndex = nodes.findIndex((node) => node.id === nodeId);
      if (nodeIndex !== -1 && nodeIndex > 0) {
        const newNodes = [...nodes];
        const [node] = newNodes.splice(nodeIndex, 1);
        
        // If it's a frame, send it to the very back (base layer)
        if (node.type === 'frame') {
          newNodes.unshift(node);
        } else {
          // For non-frame nodes, send them to back but above frames
          const frameCount = newNodes.filter(n => n.type === 'frame').length;
          newNodes.splice(frameCount, 0, node);
        }
        
        return newNodes as any;
      }
      return nodes;
    });
  }, [setNodes]);

  const handleEdgeVisibilityToggle = useCallback((edgeId: string) => {
    setEdges((edges) =>
      edges.map((edge) =>
        edge.id === edgeId
          ? {
              ...edge,
              data: {
                ...(edge.data as any),
                visible: (edge.data as any)?.visible === false ? true : false,
              },
            }
          : edge
      )
    );
  }, [setEdges]);

  const handleEdgeDelete = useCallback((edgeId: string) => {
    setEdges((edges) => edges.filter((edge) => edge.id !== edgeId));
    if (selectedEdge?.id === edgeId) {
      setSelectedEdge(null);
    }
  }, [setEdges, selectedEdge]);

  // Edge reordering functions
  const handleEdgeMoveUp = useCallback((edgeId: string) => {
    setEdges((edges) => {
      const edgeIndex = edges.findIndex((edge) => edge.id === edgeId);
      if (edgeIndex < edges.length - 1) {
        const newEdges = [...edges];
        [newEdges[edgeIndex], newEdges[edgeIndex + 1]] = [newEdges[edgeIndex + 1], newEdges[edgeIndex]];
        return newEdges;
      }
      return edges;
    });
  }, [setEdges]);

  const handleEdgeMoveDown = useCallback((edgeId: string) => {
    setEdges((edges) => {
      const edgeIndex = edges.findIndex((edge) => edge.id === edgeId);
      if (edgeIndex > 0) {
        const newEdges = [...edges];
        [newEdges[edgeIndex], newEdges[edgeIndex - 1]] = [newEdges[edgeIndex - 1], newEdges[edgeIndex]];
        return newEdges;
      }
      return edges;
    });
  }, [setEdges]);

  const handleEdgeBringToFront = useCallback((edgeId: string) => {
    setEdges((edges) => {
      const edgeIndex = edges.findIndex((edge) => edge.id === edgeId);
      if (edgeIndex !== -1 && edgeIndex < edges.length - 1) {
        const newEdges = [...edges];
        const [edge] = newEdges.splice(edgeIndex, 1);
        newEdges.push(edge);
        return newEdges;
      }
      return edges;
    });
  }, [setEdges]);

  const handleEdgeSendToBack = useCallback((edgeId: string) => {
    setEdges((edges) => {
      const edgeIndex = edges.findIndex((edge) => edge.id === edgeId);
      if (edgeIndex !== -1 && edgeIndex > 0) {
        const newEdges = [...edges];
        const [edge] = newEdges.splice(edgeIndex, 1);
        newEdges.unshift(edge);
        return newEdges;
      }
      return edges;
    });
  }, [setEdges]);

  // Unified layer reordering function
  const handleLayerReorder = useCallback((activeId: string, overId: string) => {
    // Check if both are nodes
    const activeNode = nodes.find(n => n.id === activeId);
    const overNode = nodes.find(n => n.id === overId);
    
    if (activeNode && overNode) {
      // Reorder nodes while maintaining frame hierarchy
      setNodes((nodes) => {
        const activeIndex = nodes.findIndex(n => n.id === activeId);
        const overIndex = nodes.findIndex(n => n.id === overId);
        
        if (activeIndex !== -1 && overIndex !== -1) {
          const newNodes = [...nodes];
          const [movedNode] = newNodes.splice(activeIndex, 1);
          
          // If moving a frame, ensure it goes to the base layer
          if (movedNode.type === 'frame') {
            // Find the first non-frame position or insert at beginning
            const firstNonFrameIndex = newNodes.findIndex(n => n.type !== 'frame');
            if (firstNonFrameIndex === -1) {
              newNodes.unshift(movedNode);
            } else {
              newNodes.splice(firstNonFrameIndex, 0, movedNode);
            }
          } else {
            // For non-frame nodes, maintain their position relative to other non-frames
            newNodes.splice(overIndex, 0, movedNode);
          }
          
          return newNodes as any;
        }
        return nodes;
      });
    }
    
    // Check if both are edges
    const activeEdge = edges.find(e => e.id === activeId);
    const overEdge = edges.find(e => e.id === overId);
    
    if (activeEdge && overEdge) {
      // Reorder edges
      setEdges((edges) => {
        const activeIndex = edges.findIndex(e => e.id === activeId);
        const overIndex = edges.findIndex(e => e.id === overId);
        
        if (activeIndex !== -1 && overIndex !== -1) {
          const newEdges = [...edges];
          const [movedEdge] = newEdges.splice(activeIndex, 1);
          newEdges.splice(overIndex, 0, movedEdge);
          return newEdges;
        }
        return edges;
      });
    }
  }, [nodes, edges, setNodes, setEdges]);

  return (
    <div className="w-full h-screen flex flex-col bg-gray-50">
      <Toolbar 
        selectedTool={selectedTool} 
        onToolChange={handleToolChange}
        onExport={() => setShowExportPanel(true)}
        onToggleProperties={() => setShowPropertiesPanel(!showPropertiesPanel)}
        onToggleLayers={() => setShowLayersPanel(!showLayersPanel)}
        penColor={penColor}
        penWidth={penWidth}
        onPenColorChange={setPenColor}
        onPenWidthChange={setPenWidth}
      />
      
      <div className="flex-1 flex" ref={reactFlowWrapper}>
        <div className="flex-1 relative">
            <ReactFlow
              nodes={nodes.map(node => ({
                ...node,
                draggable: selectedTool === 'select' && (node.data as any)?.locked !== true,
                selectable: selectedTool === 'select' && (node.data as any)?.locked !== true,
                className: node.type === 'frame' ? 'frame-node' : 'regular-node',
              }))}
              edges={edges}
              onNodesChange={onNodesChange as any}
              onEdgesChange={onEdgesChange}
              onConnect={onConnect}
              onInit={setReactFlowInstance as any}
              onNodeClick={onNodeClick}
              onEdgeClick={onEdgeClick}
              onPaneClick={onPaneClick}
              onMouseDown={onMouseDown}
              onMouseMove={onMouseMove}
              onMouseUp={onMouseUp}
              nodeTypes={nodeTypes}
              edgeTypes={edgeTypes}
              fitView
              attributionPosition="bottom-left"
              panOnDrag={selectedTool === 'hand'}
              selectNodesOnDrag={selectedTool === 'lasso'}
              deleteKeyCode={null}
              multiSelectionKeyCode={null}
              elevateNodesOnSelect={false}
              elevateEdgesOnSelect={false}
            >
          <Controls />
          <Background variant={BackgroundVariant.Dots} gap={20} size={1} />
        </ReactFlow>
        </div>
        
            {/* Properties Panel */}
            <PropertiesPanel
              key={`${selectedNode?.id || 'none'}-${selectedEdge?.id || 'none'}`}
              selectedNode={selectedNode}
              selectedEdge={selectedEdge}
              onUpdateNode={handleUpdateNode}
              onUpdateEdge={handleUpdateEdge}
              isOpen={showPropertiesPanel}
              onClose={() => {
                setShowPropertiesPanel(false);
                setSelectedNode(null);
                setSelectedEdge(null);
              }}
            />

            {/* Layers Panel */}
            <LayersPanel
              nodes={nodes}
              edges={edges}
              selectedNode={selectedNode}
              selectedEdge={selectedEdge}
              onNodeSelect={setSelectedNode}
              onEdgeSelect={setSelectedEdge}
              onNodeVisibilityToggle={handleNodeVisibilityToggle}
              onNodeLockToggle={handleNodeLockToggle}
              onNodeDelete={handleNodeDelete}
              onNodeMoveUp={handleNodeMoveUp}
              onNodeMoveDown={handleNodeMoveDown}
              onNodeBringToFront={handleNodeBringToFront}
              onNodeSendToBack={handleNodeSendToBack}
              onEdgeVisibilityToggle={handleEdgeVisibilityToggle}
              onEdgeDelete={handleEdgeDelete}
              onEdgeMoveUp={handleEdgeMoveUp}
              onEdgeMoveDown={handleEdgeMoveDown}
              onEdgeBringToFront={handleEdgeBringToFront}
              onEdgeSendToBack={handleEdgeSendToBack}
              onLayerReorder={handleLayerReorder}
              isOpen={showLayersPanel}
              onClose={() => setShowLayersPanel(false)}
            />
      </div>
      
          {showExportPanel && (
            <ExportPanel
              onClose={() => setShowExportPanel(false)}
              reactFlowInstance={reactFlowInstance}
              nodes={nodes}
              edges={edges}
              selectedNode={selectedNode}
            />
          )}
    </div>
  );
};

export const Whiteboard: React.FC<WhiteboardProps> = () => {
  return (
    <ReactFlowProvider>
      <WhiteboardInner />
    </ReactFlowProvider>
  );
};

export default Whiteboard;