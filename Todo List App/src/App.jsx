import React, { useState } from 'react'
import TodoList from './components/TodoList'

export default function App() {
  const [todos, setTodos] = useState([
    // sample starter tasks
    { id: 1, text: 'Learn React useState', completed: true },
    { id: 2, text: 'Build a Todo app', completed: false }
  ])
  const [text, setText] = useState('')

  const addTodo = (e) => {
    e.preventDefault()
    const value = text.trim()
    if (!value) return
    const newTodo = { id: Date.now(), text: value, completed: false }
    setTodos([newTodo, ...todos])
    setText('')
  }

  const toggleTodo = (id) => {
    setTodos(todos.map(t => t.id === id ? { ...t, completed: !t.completed } : t))
  }

  const deleteTodo = (id) => {
    setTodos(todos.filter(t => t.id !== id))
  }

  const remaining = todos.filter(t => !t.completed).length

  return (
    <div className="app">
      <header className="app-header">
        <h1>Basic Todo Manager</h1>
        <p>Controlled forms, list rendering, keys, and state patterns</p>
      </header>

      <form className="todo-form" onSubmit={addTodo}>
        <input
          type="text"
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder="Add a new task..."
          aria-label="New task"
        />
        <button type="submit" className="btn btn-primary">Add</button>
      </form>

      <div className="summary">
        <span>Total: {todos.length}</span>
        <span>Remaining: {remaining}</span>
      </div>

      <TodoList todos={todos} onToggle={toggleTodo} onDelete={deleteTodo} />
    </div>
  )
}
