import Container from 'react-bootstrap/Container'
import Row from 'react-bootstrap/Row'
import Col from 'react-bootstrap/Col'
import ProductCard from "./ProductCard"

import imgProductWireframe from "../../assets/img-product-wireframe.svg"

export default function ListProduct() {

    const products = [
        {
            id: "p1",
            image: imgProductWireframe,
            brand: "Asmodee",
            name: "El señor de los anillos, duelo por la tierra media",
            rating: 5,
            dcto: 20,
            price: 59990,
            priceBefore: 74990,
        },
        {
            id: "p1",
            image: imgProductWireframe,
            brand: "Asmodee",
            name: "El señor de los anillos, duelo por la tierra media",
            rating: 3,
            dcto: 20,
            price: 59990,
            priceBefore: 74990,
        },
        {
            id: "p1",
            image: imgProductWireframe,
            brand: "Asmodee",
            name: "El señor de los anillos, duelo por la tierra media",
            rating: 4,
            dcto: 20,
            price: 59990,
            priceBefore: 74990,
        },
        {
            id: "p1",
            image: imgProductWireframe,
            brand: "Asmodee",
            name: "El señor de los anillos, duelo por la tierra media",
            rating: 2,
            dcto: 20,
            price: 59990,
            priceBefore: 74990,
        },
        {
            id: "p1",
            image: imgProductWireframe,
            brand: "Asmodee",
            name: "El señor de los anillos, duelo por la tierra media",
            rating: 5,
            dcto: 20,
            price: 59990,
            priceBefore: 74990,
        },
        {
            id: "p1",
            image: imgProductWireframe,
            brand: "Asmodee",
            name: "El señor de los anillos, duelo por la tierra media",
            rating: 5,
            dcto: 20,
            price: 59990,
            priceBefore: 74990,
        },
        {
            id: "p1",
            image: imgProductWireframe,
            brand: "Asmodee",
            name: "El señor de los anillos, duelo por la tierra media",
            rating: 5,
            dcto: 20,
            price: 59990,
            priceBefore: 74990,
        },
        {
            id: "p1",
            image: imgProductWireframe,
            brand: "Asmodee",
            name: "El señor de los anillos, duelo por la tierra media",
            rating: 2,
            dcto: 20,
            price: 59990,
            priceBefore: 74990,
        }
    ]

    return (
        <>
        <div className='main-list-prodcut'>
            <Container>
                <Row>
                    {products.map((p) => (
                        <Col xs={12} sm={6} md={4} lg={3}>
                            <ProductCard key={p.id} {...p} />
                        </Col>
                    ))}
                </Row>
            </Container>
        </div>
        </>
    )
}