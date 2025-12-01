# Basic Todo Manager (Todo List App)

Beginner-friendly React app to add, delete, and mark tasks as completed. Focuses on list rendering, keys, controlled forms, and basic state management patterns.

## Features
- Add new tasks (controlled form)
- Delete tasks
- Mark tasks as completed (checkbox)
- Live counters for total and remaining tasks
- Clean, responsive UI

## Getting Started
1. Install dependencies
```bash
npm install
```
2. Start dev server
```bash
npm run dev
```
Open the local URL shown (usually `http://localhost:5173`).

## Code Highlights
- `useState` for tasks and input form state
- Keys in lists (`key={todo.id}`) to keep React reconciler happy
- Immutable updates (map/filter) for toggle and delete
- Controlled input (`value` + `onChange`)

## Structure
```
src/
├── components/
│   ├── TodoItem.jsx
│   └── TodoList.jsx
├── App.jsx
├── index.css
└── main.jsx
```

## Next Ideas
- Persist tasks in `localStorage`
- Add edit-in-place for task text
- Filter by All / Active / Completed
- Keyboard submit on Enter
