import { getDrawingContext } from './core'
import type { Color, Rectangle, Vector2 } from './types'

export interface Texture2D {
  image: HTMLImageElement
  width: number
  height: number
  ready: boolean
}

/** Equivalent of raylib's LoadTexture(). Loading is async on the web, so check IsTextureReady() before drawing. */
export function LoadTexture(path: string): Texture2D {
  const image = new Image()
  const texture: Texture2D = { image, width: 0, height: 0, ready: false }
  image.onload = () => {
    texture.width = image.naturalWidth
    texture.height = image.naturalHeight
    texture.ready = true
  }
  image.onerror = () => {
    console.error(`Failed to load texture "${path}"`)
  }
  image.src = path
  return texture
}

export function IsTextureReady(texture: Texture2D): boolean {
  return texture.ready
}

export function UnloadTexture(texture: Texture2D): void {
  texture.image.src = ''
  texture.ready = false
}

// Canvas has no per-draw color-multiply; only alpha compositing is applied
// from `tint`, so a non-white tint dims rather than recolors the sprite.
function applyTintAlpha(ctx: CanvasRenderingContext2D, tint: Color): void {
  ctx.globalAlpha = tint.a / 255
}

export function DrawTexture(texture: Texture2D, posX: number, posY: number, tint: Color): void {
  if (!texture.ready) return
  const ctx = getDrawingContext()
  applyTintAlpha(ctx, tint)
  ctx.drawImage(texture.image, posX, posY)
  ctx.globalAlpha = 1
}

export function DrawTextureV(texture: Texture2D, position: Vector2, tint: Color): void {
  DrawTexture(texture, position.x, position.y, tint)
}

export function DrawTextureEx(
  texture: Texture2D,
  position: Vector2,
  rotation: number,
  scale: number,
  tint: Color,
): void {
  if (!texture.ready) return
  const ctx = getDrawingContext()
  ctx.save()
  applyTintAlpha(ctx, tint)
  ctx.translate(position.x, position.y)
  ctx.rotate((rotation * Math.PI) / 180)
  ctx.drawImage(texture.image, 0, 0, texture.width * scale, texture.height * scale)
  ctx.restore()
}

/** Draws a sub-rectangle of the texture (sprite-sheet frame) at `position`. */
export function DrawTextureRec(texture: Texture2D, source: Rectangle, position: Vector2, tint: Color): void {
  if (!texture.ready) return
  const ctx = getDrawingContext()
  applyTintAlpha(ctx, tint)
  ctx.drawImage(
    texture.image,
    source.x,
    source.y,
    source.width,
    source.height,
    position.x,
    position.y,
    source.width,
    source.height,
  )
  ctx.globalAlpha = 1
}

/** Full control: source crop, destination rect, rotation origin (in dest-space) and rotation in degrees. */
export function DrawTexturePro(
  texture: Texture2D,
  source: Rectangle,
  dest: Rectangle,
  origin: Vector2,
  rotation: number,
  tint: Color,
): void {
  if (!texture.ready) return
  const ctx = getDrawingContext()
  ctx.save()
  applyTintAlpha(ctx, tint)
  ctx.translate(dest.x, dest.y)
  ctx.rotate((rotation * Math.PI) / 180)
  ctx.drawImage(
    texture.image,
    source.x,
    source.y,
    source.width,
    source.height,
    -origin.x,
    -origin.y,
    dest.width,
    dest.height,
  )
  ctx.restore()
}
