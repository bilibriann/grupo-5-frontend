import { useState, useEffect } from "react";
import Container from 'react-bootstrap/Container';
import Row from 'react-bootstrap/Row';
import Col from 'react-bootstrap/Col';
import Modal from "react-bootstrap/Modal";
import Button from "react-bootstrap/Button";
import { useDispatch } from "react-redux";
import ProductCard from "./ProductCard";
// import Products from "../../data/Products.json";
import type { Product } from "../../types/Product";
import { addProduct } from "../../redux/productSlice";
import {Link} from "react-router"
import defaultImage from "../../assets/default-image.png";


export default function ListProduct() {

    // const [showModal, setShowModal] = useState(false);
    // const [productName, setProductName] = useState("");

    // const handleClose = () => setShowModal(false);

    // const listaProductos: Product[] = Products as Product[];

    // function handleAddProduct(product: Product) {
    //     dispatch(addProduct(product));
    //     setProductName(product.name);
    //     setShowModal(true);
    // }

    const dispatch = useDispatch();

    const [listaProductos, setListaProductos] = useState<Product[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    const [showModal, setShowModal] = useState(false);
    const [productName, setProductName] = useState("");

    const handleClose = () => setShowModal(false);

    function handleAddProduct(product: Product) {
        dispatch(addProduct(product));
        setProductName(product.nombre);
        setShowModal(true);
    }

    useEffect(() => {
        const fetchProducts = async () => {
        try {
            const response = await fetch("http://18.116.203.40:4000/productos");
            if (!response.ok) throw new Error("Error al obtener productos");
            const data = (await response.json()) as Product[];
            setListaProductos(data);
        } catch (err) {
            setError((err as Error).message);
        } finally {
            setLoading(false);
        }
        };

        fetchProducts();
    }, []);
    
    if (loading) return <p>Cargando productos...</p>;
    if (error) return <p>Error: {error}</p>;

    return (
    <div className="main-list-product">
        <Container>
            {/* <Row>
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
            </Row> */}
            <Row>
            {listaProductos.map((p) => (
                <Col key={p.id} xs={12} sm={6} md={4} lg={3}>
                <ProductCard
                    {...p}
                    onAdd={() => handleAddProduct(p)}
                />
                </Col>
            ))}
            </Row>
        </Container>
      
        <Modal show={showModal} onHide={handleClose} centered>
                <Modal.Header closeButton>
                    <Modal.Title>Producto agregado exitosamente</Modal.Title>
                </Modal.Header>
                <Modal.Body>
                    <div className="row-modal-prduct-content">
                        <Row>
                            <Col><img src={defaultImage} alt="Product default" /></Col>
                            <Col><p><strong>{productName}</strong></p></Col>
                        </Row>
                    </div>
                </Modal.Body>
                <Modal.Footer>
                    <Button variant="secondary" onClick={handleClose}>Seguir comprando</Button>
                    <Link to="/cart">
                        <Button variant="primary">Ver carrito</Button>
                    </Link>
            </Modal.Footer>
        </Modal>
    </div>
  )
}