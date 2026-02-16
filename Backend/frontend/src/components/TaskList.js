import React from 'react';

const TaskList = ({ tasks, onEdit, onDelete, onTaskUpdate }) => {
  const getStatusBadgeClass = (status) => {
    const classMap = {
      pending: 'badge-pending',
      'in-progress': 'badge-in-progress',
      completed: 'badge-completed',
    };
    return classMap[status] || 'badge-pending';
  };

  const getPriorityBadgeClass = (priority) => {
    const classMap = {
      low: 'badge-low',
      medium: 'badge-medium',
      high: 'badge-high',
    };
    return classMap[priority] || 'badge-medium';
  };

  const formatDate = (dateString) => {
    if (!dateString) return 'No due date';
    return new Date(dateString).toLocaleDateString();
  };

  return (
    <div>
      {tasks.map((task) => (
        <div key={task._id} className="task-item">
          <div className="task-header">
            <h3 className="task-title">{task.title}</h3>
          </div>
          <div className="task-meta">
            <span className={`badge ${getStatusBadgeClass(task.status)}`}>
              {task.status.replace('-', ' ')}
            </span>
            <span className={`badge ${getPriorityBadgeClass(task.priority)}`}>
              {task.priority}
            </span>
            <span style={{ color: '#999' }}>
              📅 {formatDate(task.dueDate)}
            </span>
          </div>
          {task.description && (
            <p className="task-description">{task.description}</p>
          )}
          {task.tags?.length > 0 && (
            <div style={{ marginBottom: '1rem' }}>
              {task.tags.map((tag, idx) => (
                <span
                  key={idx}
                  style={{
                    display: 'inline-block',
                    background: '#f0f0f0',
                    padding: '0.25rem 0.5rem',
                    borderRadius: '3px',
                    marginRight: '0.5rem',
                    fontSize: '0.85rem',
                    color: '#666',
                  }}
                >
                  #{tag}
                </span>
              ))}
            </div>
          )}
          <div className="task-actions">
            <button
              className="btn btn-primary btn-small"
              onClick={() => onEdit(task)}
            >
              Edit
            </button>
            <button
              className="btn btn-danger btn-small"
              onClick={() => onDelete(task._id)}
            >
              Delete
            </button>
          </div>
        </div>
      ))}
    </div>
  );
};

export default TaskList;
