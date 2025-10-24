import { Link } from "react-router";

type ProductProps = {
    id: string;
    image: string;
    brand: string;
    name: string;
    rating: number;
    dcto: number;
    price: number;
    priceBefore: number;
    onAdd: () => void;
};

export default function ProductCard(props: ProductProps) {
    const { id, image, brand, name, rating, dcto, price, priceBefore, onAdd } = props;

    return (
        <div className="box-product">
            <div className="box-product__image">
                <Link to={`/product/${id}`}>
                    <img src={image} alt={name} />
                </Link>
            </div>

            <div className="box-product__info">
                <h4>{brand}</h4>
                <h3>
                    <Link to={`/product/${id}`}>{name}</Link>
                </h3>
                <div className="rating">{"⭐".repeat(Math.floor(Number(rating)))}</div>

                <ul className="prices">
                    <li className="prices__dcto">
                        <span>-{dcto}%</span>
                    </li>
                    <li className="prices__price">
                        <span>{price.toLocaleString()}</span>
                    </li>
                </ul>

                <span className="price-before">{priceBefore.toLocaleString()}</span>

                <div className="btn-add">
                    <button onClick={onAdd}>
                        <i className="bi bi-cart-fill"></i>
                        <span>Agregar al carro</span>
                    </button>
                </div>
            </div>
        </div>
    )
}
