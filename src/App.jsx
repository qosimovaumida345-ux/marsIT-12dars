import { useState } from 'react'
import Header from './components/Header'
import CoinDisplay from './components/CoinDisplay'
import HamsterButton from './components/HamsterButton'
import BottomBar from './components/BottomBar'
import NavBar from './components/NavBar'
import ProfitModal from './components/modals/ProfitModal'
import EarnPerTapModal from './components/modals/EarnPerTapModal'
import { gameData } from './data/gameData'
import './App.css'

export default function App() {
  const [showProfit, setShowProfit]   = useState(false)
  const [showEarnTap, setShowEarnTap] = useState(false)

  return (
    <div className="app">
      <p className="app-title">Hamster Kombat</p>

      <Header
        onEarnClick={()   => setShowEarnTap(true)}
        onProfitClick={()  => setShowProfit(true)}
      />

      <CoinDisplay coins={gameData.coins} />

      {/* Exchange bosilganda showProfit ochiladi */}
      <HamsterButton />

      <BottomBar />

      <NavBar onExchangeClick={() => setShowProfit(true)} />

      {showProfit  && <ProfitModal    onClose={() => setShowProfit(false)}  />}
      {showEarnTap && <EarnPerTapModal onClose={() => setShowEarnTap(false)} />}
    </div>
  )
} 