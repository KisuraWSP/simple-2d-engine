import { attachInput, detachInput, endInputFrame } from './input'
import { colorToCss } from './colors'
import type { Color } from './types'

interface WindowState {
  canvas: HTMLCanvasElement
  ctx: CanvasRenderingContext2D
  width: number
  height: number
  startTime: number
  lastFrameTime: number
  frameTime: number
  targetFPS: number
  fps: number
  fpsAccumulator: number
  fpsFrameCount: number
  shouldClose: boolean
  rafHandle: number | null
}

let win: WindowState | null = null

function requireWindow(): WindowState {
  if (!win) {
    throw new Error('InitWindow() must be called before using the engine API.')
  }
  return win
}

/** Equivalent of raylib's InitWindow(width, height, title). */
export function InitWindow(width: number, height: number, title: string, canvas: HTMLCanvasElement): void {
  const ctx = canvas.getContext('2d')
  if (!ctx) {
    throw new Error('Failed to acquire a 2D rendering context for the canvas.')
  }

  canvas.width = width
  canvas.height = height

  const ownerDocument = canvas.ownerDocument
  if (ownerDocument?.defaultView) {
    ownerDocument.defaultView.document.title = title
  }

  const now = performance.now()
  win = {
    canvas,
    ctx,
    width,
    height,
    startTime: now,
    lastFrameTime: now,
    frameTime: 0,
    targetFPS: 0,
    fps: 0,
    fpsAccumulator: 0,
    fpsFrameCount: 0,
    shouldClose: false,
    rafHandle: null,
  }

  attachInput(canvas)
}

/** Equivalent of raylib's CloseWindow(). Stops the loop and releases listeners. */
export function CloseWindow(): void {
  if (!win) return
  if (win.rafHandle !== null) {
    cancelAnimationFrame(win.rafHandle)
  }
  detachInput(win.canvas)
  win = null
}

/** Equivalent of raylib's WindowShouldClose(). */
export function WindowShouldClose(): boolean {
  return requireWindow().shouldClose
}

/** Requests that the loop stop on the next frame boundary, mirroring pressing ESC/closing the window in raylib. */
export function RequestClose(): void {
  requireWindow().shouldClose = true
}

export function SetTargetFPS(fps: number): void {
  requireWindow().targetFPS = fps
}

export function GetFPS(): number {
  return requireWindow().fps
}

/** Delta time (seconds) between the previous frame and this one. */
export function GetFrameTime(): number {
  return requireWindow().frameTime
}

/** Seconds elapsed since InitWindow() was called. */
export function GetTime(): number {
  const w = requireWindow()
  return (performance.now() - w.startTime) / 1000
}

export function GetScreenWidth(): number {
  return requireWindow().width
}

export function GetScreenHeight(): number {
  return requireWindow().height
}

/** Internal: the live 2D context, used by the drawing module. */
export function getDrawingContext(): CanvasRenderingContext2D {
  return requireWindow().ctx
}

/** Equivalent of raylib's GetRandomValue(): an integer in [min, max], inclusive. */
export function GetRandomValue(min: number, max: number): number {
  return Math.floor(Math.random() * (max - min + 1)) + min
}

export function BeginDrawing(): void {
  // Canvas 2D draws immediately, so BeginDrawing exists purely for API
  // parity with raylib's begin/end-drawing bracket.
}

export function EndDrawing(): void {
  const w = requireWindow()
  const now = performance.now()
  w.frameTime = (now - w.lastFrameTime) / 1000
  w.lastFrameTime = now

  w.fpsAccumulator += w.frameTime
  w.fpsFrameCount += 1
  if (w.fpsAccumulator >= 0.5) {
    w.fps = Math.round(w.fpsFrameCount / w.fpsAccumulator)
    w.fpsAccumulator = 0
    w.fpsFrameCount = 0
  }

  endInputFrame()
}

export function ClearBackground(color: Color): void {
  const w = requireWindow()
  w.ctx.fillStyle = colorToCss(color)
  w.ctx.fillRect(0, 0, w.width, w.height)
}

/**
 * Equivalent of raylib's web/emscripten idiom: instead of a blocking
 * `while (!WindowShouldClose())` loop, the caller hands a per-frame
 * callback to the browser's own loop (see emscripten_set_main_loop).
 */
export function SetMainLoop(updateDrawFrame: () => void): void {
  const w = requireWindow()
  let lastTick = performance.now()

  const tick = (now: number) => {
    if (!win || win.shouldClose) return

    const minDelta = win.targetFPS > 0 ? 1000 / win.targetFPS : 0
    if (now - lastTick >= minDelta) {
      lastTick = now
      updateDrawFrame()
    }

    win.rafHandle = requestAnimationFrame(tick)
  }

  w.rafHandle = requestAnimationFrame(tick)
}
