import Container from 'react-bootstrap/Container'
import bannerHome from '../assets/banner-home.png'
import bannerHomeM from '../assets/banner-home-xs.png'
import HomeCategoryCard from '../components/HomeCategoryCard'

import categoryImage1 from "../assets/card-category-1.png"
import categoryImage2 from "../assets/card-category-2.png"
import categoryImage3 from "../assets/card-category-3.png"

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
        <Container className='main-category-home'>
            <h2>Categorías</h2>
            <div className='row-list-category'>
                <div className='row-list-category__item'>
                    <HomeCategoryCard image={categoryImage1} nameAlt="Modalidad" />
                </div>
                <div className='row-list-category__item'>
                    <HomeCategoryCard image={categoryImage2} nameAlt="Complejidad" />
                </div>
                <div className='row-list-category__item'>
                    <HomeCategoryCard image={categoryImage3} nameAlt="Objetivo o habilidad" />
                </div>
            </div>
        </Container>
        </>
    )
}