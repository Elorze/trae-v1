import { useNavigate } from 'react-router-dom'

export default function BackToMapButton() {
  const navigate = useNavigate()

  const handleClick = () => {
    navigate('/map')
  }

  return (
    <button
      onClick={handleClick}
      style={{
        padding: '0.75rem 1.5rem',
        fontSize: '1rem',
        border: 'none',
        borderRadius: '8px',
        cursor: 'pointer',
        backgroundColor: '#1e293b',
        color: '#fff'
      }}
    >
      返回地图
    </button>
  )
}