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
  const [coins, setCoins]         = useState(gameData.coins)
  const [showProfit, setShowProfit]     = useState(false)
  const [showEarnTap, setShowEarnTap]   = useState(false)

  const handleTap = () => {
    setCoins(prev => prev + gameData.earnPerTap)
  }

  return (
    <div className="phone-wrap">
      <div className="app">
        <p className="app-title">Hamster Kombat</p>

        {/* Profit per hour bosilmaydi, faqat Earn per tap ishlaydi */}
        <Header
          onEarnClick={() => setShowEarnTap(true)}
          onProfitClick={null}
        />

        <CoinDisplay coins={coins} />

        {/* Tap qilsa coin qo'shiladi */}
        <HamsterButton onTap={handleTap} />

        <BottomBar />
        <NavBar onExchangeClick={() => setShowProfit(true)} />

        {showProfit  && <ProfitModal    onClose={() => setShowProfit(false)}  />}
        {showEarnTap && <EarnPerTapModal onClose={() => setShowEarnTap(false)} />}
      </div>
    </div>
  )
}