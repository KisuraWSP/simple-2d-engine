import { getDrawingContext } from './core'
import type { Vector2 } from './types'

export interface Camera2D {
  /** World-space point the camera is looking at. */
  target: Vector2
  /** Screen-space point that `target` is drawn at (usually screen center). */
  offset: Vector2
  /** Rotation in degrees, around `target`. */
  rotation: number
  zoom: number
}

/**
 * Pushes a canvas transform so every draw call between this and EndMode2D()
 * is expressed in world coordinates instead of screen coordinates.
 */
export function BeginMode2D(camera: Camera2D): void {
  const ctx = getDrawingContext()
  ctx.save()
  ctx.translate(camera.offset.x, camera.offset.y)
  ctx.rotate((camera.rotation * Math.PI) / 180)
  ctx.scale(camera.zoom, camera.zoom)
  ctx.translate(-camera.target.x, -camera.target.y)
}

export function EndMode2D(): void {
  getDrawingContext().restore()
}

export function GetWorldToScreen2D(position: Vector2, camera: Camera2D): Vector2 {
  const dx = position.x - camera.target.x
  const dy = position.y - camera.target.y
  const rad = (camera.rotation * Math.PI) / 180
  const cos = Math.cos(rad)
  const sin = Math.sin(rad)
  return {
    x: (dx * cos - dy * sin) * camera.zoom + camera.offset.x,
    y: (dx * sin + dy * cos) * camera.zoom + camera.offset.y,
  }
}

export function GetScreenToWorld2D(position: Vector2, camera: Camera2D): Vector2 {
  const dx = (position.x - camera.offset.x) / camera.zoom
  const dy = (position.y - camera.offset.y) / camera.zoom
  const rad = (-camera.rotation * Math.PI) / 180
  const cos = Math.cos(rad)
  const sin = Math.sin(rad)
  return {
    x: dx * cos - dy * sin + camera.target.x,
    y: dx * sin + dy * cos + camera.target.y,
  }
}
