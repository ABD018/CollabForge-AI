import React, { useState } from 'react';
import { motion } from 'framer-motion';

export default function Header({ activeWorkspace, setActiveWorkspace, users, toggleChat }) {
  const [projectName, setProjectName] = useState('Untitled Project');
  const [isEditing, setIsEditing] = useState(false);

  const workspaces = [
    { id: 'canvas', icon: '🎨', name: 'Canvas' },
    { id: 'code', icon: '💻', name: 'Code' },
    { id: 'whiteboard', icon: '📝', name: 'Whiteboard' },
    { id: 'tasks', icon: '✅', name: 'Tasks' }
  ];

  return (
    <header className="collabforge-header">
      <div className="header-left">
        <div className="logo">
          <span className="logo-icon">⚡</span>
          <span className="logo-text">CollabForge</span>
        </div>

        {isEditing ? (
          <input
            type="text"
            value={projectName}
            onChange={(e) => setProjectName(e.target.value)}
            onBlur={() => setIsEditing(false)}
            onKeyPress={(e) => e.key === 'Enter' && setIsEditing(false)}
            className="project-name-input"
            autoFocus
          />
        ) : (
          <h2 
            className="project-name"
            onClick={() => setIsEditing(true)}
          >
            {projectName}
          </h2>
        )}
      </div>

      <div className="header-center">
        <div className="workspace-tabs">
          {workspaces.map(workspace => (
            <motion.button
              key={workspace.id}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => setActiveWorkspace(workspace.id)}
              className={`workspace-tab ${activeWorkspace === workspace.id ? 'active' : ''}`}
            >
              <span className="tab-icon">{workspace.icon}</span>
              <span className="tab-name">{workspace.name}</span>
              {activeWorkspace === workspace.id && (
                <motion.div 
                  layoutId="activeWorkspace"
                  className="active-indicator"
                />
              )}
            </motion.button>
          ))}
        </div>
      </div>

      <div className="header-right">
        <div className="active-users">
          {users.map((user, index) => (
            <motion.div
              key={user.id}
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ delay: index * 0.1 }}
              className="user-avatar"
              style={{ 
                background: user.color,
                marginLeft: index > 0 ? '-8px' : '0'
              }}
              title={user.name}
            >
              <span>{user.avatar}</span>
              {user.status === 'active' && <span className="status-indicator"></span>}
            </motion.div>
          ))}
        </div>

        <motion.button
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
          className="chat-btn"
          onClick={toggleChat}
        >
          💬
          <span className="notification-badge">3</span>
        </motion.button>

        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          className="share-btn"
        >
          <span>🔗 Share</span>
        </motion.button>
      </div>
    </header>
  );
}