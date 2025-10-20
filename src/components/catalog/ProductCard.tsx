import { Link } from "react-router";

type ProductProps = {
    id: string,
    image: string,
    brand: string,
    name: string,
    rating: number,
    dcto: number,
    price: number,
    priceBefore: number
}

export default function ProductCard(props: ProductProps) {

    const {id, image, brand, name, rating, dcto, price, priceBefore} = props

    return (
        <>
        <div className="box-product">
            <div className="box-product__image">
                <a href="#">
                    <img src={image} alt={name} />
                </a>
            </div>
            <div className="box-product__info">
                <h4>{brand}</h4>
                <h3><Link to={`/product/${id}`}>{name}</Link></h3>
                {"⭐".repeat(Math.floor(Number(rating)))}
                {/* {"☆".repeat(5 - Math.floor(Number(rating)))} */}
                {/* <span className="box-product-rating">{rating}</span> */}
                <ul className="prices">
                    <li className="prices__dcto"><span>{dcto}</span></li>
                    <li className="prices__price"><span>{price}</span></li>
                </ul>
                <span className="price-before">{priceBefore}</span>
                <div className="btn-add">
                    <button onClick={ () => alert(`Producto ${id} agredado al carro`)}>
                        <i className="bi bi-cart-fill"></i>
                        <span>Agregar al carro</span>
                    </button>
                </div>
            </div>
        </div>
        </>
    )
}