// A top-down "collect the coins" demo showcasing Camera2D, textures and audio.
import {
  BeginDrawing,
  BeginMode2D,
  type Camera2D,
  CheckCollisionCircles,
  ClearBackground,
  DARKGRAY,
  DrawCircleV,
  DrawFPS,
  DrawLine,
  DrawText,
  DrawTexturePro,
  EndDrawing,
  EndMode2D,
  GetAudioContext,
  GetFPS,
  GetFrameTime,
  GetRandomValue,
  GetScreenHeight,
  GetScreenWidth,
  GetTime,
  InitAudioDevice,
  IsKeyDown,
  IsTextureReady,
  KeyboardKey,
  LoadSoundFromBuffer,
  LoadTexture,
  PlaySound,
  RAYWHITE,
  SKYBLUE,
  Vector2Lerp,
  WHITE,
  type Rectangle,
  type Sound,
  type Texture2D,
  type Vector2,
} from '../engine'

const WORLD_WIDTH = 2400
const WORLD_HEIGHT = 1800
const GRID_SPACING = 100
const PLAYER_SPEED = 260
const PLAYER_RADIUS = 14
const COIN_COUNT = 24
const COIN_SIZE = 28

interface Coin {
  position: Vector2
  seed: number
  collected: boolean
}

function createCoinTexture(): Texture2D {
  const size = 32
  const canvas = document.createElement('canvas')
  canvas.width = size
  canvas.height = size
  const ctx = canvas.getContext('2d')!

  const gradient = ctx.createRadialGradient(size / 2, size / 2, 2, size / 2, size / 2, size / 2)
  gradient.addColorStop(0, '#fff6c8')
  gradient.addColorStop(1, '#d4a017')
  ctx.fillStyle = gradient
  ctx.beginPath()
  ctx.arc(size / 2, size / 2, size / 2 - 2, 0, Math.PI * 2)
  ctx.fill()
  ctx.strokeStyle = '#8a6d00'
  ctx.lineWidth = 2
  ctx.stroke()

  return LoadTexture(canvas.toDataURL())
}

function createPickupSound(): Sound {
  const ctx = GetAudioContext()
  const duration = 0.15
  const length = Math.floor(ctx.sampleRate * duration)
  const buffer = ctx.createBuffer(1, length, ctx.sampleRate)
  const data = buffer.getChannelData(0)
  for (let i = 0; i < length; i++) {
    const t = i / ctx.sampleRate
    const envelope = Math.exp(-t * 18)
    data[i] = Math.sin(2 * Math.PI * 880 * t) * envelope * 0.4
  }
  return LoadSoundFromBuffer(buffer)
}

function spawnCoins(): Coin[] {
  const margin = 60
  const coins: Coin[] = []
  for (let i = 0; i < COIN_COUNT; i++) {
    coins.push({
      position: {
        x: GetRandomValue(margin, WORLD_WIDTH - margin),
        y: GetRandomValue(margin, WORLD_HEIGHT - margin),
      },
      seed: Math.random() * Math.PI * 2,
      collected: false,
    })
  }
  return coins
}

function drawGrid() {
  for (let x = 0; x <= WORLD_WIDTH; x += GRID_SPACING) {
    DrawLine(x, 0, x, WORLD_HEIGHT, { r: 200, g: 220, b: 235, a: 255 })
  }
  for (let y = 0; y <= WORLD_HEIGHT; y += GRID_SPACING) {
    DrawLine(0, y, WORLD_WIDTH, y, { r: 200, g: 220, b: 235, a: 255 })
  }
}

export function createExplorerDemo(): () => void {
  const screenWidth = GetScreenWidth()
  const screenHeight = GetScreenHeight()

  InitAudioDevice()
  const coinTexture = createCoinTexture()
  const pickupSound = createPickupSound()

  const player: Vector2 = { x: WORLD_WIDTH / 2, y: WORLD_HEIGHT / 2 }
  let coins = spawnCoins()
  let score = 0

  const camera: Camera2D = {
    target: { ...player },
    offset: { x: screenWidth / 2, y: screenHeight / 2 },
    rotation: 0,
    zoom: 1,
  }

  function update(dt: number) {
    // Browsers only let audio start after a user gesture; retrying here
    // resumes the context the first time a key is actually pressed.
    InitAudioDevice()

    let dx = 0
    let dy = 0
    if (IsKeyDown(KeyboardKey.KEY_LEFT) || IsKeyDown(KeyboardKey.KEY_A)) dx -= 1
    if (IsKeyDown(KeyboardKey.KEY_RIGHT) || IsKeyDown(KeyboardKey.KEY_D)) dx += 1
    if (IsKeyDown(KeyboardKey.KEY_UP) || IsKeyDown(KeyboardKey.KEY_W)) dy -= 1
    if (IsKeyDown(KeyboardKey.KEY_DOWN) || IsKeyDown(KeyboardKey.KEY_S)) dy += 1

    if (dx !== 0 || dy !== 0) {
      const length = Math.sqrt(dx * dx + dy * dy)
      player.x += (dx / length) * PLAYER_SPEED * dt
      player.y += (dy / length) * PLAYER_SPEED * dt
    }
    player.x = Math.max(PLAYER_RADIUS, Math.min(WORLD_WIDTH - PLAYER_RADIUS, player.x))
    player.y = Math.max(PLAYER_RADIUS, Math.min(WORLD_HEIGHT - PLAYER_RADIUS, player.y))

    camera.target = Vector2Lerp(camera.target, player, Math.min(1, dt * 6))

    for (const coin of coins) {
      if (coin.collected) continue
      if (CheckCollisionCircles(player, PLAYER_RADIUS, coin.position, COIN_SIZE / 2)) {
        coin.collected = true
        score += 1
        PlaySound(pickupSound)
      }
    }

    if (coins.every((c) => c.collected)) {
      coins = spawnCoins()
    }
  }

  function drawCoin(coin: Coin, time: number) {
    if (!IsTextureReady(coinTexture)) return
    const spin = Math.abs(Math.cos(time * 3 + coin.seed))
    const width = COIN_SIZE * Math.max(0.15, spin)
    const bob = Math.sin(time * 2 + coin.seed) * 4

    const source: Rectangle = { x: 0, y: 0, width: coinTexture.width, height: coinTexture.height }
    const dest: Rectangle = { x: coin.position.x, y: coin.position.y + bob, width, height: COIN_SIZE }
    const origin: Vector2 = { x: width / 2, y: COIN_SIZE / 2 }
    DrawTexturePro(coinTexture, source, dest, origin, 0, WHITE)
  }

  function draw() {
    const time = GetTime()

    BeginDrawing()
    ClearBackground(RAYWHITE)

    BeginMode2D(camera)
    drawGrid()
    for (const coin of coins) {
      if (!coin.collected) drawCoin(coin, time)
    }
    DrawCircleV(player, PLAYER_RADIUS, SKYBLUE)
    EndMode2D()

    DrawText(`Coins: ${score}`, 10, 10, 20, DARKGRAY)
    DrawText('WASD / Arrows to move', 10, 34, 16, DARKGRAY)
    DrawFPS(screenWidth - 90, 10, GetFPS())

    EndDrawing()
  }

  return () => {
    const dt = GetFrameTime()
    update(dt)
    draw()
  }
}
