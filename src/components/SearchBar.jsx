import React, { useState, useEffect } from 'react'
import './SearchBar.css'

function SearchBar({ onSearch, placeholder = 'Search' }) {
  const [query, setQuery] = useState('')

  useEffect(() => {
    const timer = setTimeout(() => {
      if (onSearch) {
        onSearch(query)
      }
    }, 300)

    return () => clearTimeout(timer)
  }, [query, onSearch])

  return (
    <div className="search-bar">
      <input
        type="text"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        placeholder={placeholder}
        className="search-input"
      />
    </div>
  )
}

export default SearchBar

