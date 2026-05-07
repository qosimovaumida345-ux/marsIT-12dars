import { gameData } from '../data/gameData'
import coinImg from '../assets/coin.png'
import './Header.css'

export default function Header({ onEarnClick, onProfitClick }) {
  return (
    <div className="header">
      <div className="stat-box stat-clickable" onClick={onEarnClick}>
        <span className="stat-label">Earn per tap</span>
        <span className="stat-val">
          <img src={coinImg} className="coin-icon" /> +{gameData.earnPerTap}
        </span>
      </div>

      <div className="stat-box">
        <span className="stat-label">Coins to level up</span>
        <span className="stat-val">{gameData.coinsToLevelUp}</span>
      </div>

      <div className="stat-box stat-clickable" onClick={onProfitClick}>
        <span className="stat-label">Profit per hour</span>
        <span className="stat-val">
          <img src={coinImg} className="coin-icon" /> +{gameData.profitPerHour}
        </span>
      </div>
    </div>
  )
}