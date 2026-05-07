import { upgradeCards } from '../../data/gameData'
import coinImg from '../../assets/coin.png'
import './Modal.css'

export default function ProfitModal({ onClose }) {
  return (
    <div className="overlay" onClick={onClose}>
      <div className="modal-card" onClick={e => e.stopPropagation()}>
        <button className="modal-x" onClick={onClose}>✕</button>
        <h2 className="modal-heading">Profit per hour</h2>

        <div className="card-list">
          {upgradeCards.map(card => (
            <div className="upgrade-item" key={card.id}>
              <div className="upgrade-icon-box">
                <img src={card.icon} alt={card.name} className="upgrade-icon-img" />
              </div>
              <div className="upgrade-info">
                <span className="upgrade-name">{card.name}</span>
                <span className="upgrade-sub">Profit per hour</span>
                <span className="upgrade-profit">
                  <img src={coinImg} className="coin-xs" /> +{card.profitPerHour}
                </span>
              </div>
              <div className="upgrade-right">
                <span className="upgrade-lvl">lvl {card.level}</span>
                <span className="upgrade-cost">
                  <img src={coinImg} className="coin-xs" /> {card.cost.toLocaleString()}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}