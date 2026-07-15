import { useEffect, useRef } from 'react'
import { CloseWindow, InitWindow, SetMainLoop, SetTargetFPS } from './engine'

interface GameCanvasProps {
  width: number
  height: number
  title?: string
  targetFPS?: number
  /** Called once after InitWindow(); return the per-frame update+draw callback (raylib's UpdateDrawFrame). */
  onInit: () => () => void
}

export default function GameCanvas({ width, height, title = 'Game', targetFPS = 60, onInit }: GameCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return

    InitWindow(width, height, title, canvas)
    SetTargetFPS(targetFPS)

    const updateDrawFrame = onInit()
    SetMainLoop(updateDrawFrame)

    return () => {
      CloseWindow()
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  return (
    <canvas
      ref={canvasRef}
      width={width}
      height={height}
      style={{ outline: 'none', imageRendering: 'pixelated' }}
    />
  )
}
