import React, { useState } from 'react'

export default function ColorChanger() {
  const colors = [
    { name: 'Ocean', value: '#1e40af' },
    { name: 'Sunset', value: '#dc2626' },
    { name: 'Forest', value: '#059669' },
    { name: 'Purple', value: '#7c3aed' },
    { name: 'Rose', value: '#e11d48' },
    { name: 'Slate', value: '#475569' }
  ]

  const [bgColor, setBgColor] = useState(colors[0].value)

  return (
    <div className="card">
      <h2>Theme Color Changer</h2>
      <div 
        className="color-preview" 
        style={{ backgroundColor: bgColor }}
      >
        <span>{colors.find(c => c.value === bgColor)?.name}</span>
      </div>
      <div className="color-grid">
        {colors.map(color => (
          <button
            key={color.value}
            onClick={() => setBgColor(color.value)}
            className={`color-btn ${bgColor === color.value ? 'active' : ''}`}
            style={{ backgroundColor: color.value }}
            title={color.name}
          />
        ))}
      </div>
    </div>
  )
}
