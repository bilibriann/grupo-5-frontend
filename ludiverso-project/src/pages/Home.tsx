import Container from 'react-bootstrap/Container'
import Row from 'react-bootstrap/Row'
import Col from 'react-bootstrap/Col'

import HeroQuiz from "../components/HeroQuiz"
import CategoryCards from "../components/CategoryCards"
import imageWireframeCategory1 from "../assets/image-wireframe-category1.svg"
import imageWireframeCategory2 from "../assets/image-wireframe-category2.svg"
import imageWireframeCategory3 from "../assets/image-wireframe-category3.svg"
import ImageWireframe from '../components/ImageWireframe'

export default function Home() {
    return (
        <>
        <HeroQuiz />
        <Container className='category-cards'>
            <h2>Categorías</h2>
            <Row>
                <Col>
                    <CategoryCards href="/" image={imageWireframeCategory1} nameAlt="Por objetivo y beneficio" />
                </Col>
                <Col>
                    <CategoryCards href="/" image={imageWireframeCategory2} nameAlt="Por modo de juego" />
                </Col>
                <Col>
                    <CategoryCards href="/" image={imageWireframeCategory3} nameAlt="Por nivel de comlejidad" />
                </Col>
            </Row>
        </Container>
        <Container className='home-about'>
            <Row>
                <Col className='d-flex justify-content-center align-items-center'>
                    <div className='home-about__txt'>
                        <h2>Nuestro Propósito</h2>
                        <p>Lorem ipsum toskjdumc dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempo111r incididunt ut nostrud exercitation maideimaide 22ullamco laboris nisi ut a11111liquip ex ea commodo consequat.</p>
                    </div>
                </Col>
                <Col>
                    <ImageWireframe widthLg={"100%"} widthXs={"100%"} />
                </Col>
            </Row>
        </Container>
        </>
    )
}