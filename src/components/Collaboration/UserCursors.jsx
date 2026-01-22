import React from 'react';
import { motion } from 'framer-motion';

export default function UserCursors({ users }) {
  return (
    <div className="cursors-overlay">
      {users.map(user => (
        <motion.div
          key={user.id}
          className="user-cursor"
          animate={{
            x: user.cursor.x,
            y: user.cursor.y
          }}
          transition={{
            type: "spring",
            stiffness: 500,
            damping: 30
          }}
        >
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
            <path
              d="M3 3L10.07 19.97L12.58 12.58L19.97 10.07L3 3Z"
              fill={user.color}
              stroke="white"
              strokeWidth="1"
            />
          </svg>
          <div 
            className="cursor-label"
            style={{ background: user.color }}
          >
            {user.avatar} {user.name}
          </div>
        </motion.div>
      ))}
    </div>
  );
}