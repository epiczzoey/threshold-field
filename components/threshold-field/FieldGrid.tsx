"use client"

import { motion } from 'motion/react'

interface FieldGridProps {
  isActive: boolean
  progress: number
}

export function FieldGrid({ isActive, progress }: FieldGridProps) {
  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      {/* Horizontal Grid Lines */}
      <svg className="absolute inset-0 w-full h-full" preserveAspectRatio="xMidYMid slice">
        <defs>
          <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
            <path
              d="M 40 0 L 0 0 0 40"
              fill="none"
              stroke="rgba(71, 85, 105, 0.1)"
              strokeWidth="0.5"
            />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#grid)" />
      </svg>

      {/* Field Noise */}
      <motion.div
        className="absolute inset-0"
        style={{
          background: 'radial-gradient(ellipse 80% 50% at 50% 50%, rgba(59, 130, 246, 0.03) 0%, transparent 70%)',
          filter: 'blur(40px)',
        }}
        animate={{
          opacity: isActive ? [0.3, 0.5, 0.3] : 0.2,
        }}
        transition={{
          duration: 3,
          repeat: Infinity,
          ease: 'easeInOut',
        }}
      />

      {/* Energy Field Glow (grows with progress) */}
      {isActive && (
        <motion.div
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2"
          style={{
            width: '80%',
            height: '60%',
            background: 'radial-gradient(ellipse, rgba(139, 92, 246, 0.08) 0%, transparent 60%)',
            filter: 'blur(60px)',
          }}
          animate={{
            opacity: [0.3, 0.6, 0.3],
            scale: [0.9, 1 + progress / 200, 0.9],
          }}
          transition={{
            duration: 4,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
        />
      )}

      {/* Scan Lines */}
      <div className="absolute inset-0 opacity-10 pointer-events-none">
        <motion.div
          className="w-full h-px bg-gradient-to-r from-transparent via-blue-400 to-transparent"
          style={{ position: 'absolute' }}
          animate={{
            top: ['0%', '100%'],
          }}
          transition={{
            duration: 4,
            repeat: Infinity,
            ease: 'linear',
          }}
        />
      </div>
    </div>
  )
}
