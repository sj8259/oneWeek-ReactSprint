import React from 'react'
import Counter from './components/Counter'
import ColorChanger from './components/ColorChanger'
import ToggleText from './components/ToggleText'

export default function App() {
  return (
    <div className="app">
      <header className="app-header">
        <h1>Counter & Theme Color Changer</h1>
        <p>Interactive React app demonstrating useState and event handling</p>
      </header>
      
      <main className="app-main">
        <Counter />
        <ColorChanger />
        <ToggleText />
      </main>
    </div>
  )
}
