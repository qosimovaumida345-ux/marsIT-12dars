import { useState } from 'react'
import exchangeImg from '../assets/exchange.png'
import mineImg     from '../assets/mine.png'
import friendsImg  from '../assets/Friends.png'
import earnImg     from '../assets/earn.png'
import airdropImg  from '../assets/airdrop.png'
import './NavBar.css'

const tabs = [
  { id: 'exchange', label: 'Exchange', img: exchangeImg },
  { id: 'mine',     label: 'Mine',     img: mineImg     },
  { id: 'friends',  label: 'Friends',  img: friendsImg  },
  { id: 'earn',     label: 'Earn',     img: earnImg     },
  { id: 'airdrop',  label: 'Airdrop',  img: airdropImg  },
]

export default function NavBar({ onExchangeClick }) {
  const [active, setActive] = useState('exchange')

  const handleClick = (tabId) => {
    setActive(tabId)
    // Exchange bosilganda modal ochiladi
    if (tabId === 'exchange') {
      onExchangeClick()
    }
  }

  return (
    <nav className="navbar">
      {tabs.map(tab => (
        <button
          key={tab.id}
          className={`nav-btn ${active === tab.id ? 'nav-btn--active' : ''}`}
          onClick={() => handleClick(tab.id)}
        >
          <img src={tab.img} alt={tab.label} className="nav-img" />
          <span className="nav-label">{tab.label}</span>
        </button>
      ))}
    </nav>
  )
}