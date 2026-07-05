import type { CSSProperties } from 'react'
import { useNavigate } from 'react-router-dom'

export default function GardenPage() {
  const navigate = useNavigate()

  return (
    <div style={pageStyle('#4ade80')}>
      <h1 style={titleStyle}>花园模块占位</h1>
      <button type="button" style={buttonStyle} onClick={() => navigate('/map')}>
        返回地图
      </button>
    </div>
  )
}

const pageStyle = (backgroundColor: string): CSSProperties => ({
  minHeight: '100vh',
  width: '100%',
  display: 'flex',
  flexDirection: 'column',
  alignItems: 'center',
  justifyContent: 'center',
  gap: '1.5rem',
  backgroundColor,
  margin: 0,
})

const titleStyle: CSSProperties = {
  margin: 0,
  fontSize: '2.5rem',
  color: '#14532d',
}

const buttonStyle: CSSProperties = {
  padding: '0.75rem 1.5rem',
  fontSize: '1rem',
  border: 'none',
  borderRadius: '8px',
  cursor: 'pointer',
  backgroundColor: '#14532d',
  color: '#fff',
}