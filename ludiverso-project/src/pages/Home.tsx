import Container from 'react-bootstrap/Container'
import bannerHome from '../assets/banner-home.png'
import bannerHomeM from '../assets/banner-home-xs.png'

export default function Home() {
    return (
        <>
        <Container className='p-0' fluid>
            <div className='primary-home-banner'>
                <a href="#">
                    <img className='d-none d-md-block' src={bannerHome} alt="Quiz" />
                    <img className='d-md-none d-xs-block' src={bannerHomeM} alt="Quiz" />
                </a>
            </div>
        </Container>
        <Container>
            <h1>Ludiverso</h1>
            <p>Esta es la página de inicio.</p>
        </Container>
        </>
    )
}