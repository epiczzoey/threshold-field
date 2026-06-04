"use client"

import { motion } from 'motion/react'
import type { ThresholdStatus } from '@/lib/types'

interface StateMarkerProps {
  status: ThresholdStatus
  progress: number
  currentThreshold: number
}

export function StateMarker({ status, progress, currentThreshold }: StateMarkerProps) {
  const statusLabels = {
    idle: 'System Ready',
    running: 'Energy Transfer Active',
    paused: 'Transfer Suspended',
    completed: 'Threshold Sequence Complete',
  }

  const statusColors = {
    idle: 'text-slate-500',
    running: 'text-blue-400',
    paused: 'text-violet-400',
    completed: 'text-emerald-400',
  }

  return (
    <motion.div
      className="flex flex-col items-center gap-4 mb-8"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.3 }}
    >
      {/* Progress Display */}
      <div className="text-center">
        <div className="text-5xl md:text-6xl font-extralight tracking-tight text-slate-100 mb-2">
          {Math.round(progress)}%
        </div>
        <div className={`text-xs md:text-sm font-mono tracking-[0.3em] uppercase ${statusColors[status]}`}>
          {statusLabels[status]}
        </div>
      </div>

      {/* Threshold Indicator */}
      {status !== 'idle' && (
        <motion.div
          className="flex items-center gap-2 text-xs font-mono text-slate-600"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
        >
          <span>Current Threshold:</span>
          <motion.span
            className="text-blue-400 font-medium"
            key={currentThreshold}
            initial={{ scale: 1.5, color: 'rgba(96, 165, 250, 1)' }}
            animate={{ scale: 1, color: 'rgba(96, 165, 250, 0.8)' }}
            transition={{ duration: 0.3 }}
          >
            {currentThreshold}%
          </motion.span>
        </motion.div>
      )}
    </motion.div>
  )
}
