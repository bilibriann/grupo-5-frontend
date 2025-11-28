import Container from 'react-bootstrap/Container'
import bgHeroHome from "../assets/bg-hero-home.png"
// import Row from 'react-bootstrap/Row'
// import Col from 'react-bootstrap/Col'
// import ImageWireframe from './ImageWireframe'
import {Link} from "react-router"

export default function HomeHero() {
    return (
        <>
        <Container className='p-0 hero-quiz bg-primary-color' fluid>
            <Link to="/quiz" className='bg-hero-home'>
                <img src={bgHeroHome} alt="Quiz" />
            </Link>
            {/* <Container>
                <Row>
                    <Col>
                        <ImageWireframe widthLg={"465px"} widthXs={"100%"} />
                    </Col>
                    <Col className='d-flex justify-content-center align-items-center'>
                        <div className='hero-txt'>
                            <h2>¡Descubre tus preferencias!</h2>
                            <p>haciendo un quiz de autoconocimiento</p>
                            <Link to="/quiz" className='hero-txt__btn btn-primary-color'>Quiz</Link>
                        </div>
                    </Col>
                </Row>
            </Container> */}
        </Container>
        </>
    )
} 