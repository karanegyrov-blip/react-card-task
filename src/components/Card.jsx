import cardImg from '../assets/card.svg'

function Card() {
  return (
    <div className="card">
      <img className="card-img" src={cardImg} alt="Card" />
      <h1>Hello</h1>
    </div>
  )
}

export default Card
