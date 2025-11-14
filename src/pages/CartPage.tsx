import { useDispatch, useSelector } from "react-redux";
import Container from "react-bootstrap/Container";
import Table from "react-bootstrap/Table";
import Button from "react-bootstrap/Button";
import type { RootType } from "../redux/store";
import { removeProduct, emptyProducts } from "../redux/productSlice";

export default function PageCart() {
    const dispatch = useDispatch();
    const listaCarrito = useSelector((state: RootType) => state.products);
    
    function handleRemoveProduct(id: string) {
        dispatch(removeProduct(id));
    }
    
    function handleEmptyProducts() {
        dispatch(emptyProducts());
    }

    return (
        <Container className="mt-5">
            <h2>Carrito de compras</h2>
            {listaCarrito.productList.length === 0 ? (
                <p>Tu carrito está vacío.</p>
            ) : (
                <Table striped bordered hover responsive>
                    <thead>
                        <tr>
                            {/* <th>Imagen</th> */}
                            <th>Producto</th>
                            <th>Precio</th>
                            <th>Cantidad</th>
                            <th>Subtotal</th>
                            <th>Acción</th>
                        </tr>
                    </thead>
                    <tbody>
                        {listaCarrito.productList.map((producto) => (
                            <tr key={producto.id}>
                                {/* <td>
                                    <img src={producto.image} alt={producto.name} width={60} />
                                </td> */}
                                <td>{producto.nombre}</td>
                                <td>${producto.precio.toLocaleString()}</td>
                                <td>{producto.cantidad}</td>
                                <td>${(producto.precio * producto.cantidad).toLocaleString()}</td>
                                <td>
                                <Button variant="danger" size="sm" onClick={() => handleRemoveProduct(producto.id)}>Quitar</Button>
                            </td>
                        </tr>
                        ))}
                    </tbody>
                    <tfoot>
                        <tr>
                            <td colSpan={4} className="text-end fw-bold">
                                Total:
                            </td>
                            <td colSpan={2}>${listaCarrito.total.toLocaleString()}</td>
                        </tr>
                        <tr>
                            <td colSpan={6}>
                                <Button variant="primary" className="w-100" onClick={handleEmptyProducts}>Vaciar carrito</Button>
                            </td>
                        </tr>
                    </tfoot>
                </Table>
            )}
        </Container>
    )
}
