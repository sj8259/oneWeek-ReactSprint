import React, { useState } from 'react'

export default function SearchBar({ onSearch }) {
  const [input, setInput] = useState('')

  const handleSubmit = (e) => {
    e.preventDefault()
    const value = input.trim()
    if (value) {
      onSearch(value)
      setInput('')
    }
  }

  return (
    <form className="search-bar" onSubmit={handleSubmit}>
      <input
        type="text"
        value={input}
        onChange={(e) => setInput(e.target.value)}
        placeholder="Search for a city..."
        aria-label="City search"
      />
      <button type="submit" className="btn btn-primary">Search</button>
    </form>
  )
}
