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

export function Vector2Negate(v: Vector2): Vector2 {
  return { x: -v.x, y: -v.y }
}

export function Vector2Equals(v1: Vector2, v2: Vector2): boolean {
  return v1.x === v2.x && v1.y === v2.y
}

/** Angle of v, in radians, matching raylib's atan2-based Vector2Angle(). */
export function Vector2Angle(v1: Vector2, v2: Vector2): number {
  return Math.atan2(v2.y - v1.y, v2.x - v1.x)
}

export function Vector2Rotate(v: Vector2, angleRad: number): Vector2 {
  const cos = Math.cos(angleRad)
  const sin = Math.sin(angleRad)
  return { x: v.x * cos - v.y * sin, y: v.x * sin + v.y * cos }
}

/** Moves v toward target by at most maxDistance, without overshooting. */
export function Vector2MoveTowards(v: Vector2, target: Vector2, maxDistance: number): Vector2 {
  const dx = target.x - v.x
  const dy = target.y - v.y
  const distSq = dx * dx + dy * dy
  if (distSq === 0 || (maxDistance >= 0 && distSq <= maxDistance * maxDistance)) return { ...target }
  const dist = Math.sqrt(distSq)
  return { x: v.x + (dx / dist) * maxDistance, y: v.y + (dy / dist) * maxDistance }
}

/** Reflects v around a (normalized) surface normal. */
export function Vector2Reflect(v: Vector2, normal: Vector2): Vector2 {
  const dot = v.x * normal.x + v.y * normal.y
  return { x: v.x - 2 * normal.x * dot, y: v.y - 2 * normal.y * dot }
}

export function Clamp(value: number, min: number, max: number): number {
  return Math.max(min, Math.min(max, value))
}

export function Lerp(start: number, end: number, amount: number): number {
  return start + (end - start) * amount
}
