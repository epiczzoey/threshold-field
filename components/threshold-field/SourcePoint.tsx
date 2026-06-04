"use client"

import { motion } from 'motion/react'

interface SourcePointProps {
  isActive: boolean
  isStarting: boolean
}

export function SourcePoint({ isActive, isStarting }: SourcePointProps) {
  return (
    <div className="relative w-24 h-24 md:w-32 md:h-32">
      {/* Core */}
      <motion.div
        className="absolute inset-0 rounded-full"
        style={{
          background: 'radial-gradient(circle, rgba(59, 130, 246, 0.4) 0%, rgba(37, 99, 235, 0.2) 50%, transparent 100%)',
          border: '1px solid rgba(59, 130, 246, 0.3)',
        }}
        animate={{
          scale: isActive ? [1, 1.05, 1] : 1,
          opacity: isActive ? [0.6, 1, 0.6] : 0.4,
        }}
        transition={{
          duration: 2,
          repeat: isActive ? Infinity : 0,
          ease: 'easeInOut',
        }}
      />

      {/* Inner Glow */}
      <motion.div
        className="absolute inset-4 rounded-full"
        style={{
          background: 'radial-gradient(circle, rgba(96, 165, 250, 0.6) 0%, transparent 70%)',
          filter: 'blur(8px)',
        }}
        animate={{
          opacity: isActive ? [0.4, 0.8, 0.4] : 0.2,
        }}
        transition={{
          duration: 1.5,
          repeat: isActive ? Infinity : 0,
          ease: 'easeInOut',
        }}
      />

      {/* Starting Ripple */}
      {isStarting && (
        <motion.div
          className="absolute inset-0 rounded-full border border-blue-400/50"
          initial={{ scale: 1, opacity: 0.8 }}
          animate={{ scale: 3, opacity: 0 }}
          transition={{ duration: 1.5, ease: 'easeOut' }}
        />
      )}

      {/* Label */}
      <div className="absolute -bottom-8 left-1/2 -translate-x-1/2 text-xs font-mono tracking-wider text-slate-500">
        SOURCE
      </div>
    </div>
  )
}
