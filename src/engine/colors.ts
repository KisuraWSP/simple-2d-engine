import type { Color } from './types'

function rgba(r: number, g: number, b: number, a = 255): Color {
  return { r, g, b, a }
}

// Same palette raylib ships in raylib.h.
export const LIGHTGRAY: Color = rgba(200, 200, 200)
export const GRAY: Color = rgba(130, 130, 130)
export const DARKGRAY: Color = rgba(80, 80, 80)
export const YELLOW: Color = rgba(253, 249, 0)
export const GOLD: Color = rgba(255, 203, 0)
export const ORANGE: Color = rgba(255, 161, 0)
export const PINK: Color = rgba(255, 109, 194)
export const RED: Color = rgba(230, 41, 55)
export const MAROON: Color = rgba(190, 33, 55)
export const GREEN: Color = rgba(0, 228, 48)
export const LIME: Color = rgba(0, 158, 47)
export const DARKGREEN: Color = rgba(0, 117, 44)
export const SKYBLUE: Color = rgba(102, 191, 255)
export const BLUE: Color = rgba(0, 121, 241)
export const DARKBLUE: Color = rgba(0, 82, 172)
export const PURPLE: Color = rgba(200, 122, 255)
export const VIOLET: Color = rgba(135, 60, 190)
export const DARKPURPLE: Color = rgba(112, 31, 126)
export const BEIGE: Color = rgba(211, 176, 131)
export const BROWN: Color = rgba(127, 106, 79)
export const DARKBROWN: Color = rgba(76, 63, 47)
export const WHITE: Color = rgba(255, 255, 255)
export const BLACK: Color = rgba(0, 0, 0)
export const BLANK: Color = rgba(0, 0, 0, 0)
export const MAGENTA: Color = rgba(255, 0, 255)
export const RAYWHITE: Color = rgba(245, 245, 245)

export function colorToCss(color: Color): string {
  return `rgba(${color.r}, ${color.g}, ${color.b}, ${color.a / 255})`
}

export function Fade(color: Color, alpha: number): Color {
  const clamped = Math.max(0, Math.min(1, alpha))
  return { ...color, a: Math.round(255 * clamped) }
}

export function ColorAlpha(color: Color, alpha: number): Color {
  return Fade(color, alpha)
}
