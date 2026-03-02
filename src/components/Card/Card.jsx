import './Card.css'
import { Link } from 'react-router-dom'

export const Card = ({ id, title, price, address, date, img }) => {

    return (
        <Link to={`/product/${id}`} className="card-item" >
            <div className="card-item--img">
                <img src={img} alt="#" />
            </div>
            <h5 className="card-item--title">
                {title}
            </h5>

            <strong className="card-item--price">{price} ₽</strong>
            <div className="card-item--desc-box">
                <span className="card-item--desc">{address}</span>
                <span className="card-item--desc">{date}</span>
            </div>
        </Link >
    )
}