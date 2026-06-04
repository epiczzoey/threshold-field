export type ThresholdStatus = 'idle' | 'running' | 'paused' | 'completed'

export interface ThresholdState {
  initialResource: number
  progress: number // 0-100
  remainingResource: number
  consumedResource: number
  status: ThresholdStatus
  currentThreshold: number // 0, 25, 50, 75, or 100
  transitionRate: number
}

export interface ThresholdGate {
  value: number // 25, 50, 75, 100
  isActive: boolean
  isPassed: boolean
  label: string
}

export interface EnergyWave {
  id: number
  position: number // 0-100
  intensity: number
  phase: number
}
