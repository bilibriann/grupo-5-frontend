import { useEffect, useState } from "react";
import Container from "react-bootstrap/Container";
import Row from "react-bootstrap/Row";
import Col from "react-bootstrap/Col";
import Modal from "react-bootstrap/Modal";
import Button from "react-bootstrap/Button";
import { useDispatch } from "react-redux";
import { Link } from "react-router";
import ProductCard from "../catalog/ProductCard";
import { addProduct } from "../../redux/productSlice";
import type { Product } from "../../types/Product";
import defaultImage from "../../assets/default-image.png";

export default function HomeProducts() {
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
        <section className="home-products">
        <Container>
            <div className="home-products__header">
                <h2><Link to="/catalog">Catálogo</Link></h2>
            </div>
            <Row>
                {listaProductos.slice(0, 4).map((p) => (
                    <Col key={p.id} xs={12} sm={6} md={4} lg={3}>
                    <ProductCard
                        {...p}
                        onAdd={() => handleAddProduct(p)}
                    />
                    </Col>
                ))}
            </Row>
        </Container>

        <Container>
            <div className="home-products__header">
                <h2><Link to="/catalog">Destacados</Link></h2>
            </div>
            <Row>
                {listaProductos.slice(0, 4).map((p) => (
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
    </section>
  )
}
