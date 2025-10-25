import '../CSS/items.css'
const Items = (props) => {
  return (
      <div className='items' key={props.id}>
        <div className='cards_img'>
        <img src={props.image} alt="" />
        </div>
        <div className="card_title">
            <span>{props.title}</span>
        </div>
        <div className="card_description">
            <p> {props.description} </p>
        </div>
        <div className="tech_badge">
            <span> {props.tech1} </span>
            <span> {props.tech2} </span>
            <span> {props.tech3} </span>

        </div>
        <div className="link">
        <a href={props.code} target="_blank" rel="noopener noreferrer"style={{textDecoration:"none"}}>
            <span>GitHub</span>
        </a>
        </div>

      </div>

  )
}

export default Items
