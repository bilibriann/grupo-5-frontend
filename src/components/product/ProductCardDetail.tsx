import { useEffect, useState } from "react";
import { useDispatch } from "react-redux";
import { addProduct } from "../../redux/productSlice";
import { Link } from "react-router";
import { useParams } from "react-router";
import Container from "react-bootstrap/Container";
import Row from 'react-bootstrap/Row';
import Col from 'react-bootstrap/Col';
import Button from "react-bootstrap/Button";
import Modal from "react-bootstrap/Modal";
import type { Product } from "../../types/Product";
import defaultImageDetail from "../../assets/default-image-detail.png";

// type ProductDetailProps = {
//   id: string,
//   images: string[],
//   brand: string,
//   name: string,
//   specs: string[],
//   feature: string[],
//   description: string,
//   video: string,
//   dcto: number,
//   price: number,
//   priceBefore: number
// }

export default function ProductCardDetail() {
    const DEFAULT_VIDEO_URL = "https://www.youtube.com/embed/8jWYANr7jf4?si=3_ul5Kuat4O_wZNq";
    const { id } = useParams<{ id: string }>()

    const [product, setProduct] = useState<Product | null>(null)
    const [loading, setLoading] = useState(true)
    const [error, setError] = useState<string | null>(null)

    const dispatch = useDispatch();
    const [showModal, setShowModal] = useState(false);
    const handleClose = () => setShowModal(false);

    const handleAddToCart = () => {
        if (!product) return;

        dispatch(addProduct(product));
        setShowModal(true);
    };


    useEffect(() => {
        const fetchProduct = async () => {
        try {
            const response = await fetch(
            `http://18.116.203.40:4000/productos/${id}`
            );

            if (!response.ok) {
            throw new Error("Error al obtener el producto")
            }

            const data = (await response.json()) as Product
            setProduct(data)
        } catch (err) {
            setError((err as Error).message)
        } finally {
            setLoading(false)
        }
        };

        fetchProduct()
    }, [id]);

    if (loading) return <p>Cargando producto...</p>
    if (error) return <p>{error}</p>
    if (!product) return null

    return (
        <>
        <div className="container-detail-product">
            <Container>
                <Row>
                    <Col className="product-image-detail">
                        <img src={defaultImageDetail} alt="Imagen defaul detalle de producto" />
                    </Col>
                    <Col>
                        <div className="product-content-detail">
                            <h1>{product.nombre}</h1>
                            <h2>${product.precio.toLocaleString()}</h2>
                            <Button onClick={handleAddToCart} className="btn-add btn-secondary" disabled={product.stock === 0}>
                                <i className="bi bi-cart-fill"></i>
                                <span>Agregar al carro</span>
                            </Button>
                            <div className="box-detail">
                                <h3>Caracteristicas</h3>
                                <ul>
                                    <li><strong>Categoría</strong></li>
                                    <li>{product.categoria}</li>
                                </ul>
                                <ul>
                                    <li><strong>Tiempo de juego</strong></li>
                                    <li>-</li>
                                </ul>
                                <ul>
                                    <li><strong>Jugadores</strong></li>
                                    <li>-</li>
                                </ul>
                                <ul>
                                    <li><strong>Mecánica</strong></li>
                                    <li>-</li>
                                </ul>
                            </div>
                            <div className="box-detail">
                                <h3>Descripción</h3>
                                <p>{product.descripcion}</p>
                            </div>
                            <div className="box-product-video">
                                <iframe
                                    width="100%"
                                    height="315"
                                    src={DEFAULT_VIDEO_URL}
                                    title="Video del producto"
                                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                                    allowFullScreen
                                />
                            </div>
                        </div>
                    </Col>
                </Row>
            </Container>
        </div>

        <Modal show={showModal} onHide={handleClose} centered>
            <Modal.Header closeButton>
                <Modal.Title>Producto agregado</Modal.Title>
            </Modal.Header>

            <Modal.Body>
                <div className="row-modal-prduct-content">
                    <Row>
                        <Col><img src={defaultImageDetail} alt="Product default" /></Col>
                        <Col><p><strong>{product.nombre}</strong></p></Col>
                    </Row>
                </div>
            </Modal.Body>

            <Modal.Footer>
                <Button variant="secondary" onClick={handleClose}>Seguir comprando</Button>
                <Link to="/cart">
                    <Button variant="primary">Ir al carrito</Button>
                </Link>
            </Modal.Footer>
        </Modal>
        </>
    )
}