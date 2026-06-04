"use client"

import { useThresholdField } from '@/lib/hooks/useThresholdField'
import { SourcePoint } from './SourcePoint'
import { TargetPoint } from './TargetPoint'
import { ThresholdGates } from './ThresholdGates'
import { EnergyWave } from './EnergyWave'
import { FieldGrid } from './FieldGrid'
import { Controls } from './Controls'
import { StateMarker } from './StateMarker'
import { motion } from 'motion/react'

export function EnergyField() {
  const { state, start, pause, resume, reset, thresholds } = useThresholdField()

  return (
    <div className="min-h-screen bg-gradient-to-br from-black via-slate-950 to-black flex items-center justify-center p-4 md:p-8">
      <div className="w-full max-w-7xl">
        {/* Title */}
        <motion.div
          className="text-center mb-12 md:mb-16"
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
        >
          <h1 className="text-4xl md:text-6xl font-extralight tracking-tight text-slate-100 mb-3">
            Threshold Field
          </h1>
          <p className="text-xs md:text-sm tracking-[0.4em] text-slate-600 uppercase">
            Multi-Phase Energy Transfer System
          </p>
        </motion.div>

        {/* Energy Field Container */}
        <motion.div
          className="relative w-full mx-auto mb-12 md:mb-16"
          style={{ height: '600px' }}
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
        >
          {/* Background Field Grid */}
          <FieldGrid isActive={state.status === 'running'} progress={state.progress} />

          {/* Source Point (A) */}
          <div className="absolute left-[10%] top-1/2 -translate-y-1/2">
            <SourcePoint
              isActive={state.status !== 'idle'}
              isStarting={state.status === 'running' && state.progress < 5}
            />
          </div>

          {/* Target Point (B) */}
          <div className="absolute right-[10%] top-1/2 -translate-y-1/2">
            <TargetPoint
              isActive={state.status === 'running' || state.status === 'completed'}
              isCompleted={state.status === 'completed'}
              progress={state.progress}
            />
          </div>

          {/* Threshold Gates */}
          <ThresholdGates
            thresholds={thresholds}
            currentProgress={state.progress}
            currentThreshold={state.currentThreshold}
            status={state.status}
          />

          {/* Energy Wave */}
          {(state.status === 'running' || state.status === 'paused') && (
            <EnergyWave
              progress={state.progress}
              isPaused={state.status === 'paused'}
              currentThreshold={state.currentThreshold}
            />
          )}

          {/* Completion Merge Effect */}
          {state.status === 'completed' && (
            <motion.div
              className="absolute inset-0 pointer-events-none"
              initial={{ opacity: 0 }}
              animate={{ opacity: [0, 0.6, 0] }}
              transition={{ duration: 1.5, ease: 'easeOut' }}
            >
              <div
                className="absolute inset-0"
                style={{
                  background:
                    'radial-gradient(ellipse 60% 40% at 50% 50%, rgba(59, 130, 246, 0.3) 0%, transparent 70%)',
                  filter: 'blur(40px)',
                }}
              />
            </motion.div>
          )}
        </motion.div>

        {/* State Marker */}
        <StateMarker
          status={state.status}
          progress={state.progress}
          currentThreshold={state.currentThreshold}
        />

        {/* Controls */}
        <Controls
          status={state.status}
          progress={state.progress}
          onStart={start}
          onPause={pause}
          onResume={resume}
          onReset={reset}
        />

        {/* Footer Info */}
        <motion.div
          className="text-center mt-12 md:mt-16 text-xs text-slate-700 space-y-1"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.6 }}
        >
          <p>Energy progresses through threshold gates at 25%, 50%, 75%, and 100%</p>
          <p className="text-slate-800">
            Remaining: {state.remainingResource.toFixed(1)} / Consumed: {state.consumedResource.toFixed(1)}
          </p>
        </motion.div>
      </div>
    </div>
  )
}
