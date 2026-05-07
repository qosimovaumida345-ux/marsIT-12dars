import { tapUpgrades } from '../../data/gameData'
import coinImg from '../../assets/coin.png'
import './Modal.css'

export default function EarnPerTapModal({ onClose }) {
  return (
    <div className="overlay" onClick={onClose}>
      <div className="modal-card modal-card--sm" onClick={e => e.stopPropagation()}>
        <button className="modal-x" onClick={onClose}>✕</button>
        <h2 className="modal-heading">Earn per tap</h2>

        <div className="card-list">
          {tapUpgrades.map(item => (
            <div className="tap-row" key={item.level}>
              <span className="tap-lvl">lvl {item.level}</span>
              <span className="tap-earn">
                +{item.earn} <img src={coinImg} className="coin-xs" />
              </span>
              <span className="tap-cost">
                -{item.cost.toLocaleString()} <img src={coinImg} className="coin-xs" />
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}