import React from 'react'

export default function LoadingSpinner() {
  return (
    <div className="loading">
      <div className="spinner"></div>
      <p>Loading weather data...</p>
    </div>
  )
}
