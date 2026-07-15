import type { Vector2 } from './types'

export function Vector2Zero(): Vector2 {
  return { x: 0, y: 0 }
}

export function Vector2Add(v1: Vector2, v2: Vector2): Vector2 {
  return { x: v1.x + v2.x, y: v1.y + v2.y }
}

export function Vector2Subtract(v1: Vector2, v2: Vector2): Vector2 {
  return { x: v1.x - v2.x, y: v1.y - v2.y }
}

export function Vector2Scale(v: Vector2, scale: number): Vector2 {
  return { x: v.x * scale, y: v.y * scale }
}

export function Vector2Length(v: Vector2): number {
  return Math.sqrt(v.x * v.x + v.y * v.y)
}

export function Vector2Distance(v1: Vector2, v2: Vector2): number {
  return Vector2Length(Vector2Subtract(v2, v1))
}

export function Vector2Normalize(v: Vector2): Vector2 {
  const length = Vector2Length(v)
  if (length === 0) return { x: 0, y: 0 }
  return Vector2Scale(v, 1 / length)
}

export function Vector2Lerp(v1: Vector2, v2: Vector2, amount: number): Vector2 {
  return {
    x: v1.x + (v2.x - v1.x) * amount,
    y: v1.y + (v2.y - v1.y) * amount,
  }
}

export function Clamp(value: number, min: number, max: number): number {
  return Math.max(min, Math.min(max, value))
}

export function Lerp(start: number, end: number, amount: number): number {
  return start + (end - start) * amount
}
