import React from 'react'

export default function TodoItem({ todo, onToggle, onDelete }) {
  return (
    <li className={`todo-item ${todo.completed ? 'completed' : ''}`}>
      <label>
        <input
          type="checkbox"
          checked={todo.completed}
          onChange={onToggle}
          aria-label={`Mark ${todo.text} as ${todo.completed ? 'incomplete' : 'complete'}`}
        />
        <span>{todo.text}</span>
      </label>
      <button className="icon-button" onClick={onDelete} aria-label="Delete task">
        ✕
      </button>
    </li>
  )
}
