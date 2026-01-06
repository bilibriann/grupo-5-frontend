import { useDispatch, useSelector } from "react-redux";
import Container from "react-bootstrap/Container";
// import Table from "react-bootstrap/Table";
import Button from "react-bootstrap/Button";
import type { RootType } from "../redux/store";
import { removeProduct } from "../redux/productSlice";
import defaultImage from "../assets/default-image.png";
import iconSummary1 from "../assets/icon-summary1.svg";
import iconSummary2 from "../assets/icon-summary2.svg";

export default function PageCart() {
    const dispatch = useDispatch();
    const listaCarrito = useSelector((state: RootType) => state.products);
    
    function handleRemoveProduct(id: string) {
        dispatch(removeProduct(id));
    }
    
    // function handleEmptyProducts() {
    //     dispatch(emptyProducts());
    // }

    return (
        <>
        <Container className="mt-5">
            <h2>Carrito de compras</h2>
            {listaCarrito.productList.length === 0 ? (
                <p>Tu carrito está vacío.</p>
            ) : (
                <section className="main-cart">
                    <div className="cart-container-detail">
                        {listaCarrito.productList.map((producto) => (
                            <div className="cart-detail">
                                <div className="cart-detail__img">
                                    <img src={defaultImage} alt="Product default" />
                                    </div>
                                <div className="cart-detail__content">
                                    <ul>
                                        <li>{producto.nombre}</li>
                                        <li>{producto.cantidad}</li>
                                        <li><Button onClick={() => handleRemoveProduct(producto.id)}>Quitar</Button></li>
                                    </ul>
                                </div>
                                <div className="cart-detail__price">
                                    <span>${producto.precio.toLocaleString()}</span>
                                </div>
                            </div>
                        ))}
                    </div>
                    <div className="cart-summary">
                        <h2>Resumen de compra</h2>
                        <ul className="summary-totals">
                            <li>Costo de tus productos:</li>
                            <li>${listaCarrito.total.toLocaleString()}</li>
                        </ul>
                        <ul className="summary-info">
                            <li>
                                <span><img src={iconSummary1} alt="Icon summary 1" /></span>
                                <span>Los impuestos se han incluido en el valor.</span>
                            </li>
                            <li>
                                <span><img src={iconSummary2} alt="Icon summary 2" /></span>
                                <span>El costo de envío se calculará en el siguiente paso.</span>
                            </li>
                        </ul>
                        <Button className="btn-secondary">Continuar</Button>
                    </div>
                </section>
                // <Table striped bordered hover responsive>
                //     <thead>
                //         <tr>
                //             {/* <th>Imagen</th> */}
                //             <th>Producto</th>
                //             <th>Precio</th>
                //             <th>Cantidad</th>
                //             <th>Subtotal</th>
                //             <th>Acción</th>
                //         </tr>
                //     </thead>
                //     <tbody>
                //         {listaCarrito.productList.map((producto) => (
                //             <tr key={producto.id}>
                //                 {/* <td>
                //                     <img src={producto.image} alt={producto.name} width={60} />
                //                 </td> */}
                //                 <td>{producto.nombre}</td>
                //                 <td>${producto.precio.toLocaleString()}</td>
                //                 <td>{producto.cantidad}</td>
                //                 <td>${(producto.precio * producto.cantidad).toLocaleString()}</td>
                //                 <td>
                //                 <Button variant="danger" size="sm" onClick={() => handleRemoveProduct(producto.id)}>Quitar</Button>
                //             </td>
                //         </tr>
                //         ))}
                //     </tbody>
                //     <tfoot>
                //         <tr>
                //             <td colSpan={4} className="text-end fw-bold">
                //                 Total:
                //             </td>
                //             <td colSpan={2}>${listaCarrito.total.toLocaleString()}</td>
                //         </tr>
                //         <tr>
                //             <td colSpan={6}>
                //                 <Button variant="primary" className="w-100" onClick={handleEmptyProducts}>Vaciar carrito</Button>
                //             </td>
                //         </tr>
                //     </tfoot>
                // </Table>
            )}
        </Container>
        </>
    )
}
