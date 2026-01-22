import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

export default function AIAssistant({ workspace }) {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState([
    { text: "Hi! I'm your AI co-worker. How can I help?", isAI: true }
  ]);
  const [input, setInput] = useState('');
  const [isThinking, setIsThinking] = useState(false);

  const quickActions = [
    { icon: '🎨', text: 'Design a button', action: 'design' },
    { icon: '💻', text: 'Write a function', action: 'code' },
    { icon: '📝', text: 'Create tasks', action: 'tasks' },
    { icon: '🎯', text: 'Suggest improvements', action: 'improve' }
  ];

  const handleSend = async () => {
    if (!input.trim()) return;

    const userMessage = { text: input, isAI: false };
    setMessages(prev => [...prev, userMessage]);
    setInput('');
    setIsThinking(true);

    // Simulate AI response
    setTimeout(() => {
      const aiResponse = {
        text: getAIResponse(input, workspace),
        isAI: true
      };
      setMessages(prev => [...prev, aiResponse]);
      setIsThinking(false);
    }, 1500);
  };

  const getAIResponse = (query, workspace) => {
    const lowerQuery = query.toLowerCase();
    
    if (lowerQuery.includes('button') || lowerQuery.includes('design')) {
      return "I'll create a button for you! Should it be primary or secondary style?";
    }
    if (lowerQuery.includes('code') || lowerQuery.includes('function')) {
      return "I can help with that! What should the function do?";
    }
    if (lowerQuery.includes('task')) {
      return "I'll break down your project into tasks. What's the main goal?";
    }
    return "I'm here to help! Can you tell me more about what you need?";
  };

  const handleQuickAction = (action) => {
    const actionMessages = {
      design: "Let me design a modern button component for you!",
      code: "I'll write a clean, reusable function. What should it do?",
      tasks: "I'll create a task breakdown based on your current work.",
      improve: "Analyzing your workspace for improvements..."
    };

    setMessages(prev => [...prev, 
      { text: quickActions.find(a => a.action === action).text, isAI: false },
      { text: actionMessages[action], isAI: true }
    ]);
  };

  return (
    <>
      {/* Floating Button */}
      <motion.button
        className="ai-assistant-fab"
        onClick={() => setIsOpen(!isOpen)}
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
        animate={{
          boxShadow: [
            '0 0 20px rgba(139, 92, 246, 0.3)',
            '0 0 30px rgba(139, 92, 246, 0.5)',
            '0 0 20px rgba(139, 92, 246, 0.3)'
          ]
        }}
        transition={{
          duration: 2,
          repeat: Infinity
        }}
      >
        {isOpen ? '✕' : '🤖'}
      </motion.button>

      {/* Chat Panel */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, scale: 0.8, y: 50 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.8, y: 50 }}
            className="ai-assistant-panel"
          >
            <div className="ai-panel-header">
              <div className="ai-avatar">🤖</div>
              <div>
                <h3>AI Co-Worker</h3>
                <span className="ai-status">● Online</span>
              </div>
            </div>

            <div className="ai-messages">
              {messages.map((msg, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className={`ai-message ${msg.isAI ? 'ai' : 'user'}`}
                >
                  {msg.isAI && <span className="message-avatar">🤖</span>}
                  <div className="message-bubble">{msg.text}</div>
                  {!msg.isAI && <span className="message-avatar">👤</span>}
                </motion.div>
              ))}

              {isThinking && (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="ai-message ai"
                >
                  <span className="message-avatar">🤖</span>
                  <div className="message-bubble typing">
                    <span></span>
                    <span></span>
                    <span></span>
                  </div>
                </motion.div>
              )}
            </div>

            <div className="quick-actions">
              {quickActions.map((action, index) => (
                <motion.button
                  key={index}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="quick-action-btn"
                  onClick={() => handleQuickAction(action.action)}
                >
                  <span>{action.icon}</span>
                  <span>{action.text}</span>
                </motion.button>
              ))}
            </div>

            <div className="ai-input-container">
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyPress={(e) => e.key === 'Enter' && handleSend()}
                placeholder="Ask AI anything..."
                className="ai-input"
              />
              <motion.button
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
                className="send-button"
                onClick={handleSend}
              >
                →
              </motion.button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}