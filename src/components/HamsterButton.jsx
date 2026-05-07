import hamsterImg from '../assets/hamster.png'
import './HamsterButton.css'

export default function HamsterButton() {
  return (
    <div className="hamster-wrapper">
      <div className="hamster-circle">
        <img src={hamsterImg} alt="hamster" className="hamster-img" />
      </div>
    </div>
  )
}