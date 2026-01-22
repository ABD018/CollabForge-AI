import React from 'react';
import { motion } from 'framer-motion';
export default function ProjectSidebar({ isOpen, onClose }) {
  return (
    <motion.div
      initial={{ x: -300 }}
      animate={{ x: 0 }}
      exit={{ x: -300 }}
      style={{
        width: '280px',
        background: '#1e293b',
        borderRight: '1px solid #334155',
        padding: '20px',
        overflowY: 'auto'
      }}
    >
      <h3 style={{ marginBottom: '20px' }}>📁 Files</h3>
      <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
        {['index.html', 'styles.css', 'app.js', 'README.md'].map(file => (
          <div key={file} style={{ padding: '10px', background: '#334155', borderRadius: '6px', cursor: 'pointer' }}>
            {file}
          </div>
        ))}
      </div>
    </motion.div>
  );
}