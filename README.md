# Simple 2D Engine

A small 2D game engine built on the HTML5 Canvas API, wrapped in a
React + TypeScript + Vite + Electron shell. The API is deliberately shaped
after **[raylib](https://www.raylib.com/)** — same function names, same
`InitWindow` → `BeginDrawing`/`EndDrawing` structure, same color palette —
so anything you already know from raylib carries over directly.

All credit for the API design and naming conventions goes to the
[raylib project](https://github.com/raysan5/raylib) and its author,
Ramon Santamaria (@raysan5). This is not raylib itself (there's no native
binding here — it's a from-scratch Canvas 2D implementation), just an
API modeled closely on it for the web.

## Two demos included

- **Breakout** — paddle/ball/bricks, showing input polling and rectangle/circle collision.
- **Explorer** — a top-down coin collector showing off `Camera2D` (smooth-follow scrolling), procedurally generated textures drawn with `DrawTexturePro`, and synthesized sound effects.

Switch between them with the buttons above the canvas.

## Engine API (`src/engine/`)

| Module | Raylib-style exports |
| --- | --- |
| `core.ts` | `InitWindow`, `CloseWindow`, `WindowShouldClose`, `SetTargetFPS`, `GetFPS`, `GetFrameTime`, `GetTime`, `BeginDrawing`/`EndDrawing`, `ClearBackground`, `SetMainLoop`, `GetRandomValue` |
| `input.ts` | `IsKeyDown`/`IsKeyPressed`/`IsKeyReleased`, `GetMousePosition`, `IsMouseButtonDown`/`Pressed`/`Released`, `GetMouseWheelMove`, `IsGamepadAvailable`, `IsGamepadButtonDown`/`Pressed`/`Released`, `GetGamepadAxisMovement` |
| `shapes.ts` | `DrawRectangle`, `DrawCircle`, `DrawEllipse`, `DrawRing`, `DrawLine`, `DrawTriangle`, `DrawPoly`, `DrawText`, `DrawFPS`, `CheckCollisionRecs`/`Circles`/`CircleRec`/`PointRec`/`PointCircle` |
| `colors.ts` | raylib's full color palette (`RAYWHITE`, `MAROON`, `SKYBLUE`, ...) plus `Fade`, `ColorAlpha`, `ColorBrightness`, `ColorTint`, `GetColor`/`ColorToInt` |
| `keys.ts` | `KeyboardKey` / `MouseButton` / `GamepadButton` / `GamepadAxis` enums |
| `raymath.ts` | `Vector2Add`/`Subtract`/`Scale`/`Normalize`/`Lerp`/`Rotate`/`MoveTowards`/`Reflect`/`Angle`/`Negate`/`Equals`, `Clamp`, `Lerp` |
| `camera.ts` | `Camera2D`, `BeginMode2D`/`EndMode2D`, `GetWorldToScreen2D`/`GetScreenToWorld2D` |
| `textures.ts` | `Texture2D`, `LoadTexture`, `IsTextureReady`, `DrawTexture`/`DrawTextureV`/`DrawTextureEx`/`DrawTextureRec`/`DrawTexturePro` |
| `audio.ts` | `InitAudioDevice`, `LoadSound`, `PlaySound`, `StopSound`, `SetSoundVolume`, `IsSoundPlaying` |

A minimal game loop looks like this:

```ts
import { BeginDrawing, ClearBackground, DrawCircle, EndDrawing, GetFrameTime, InitWindow, RAYWHITE, RED, SetMainLoop, SetTargetFPS } from './engine'

InitWindow(800, 450, 'My Game', canvas)
SetTargetFPS(60)

function UpdateDrawFrame() {
  const dt = GetFrameTime()

  BeginDrawing()
  ClearBackground(RAYWHITE)
  DrawCircle(400, 225, 40, RED)
  EndDrawing()
}

SetMainLoop(UpdateDrawFrame)
```

Note one deliberate difference from raylib: instead of a blocking
`while (!WindowShouldClose())` loop, `SetMainLoop` hands your per-frame
callback to `requestAnimationFrame` — the same pattern raylib itself uses
under `emscripten_set_main_loop` when compiled to the web.

## Getting started

```bash
npm install
npm run dev      # Vite + Electron dev server
npm run build     # type-check, build the renderer, package with electron-builder
npm run lint
```

## Stack

Vite, React, TypeScript, Electron — see [package.json](package.json) for versions.
