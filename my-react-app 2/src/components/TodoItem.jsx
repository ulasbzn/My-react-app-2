import React from 'react';

export default function TodoItem({ todo, onToggle, onDelete }) {
  return (
    <li
      style={{ display: 'flex', alignItems: 'center', gap: 8 }}
      onClick={() => onToggle && onToggle(todo.id)}
    >
      <input
        type="checkbox"
        checked={!!todo.isCompleted}
        onChange={(e) => {
          e.stopPropagation();
          onToggle && onToggle(todo.id);
        }}
        aria-label={`Toggle ${todo.text}`}
      />
      <span style={{ textDecoration: todo.isCompleted ? 'line-through' : 'none' }}>
        {todo.text}
      </span>
      <button
        onClick={(e) => {
          e.stopPropagation();
          onDelete && onDelete(todo.id);
        }}
        style={{ marginLeft: 'auto' }}
        aria-label={`Delete ${todo.text}`}
      >
        Delete
      </button>
    </li>
  );
}

