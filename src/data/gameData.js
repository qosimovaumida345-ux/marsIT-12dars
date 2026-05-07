import top10 from '../assets/top10pairs.png'
import memecoin from '../assets/memecoin.png'
import x10 from '../assets/x10.png'

export const gameData = {
  coins: 507981,
  earnPerTap: 12,
  profitPerHour: 636,
  coinsToLevelUp: '10M',
  energy: 6500,
  maxEnergy: 6500,
}

export const upgradeCards = [
  { id: 1, name: 'Top 10 cmc pairs', profitPerHour: 125, level: 1, cost: 192,   icon: top10    },
  { id: 2, name: 'Meme coins',       profitPerHour: 376, level: 1, cost: 2300,  icon: memecoin },
  { id: 3, name: 'Margin trading x10', profitPerHour: 987, level: 1, cost: 11200, icon: x10   },
]

export const tapUpgrades = [
  { level: 1, earn: 2, cost: 1000 },
  { level: 2, earn: 3, cost: 2500 },
  { level: 3, earn: 4, cost: 6000 },
]