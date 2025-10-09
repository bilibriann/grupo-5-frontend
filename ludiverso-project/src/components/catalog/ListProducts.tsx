import Container from 'react-bootstrap/Container'
import Row from 'react-bootstrap/Row'
import Col from 'react-bootstrap/Col'
import ProductCard from "./ProductCard"
import Products from "../../data/Products.json"

export default function ListProduct() {
    return (
        <>
        <div className='main-list-prodcut'>
            <Container>
                <Row>
                {Products.map((p) => {
                    const image = new URL(`../../assets/${p.image}`, import.meta.url).href;
                    return (
                    <Col key={p.id} xs={12} sm={6} md={4} lg={3}>
                        <ProductCard {...p} image={image} />
                    </Col>
                    );
                })}
                </Row>
            </Container>
        </div>
        </>
    )
}