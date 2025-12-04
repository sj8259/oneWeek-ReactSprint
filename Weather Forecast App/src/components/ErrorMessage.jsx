import React from 'react'

export default function ErrorMessage({ message }) {
  return (
    <div className="error">
      <span className="error-icon">⚠️</span>
      <p>{message}</p>
      <small>Please try searching for another city</small>
    </div>
  )
}
