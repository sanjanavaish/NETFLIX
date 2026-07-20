import React from 'react'
import { motion } from 'framer-motion'
import Logo from './Logo'

export default function Loader({ fullScreen = true }) {
  if (!fullScreen) {
    return (
      <div className="flex justify-center items-center py-12">
        <div className="relative w-10 h-10">
          <div className="w-full h-full rounded-full border-2 border-white/10 border-t-netflix-primary animate-spin" />
        </div>
      </div>
    )
  }

  return (
    <div className="fixed inset-0 bg-[#0B0B0B] z-[9999] flex flex-col justify-center items-center select-none overflow-hidden">
      
      {/* Cinematic Top Progress Bar */}
      <motion.div 
        initial={{ width: '0%' }}
        animate={{ width: '100%' }}
        transition={{ duration: 2.2, ease: 'easeInOut' }}
        className="absolute top-0 left-0 h-1 bg-gradient-to-r from-netflix-primary to-netflix-accent shadow-[0_0_12px_#E50914] z-50"
      />

      <div className="relative flex justify-center items-center">
        {/* Soft Radial Ambient Backlight */}
        <motion.div 
          initial={{ opacity: 0.3, scale: 0.8 }}
          animate={{ 
            opacity: [0.3, 0.7, 0.3], 
            scale: [0.8, 1.2, 0.8] 
          }}
          transition={{ 
            repeat: Infinity, 
            duration: 2, 
            ease: 'easeInOut' 
          }}
          className="absolute w-44 h-44 rounded-full bg-netflix-primary/10 blur-3xl pointer-events-none z-0"
        />

        {/* Outer Circular Ring (spinning and breathing) */}
        <motion.div 
          animate={{ rotate: 360 }}
          transition={{ 
            repeat: Infinity, 
            duration: 1.5, 
            ease: 'linear' 
          }}
          className="w-28 h-28 rounded-full border-2 border-white/5 border-t-netflix-primary border-r-netflix-accent/40 z-10 shadow-[0_0_20px_rgba(229,9,20,0.1)]"
        />
        
        {/* Inner Netflix Ribbon Icon (loads with scale bounce) */}
        <motion.div 
          initial={{ scale: 0, opacity: 0 }}
          animate={{ 
            scale: [0.95, 1.05, 0.95],
            opacity: 1 
          }}
          transition={{
            scale: { repeat: Infinity, duration: 2, ease: 'easeInOut' },
            opacity: { duration: 0.5 }
          }}
          className="absolute z-20"
        >
          <Logo type="icon" className="w-10 h-10 md:w-12 md:h-12 drop-shadow-[0_4px_12px_rgba(0,0,0,0.5)]" />
        </motion.div>
      </div>

      {/* Cinematic text tracker */}
      <motion.div 
        initial={{ letterSpacing: '0.1em', opacity: 0 }}
        animate={{ letterSpacing: '0.25em', opacity: 0.8 }}
        transition={{ duration: 1.5, ease: 'easeOut' }}
        className="mt-8 text-netflix-text-secondary text-[10px] md:text-xs font-bold tracking-widest uppercase text-center"
      >
        Loading Cinematic Experience
      </motion.div>
    </div>
  )
}
