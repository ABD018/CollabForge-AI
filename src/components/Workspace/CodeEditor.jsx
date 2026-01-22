import React, { useState } from 'react';
import { motion } from 'framer-motion';

export default function CodeEditor({ code, setCode, users }) {
  const [language, setLanguage] = useState('javascript');
  const [fontSize, setFontSize] = useState(14);
  const [showAIHelp, setShowAIHelp] = useState(false);
  const [aiSuggestion, setAiSuggestion] = useState('');

  const languages = [
    { id: 'javascript', name: 'JavaScript', icon: '🟨' },
    { id: 'python', name: 'Python', icon: '🐍' },
    { id: 'html', name: 'HTML', icon: '🌐' },
    { id: 'css', name: 'CSS', icon: '🎨' },
    { id: 'react', name: 'React', icon: '⚛️' }
  ];

  const handleCodeChange = (e) => {
    const newCode = e.target.value;
    setCode(newCode);

    // Simulate AI helping
    if (newCode.includes('function') && !aiSuggestion) {
      setTimeout(() => {
        setAiSuggestion('💡 Add JSDoc comments for better documentation');
        setShowAIHelp(true);
      }, 1000);
    }
  };

  const formatCode = () => {
    // Simple code formatting
    const formatted = code
      .split('\n')
      .map(line => line.trim())
      .join('\n  ');
    setCode(formatted);
  };

  const aiAutoComplete = () => {
    // Simulate AI completing code
    const suggestion = '\n\n// AI Generated:\nexport default hello;';
    setCode(code + suggestion);
    setShowAIHelp(false);
  };

  return (
    <div className="code-editor-workspace">
      {/* Editor Toolbar */}
      <div className="code-toolbar">
        <div className="toolbar-left">
          <select 
            value={language}
            onChange={(e) => setLanguage(e.target.value)}
            className="language-select"
          >
            {languages.map(lang => (
              <option key={lang.id} value={lang.id}>
                {lang.icon} {lang.name}
              </option>
            ))}
          </select>

          <div className="font-size-control">
            <button onClick={() => setFontSize(Math.max(10, fontSize - 1))}>A-</button>
            <span>{fontSize}px</span>
            <button onClick={() => setFontSize(Math.min(24, fontSize + 1))}>A+</button>
          </div>
        </div>

        <div className="toolbar-right">
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="action-btn"
            onClick={formatCode}
          >
            ✨ Format
          </motion.button>

          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="action-btn primary"
            onClick={() => setShowAIHelp(!showAIHelp)}
          >
            🤖 AI Help
          </motion.button>

          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="action-btn success"
          >
            ▶️ Run
          </motion.button>
        </div>
      </div>

      {/* Editor Area */}
      <div className="editor-container">
        <div className="line-numbers">
          {code.split('\n').map((_, i) => (
            <div key={i} className="line-number">{i + 1}</div>
          ))}
        </div>

        <textarea
          value={code}
          onChange={handleCodeChange}
          className="code-textarea"
          style={{ fontSize: `${fontSize}px` }}
          spellCheck="false"
        />

        {/* Live Cursors */}
        <div className="editor-cursors">
          {users.filter(u => u.id !== 1).map(user => (
            <motion.div
              key={user.id}
              className="editor-cursor"
              style={{
                left: Math.random() * 80 + '%',
                top: Math.random() * 80 + '%',
                borderColor: user.color
              }}
              animate={{
                opacity: [1, 0.5, 1]
              }}
              transition={{
                duration: 1,
                repeat: Infinity
              }}
            >
              <div 
                className="cursor-label"
                style={{ background: user.color }}
              >
                {user.avatar} {user.name}
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* AI Suggestion Panel */}
      {showAIHelp && (
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: 20 }}
          className="ai-help-panel"
        >
          <div className="ai-help-header">
            <h3>🤖 AI Assistant</h3>
            <button onClick={() => setShowAIHelp(false)}>✕</button>
          </div>

          <div className="ai-suggestions">
            <div className="suggestion-item">
              <span className="suggestion-icon">💡</span>
              <div>
                <strong>Add Error Handling</strong>
                <p>Your function should handle potential errors</p>
                <button className="apply-btn" onClick={aiAutoComplete}>Apply</button>
              </div>
            </div>

            <div className="suggestion-item">
              <span className="suggestion-icon">📝</span>
              <div>
                <strong>Add Comments</strong>
                <p>Document your code for better readability</p>
                <button className="apply-btn">Apply</button>
              </div>
            </div>

            <div className="suggestion-item">
              <span className="suggestion-icon">⚡</span>
              <div>
                <strong>Optimize Performance</strong>
                <p>Use const instead of let where possible</p>
                <button className="apply-btn">Apply</button>
              </div>
            </div>
          </div>

          <div className="ai-chat">
            <input 
              type="text" 
              placeholder="Ask AI anything about your code..."
              className="ai-input"
            />
            <button className="send-btn">→</button>
          </div>
        </motion.div>
      )}

      {/* Code Stats */}
      <div className="code-stats">
        <span>📝 {code.split('\n').length} lines</span>
        <span>🔤 {code.length} characters</span>
        <span>👥 {users.filter(u => u.status === 'active').length} editing</span>
      </div>
    </div>
  );
}