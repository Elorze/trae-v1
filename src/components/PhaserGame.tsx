import Phaser from 'phaser'
import { useEffect, useRef } from 'react'
import { useNavigate } from 'react-router-dom'
import { createGameConfig, GAME_HEIGHT, GAME_WIDTH } from '../game/config'

export default function PhaserGame() {
  const containerRef = useRef<HTMLDivElement>(null)
  const gameRef = useRef<Phaser.Game | null>(null)
  const navigate = useNavigate()

  useEffect(() => {
    const parent = containerRef.current
    if (!parent || gameRef.current) return

    const game = new Phaser.Game(createGameConfig(parent))
    gameRef.current = game

    const handleEnterBuilding = (route: string) => {
      navigate(route)
    }

    game.events.on('enter-building', handleEnterBuilding)

    return () => {
      game.events.off('enter-building', handleEnterBuilding)
      game.destroy(true)
      gameRef.current = null
    }
  }, [navigate])

  return (
    <div
      style={{
        width: '100%',
        minHeight: '100vh',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        background: '#0f0f1a',
      }}
    >
      <div
        ref={containerRef}
        style={{
          width: GAME_WIDTH,
          height: GAME_HEIGHT,
          margin: 'auto',
          boxShadow: '0 8px 32px rgba(0, 0, 0, 0.5)',
        }}
      />
    </div>
  )
}