import React from 'react';
import { motion } from 'framer-motion';
export default function AISidebar({ isOpen, onClose, workspace }) {
  return (
    <motion.div
      initial={{ x: 300 }}
      animate={{ x: 0 }}
      exit={{ x: 300 }}
      style={{
        width: '300px',
        background: '#1e293b',
        borderLeft: '1px solid #334155',
        padding: '20px',
        overflowY: 'auto'
      }}
    >
      <h3 style={{ marginBottom: '20px' }}>🤖 AI Insights</h3>
      <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
        <div style={{ padding: '12px', background: '#334155', borderRadius: '8px' }}>
          <strong>💡 Suggestion</strong>
          <p style={{ fontSize: '0.9rem', marginTop: '8px', color: '#94a3b8' }}>
            Add error handling to your code
          </p>
        </div>
        <div style={{ padding: '12px', background: '#334155', borderRadius: '8px' }}>
          <strong>⚡ Performance</strong>
          <p style={{ fontSize: '0.9rem', marginTop: '8px', color: '#94a3b8' }}>
            Optimize your render functions
          </p>
        </div>
      </div>
    </motion.div>
  );
}