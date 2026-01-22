import React, { useState } from 'react';
import { motion } from 'framer-motion';
export default function Chat({ users, onClose }) {
  const [messages] = useState([
    { user: 'Sarah', text: 'Looking good! 🎨', time: '2:30 PM' },
    { user: 'AI Co-Worker', text: 'I can help optimize this', time: '2:31 PM' }
  ]);
  
  return (
    <motion.div
      initial={{ x: 400 }}
      animate={{ x: 0 }}
      exit={{ x: 400 }}
      style={{
        position: 'fixed',
        right: 0,
        top: 60,
        bottom: 0,
        width: '350px',
        background: '#1e293b',
        borderLeft: '1px solid #334155',
        display: 'flex',
        flexDirection: 'column',
        zIndex: 999
      }}
    >
      <div style={{ padding: '20px', borderBottom: '1px solid #334155', display: 'flex', justifyContent: 'space-between' }}>
        <h3>💬 Team Chat</h3>
        <button onClick={onClose} style={{ background: 'none', border: 'none', color: '#94a3b8', cursor: 'pointer', fontSize: '1.2rem' }}>✕</button>
      </div>
      
      <div style={{ flex: 1, padding: '16px', overflowY: 'auto' }}>
        {messages.map((msg, i) => (
          <div key={i} style={{ marginBottom: '16px', padding: '12px', background: '#334155', borderRadius: '8px' }}>
            <strong>{msg.user}</strong>
            <p style={{ margin: '4px 0', fontSize: '0.9rem' }}>{msg.text}</p>
            <small style={{ color: '#64748b' }}>{msg.time}</small>
          </div>
        ))}
      </div>
      
      <div style={{ padding: '16px', borderTop: '1px solid #334155' }}>
        <input type="text" placeholder="Type a message..." style={{ width: '100%', padding: '10px', background: '#334155', border: '1px solid #475569', borderRadius: '8px', color: '#f1f5f9' }} />
      </div>
    </motion.div>
  );
}