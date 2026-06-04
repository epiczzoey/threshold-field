"use client"

import { motion } from 'motion/react'
import type { ThresholdStatus } from '@/lib/types'

interface ControlsProps {
  status: ThresholdStatus
  progress: number
  onStart: () => void
  onPause: () => void
  onResume: () => void
  onReset: () => void
}

export function Controls({ status, progress, onStart, onPause, onResume, onReset }: ControlsProps) {
  return (
    <motion.div
      className="flex justify-center gap-3 md:gap-4"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.4 }}
    >
      {status === 'idle' && (
        <Button onClick={onStart} variant="primary">
          Initiate Transfer
        </Button>
      )}

      {status === 'running' && (
        <Button onClick={onPause} variant="secondary">
          Suspend
        </Button>
      )}

      {status === 'paused' && (
        <>
          <Button onClick={onResume} variant="primary">
            Resume
          </Button>
          <Button onClick={onReset} variant="secondary">
            Reset Field
          </Button>
        </>
      )}

      {status === 'completed' && (
        <Button onClick={onReset} variant="primary">
          New Sequence
        </Button>
      )}
    </motion.div>
  )
}

interface ButtonProps {
  onClick: () => void
  variant: 'primary' | 'secondary'
  children: React.ReactNode
}

function Button({ onClick, variant, children }: ButtonProps) {
  return (
    <motion.button
      onClick={onClick}
      className="relative px-6 md:px-8 py-2.5 md:py-3 rounded-lg font-mono text-xs md:text-sm tracking-wider transition-all overflow-hidden"
      style={{
        background:
          variant === 'primary'
            ? 'linear-gradient(135deg, rgba(59, 130, 246, 0.15) 0%, rgba(139, 92, 246, 0.15) 100%)'
            : 'rgba(30, 41, 59, 0.4)',
        border:
          variant === 'primary'
            ? '1px solid rgba(59, 130, 246, 0.3)'
            : '1px solid rgba(71, 85, 105, 0.3)',
        color: variant === 'primary' ? 'rgba(147, 197, 253, 1)' : 'rgba(148, 163, 184, 1)',
        backdropFilter: 'blur(10px)',
      }}
      whileHover={{
        scale: 1.02,
        boxShadow:
          variant === 'primary'
            ? '0 0 20px rgba(59, 130, 246, 0.3), inset 0 0 20px rgba(59, 130, 246, 0.1)'
            : '0 0 15px rgba(71, 85, 105, 0.2)',
      }}
      whileTap={{ scale: 0.98 }}
      transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
    >
      {/* Scan Line Effect */}
      {variant === 'primary' && (
        <motion.div
          className="absolute inset-0"
          style={{
            background: 'linear-gradient(90deg, transparent, rgba(147, 197, 253, 0.15), transparent)',
          }}
          animate={{ x: ['-100%', '200%'] }}
          transition={{ duration: 2.5, repeat: Infinity, ease: 'linear' }}
        />
      )}
      <span className="relative z-10 uppercase">{children}</span>
    </motion.button>
  )
}
