import { useState } from "react";
import Container from 'react-bootstrap/Container';
import Row from 'react-bootstrap/Row';
import Col from 'react-bootstrap/Col';
import Modal from "react-bootstrap/Modal";
import Button from "react-bootstrap/Button";
import { useDispatch } from "react-redux";
import ProductCard from "./ProductCard";
import Products from "../../data/Products.json";
import type { Product } from "../../types/Product";
import { addProduct } from "../../redux/productSlice";
import {Link} from "react-router"

export default function ListProduct() {

    const dispatch = useDispatch();

    const [showModal, setShowModal] = useState(false);
    const [productName, setProductName] = useState("");

    const handleClose = () => setShowModal(false);

    const listaProductos: Product[] = Products as Product[];

    function handleAddProduct(product: Product) {
        dispatch(addProduct(product));
        setProductName(product.name);
        setShowModal(true);
    }

    return (
    <div className="main-list-product">
        <Container>
            <Row>
                {listaProductos.map((p) => {
                    const image = new URL(`../../assets/${p.image}`, import.meta.url).href;
                    return (
                        <Col key={p.id} xs={12} sm={6} md={4} lg={3}>
                            <ProductCard 
                            {...p}
                            image={image}
                            onAdd={() => handleAddProduct(p)}/>
                        </Col>
                    )
                })}
            </Row>
        </Container>
      
        <Modal show={showModal} onHide={handleClose} centered>
                <Modal.Header closeButton>
                    <Modal.Title>Producto agregado</Modal.Title>
                </Modal.Header>
                <Modal.Body>
                    <p><strong>{productName}</strong> fue agregado al carrito.</p>
                </Modal.Body>
                <Modal.Footer>
                    <Button variant="secondary" onClick={handleClose}>Seguir comprando</Button>
                    <Link to="/cart">
                        <Button variant="primary">Ir al carrito</Button>
                    </Link>
            </Modal.Footer>
        </Modal>
    </div>
  )
}