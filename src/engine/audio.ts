export interface Sound {
  buffer: AudioBuffer | null
  volume: number
  activeSources: AudioBufferSourceNode[]
}

let audioContext: AudioContext | null = null

export function InitAudioDevice(): void {
  if (!audioContext) {
    audioContext = new AudioContext()
  }
  if (audioContext.state === 'suspended') {
    void audioContext.resume()
  }
}

export function CloseAudioDevice(): void {
  if (audioContext) {
    void audioContext.close()
    audioContext = null
  }
}

export function IsAudioDeviceReady(): boolean {
  return audioContext !== null
}

/** Internal: exposed so demo/game code can synthesize buffers (e.g. procedural SFX) without a decoded file. */
export function GetAudioContext(): AudioContext {
  if (!audioContext) {
    throw new Error('InitAudioDevice() must be called before using the audio context.')
  }
  return audioContext
}

/** Equivalent of raylib's LoadSound(). Decoding is async, so check IsSoundReady() before PlaySound(). */
export function LoadSound(path: string): Sound {
  const sound: Sound = { buffer: null, volume: 1, activeSources: [] }
  fetch(path)
    .then((res) => res.arrayBuffer())
    .then((data) => GetAudioContext().decodeAudioData(data))
    .then((decoded) => {
      sound.buffer = decoded
    })
    .catch((err: unknown) => {
      console.error(`Failed to load sound "${path}":`, err)
    })
  return sound
}

/** Wraps an already-decoded/synthesized AudioBuffer as a Sound, for procedurally generated SFX. */
export function LoadSoundFromBuffer(buffer: AudioBuffer): Sound {
  return { buffer, volume: 1, activeSources: [] }
}

export function IsSoundReady(sound: Sound): boolean {
  return sound.buffer !== null
}

export function PlaySound(sound: Sound): void {
  if (!audioContext || !sound.buffer) return
  const source = audioContext.createBufferSource()
  source.buffer = sound.buffer

  const gain = audioContext.createGain()
  gain.gain.value = sound.volume
  source.connect(gain)
  gain.connect(audioContext.destination)

  source.onended = () => {
    sound.activeSources = sound.activeSources.filter((s) => s !== source)
  }
  sound.activeSources.push(source)
  source.start()
}

export function StopSound(sound: Sound): void {
  for (const source of sound.activeSources) {
    source.stop()
  }
  sound.activeSources = []
}

export function SetSoundVolume(sound: Sound, volume: number): void {
  sound.volume = Math.max(0, Math.min(1, volume))
}

export function IsSoundPlaying(sound: Sound): boolean {
  return sound.activeSources.length > 0
}
