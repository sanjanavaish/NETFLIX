import React from 'react'
import { motion } from 'framer-motion'

export default function Button({
  children,
  variant = 'primary',
  size = 'md',
  onClick,
  disabled = false,
  loading = false,
  className = '',
  type = 'button',
  icon: Icon = null,
  iconPosition = 'left',
  ...props
}) {
  const baseStyle = 'relative overflow-hidden group inline-flex items-center justify-center rounded-xl font-bold tracking-wide transition-all duration-300 focus:outline-none select-none disabled:opacity-50 disabled:pointer-events-none active:scale-[0.98] cursor-pointer'
  
  const variants = {
    primary: 'bg-netflix-primary text-white border border-netflix-primary hover:bg-netflix-accent shadow-[0_0_15px_rgba(229,9,20,0.1)] hover:shadow-glow',
    secondary: 'bg-white/10 backdrop-blur-md text-white border border-white/10 hover:border-white/20 hover:bg-white/15',
    outline: 'bg-transparent text-white border border-white/25 hover:border-white hover:bg-white/5',
    danger: 'bg-netflix-accent border border-netflix-accent hover:bg-red-600 hover:shadow-glow-accent text-white',
    white: 'bg-white text-black border border-white hover:bg-white/90 shadow-md text-black',
    icon: 'p-3 rounded-full bg-netflix-card border border-netflix-border/50 hover:border-white/50 hover:bg-white/10 text-white'
  }

  const sizes = {
    sm: 'px-4 py-2 text-xs',
    md: 'px-6 py-3 text-sm',
    lg: 'px-8 py-4 text-base',
  }

  return (
    <motion.button
      type={type}
      onClick={onClick}
      disabled={disabled || loading}
      whileHover={{ scale: 1.02, y: -1 }}
      whileTap={{ scale: 0.98, y: 0 }}
      className={`${baseStyle} ${variants[variant]} ${variant !== 'icon' ? sizes[size] : ''} ${className}`}
      {...props}
    >
      {/* Sliding reflection sheen - shows on primary/secondary/danger hover */}
      {(variant === 'primary' || variant === 'secondary' || variant === 'danger') && (
        <span className="absolute top-0 bottom-0 left-0 w-[40%] bg-gradient-to-r from-transparent via-white/20 to-transparent skew-x-12 -translate-x-[150%] group-hover:animate-shine pointer-events-none" />
      )}

      {loading ? (
        <span className="w-4 h-4 mr-2 border-2 border-white/20 border-t-white rounded-full animate-spin" />
      ) : Icon && iconPosition === 'left' ? (
        <Icon className="w-5 h-5 mr-2 flex-shrink-0" />
      ) : null}

      <span className="relative z-10 flex items-center justify-center">
        {children}
      </span>

      {!loading && Icon && iconPosition === 'right' && (
        <Icon className="w-5 h-5 ml-2 flex-shrink-0" />
      )}
    </motion.button>
  )
}
