import { Navigate, Route, Routes } from 'react-router-dom'
import ArchivePage from './pages/ArchivePage'
import GardenPage from './pages/GardenPage'
import MapPage from './pages/MapPage'
import TavernPage from './pages/TavernPage'
import WeatherPage from './pages/WeatherPage'

function App() {
  return (
    <Routes>
      <Route path="/" element={<Navigate to="/map" replace />} />
      <Route path="/map" element={<MapPage />} />
      <Route path="/garden" element={<GardenPage />} />
      <Route path="/tavern" element={<TavernPage />} />
      <Route path="/weather" element={<WeatherPage />} />
      <Route path="/archive" element={<ArchivePage />} />
      <Route path="/archive/:id" element={<ArchivePage />} />
    </Routes>
  )
}

export default App
