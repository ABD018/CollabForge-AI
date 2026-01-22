import React from 'react';
export default function TaskBoard({ tasks, setTasks, users }) {
  return (
    <div style={{ padding: '40px' }}>
      <h2>✅ Task Board</h2>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '20px', marginTop: '20px' }}>
        {['To Do', 'In Progress', 'Done'].map(status => (
          <div key={status} style={{ background: '#1e293b', padding: '20px', borderRadius: '12px' }}>
            <h3 style={{ marginBottom: '16px' }}>{status}</h3>
            {tasks.filter(t => t.status === status.toLowerCase().replace(' ', '-')).map(task => (
              <div key={task.id} style={{ background: '#334155', padding: '12px', borderRadius: '8px', marginBottom: '8px' }}>
                <p>{task.title}</p>
                <small style={{ color: '#94a3b8' }}>Assigned to: {task.assignee}</small>
              </div>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}