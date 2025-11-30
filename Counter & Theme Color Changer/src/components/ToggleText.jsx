import React, { useState } from 'react'

export default function ToggleText() {
  const [isVisible, setIsVisible] = useState(true)

  const toggleVisibility = () => setIsVisible(!isVisible)

  return (
    <div className="card">
      <h2>Toggle Text</h2>
      <button onClick={toggleVisibility} className="btn btn-primary">
        {isVisible ? 'Hide' : 'Show'} Text
      </button>
      {isVisible && (
        <p className="toggle-content">
          🎉 Hello! This text can be toggled on and off using React state.
          Click the button above to hide me!
        </p>
      )}
    </div>
  )
}
