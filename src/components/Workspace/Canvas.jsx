import React, { useState, useRef, useEffect } from 'react';
import { motion } from 'framer-motion';

export default function Canvas({ elements, setElements, users }) {
  const [selectedTool, setSelectedTool] = useState('select');
  const [isDrawing, setIsDrawing] = useState(false);
  const [currentShape, setCurrentShape] = useState(null);
  const [selectedElement, setSelectedElement] = useState(null);
  const canvasRef = useRef(null);

  const tools = [
    { id: 'select', icon: '↖️', name: 'Select' },
    { id: 'rectangle', icon: '⬜', name: 'Rectangle' },
    { id: 'circle', icon: '⭕', name: 'Circle' },
    { id: 'text', icon: '📝', name: 'Text' },
    { id: 'line', icon: '📏', name: 'Line' },
    { id: 'pen', icon: '✏️', name: 'Pen' },
    { id: 'eraser', icon: '🧹', name: 'Eraser' }
  ];

  const colors = ['#3b82f6', '#ef4444', '#10b981', '#f59e0b', '#8b5cf6', '#ec4899', '#000000', '#ffffff'];

  const [currentColor, setCurrentColor] = useState('#3b82f6');
  const [strokeWidth, setStrokeWidth] = useState(2);

  const handleMouseDown = (e) => {
    if (selectedTool === 'select') return;
    
    const rect = canvasRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    setIsDrawing(true);
    
    const newElement = {
      id: Date.now(),
      type: selectedTool,
      x,
      y,
      width: 0,
      height: 0,
      color: currentColor,
      strokeWidth,
      createdBy: users[0].name
    };

    setCurrentShape(newElement);
  };

  const handleMouseMove = (e) => {
    if (!isDrawing || !currentShape) return;

    const rect = canvasRef.current.getBoundingClientRect();
    const currentX = e.clientX - rect.left;
    const currentY = e.clientY - rect.top;

    setCurrentShape(prev => ({
      ...prev,
      width: currentX - prev.x,
      height: currentY - prev.y
    }));
  };

  const handleMouseUp = () => {
    if (currentShape) {
      setElements(prev => [...prev, currentShape]);
      setCurrentShape(null);
    }
    setIsDrawing(false);
  };

  const renderElement = (element) => {
    const style = {
      position: 'absolute',
      left: element.x,
      top: element.y,
      width: Math.abs(element.width),
      height: Math.abs(element.height),
      border: `${element.strokeWidth}px solid ${element.color}`,
      pointerEvents: selectedTool === 'select' ? 'auto' : 'none'
    };

    switch(element.type) {
      case 'rectangle':
        return (
          <div
            key={element.id}
            style={{
              ...style,
              backgroundColor: element.color + '20'
            }}
            onClick={() => setSelectedElement(element)}
            className={`canvas-element ${selectedElement?.id === element.id ? 'selected' : ''}`}
          />
        );
      case 'circle':
        return (
          <div
            key={element.id}
            style={{
              ...style,
              borderRadius: '50%',
              backgroundColor: element.color + '20'
            }}
            onClick={() => setSelectedElement(element)}
            className={`canvas-element ${selectedElement?.id === element.id ? 'selected' : ''}`}
          />
        );
      case 'text':
        return (
          <div
            key={element.id}
            style={{
              position: 'absolute',
              left: element.x,
              top: element.y,
              color: element.color,
              fontSize: '16px',
              fontWeight: '500'
            }}
            onClick={() => setSelectedElement(element)}
            className={`canvas-element ${selectedElement?.id === element.id ? 'selected' : ''}`}
          >
            {element.text || 'Double click to edit'}
          </div>
        );
      default:
        return null;
    }
  };

  return (
    <div className="canvas-workspace">
      {/* Toolbar */}
      <div className="canvas-toolbar">
        <div className="tool-section">
          <label>Tools:</label>
          <div className="tools-grid">
            {tools.map(tool => (
              <motion.button
                key={tool.id}
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
                onClick={() => setSelectedTool(tool.id)}
                className={`tool-btn ${selectedTool === tool.id ? 'active' : ''}`}
                title={tool.name}
              >
                {tool.icon}
              </motion.button>
            ))}
          </div>
        </div>

        <div className="tool-section">
          <label>Colors:</label>
          <div className="colors-grid">
            {colors.map(color => (
              <motion.button
                key={color}
                whileHover={{ scale: 1.2 }}
                whileTap={{ scale: 0.9 }}
                onClick={() => setCurrentColor(color)}
                className={`color-btn ${currentColor === color ? 'active' : ''}`}
                style={{ background: color }}
              />
            ))}
          </div>
        </div>

        <div className="tool-section">
          <label>Stroke:</label>
          <input
            type="range"
            min="1"
            max="10"
            value={strokeWidth}
            onChange={(e) => setStrokeWidth(Number(e.target.value))}
            className="stroke-slider"
          />
          <span className="stroke-value">{strokeWidth}px</span>
        </div>

        {selectedElement && (
          <motion.button
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="delete-btn"
            onClick={() => {
              setElements(prev => prev.filter(el => el.id !== selectedElement.id));
              setSelectedElement(null);
            }}
          >
            🗑️ Delete
          </motion.button>
        )}
      </div>

      {/* Canvas Area */}
      <div
        ref={canvasRef}
        className="canvas-area"
        onMouseDown={handleMouseDown}
        onMouseMove={handleMouseMove}
        onMouseUp={handleMouseUp}
        onMouseLeave={handleMouseUp}
      >
        <div className="canvas-grid"></div>
        
        {/* Render all elements */}
        {elements.map(element => renderElement(element))}
        
        {/* Render current drawing shape */}
        {currentShape && renderElement(currentShape)}

        {/* AI Suggestion Overlay */}
        {elements.length > 2 && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            className="ai-suggestion-banner"
          >
            <span>🤖 AI Suggestion:</span>
            <span>These shapes could form a login form. Want me to add labels?</span>
            <button className="accept-btn">✓ Accept</button>
            <button className="dismiss-btn">✕</button>
          </motion.div>
        )}
      </div>

      {/* Element Counter */}
      <div className="canvas-stats">
        <span>📦 {elements.length} elements</span>
        <span>👥 {users.filter(u => u.status === 'active').length} active</span>
      </div>
    </div>
  );
}