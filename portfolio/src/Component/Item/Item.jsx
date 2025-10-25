import './Item.css'
const Item = (props) => {
  return (
      <div className='item' key={props.id}>
        <div className='card_img'>
        <img src={props.image} alt="" />
        </div>
      </div>

  )
}

export default Item
