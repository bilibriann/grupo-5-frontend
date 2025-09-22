import Container from 'react-bootstrap/Container'
import Row from 'react-bootstrap/Row'
import Col from 'react-bootstrap/Col'
import ImageWireframe from './ImageWireframe'

export default function HomeHero() {
    return (
        <>
        <Container className='hero-quiz bg-primary-color' fluid>
            <Container>
                <Row>
                    <Col>
                        <ImageWireframe widthLg={"465px"} widthXs={"100%"} />
                    </Col>
                    <Col className='d-flex justify-content-center align-items-center'>
                        <div className='hero-txt'>
                            <h2>¡Descubre tus preferencias!</h2>
                            <p>haciendo un quiz de autoconocimiento</p>
                            <a href="/quiz" className='hero-txt__btn btn-primary-color'>Quiz</a>
                        </div>
                    </Col>
                </Row>
            </Container>
        </Container>
        </>
    )
} 