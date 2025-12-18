import Container from 'react-bootstrap/Container'
import Row from 'react-bootstrap/Row'
import Col from 'react-bootstrap/Col'
import HomeProducts from '../components/home/HomeProduct'

import HeroQuiz from "../components/HeroQuiz"
import HomeFilterCategory from "../components/home/HomeFilterCategory"
import imageLogoLudomentor from "../assets/logo-footer.svg"

export default function Home() {
    return (
        <>
        <HeroQuiz />
        <HomeFilterCategory />
        <Container className='category-cards'>
            <HomeProducts />
        </Container>
        <Container className='home-about' fluid>
            <Container className='home-about-content'>
                <Row>
                    <Col>
                        <div className='logo-home-about'>
                            <img src={imageLogoLudomentor} />
                        </div>
                    </Col>
                    <Col className='d-flex justify-content-center align-items-center'>
                        <div className='home-about__txt'>
                            <h2>¿Qué es Ludomentor?</h2>
                            <p>En Ludomentor, el juego se convierte en un refugio.  Un lugar donde las reglas no apuran, el tiempo se detiene y cada movimiento invita a sentir, pensar y disfrutar con calma.</p>
                        </div>
                    </Col>
                </Row>
            </Container>
        </Container>
        </>
    )
}