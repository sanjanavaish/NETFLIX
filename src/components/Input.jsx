import React, { forwardRef, useState } from 'react'
import { IoEyeOffOutline, IoEyeOutline } from 'react-icons/io5'

const Input = forwardRef(({
  label,
  type = 'text',
  error,
  className = '',
  id,
  ...props
}, ref) => {
  const [showPassword, setShowPassword] = useState(false)
  const isPassword = type === 'password'
  const inputType = isPassword && showPassword ? 'text' : type

  return (
    <div className={`w-full flex flex-col space-y-1.5 text-left relative ${className}`}>
      {label && (
        <label htmlFor={id} className="text-xs font-semibold text-netflix-text-secondary tracking-wide uppercase">
          {label}
        </label>
      )}
      
      <div className="relative flex items-center">
        <input
          id={id}
          type={inputType}
          ref={ref}
          className={`w-full px-4 py-3 rounded-lg bg-netflix-card border border-netflix-border/50 text-white placeholder-netflix-text-secondary/50 focus:outline-none focus:border-netflix-primary transition-colors text-sm ${
            error ? 'border-netflix-accent focus:border-netflix-accent' : ''
          } ${isPassword ? 'pr-12' : ''}`}
          {...props}
        />
        
        {isPassword && (
          <button
            type="button"
            onClick={() => setShowPassword(!showPassword)}
            className="absolute right-4 text-xl text-netflix-text-secondary hover:text-white cursor-pointer transition-colors"
          >
            {showPassword ? <IoEyeOffOutline /> : <IoEyeOutline />}
          </button>
        )}
      </div>

      {error && (
        <span className="text-xs font-semibold text-netflix-accent tracking-wide mt-1 animate-carousel-right">
          {error}
        </span>
      )}
    </div>
  )
})

Input.displayName = 'Input'
export default Input
