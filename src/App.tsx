import { useState } from 'react'
import GameCanvas from './GameCanvas'
import { createDemoGame } from './game/demo'
import { createExplorerDemo } from './game/explorer'
import './App.css'

const DEMOS = {
  breakout: {
    label: 'Breakout',
    factory: createDemoGame,
    hint: 'Move with Arrow Keys / A-D. Break every brick to win.',
  },
  explorer: {
    label: 'Explorer',
    factory: createExplorerDemo,
    hint: 'Move with Arrow Keys / WASD. Collect every coin (camera + textures + sound demo).',
  },
} as const

type DemoKey = keyof typeof DEMOS

function App() {
  const [demoKey, setDemoKey] = useState<DemoKey>('breakout')
  const demo = DEMOS[demoKey]

  return (
    <div className="app">
      <h1>Simple 2D Engine</h1>
      <div className="demo-switch">
        {(Object.keys(DEMOS) as DemoKey[]).map((key) => (
          <button key={key} className={key === demoKey ? 'active' : ''} onClick={() => setDemoKey(key)}>
            {DEMOS[key].label}
          </button>
        ))}
      </div>
      <GameCanvas key={demoKey} width={550} height={350} title={`${demo.label} Demo`} onInit={demo.factory} />
      <p className="hint">{demo.hint}</p>
    </div>
  )
}

export default App
