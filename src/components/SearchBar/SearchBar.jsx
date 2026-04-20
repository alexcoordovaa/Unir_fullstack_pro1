import { useState } from 'react'
import './SearchBar.css'

export default function SearchBar({ onChange, placeholder = 'Buscar por título...' }) {
  const [value, setValue] = useState('')

  const handleChange = (e) => {
    setValue(e.target.value)
    onChange(e.target.value)
  }

  const handleClear = () => {
    setValue('')
    onChange('')
  }

  return (
    <div className="search-bar">
      <span className="search-bar__icon">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <circle cx="11" cy="11" r="8" />
          <line x1="21" y1="21" x2="16.65" y2="16.65" />
        </svg>
      </span>
      <input
        type="text"
        className="search-bar__input"
        placeholder={placeholder}
        value={value}
        onChange={handleChange}
        aria-label="Buscar libros"
      />
      {value && (
        <button className="search-bar__clear" onClick={handleClear} aria-label="Limpiar búsqueda">
          ✕
        </button>
      )}
    </div>
  )
}
