import { Link } from "react-router";

// type ProductProps = {
//     id: string;
//     image: string;
//     brand: string;
//     name: string;
//     rating: number;
//     dcto: number;
//     price: number;
//     priceBefore: number;
//     onAdd: () => void;
// };

type ProductProps = {
  id: string;
  nombre: string;
  descripcion: string;
  precio: number;
  categoria: string;
  stock: number;
  perfil: string;
  destacado: string;
  habilitado: boolean;
  image?: string;
  onAdd: () => void;
};

export default function ProductCard(props: ProductProps) {
    const { id, nombre, descripcion, precio, categoria, image, onAdd } = props;


    return (
        <div className="box-product">
            <div className="box-product__image">
                <Link to={`/product/${id}`}>
                    <img
                        src={image || "/img-product-wireframe.svg"}
                        alt={nombre}
                    />
                </Link>
            </div>

            <div className="box-product__info">
                <h4>{categoria}</h4>
                <h3>
                    <Link to={`/product/${id}`}>{nombre}</Link>
                </h3>
                <p>{descripcion}</p>
                {/* <div className="rating">{"⭐".repeat(Math.floor(Number(rating)))}</div> */}

                {/* <ul className="prices">
                    <li className="prices__dcto">
                        <span>-{dcto}%</span>
                    </li>
                    <li className="prices__price">
                        <span>{price.toLocaleString()}</span>
                    </li>
                </ul> */}

                <div className="prices">
                    <span className="price">${precio.toLocaleString()}</span>
                </div>

                {/* <span className="price-before">{priceBefore.toLocaleString()}</span> */}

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
