import React from 'react'

function Button({ children, onClick, disabled, variant, type = 'button' }) {
  const buttonClass = `btn ${variant ? `btn-${variant}` : 'btn-primary'} ${disabled ? 'btn-disabled' : ''}`
  
  const handleClick = (e) => {
    if (disabled) {
      e.preventDefault()
      return
    }
    if (onClick) {
      onClick(e)
    }
  }
  
  return (
    <button
      type={type}
      className={buttonClass}
      onClick={handleClick}
      disabled={disabled}
    >
      {children}
    </button>
  )
}

export default Button

