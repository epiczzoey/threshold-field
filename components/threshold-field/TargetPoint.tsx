"use client"

import { motion } from 'motion/react'

interface TargetPointProps {
  isActive: boolean
  isCompleted: boolean
  progress: number
}

export function TargetPoint({ isActive, isCompleted, progress }: TargetPointProps) {
  return (
    <div className="relative w-24 h-24 md:w-32 md:h-32">
      {/* Core */}
      <motion.div
        className="absolute inset-0 rounded-full"
        style={{
          background: isCompleted
            ? 'radial-gradient(circle, rgba(16, 185, 129, 0.5) 0%, rgba(5, 150, 105, 0.3) 50%, transparent 100%)'
            : 'radial-gradient(circle, rgba(100, 116, 139, 0.2) 0%, rgba(71, 85, 105, 0.1) 50%, transparent 100%)',
          border: isCompleted
            ? '1px solid rgba(16, 185, 129, 0.4)'
            : '1px solid rgba(100, 116, 139, 0.2)',
        }}
        animate={{
          scale: isCompleted ? [1, 1.1, 1] : isActive ? [1, 1.03, 1] : 1,
          opacity: isCompleted ? 1 : isActive ? 0.6 : 0.3,
        }}
        transition={{
          duration: isCompleted ? 1 : 2,
          repeat: isCompleted ? 3 : isActive ? Infinity : 0,
          ease: 'easeInOut',
        }}
      />

      {/* Inner Glow */}
      <motion.div
        className="absolute inset-4 rounded-full"
        style={{
          background: isCompleted
            ? 'radial-gradient(circle, rgba(52, 211, 153, 0.7) 0%, transparent 70%)'
            : 'radial-gradient(circle, rgba(148, 163, 184, 0.3) 0%, transparent 70%)',
          filter: 'blur(8px)',
        }}
        animate={{
          opacity: isCompleted ? [0.6, 1, 0.6] : isActive ? [0.2, 0.4, 0.2] : 0.1,
        }}
        transition={{
          duration: 1.5,
          repeat: (isCompleted || isActive) ? Infinity : 0,
          ease: 'easeInOut',
        }}
      />

      {/* Completion Burst */}
      {isCompleted && (
        <>
          <motion.div
            className="absolute inset-0 rounded-full border-2 border-emerald-400/50"
            initial={{ scale: 1, opacity: 0.8 }}
            animate={{ scale: 2.5, opacity: 0 }}
            transition={{ duration: 1, ease: 'easeOut' }}
          />
          <motion.div
            className="absolute inset-0 rounded-full"
            style={{
              background: 'radial-gradient(circle, rgba(16, 185, 129, 0.4) 0%, transparent 60%)',
              filter: 'blur(20px)',
            }}
            initial={{ opacity: 0, scale: 0.5 }}
            animate={{ opacity: [0, 1, 0], scale: [0.5, 1.5, 2] }}
            transition={{ duration: 1.5, ease: 'easeOut' }}
          />
        </>
      )}

      {/* Label */}
      <div className="absolute -bottom-8 left-1/2 -translate-x-1/2 text-xs font-mono tracking-wider text-slate-500">
        TARGET
      </div>
    </div>
  )
}
