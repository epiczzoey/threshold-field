"use client"

import { useState, useEffect, useRef } from 'react'
import type { ThresholdState } from '@/lib/types'

const THRESHOLDS = [25, 50, 75, 100]
const DURATION_MS = 10000 // 10초

export function useThresholdField() {
  const [state, setState] = useState<ThresholdState>({
    initialResource: 100,
    progress: 0,
    remainingResource: 100,
    consumedResource: 0,
    status: 'idle',
    currentThreshold: 0,
    transitionRate: 1,
  })

  const animationFrameRef = useRef<number | undefined>(undefined)
  const startTimeRef = useRef<number>(0)
  const pausedProgressRef = useRef<number>(0)

  useEffect(() => {
    if (state.status !== 'running') {
      if (animationFrameRef.current) {
        cancelAnimationFrame(animationFrameRef.current)
      }
      return
    }

    const animate = (timestamp: number) => {
      if (!startTimeRef.current) {
        startTimeRef.current = timestamp
      }

      const elapsed = timestamp - startTimeRef.current
      const newProgress = Math.min((elapsed / DURATION_MS) * 100 + pausedProgressRef.current, 100)

      // 현재 threshold 계산
      let currentThreshold = 0
      for (const threshold of THRESHOLDS) {
        if (newProgress >= threshold) {
          currentThreshold = threshold
        }
      }

      setState(prev => ({
        ...prev,
        progress: newProgress,
        remainingResource: 100 - newProgress,
        consumedResource: newProgress,
        currentThreshold,
        status: newProgress >= 100 ? 'completed' : 'running',
      }))

      if (newProgress < 100) {
        animationFrameRef.current = requestAnimationFrame(animate)
      }
    }

    animationFrameRef.current = requestAnimationFrame(animate)

    return () => {
      if (animationFrameRef.current) {
        cancelAnimationFrame(animationFrameRef.current)
      }
    }
  }, [state.status])

  const start = () => {
    startTimeRef.current = 0
    pausedProgressRef.current = 0
    setState(prev => ({ ...prev, status: 'running', progress: 0, currentThreshold: 0 }))
  }

  const pause = () => {
    pausedProgressRef.current = state.progress
    setState(prev => ({ ...prev, status: 'paused' }))
  }

  const resume = () => {
    startTimeRef.current = 0
    setState(prev => ({ ...prev, status: 'running' }))
  }

  const reset = () => {
    startTimeRef.current = 0
    pausedProgressRef.current = 0
    setState({
      initialResource: 100,
      progress: 0,
      remainingResource: 100,
      consumedResource: 0,
      status: 'idle',
      currentThreshold: 0,
      transitionRate: 1,
    })
  }

  return { state, start, pause, resume, reset, thresholds: THRESHOLDS }
}
