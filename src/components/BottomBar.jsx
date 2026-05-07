import { gameData } from '../data/gameData'
import './BottomBar.css'

export default function BottomBar() {
  return (
    <div className="bottom-bar">
      <div className="energy">
        <span className="energy-bolt">⚡</span>
        <span className="energy-text">{gameData.energy} / {gameData.maxEnergy}</span>
      </div>
      <button className="boost-btn">Boost</button>
    </div>
  )
}