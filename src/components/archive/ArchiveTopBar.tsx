import './ArchiveTopBar.css'
import { useNavigate } from 'react-router-dom'

export default function ArchiveTopBar() {
  const navigate = useNavigate()

  const handleBack = () => {
    navigate('/map')
  }

  return (
    <div className="archive-top-bar">
      <button className="back-button" onClick={handleBack} aria-label="返回地图">
        ←
      </button>

      <h1 className="title">种种图鉴</h1>

      <div className="spacer" />
    </div>
  )
}