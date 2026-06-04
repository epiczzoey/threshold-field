"use client"

import { motion } from 'motion/react'
import type { ThresholdStatus } from '@/lib/types'

interface ThresholdGatesProps {
  thresholds: number[]
  currentProgress: number
  currentThreshold: number
  status: ThresholdStatus
}

export function ThresholdGates({ thresholds, currentProgress, currentThreshold, status }: ThresholdGatesProps) {
  return (
    <div className="absolute inset-0 pointer-events-none">
      <svg className="w-full h-full" viewBox="0 0 1000 600" preserveAspectRatio="xMidYMid meet">
        {/* Base Connection Line */}
        <motion.line
          x1="15%"
          y1="50%"
          x2="85%"
          y2="50%"
          stroke="rgba(71, 85, 105, 0.2)"
          strokeWidth="1"
          strokeDasharray="4 4"
          initial={{ pathLength: 0 }}
          animate={{ pathLength: 1 }}
          transition={{ duration: 1.5, ease: 'easeOut' }}
        />

        {/* Active Connection (grows with progress) */}
        {status !== 'idle' && (
          <motion.line
            x1="15%"
            y1="50%"
            x2="85%"
            y2="50%"
            stroke="url(#progressGradient)"
            strokeWidth="2"
            initial={{ pathLength: 0 }}
            animate={{ pathLength: currentProgress / 100 }}
            transition={{ duration: 0.3, ease: 'easeOut' }}
          />
        )}

        {/* Gradient Definition */}
        <defs>
          <linearGradient id="progressGradient" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="rgba(59, 130, 246, 0.6)" />
            <stop offset="50%" stopColor="rgba(139, 92, 246, 0.6)" />
            <stop offset="100%" stopColor="rgba(16, 185, 129, 0.6)" />
          </linearGradient>
        </defs>

        {/* Threshold Gates */}
        {thresholds.map((threshold, index) => {
          const isActive = currentProgress >= threshold
          const isPassed = currentThreshold >= threshold
          const isApproaching = !isPassed && currentProgress >= threshold - 10
          const xPercent = 15 + (70 * threshold) / 100

          return (
            <g key={threshold}>
              {/* Gate Vertical Line */}
              <motion.line
                x1={`${xPercent}%`}
                y1="30%"
                x2={`${xPercent}%`}
                y2="70%"
                stroke={isPassed ? 'rgba(59, 130, 246, 0.6)' : 'rgba(71, 85, 105, 0.2)'}
                strokeWidth={isPassed ? "3" : "1"}
                initial={{ scaleY: 0 }}
                animate={{
                  scaleY: 1,
                  stroke: isPassed
                    ? ['rgba(59, 130, 246, 0.6)', 'rgba(139, 92, 246, 0.6)', 'rgba(59, 130, 246, 0.6)']
                    : 'rgba(71, 85, 105, 0.2)',
                }}
                transition={{
                  scaleY: { duration: 0.6, delay: index * 0.1, ease: 'easeOut' },
                  stroke: isPassed ? { duration: 2, repeat: Infinity, ease: 'easeInOut' } : {},
                }}
                style={{ transformOrigin: `${xPercent}% 50%` }}
              />

              {/* Gate Circle Indicator */}
              <motion.circle
                cx={`${xPercent}%`}
                cy="50%"
                r={isPassed ? "8" : "4"}
                fill={isPassed ? 'rgba(59, 130, 246, 0.8)' : 'rgba(71, 85, 105, 0.3)'}
                stroke={isPassed ? 'rgba(147, 197, 253, 0.8)' : 'rgba(100, 116, 139, 0.3)'}
                strokeWidth={isPassed ? "2" : "1"}
                initial={{ scale: 0 }}
                animate={{
                  scale: isApproaching ? [1, 1.2, 1] : 1,
                  fill: isPassed
                    ? ['rgba(59, 130, 246, 0.8)', 'rgba(139, 92, 246, 0.8)', 'rgba(59, 130, 246, 0.8)']
                    : 'rgba(71, 85, 105, 0.3)',
                }}
                transition={{
                  scale: {
                    duration: 0.5,
                    delay: index * 0.15,
                    ease: [0.16, 1, 0.3, 1],
                  },
                  fill: isPassed ? { duration: 2, repeat: Infinity, ease: 'easeInOut' } : {},
                }}
              />

              {/* Ripple Effect on Pass */}
              {isActive && currentProgress >= threshold && currentProgress < threshold + 2 && (
                <motion.circle
                  cx={`${xPercent}%`}
                  cy="50%"
                  r="8"
                  fill="none"
                  stroke="rgba(59, 130, 246, 0.6)"
                  strokeWidth="2"
                  initial={{ scale: 1, opacity: 0.8 }}
                  animate={{ scale: 3, opacity: 0 }}
                  transition={{ duration: 0.8, ease: 'easeOut' }}
                />
              )}

              {/* Gate Glow */}
              {isPassed && (
                <motion.circle
                  cx={`${xPercent}%`}
                  cy="50%"
                  r="16"
                  fill="url(#gateGlow)"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: [0.3, 0.6, 0.3] }}
                  transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
                />
              )}

              {/* Label */}
              <text
                x={`${xPercent}%`}
                y="85%"
                textAnchor="middle"
                className="text-[10px] md:text-xs font-mono tracking-wider fill-slate-600"
                style={{
                  fill: isPassed ? 'rgba(147, 197, 253, 0.8)' : 'rgba(100, 116, 139, 0.5)',
                }}
              >
                {threshold}%
              </text>
            </g>
          )
        })}

        {/* Glow Gradient */}
        <defs>
          <radialGradient id="gateGlow">
            <stop offset="0%" stopColor="rgba(59, 130, 246, 0.4)" />
            <stop offset="100%" stopColor="transparent" />
          </radialGradient>
        </defs>
      </svg>
    </div>
  )
}
