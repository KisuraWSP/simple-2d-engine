import { getDrawingContext } from './core'
import { colorToCss, BLACK } from './colors'
import type { Color, Rectangle, Vector2 } from './types'

export function DrawPixel(posX: number, posY: number, color: Color): void {
  const ctx = getDrawingContext()
  ctx.fillStyle = colorToCss(color)
  ctx.fillRect(posX, posY, 1, 1)
}

export function DrawLine(startX: number, startY: number, endX: number, endY: number, color: Color): void {
  DrawLineEx({ x: startX, y: startY }, { x: endX, y: endY }, 1, color)
}

export function DrawLineEx(startPos: Vector2, endPos: Vector2, thick: number, color: Color): void {
  const ctx = getDrawingContext()
  ctx.strokeStyle = colorToCss(color)
  ctx.lineWidth = thick
  ctx.beginPath()
  ctx.moveTo(startPos.x, startPos.y)
  ctx.lineTo(endPos.x, endPos.y)
  ctx.stroke()
}

export function DrawCircle(centerX: number, centerY: number, radius: number, color: Color): void {
  const ctx = getDrawingContext()
  ctx.fillStyle = colorToCss(color)
  ctx.beginPath()
  ctx.arc(centerX, centerY, radius, 0, Math.PI * 2)
  ctx.fill()
}

export function DrawCircleLines(centerX: number, centerY: number, radius: number, color: Color): void {
  const ctx = getDrawingContext()
  ctx.strokeStyle = colorToCss(color)
  ctx.lineWidth = 1
  ctx.beginPath()
  ctx.arc(centerX, centerY, radius, 0, Math.PI * 2)
  ctx.stroke()
}

export function DrawCircleV(center: Vector2, radius: number, color: Color): void {
  DrawCircle(center.x, center.y, radius, color)
}

export function DrawRectangle(posX: number, posY: number, width: number, height: number, color: Color): void {
  const ctx = getDrawingContext()
  ctx.fillStyle = colorToCss(color)
  ctx.fillRect(posX, posY, width, height)
}

export function DrawRectangleV(position: Vector2, size: Vector2, color: Color): void {
  DrawRectangle(position.x, position.y, size.x, size.y, color)
}

export function DrawRectangleRec(rec: Rectangle, color: Color): void {
  DrawRectangle(rec.x, rec.y, rec.width, rec.height, color)
}

export function DrawRectangleLines(posX: number, posY: number, width: number, height: number, color: Color): void {
  const ctx = getDrawingContext()
  ctx.strokeStyle = colorToCss(color)
  ctx.lineWidth = 1
  ctx.strokeRect(posX + 0.5, posY + 0.5, width - 1, height - 1)
}

export function DrawRectangleRounded(rec: Rectangle, roundness: number, color: Color): void {
  const ctx = getDrawingContext()
  const radius = Math.min(rec.width, rec.height) * 0.5 * Math.max(0, Math.min(1, roundness))
  ctx.fillStyle = colorToCss(color)
  ctx.beginPath()
  ctx.roundRect(rec.x, rec.y, rec.width, rec.height, radius)
  ctx.fill()
}

export function DrawTriangle(v1: Vector2, v2: Vector2, v3: Vector2, color: Color): void {
  const ctx = getDrawingContext()
  ctx.fillStyle = colorToCss(color)
  ctx.beginPath()
  ctx.moveTo(v1.x, v1.y)
  ctx.lineTo(v2.x, v2.y)
  ctx.lineTo(v3.x, v3.y)
  ctx.closePath()
  ctx.fill()
}

export function DrawEllipse(centerX: number, centerY: number, radiusH: number, radiusV: number, color: Color): void {
  const ctx = getDrawingContext()
  ctx.fillStyle = colorToCss(color)
  ctx.beginPath()
  ctx.ellipse(centerX, centerY, radiusH, radiusV, 0, 0, Math.PI * 2)
  ctx.fill()
}

export function DrawEllipseLines(centerX: number, centerY: number, radiusH: number, radiusV: number, color: Color): void {
  const ctx = getDrawingContext()
  ctx.strokeStyle = colorToCss(color)
  ctx.lineWidth = 1
  ctx.beginPath()
  ctx.ellipse(centerX, centerY, radiusH, radiusV, 0, 0, Math.PI * 2)
  ctx.stroke()
}

/** Draws an annulus between innerRadius and outerRadius, from startAngle to endAngle (degrees). */
export function DrawRing(
  center: Vector2,
  innerRadius: number,
  outerRadius: number,
  startAngleDeg: number,
  endAngleDeg: number,
  color: Color,
): void {
  const ctx = getDrawingContext()
  const start = (startAngleDeg * Math.PI) / 180
  const end = (endAngleDeg * Math.PI) / 180
  ctx.fillStyle = colorToCss(color)
  ctx.beginPath()
  ctx.arc(center.x, center.y, outerRadius, start, end)
  ctx.arc(center.x, center.y, innerRadius, end, start, true)
  ctx.closePath()
  ctx.fill()
}

export function DrawPoly(center: Vector2, sides: number, radius: number, rotationDeg: number, color: Color): void {
  const ctx = getDrawingContext()
  const rotation = (rotationDeg * Math.PI) / 180
  ctx.fillStyle = colorToCss(color)
  ctx.beginPath()
  for (let i = 0; i < sides; i++) {
    const angle = rotation + (i / sides) * Math.PI * 2
    const x = center.x + Math.cos(angle) * radius
    const y = center.y + Math.sin(angle) * radius
    if (i === 0) ctx.moveTo(x, y)
    else ctx.lineTo(x, y)
  }
  ctx.closePath()
  ctx.fill()
}

export function DrawText(text: string, posX: number, posY: number, fontSize: number, color: Color = BLACK): void {
  const ctx = getDrawingContext()
  ctx.fillStyle = colorToCss(color)
  ctx.font = `${fontSize}px monospace`
  ctx.textBaseline = 'top'
  ctx.fillText(text, posX, posY)
}

export function MeasureText(text: string, fontSize: number): number {
  const ctx = getDrawingContext()
  ctx.font = `${fontSize}px monospace`
  return ctx.measureText(text).width
}

export function DrawFPS(posX: number, posY: number, fps: number): void {
  DrawText(`${fps} FPS`, posX, posY, 20, { r: 0, g: 228, b: 48, a: 255 })
}

export function CheckCollisionRecs(rec1: Rectangle, rec2: Rectangle): boolean {
  return (
    rec1.x < rec2.x + rec2.width &&
    rec1.x + rec1.width > rec2.x &&
    rec1.y < rec2.y + rec2.height &&
    rec1.y + rec1.height > rec2.y
  )
}

export function CheckCollisionCircles(center1: Vector2, radius1: number, center2: Vector2, radius2: number): boolean {
  const dx = center2.x - center1.x
  const dy = center2.y - center1.y
  const distSq = dx * dx + dy * dy
  const radiusSum = radius1 + radius2
  return distSq <= radiusSum * radiusSum
}

export function CheckCollisionPointRec(point: Vector2, rec: Rectangle): boolean {
  return point.x >= rec.x && point.x <= rec.x + rec.width && point.y >= rec.y && point.y <= rec.y + rec.height
}

export function CheckCollisionPointCircle(point: Vector2, center: Vector2, radius: number): boolean {
  const dx = point.x - center.x
  const dy = point.y - center.y
  return dx * dx + dy * dy <= radius * radius
}

export function CheckCollisionCircleRec(center: Vector2, radius: number, rec: Rectangle): boolean {
  const closestX = Math.max(rec.x, Math.min(center.x, rec.x + rec.width))
  const closestY = Math.max(rec.y, Math.min(center.y, rec.y + rec.height))
  const dx = center.x - closestX
  const dy = center.y - closestY
  return dx * dx + dy * dy <= radius * radius
}
