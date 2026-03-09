import { Routes, Route, useLocation } from 'react-router-dom'
import { AnimatePresence } from 'framer-motion'
import FloatingHearts from './components/FloatingHearts'
import Sparkles from './components/Sparkles'
import Home from './pages/Home'
import CastleMap from './pages/CastleMap'
import RoseGarden from './pages/RoseGarden'
import PandaForest from './pages/PandaForest'
import JewelryRoom from './pages/JewelryRoom'
import TreasureRoom from './pages/TreasureRoom'
import VideoPage from './pages/VideoPage'
import FinalGift from './pages/FinalGift'

function App() {
  const location = useLocation()

  return (
    <>
      {/* Global ambient effects */}
      <FloatingHearts />
      <Sparkles />

      {/* Page Routes */}
      <AnimatePresence mode="wait">
        <Routes location={location} key={location.pathname}>
          <Route path="/" element={<Home />} />
          <Route path="/map" element={<CastleMap />} />
          <Route path="/rose-garden" element={<RoseGarden />} />
          <Route path="/panda-forest" element={<PandaForest />} />
          <Route path="/jewelry-room" element={<JewelryRoom />} />
          <Route path="/treasure-room" element={<TreasureRoom />} />
          <Route path="/video" element={<VideoPage />} />
          <Route path="/final-gift" element={<FinalGift />} />
        </Routes>
      </AnimatePresence>
    </>
  )
}

export default App
