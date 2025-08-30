import Container from 'react-bootstrap/Container'
import Form from 'react-bootstrap/Form'
import logo from "../assets/logo-ludiverso-min.svg"

function Header() {
    return (
        <>
        <div className='header-top-msg'>
            <span>Mensaje para descuentos y promociones</span>
        </div>
        <header>
            <Container>
                <div className='header-row'>
                    <div className='header-logo'>
                            <a href=".">
                                <img src={logo} alt="Ludiverso" />
                            </a>
                        </div>
                        <div className='header-btn-category'>
                            <button>
                                <span className='header-btn-category__lines'>
                                    <span className='header-btn-category__lines--l1'></span>
                                    <span className='header-btn-category__lines--l2'></span>
                                    <span className='header-btn-category__lines--l3'></span>
                                </span>
                                <span className='header-btn-category__txt'>Categorías</span>
                            </button>
                        </div>
                        <div className='header-search'>
                            <i className='bi bi-search'></i>
                            <Form.Control 
                                id='input-search'
                                type='text'
                                placeholder='¿Qué juego necesitas?'>
                            </Form.Control>
                        </div>
                        <div className='header-login'>
                            <a href="#">
                                <i className='bi bi-person-fill'></i>
                                <span>¡Hola! Ingresa o registrate</span>
                            </a>
                        </div>
                        <div className='header-dark-mode'>
                            <button>
                                <i className='bi bi-moon-stars-fill'></i>
                                <span>modo oscuro</span>
                            </button>
                        </div>
                        <div className='header-cart'>
                            <button><i className='bi bi-cart-fill'></i></button>
                        </div>
                </div>
            </Container>
        </header>
        </>
    )
}

export default Header