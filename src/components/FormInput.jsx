import React, { useState } from 'react'

function FormInput({ label, type = 'text', required = false, validator, errorMessage }) {
  const [value, setValue] = useState('')
  const [error, setError] = useState('')

  const handleChange = (e) => {
    const newValue = e.target.value
    setValue(newValue)
    
    if (validator) {
      const isValid = validator(newValue)
      setError(isValid ? '' : errorMessage || 'Invalid input')
    } else if (required && !newValue.trim()) {
      setError('This field is required')
    } else {
      setError('')
    }
  }

  return (
    <div className="form-input">
      <label>
        {label}
        {required && <span className="required">*</span>}
      </label>
      <input
        type={type}
        value={value}
        onChange={handleChange}
        className={error ? 'error' : ''}
      />
      {error && <span className="error-message">{error}</span>}
    </div>
  )
}

export default FormInput

