import Container from 'react-bootstrap/Container'
import logoFoorterWireframes from '../assets/logo-footer-wireframe.svg'
import iconInstagram from '../assets/icon-footer1.svg'
import iconFacebook from '../assets/icon-footer2.svg'
import iconWhatsapp from '../assets/icon-footer3.svg'
import iconLinkedin from '../assets/icon-footer4.svg'
import iconsPayment from '../assets/payment.svg'

export default function Footer() {
    return (
        <>
        <footer>
            <Container>
                <div className='footer-row'>
                    <div className='footer-row__col'>
                        <a href="/" className='logo-footer'>
                            <img src={logoFoorterWireframes} alt="Ludiverso" />
                        </a>
                        <p>Qorem ipsum dolor sit amet, consectetur adipiscing elit, onsectetur adipiscing elit.</p>
                    </div>
                            
                    <div className='footer-row__col'>
                        <h4>Centro de ayuda</h4>
                        <ul className='footer-menu'>
                            <li><a href="#">Seguimiento de compras</a></li>
                            <li><a href="#">Mi boleta</a></li>
                            <li><a href="#">Garantía de productos</a></li>
                            <li><a href="#">Cambios y devoluciones</a></li>
                            <li><a href="#">Medios de pago</a></li>
                        </ul>   
                    </div>

                    <div className='footer-row__col'>
                        <h4>Información</h4>
                        <ul className='footer-menu'>
                            <li><a href="#">Políticas de seguridad</a></li>
                            <li><a href="#">Políticas de privacidad</a></li>
                            <li><a href="#">Términos y condiciones</a></li>
                        </ul>   
                    </div>

                    <div className='footer-row__col'>
                        <h4>Síguenos</h4>
                        <ul className='social-links'>
                            <li><a href="#"><img src={iconInstagram} alt="Instagram" /></a></li>
                            <li><a href="#"><img src={iconFacebook} alt="Facebook" /></a></li>
                            <li><a href="#"><img src={iconWhatsapp} alt="Whatsapp" /></a></li>
                            <li><a href="#"><img src={iconLinkedin} alt="Linkedin" /></a></li>
                        </ul>
                        <h4>Medios de pago</h4>
                        <ul className='footer-payment'>
                            <li><img src={iconsPayment} alt="Medios de pago" /></li>
                        </ul>
                    </div>  
                </div>
                <div className='footer-bottom'>
                    <span>Copyright © 2025 Tienda de juegos en Chile | Ludiverso. Creada por grupo Lúdicos</span>
                </div>
            </Container>
        </footer>
        </>
    )
}      
        
        
        
      





    
