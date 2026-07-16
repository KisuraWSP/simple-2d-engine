// Subset of raylib's KeyboardKey enum, mapped to the browser's
// KeyboardEvent.code values so the values stay layout-independent.
export const KeyboardKey = {
  KEY_APOSTROPHE: 'Quote',
  KEY_COMMA: 'Comma',
  KEY_MINUS: 'Minus',
  KEY_PERIOD: 'Period',
  KEY_SLASH: 'Slash',
  KEY_ZERO: 'Digit0',
  KEY_ONE: 'Digit1',
  KEY_TWO: 'Digit2',
  KEY_THREE: 'Digit3',
  KEY_FOUR: 'Digit4',
  KEY_FIVE: 'Digit5',
  KEY_SIX: 'Digit6',
  KEY_SEVEN: 'Digit7',
  KEY_EIGHT: 'Digit8',
  KEY_NINE: 'Digit9',
  KEY_SEMICOLON: 'Semicolon',
  KEY_EQUAL: 'Equal',
  KEY_A: 'KeyA',
  KEY_B: 'KeyB',
  KEY_C: 'KeyC',
  KEY_D: 'KeyD',
  KEY_E: 'KeyE',
  KEY_F: 'KeyF',
  KEY_G: 'KeyG',
  KEY_H: 'KeyH',
  KEY_I: 'KeyI',
  KEY_J: 'KeyJ',
  KEY_K: 'KeyK',
  KEY_L: 'KeyL',
  KEY_M: 'KeyM',
  KEY_N: 'KeyN',
  KEY_O: 'KeyO',
  KEY_P: 'KeyP',
  KEY_Q: 'KeyQ',
  KEY_R: 'KeyR',
  KEY_S: 'KeyS',
  KEY_T: 'KeyT',
  KEY_U: 'KeyU',
  KEY_V: 'KeyV',
  KEY_W: 'KeyW',
  KEY_X: 'KeyX',
  KEY_Y: 'KeyY',
  KEY_Z: 'KeyZ',
  KEY_SPACE: 'Space',
  KEY_ESCAPE: 'Escape',
  KEY_ENTER: 'Enter',
  KEY_TAB: 'Tab',
  KEY_BACKSPACE: 'Backspace',
  KEY_RIGHT: 'ArrowRight',
  KEY_LEFT: 'ArrowLeft',
  KEY_DOWN: 'ArrowDown',
  KEY_UP: 'ArrowUp',
  KEY_LEFT_SHIFT: 'ShiftLeft',
  KEY_RIGHT_SHIFT: 'ShiftRight',
  KEY_LEFT_CONTROL: 'ControlLeft',
  KEY_RIGHT_CONTROL: 'ControlRight',
} as const

export type KeyboardKey = (typeof KeyboardKey)[keyof typeof KeyboardKey]

export const MouseButton = {
  MOUSE_BUTTON_LEFT: 0,
  MOUSE_BUTTON_RIGHT: 2,
  MOUSE_BUTTON_MIDDLE: 1,
} as const

export type MouseButton = (typeof MouseButton)[keyof typeof MouseButton]

// Indices into the browser's standard Gamepad Mapping (https://w3c.github.io/gamepad/#remapping),
// named after raylib's GamepadButton enum for the common "standard" controller layout.
export const GamepadButton = {
  GAMEPAD_BUTTON_RIGHT_FACE_DOWN: 0, // A / Cross
  GAMEPAD_BUTTON_RIGHT_FACE_RIGHT: 1, // B / Circle
  GAMEPAD_BUTTON_RIGHT_FACE_LEFT: 2, // X / Square
  GAMEPAD_BUTTON_RIGHT_FACE_UP: 3, // Y / Triangle
  GAMEPAD_BUTTON_LEFT_TRIGGER_1: 4, // L1 / LB
  GAMEPAD_BUTTON_RIGHT_TRIGGER_1: 5, // R1 / RB
  GAMEPAD_BUTTON_LEFT_TRIGGER_2: 6, // L2 / LT
  GAMEPAD_BUTTON_RIGHT_TRIGGER_2: 7, // R2 / RT
  GAMEPAD_BUTTON_MIDDLE_LEFT: 8, // Select / Back
  GAMEPAD_BUTTON_MIDDLE_RIGHT: 9, // Start
  GAMEPAD_BUTTON_LEFT_THUMB: 10,
  GAMEPAD_BUTTON_RIGHT_THUMB: 11,
  GAMEPAD_BUTTON_LEFT_FACE_UP: 12, // D-pad up
  GAMEPAD_BUTTON_LEFT_FACE_DOWN: 13, // D-pad down
  GAMEPAD_BUTTON_LEFT_FACE_LEFT: 14, // D-pad left
  GAMEPAD_BUTTON_LEFT_FACE_RIGHT: 15, // D-pad right
  GAMEPAD_BUTTON_MIDDLE: 16, // Home / Guide
} as const

export type GamepadButton = (typeof GamepadButton)[keyof typeof GamepadButton]

// Indices into Gamepad.axes for a standard-mapped controller.
export const GamepadAxis = {
  GAMEPAD_AXIS_LEFT_X: 0,
  GAMEPAD_AXIS_LEFT_Y: 1,
  GAMEPAD_AXIS_RIGHT_X: 2,
  GAMEPAD_AXIS_RIGHT_Y: 3,
} as const

export type GamepadAxis = (typeof GamepadAxis)[keyof typeof GamepadAxis]
