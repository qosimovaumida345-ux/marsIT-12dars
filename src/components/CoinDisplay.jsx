import coinImg from '../assets/coin.png'
import './CoinDisplay.css'

export default function CoinDisplay({ coins }) {
  return (
    <div className="coin-display">
      <img src={coinImg} className="coin-big" alt="coin" />
      <span className="coin-number">{coins.toLocaleString()}</span>
    </div>
  )
}