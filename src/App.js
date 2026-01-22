import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Header from './components/TopBar/Header';
import ProjectSidebar from './components/Sidebar/ProjectSidebar';
import AISidebar from './components/Sidebar/AISidebar';
import Canvas from './components/Workspace/Canvas';
import CodeEditor from './components/Workspace/CodeEditor';
import Whiteboard from './components/Workspace/Whiteboard';
import TaskBoard from './components/Workspace/TaskBoard';
import UserCursors from './components/Collaboration/UserCursors';
import Chat from './components/Collaboration/Chat';
import AIAssistant from './components/AI/AIAssistant';
import './App.css';

export default function App() {
  const [activeWorkspace, setActiveWorkspace] = useState('canvas');
  const [leftSidebarOpen, setLeftSidebarOpen] = useState(true);
  const [rightSidebarOpen, setRightSidebarOpen] = useState(true);
  const [chatOpen, setChatOpen] = useState(false);
  const [users, setUsers] = useState([
    { 
      id: 1, 
      name: 'Aman', 
      color: '#3b82f6', 
      cursor: { x: 0, y: 0 }, 
      avatar: '👤',
      status: 'active'
    },
    { 
      id: 2, 
      name: 'Sarah (Designer)', 
      color: '#ec4899', 
      cursor: { x: 100, y: 100 }, 
      avatar: '👩‍🎨',
      status: 'active'
    },
    { 
      id: 3, 
      name: 'AI Co-Worker', 
      color: '#8b5cf6', 
      cursor: { x: 0, y: 0 }, 
      avatar: '🤖',
      isAI: true,
      status: 'active'
    }
  ]);

  const [canvasElements, setCanvasElements] = useState([]);
  const [code, setCode] = useState('// Start coding...\nfunction hello() {\n  console.log("Hello CollabForge!");\n}');
  const [tasks, setTasks] = useState([
    { id: 1, title: 'Design landing page', status: 'todo', assignee: 'Sarah' },
    { id: 2, title: 'Build API endpoints', status: 'in-progress', assignee: 'Aman' },
    { id: 3, title: 'Write documentation', status: 'done', assignee: 'AI Co-Worker' }
  ]);

  // Track mouse movement for cursor sharing
  useEffect(() => {
    const handleMouseMove = (e) => {
      setUsers(prev => prev.map(user => 
        user.id === 1 ? { ...user, cursor: { x: e.clientX, y: e.clientY } } : user
      ));
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  // Simulate other users' cursors moving
  useEffect(() => {
    const interval = setInterval(() => {
      setUsers(prev => prev.map(user => {
        if (user.id !== 1 && !user.isAI) {
          return {
            ...user,
            cursor: {
              x: user.cursor.x + (Math.random() - 0.5) * 20,
              y: user.cursor.y + (Math.random() - 0.5) * 20
            }
          };
        }
        return user;
      }));
    }, 100);

    return () => clearInterval(interval);
  }, []);

  const renderWorkspace = () => {
    switch(activeWorkspace) {
      case 'canvas':
        return <Canvas elements={canvasElements} setElements={setCanvasElements} users={users} />;
      case 'code':
        return <CodeEditor code={code} setCode={setCode} users={users} />;
      case 'whiteboard':
        return <Whiteboard users={users} />;
      case 'tasks':
        return <TaskBoard tasks={tasks} setTasks={setTasks} users={users} />;
      default:
        return <Canvas elements={canvasElements} setElements={setCanvasElements} users={users} />;
    }
  };

  return (
    <div className="collabforge-app">
      <Header 
        activeWorkspace={activeWorkspace}
        setActiveWorkspace={setActiveWorkspace}
        users={users}
        toggleChat={() => setChatOpen(!chatOpen)}
      />

      <div className="main-container">
        {/* Left Sidebar */}
        <AnimatePresence>
          {leftSidebarOpen && (
            <ProjectSidebar 
              isOpen={leftSidebarOpen}
              onClose={() => setLeftSidebarOpen(false)}
            />
          )}
        </AnimatePresence>

        {/* Main Workspace */}
        <div className="workspace-container">
          {renderWorkspace()}
          
          {/* Real-time Cursors Overlay */}
          <UserCursors users={users.filter(u => u.id !== 1)} />
        </div>

        {/* Right AI Sidebar */}
        <AnimatePresence>
          {rightSidebarOpen && (
            <AISidebar 
              isOpen={rightSidebarOpen}
              onClose={() => setRightSidebarOpen(false)}
              workspace={activeWorkspace}
            />
          )}
        </AnimatePresence>
      </div>

      {/* Chat Overlay */}
      <AnimatePresence>
        {chatOpen && (
          <Chat 
            users={users}
            onClose={() => setChatOpen(false)}
          />
        )}
      </AnimatePresence>

      {/* AI Assistant Floating Button */}
      <AIAssistant workspace={activeWorkspace} />

      {/* Sidebar Toggle Buttons */}
      {!leftSidebarOpen && (
        <button 
          className="sidebar-toggle left"
          onClick={() => setLeftSidebarOpen(true)}
        >
          →
        </button>
      )}
      {!rightSidebarOpen && (
        <button 
          className="sidebar-toggle right"
          onClick={() => setRightSidebarOpen(true)}
        >
          ←
        </button>
      )}
    </div>
  );
}