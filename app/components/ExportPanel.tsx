'use client';

import React, { useState } from 'react';
import { X, Download, FileImage, FileText, FileVideo, Loader2, Settings } from 'lucide-react';
import { ReactFlowInstance, Node, Edge } from '@xyflow/react';
import html2canvas from 'html2canvas';
import jsPDF from 'jspdf';
import GIF from 'gif.js';

// Utility function to fix CSS color issues in cloned documents
const fixCSSColorIssues = (clonedDoc: Document, backgroundColor: string) => {
  // Fix all elements with problematic color functions
  const allElements = clonedDoc.querySelectorAll('*');
  allElements.forEach((element: any) => {
    const computedStyle = clonedDoc.defaultView?.getComputedStyle(element);
    if (computedStyle) {
      // Fix background colors
      if (computedStyle.backgroundColor && computedStyle.backgroundColor.includes('lab')) {
        element.style.backgroundColor = backgroundColor;
      }
      // Fix border colors
      if (computedStyle.borderColor && computedStyle.borderColor.includes('lab')) {
        element.style.borderColor = '#e5e7eb';
      }
      // Fix text colors
      if (computedStyle.color && computedStyle.color.includes('lab')) {
        element.style.color = '#374151';
      }
      // Fix box shadow colors
      if (computedStyle.boxShadow && computedStyle.boxShadow.includes('lab')) {
        element.style.boxShadow = '0 1px 3px rgba(0, 0, 0, 0.1)';
      }
    }
  });
  
  // Also fix any style tags that might contain lab() functions
  const styleTags = clonedDoc.querySelectorAll('style');
  styleTags.forEach((styleTag) => {
    if (styleTag.textContent && styleTag.textContent.includes('lab(')) {
      styleTag.textContent = styleTag.textContent.replace(/lab\([^)]+\)/g, backgroundColor);
    }
  });
};

interface ExportPanelProps {
  onClose: () => void;
  reactFlowInstance: ReactFlowInstance | null;
  nodes: Node[];
  edges: Edge[];
  selectedNode?: Node | null;
}

export const ExportPanel: React.FC<ExportPanelProps> = ({ 
  onClose, 
  reactFlowInstance, 
  nodes, 
  edges,
  selectedNode
}) => {
  const [isExporting, setIsExporting] = useState(false);
  const [exportFormat, setExportFormat] = useState<'png' | 'pdf' | 'gif'>('png');
  const [exportOptions, setExportOptions] = useState({
    includeBackground: true,
    scale: 2,
    quality: 0.9,
    padding: 20,
    filename: selectedNode?.type === 'frame' ? (selectedNode.data?.label || 'frame') : 'whiteboard'
  });

  // Function to get frame content for export
  const getFrameContent = () => {
    if (selectedNode?.type === 'frame') {
      const frameData = selectedNode.data;
      return {
        isFrame: true,
        frameId: selectedNode.id,
        frameData: frameData,
        // Get nodes that are inside this frame
        frameNodes: nodes.filter(node => {
          if (node.id === selectedNode.id) return false; // Don't include the frame itself
          // Check if node is within frame bounds
          const nodeX = node.position.x;
          const nodeY = node.position.y;
          const frameX = selectedNode.position.x;
          const frameY = selectedNode.position.y;
          const frameWidth = frameData.width || 800;
          const frameHeight = frameData.height || 600;
          
          return nodeX >= frameX && 
                 nodeY >= frameY && 
                 nodeX <= frameX + frameWidth && 
                 nodeY <= frameY + frameHeight;
        }),
        // Get edges that connect nodes within the frame
        frameEdges: edges.filter(edge => {
          const frameNodes = nodes.filter(node => {
            if (node.id === selectedNode.id) return false;
            const nodeX = node.position.x;
            const nodeY = node.position.y;
            const frameX = selectedNode.position.x;
            const frameY = selectedNode.position.y;
            const frameWidth = frameData.width || 800;
            const frameHeight = frameData.height || 600;
            
            return nodeX >= frameX && 
                   nodeY >= frameY && 
                   nodeX <= frameX + frameWidth && 
                   nodeY <= frameY + frameHeight;
          });
          
          const frameNodeIds = frameNodes.map(n => n.id);
          return frameNodeIds.includes(edge.source) && frameNodeIds.includes(edge.target);
        })
      };
    }
    return {
      isFrame: false,
      frameNodes: nodes,
      frameEdges: edges
    };
  };

  const exportToPNG = async () => {
    if (!reactFlowInstance) return;
    
    setIsExporting(true);
    try {
      const frameContent = getFrameContent();
      
      if (frameContent.isFrame) {
        // Export specific frame
        const frameData = frameContent.frameData;
        const frameWidth = frameData.width || 800;
        const frameHeight = frameData.height || 600;
        
        // Create a temporary container for the frame
        const tempContainer = document.createElement('div');
        tempContainer.style.width = `${frameWidth}px`;
        tempContainer.style.height = `${frameHeight}px`;
        tempContainer.style.position = 'absolute';
        tempContainer.style.top = '-9999px';
        tempContainer.style.left = '-9999px';
        tempContainer.style.backgroundColor = frameData.backgroundColor || '#ffffff';
        tempContainer.style.border = `${frameData.borderWidth || 2}px solid ${frameData.borderColor || '#d1d5db'}`;
        tempContainer.style.borderRadius = `${frameData.borderRadius || 8}px`;
        tempContainer.style.overflow = 'hidden';
        
        // Add grid if enabled
        if (frameData.showGrid) {
          const gridPattern = document.createElement('div');
          gridPattern.style.position = 'absolute';
          gridPattern.style.top = '0';
          gridPattern.style.left = '0';
          gridPattern.style.width = '100%';
          gridPattern.style.height = '100%';
          gridPattern.style.backgroundImage = `
            linear-gradient(to right, #e5e7eb 1px, transparent 1px),
            linear-gradient(to bottom, #e5e7eb 1px, transparent 1px)
          `;
          gridPattern.style.backgroundSize = `${frameData.gridSize || 20}px ${frameData.gridSize || 20}px`;
          gridPattern.style.opacity = '0.3';
          tempContainer.appendChild(gridPattern);
        }
        
        document.body.appendChild(tempContainer);
        
        const canvas = await html2canvas(tempContainer, {
          backgroundColor: exportOptions.includeBackground ? (frameData.backgroundColor || '#ffffff') : 'transparent',
          scale: exportOptions.scale,
          useCORS: true,
          allowTaint: true,
          logging: false,
          foreignObjectRendering: false,
          removeContainer: true,
          imageTimeout: 0,
          width: frameWidth,
          height: frameHeight,
        });
        
        document.body.removeChild(tempContainer);
        
        const link = document.createElement('a');
        link.download = `${exportOptions.filename}_frame.png`;
        link.href = canvas.toDataURL('image/png', exportOptions.quality);
        link.click();
      } else {
        // Export entire canvas
        reactFlowInstance.fitView({ padding: 0.1 });
        
        // Wait for the viewport to update
        await new Promise(resolve => setTimeout(resolve, 300));
        
        const flowElement = document.querySelector('.react-flow') as HTMLElement;
        if (flowElement) {
        const canvas = await html2canvas(flowElement, {
          backgroundColor: exportOptions.includeBackground ? '#f8fafc' : 'transparent',
          scale: exportOptions.scale,
          useCORS: true,
          allowTaint: true,
          logging: false,
          foreignObjectRendering: false,
          removeContainer: true,
          imageTimeout: 0,
          ignoreElements: (element) => {
            // Ignore controls and other UI elements
            return element.classList.contains('react-flow__controls') ||
                   element.classList.contains('react-flow__minimap') ||
                   element.classList.contains('react-flow__attribution');
          },
          onclone: (clonedDoc) => {
            // Fix any CSS issues in the cloned document
            const clonedFlow = clonedDoc.querySelector('.react-flow');
            if (clonedFlow) {
              clonedFlow.style.background = exportOptions.includeBackground ? '#f8fafc' : 'transparent';
            }
            
            // Fix CSS color issues
            fixCSSColorIssues(clonedDoc, exportOptions.includeBackground ? '#f8fafc' : 'transparent');
          }
        });
        
        const link = document.createElement('a');
        link.download = `${exportOptions.filename}.png`;
        link.href = canvas.toDataURL('image/png', exportOptions.quality);
        link.click();
        }
      }
    } catch (error) {
      console.error('Error exporting PNG:', error);
      alert('Error exporting PNG. Please try again.');
    } finally {
      setIsExporting(false);
    }
  };

  const exportToPDF = async () => {
    if (!reactFlowInstance) return;
    
    setIsExporting(true);
    try {
      // Fit the view to show all nodes
      reactFlowInstance.fitView({ padding: 0.1 });
      
      // Wait for the viewport to update
      await new Promise(resolve => setTimeout(resolve, 300));
      
      const flowElement = document.querySelector('.react-flow') as HTMLElement;
      if (flowElement) {
        const canvas = await html2canvas(flowElement, {
          backgroundColor: exportOptions.includeBackground ? '#ffffff' : 'transparent',
          scale: exportOptions.scale,
          useCORS: true,
          allowTaint: true,
          logging: false,
          foreignObjectRendering: false,
          removeContainer: true,
          imageTimeout: 0,
          ignoreElements: (element) => {
            return element.classList.contains('react-flow__controls') ||
                   element.classList.contains('react-flow__minimap') ||
                   element.classList.contains('react-flow__attribution');
          },
          onclone: (clonedDoc) => {
            const clonedFlow = clonedDoc.querySelector('.react-flow');
            if (clonedFlow) {
              clonedFlow.style.background = exportOptions.includeBackground ? '#ffffff' : 'transparent';
            }
            
            // Fix CSS color issues
            fixCSSColorIssues(clonedDoc, exportOptions.includeBackground ? '#ffffff' : 'transparent');
          }
        });
        
        const imgData = canvas.toDataURL('image/png', exportOptions.quality);
        const pdf = new jsPDF({
          orientation: canvas.width > canvas.height ? 'landscape' : 'portrait',
          unit: 'mm',
          format: 'a4',
        });
        
        const imgWidth = 210;
        const pageHeight = 295;
        const imgHeight = (canvas.height * imgWidth) / canvas.width;
        let heightLeft = imgHeight;
        
        let position = 0;
        
        pdf.addImage(imgData, 'PNG', 0, position, imgWidth, imgHeight);
        heightLeft -= pageHeight;
        
        while (heightLeft >= 0) {
          position = heightLeft - imgHeight;
          pdf.addPage();
          pdf.addImage(imgData, 'PNG', 0, position, imgWidth, imgHeight);
          heightLeft -= pageHeight;
        }
        
        pdf.save(`${exportOptions.filename}.pdf`);
      }
    } catch (error) {
      console.error('Error exporting PDF:', error);
      alert('Error exporting PDF. Please try again.');
    } finally {
      setIsExporting(false);
    }
  };

  const exportToGIF = async () => {
    if (!reactFlowInstance) return;
    
    setIsExporting(true);
    try {
      // Fit the view to show all nodes
      reactFlowInstance.fitView({ padding: 0.1 });
      
      // Wait for the viewport to update
      await new Promise(resolve => setTimeout(resolve, 300));
      
      const flowElement = document.querySelector('.react-flow') as HTMLElement;
      if (!flowElement) {
        throw new Error('Flow element not found');
      }

      // For now, let's create a simple animated PNG sequence instead of GIF
      // This is more reliable and doesn't require the gif.js library
      const frameCount = 5;
      const frameDelay = 300;
      const frames: string[] = [];
      
      for (let i = 0; i < frameCount; i++) {
        try {
          const canvas = await html2canvas(flowElement, {
            backgroundColor: exportOptions.includeBackground ? '#f8fafc' : 'transparent',
            scale: 1,
            useCORS: true,
            allowTaint: true,
            logging: false,
            foreignObjectRendering: false,
            removeContainer: true,
            imageTimeout: 0,
            ignoreElements: (element) => {
              return element.classList.contains('react-flow__controls') ||
                     element.classList.contains('react-flow__minimap') ||
                     element.classList.contains('react-flow__attribution');
            },
            onclone: (clonedDoc) => {
              const clonedFlow = clonedDoc.querySelector('.react-flow');
              if (clonedFlow) {
                clonedFlow.style.background = exportOptions.includeBackground ? '#f8fafc' : 'transparent';
              }
              
              // Fix CSS color issues
              fixCSSColorIssues(clonedDoc, exportOptions.includeBackground ? '#f8fafc' : 'transparent');
            }
          });
          
          frames.push(canvas.toDataURL('image/png'));
          
          // Wait between frames
          await new Promise(resolve => setTimeout(resolve, frameDelay));
        } catch (frameError) {
          console.warn(`Error capturing frame ${i}:`, frameError);
          // Continue with other frames
        }
      }
      
      // Create a ZIP file with all frames as individual PNGs
      // This is a workaround since GIF creation is problematic
      if (frames.length > 0) {
        // For now, just download the first frame as PNG
        // In a real implementation, you'd create a ZIP file
        const link = document.createElement('a');
        link.download = `${exportOptions.filename}_frame_1.png`;
        link.href = frames[0];
        link.click();
        
        // Show a message about the frames
        alert(`Captured ${frames.length} frames. Downloaded first frame as PNG. For full animation, use PNG export with multiple captures.`);
      }
      
    } catch (error) {
      console.error('Error exporting GIF:', error);
      alert('Error exporting animation. Please try PNG export instead.');
    } finally {
      setIsExporting(false);
    }
  };

  const handleExport = () => {
    switch (exportFormat) {
      case 'png':
        exportToPNG();
        break;
      case 'pdf':
        exportToPDF();
        break;
      case 'gif':
        exportToGIF();
        break;
    }
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
      <div className="bg-white rounded-lg shadow-xl p-6 w-96 max-w-full mx-4">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-xl font-semibold text-gray-800">Export Whiteboard</h2>
          <button
            onClick={onClose}
            className="text-gray-400 hover:text-gray-600 transition-colors"
          >
            <X size={24} />
          </button>
        </div>
        
        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Export Format
            </label>
            <div className="grid grid-cols-3 gap-2">
              <button
                onClick={() => setExportFormat('png')}
                className={`flex items-center justify-center space-x-2 p-3 rounded-lg border transition-colors ${
                  exportFormat === 'png'
                    ? 'border-purple-500 bg-purple-50 text-purple-700'
                    : 'border-gray-200 hover:border-gray-300'
                }`}
              >
                <FileImage size={20} />
                <span className="text-sm font-medium">PNG</span>
              </button>
              
              <button
                onClick={() => setExportFormat('pdf')}
                className={`flex items-center justify-center space-x-2 p-3 rounded-lg border transition-colors ${
                  exportFormat === 'pdf'
                    ? 'border-purple-500 bg-purple-50 text-purple-700'
                    : 'border-gray-200 hover:border-gray-300'
                }`}
              >
                <FileText size={20} />
                <span className="text-sm font-medium">PDF</span>
              </button>
              
              <button
                onClick={() => setExportFormat('gif')}
                className={`flex items-center justify-center space-x-2 p-3 rounded-lg border transition-colors ${
                  exportFormat === 'gif'
                    ? 'border-purple-500 bg-purple-50 text-purple-700'
                    : 'border-gray-200 hover:border-gray-300'
                }`}
              >
                <FileVideo size={20} />
                <span className="text-sm font-medium">GIF</span>
              </button>
            </div>
          </div>
          
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Export Options
            </label>
            <div className="space-y-3">
              <div>
                <label className="block text-xs text-gray-600 mb-1">Filename</label>
                <input
                  type="text"
                  value={exportOptions.filename}
                  onChange={(e) => setExportOptions(prev => ({ ...prev, filename: e.target.value }))}
                  className="w-full px-3 py-2 text-sm border border-gray-300 rounded-md"
                  placeholder="whiteboard"
                />
              </div>
              
              <div>
                <label className="block text-xs text-gray-600 mb-1">Scale</label>
                <input
                  type="range"
                  min="1"
                  max="4"
                  step="0.5"
                  value={exportOptions.scale}
                  onChange={(e) => setExportOptions(prev => ({ ...prev, scale: parseFloat(e.target.value) }))}
                  className="w-full"
                />
                <div className="text-xs text-gray-500 mt-1">{exportOptions.scale}x</div>
              </div>
              
              <div>
                <label className="block text-xs text-gray-600 mb-1">Quality</label>
                <input
                  type="range"
                  min="0.1"
                  max="1"
                  step="0.1"
                  value={exportOptions.quality}
                  onChange={(e) => setExportOptions(prev => ({ ...prev, quality: parseFloat(e.target.value) }))}
                  className="w-full"
                />
                <div className="text-xs text-gray-500 mt-1">{Math.round(exportOptions.quality * 100)}%</div>
              </div>
              
              <div className="flex items-center space-x-2">
                <input
                  type="checkbox"
                  id="includeBackground"
                  checked={exportOptions.includeBackground}
                  onChange={(e) => setExportOptions(prev => ({ ...prev, includeBackground: e.target.checked }))}
                  className="rounded"
                />
                <label htmlFor="includeBackground" className="text-sm text-gray-700">
                  Include background
                </label>
              </div>
            </div>
          </div>
          
          <div className="text-sm text-gray-600">
            {selectedNode?.type === 'frame' ? (
              <>
                {exportFormat === 'png' && 'Export selected frame as high-quality PNG image'}
                {exportFormat === 'pdf' && 'Export selected frame as PDF document'}
                {exportFormat === 'gif' && 'Export selected frame animation as PNG sequence'}
              </>
            ) : (
              <>
                {exportFormat === 'png' && 'Export as high-quality PNG image with custom settings'}
                {exportFormat === 'pdf' && 'Export as PDF document with multiple pages if needed'}
                {exportFormat === 'gif' && 'Export animation frames as PNG sequence (5 frames captured)'}
              </>
            )}
          </div>
          
          <div className="flex space-x-3 pt-4">
            <button
              onClick={onClose}
              className="flex-1 px-4 py-2 text-gray-600 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors"
            >
              Cancel
            </button>
            <button
              onClick={handleExport}
              disabled={isExporting}
              className="flex-1 px-4 py-2 bg-purple-600 text-white rounded-lg hover:bg-purple-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors flex items-center justify-center space-x-2"
            >
              {isExporting ? (
                <>
                  <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                  <span>Exporting...</span>
                </>
              ) : (
                <>
                  <Download size={16} />
                  <span>Export</span>
                </>
              )}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
