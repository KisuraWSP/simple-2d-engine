// A small breakout-style demo showing off the engine's raylib-shaped API.
import {
  BeginDrawing,
  BLUE,
  CheckCollisionRecs,
  ClearBackground,
  DARKGRAY,
  DrawCircleV,
  DrawFPS,
  DrawRectangleRec,
  DrawText,
  EndDrawing,
  GetFPS,
  GetFrameTime,
  GetScreenHeight,
  GetScreenWidth,
  GREEN,
  IsKeyDown,
  IsKeyPressed,
  KeyboardKey,
  MAROON,
  ORANGE,
  RAYWHITE,
  type Color,
  type Rectangle,
  type Vector2,
} from '../engine'

const BRICK_ROWS = 5
const BRICK_COLS = 10
const BRICK_HEIGHT = 24
const BRICK_GAP = 4
const PADDLE_SPEED = 420
const BALL_SPEED = 320

interface Brick {
  rect: Rectangle
  alive: boolean
  color: Color
}

const BRICK_COLORS = [MAROON, ORANGE, GREEN, BLUE, DARKGRAY]

function makeBricks(screenWidth: number): Brick[] {
  const marginX = 20
  const marginTop = 60
  const brickWidth = (screenWidth - marginX * 2 - BRICK_GAP * (BRICK_COLS - 1)) / BRICK_COLS

  const bricks: Brick[] = []
  for (let row = 0; row < BRICK_ROWS; row++) {
    for (let col = 0; col < BRICK_COLS; col++) {
      bricks.push({
        rect: {
          x: marginX + col * (brickWidth + BRICK_GAP),
          y: marginTop + row * (BRICK_HEIGHT + BRICK_GAP),
          width: brickWidth,
          height: BRICK_HEIGHT,
        },
        alive: true,
        color: BRICK_COLORS[row % BRICK_COLORS.length],
      })
    }
  }
  return bricks
}

export function createDemoGame(): () => void {
  const screenWidth = GetScreenWidth()
  const screenHeight = GetScreenHeight()

  const paddle: Rectangle = {
    x: screenWidth / 2 - 60,
    y: screenHeight - 40,
    width: 120,
    height: 16,
  }

  const ballRadius = 8
  let ballPos: Vector2 = { x: screenWidth / 2, y: screenHeight - 60 }
  let ballVel: Vector2 = { x: BALL_SPEED * 0.6, y: -BALL_SPEED }

  let bricks = makeBricks(screenWidth)
  let score = 0
  let lives = 3
  let gameOver = false
  let won = false

  function resetBall() {
    ballPos = { x: paddle.x + paddle.width / 2, y: paddle.y - ballRadius - 1 }
    ballVel = { x: BALL_SPEED * (Math.random() > 0.5 ? 0.6 : -0.6), y: -BALL_SPEED }
  }

  function resetGame() {
    paddle.x = screenWidth / 2 - paddle.width / 2
    bricks = makeBricks(screenWidth)
    score = 0
    lives = 3
    gameOver = false
    won = false
    resetBall()
  }

  function update(dt: number) {
    if (IsKeyDown(KeyboardKey.KEY_LEFT) || IsKeyDown(KeyboardKey.KEY_A)) {
      paddle.x -= PADDLE_SPEED * dt
    }
    if (IsKeyDown(KeyboardKey.KEY_RIGHT) || IsKeyDown(KeyboardKey.KEY_D)) {
      paddle.x += PADDLE_SPEED * dt
    }
    paddle.x = Math.max(0, Math.min(screenWidth - paddle.width, paddle.x))

    if (gameOver || won) {
      if (IsKeyPressed(KeyboardKey.KEY_ENTER)) resetGame()
      return
    }

    ballPos.x += ballVel.x * dt
    ballPos.y += ballVel.y * dt

    if (ballPos.x - ballRadius <= 0) {
      ballPos.x = ballRadius
      ballVel.x *= -1
    } else if (ballPos.x + ballRadius >= screenWidth) {
      ballPos.x = screenWidth - ballRadius
      ballVel.x *= -1
    }
    if (ballPos.y - ballRadius <= 0) {
      ballPos.y = ballRadius
      ballVel.y *= -1
    }

    if (ballPos.y - ballRadius > screenHeight) {
      lives -= 1
      if (lives <= 0) {
        gameOver = true
      } else {
        resetBall()
      }
      return
    }

    const ballRect: Rectangle = {
      x: ballPos.x - ballRadius,
      y: ballPos.y - ballRadius,
      width: ballRadius * 2,
      height: ballRadius * 2,
    }
    if (ballVel.y > 0 && CheckCollisionRecs(ballRect, paddle)) {
      ballPos.y = paddle.y - ballRadius
      ballVel.y *= -1
      const hitOffset = (ballPos.x - (paddle.x + paddle.width / 2)) / (paddle.width / 2)
      ballVel.x = BALL_SPEED * hitOffset
    }

    for (const brick of bricks) {
      if (!brick.alive) continue
      if (CheckCollisionRecs(ballRect, brick.rect)) {
        brick.alive = false
        score += 10
        ballVel.y *= -1
        break
      }
    }

    if (bricks.every((b) => !b.alive)) {
      won = true
    }
  }

  function draw() {
    BeginDrawing()
    ClearBackground(RAYWHITE)

    for (const brick of bricks) {
      if (brick.alive) DrawRectangleRec(brick.rect, brick.color)
    }

    DrawRectangleRec(paddle, DARKGRAY)
    DrawCircleV(ballPos, ballRadius, MAROON)

    DrawText(`Score: ${score}`, 10, 10, 20, DARKGRAY)
    DrawText(`Lives: ${lives}`, screenWidth - 100, 10, 20, DARKGRAY)
    DrawFPS(screenWidth / 2 - 30, 10, GetFPS())

    if (gameOver) {
      DrawText('GAME OVER - press Enter to retry', screenWidth / 2 - 190, screenHeight / 2, 24, MAROON)
    } else if (won) {
      DrawText('YOU WIN! - press Enter to play again', screenWidth / 2 - 200, screenHeight / 2, 24, GREEN)
    }

    EndDrawing()
  }

  return () => {
    const dt = GetFrameTime()
    update(dt)
    draw()
  }
}
