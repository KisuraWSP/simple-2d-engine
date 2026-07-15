import type { Vector2 } from './types'
import type { KeyboardKey, MouseButton } from './keys'

const keysDown = new Set<string>()
const keysPressed = new Set<string>()
const keysReleased = new Set<string>()

const mouseButtonsDown = new Set<number>()
const mouseButtonsPressed = new Set<number>()
const mouseButtonsReleased = new Set<number>()

let mousePosition: Vector2 = { x: 0, y: 0 }
let mouseWheelMove = 0
let attachedCanvas: HTMLCanvasElement | null = null

function onKeyDown(e: KeyboardEvent) {
  if (!keysDown.has(e.code)) {
    keysPressed.add(e.code)
  }
  keysDown.add(e.code)
}

function onKeyUp(e: KeyboardEvent) {
  keysDown.delete(e.code)
  keysReleased.add(e.code)
}

function onMouseMove(e: MouseEvent) {
  if (!attachedCanvas) return
  const rect = attachedCanvas.getBoundingClientRect()
  mousePosition = { x: e.clientX - rect.left, y: e.clientY - rect.top }
}

function onMouseDown(e: MouseEvent) {
  if (!mouseButtonsDown.has(e.button)) {
    mouseButtonsPressed.add(e.button)
  }
  mouseButtonsDown.add(e.button)
}

function onMouseUp(e: MouseEvent) {
  mouseButtonsDown.delete(e.button)
  mouseButtonsReleased.add(e.button)
}

function onWheel(e: WheelEvent) {
  mouseWheelMove += -Math.sign(e.deltaY)
  e.preventDefault()
}

function onContextMenu(e: MouseEvent) {
  e.preventDefault()
}

/** Internal: wires DOM listeners for a canvas. Called by InitWindow(). */
export function attachInput(canvas: HTMLCanvasElement): void {
  attachedCanvas = canvas
  canvas.tabIndex = 0
  window.addEventListener('keydown', onKeyDown)
  window.addEventListener('keyup', onKeyUp)
  canvas.addEventListener('mousemove', onMouseMove)
  canvas.addEventListener('mousedown', onMouseDown)
  canvas.addEventListener('mouseup', onMouseUp)
  canvas.addEventListener('wheel', onWheel, { passive: false })
  canvas.addEventListener('contextmenu', onContextMenu)
}

/** Internal: tears down DOM listeners. Called by CloseWindow(). */
export function detachInput(canvas: HTMLCanvasElement): void {
  window.removeEventListener('keydown', onKeyDown)
  window.removeEventListener('keyup', onKeyUp)
  canvas.removeEventListener('mousemove', onMouseMove)
  canvas.removeEventListener('mousedown', onMouseDown)
  canvas.removeEventListener('mouseup', onMouseUp)
  canvas.removeEventListener('wheel', onWheel)
  canvas.removeEventListener('contextmenu', onContextMenu)
  attachedCanvas = null
  keysDown.clear()
  keysPressed.clear()
  keysReleased.clear()
  mouseButtonsDown.clear()
  mouseButtonsPressed.clear()
  mouseButtonsReleased.clear()
}

/** Internal: clears the per-frame "pressed"/"released" edge sets. Called by EndDrawing(). */
export function endInputFrame(): void {
  keysPressed.clear()
  keysReleased.clear()
  mouseButtonsPressed.clear()
  mouseButtonsReleased.clear()
  mouseWheelMove = 0
}

export function IsKeyDown(key: KeyboardKey): boolean {
  return keysDown.has(key)
}

export function IsKeyUp(key: KeyboardKey): boolean {
  return !keysDown.has(key)
}

export function IsKeyPressed(key: KeyboardKey): boolean {
  return keysPressed.has(key)
}

export function IsKeyReleased(key: KeyboardKey): boolean {
  return keysReleased.has(key)
}

export function GetMousePosition(): Vector2 {
  return { ...mousePosition }
}

export function GetMouseX(): number {
  return mousePosition.x
}

export function GetMouseY(): number {
  return mousePosition.y
}

export function GetMouseWheelMove(): number {
  return mouseWheelMove
}

export function IsMouseButtonDown(button: MouseButton): boolean {
  return mouseButtonsDown.has(button)
}

export function IsMouseButtonPressed(button: MouseButton): boolean {
  return mouseButtonsPressed.has(button)
}

export function IsMouseButtonReleased(button: MouseButton): boolean {
  return mouseButtonsReleased.has(button)
}
