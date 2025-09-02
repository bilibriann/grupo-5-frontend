import Container from 'react-bootstrap/Container'
import logo2 from "../assets/Logo-ludiverso-fullsize.svg"
import redesSociales from "../assets/redes-sociales-dos.svg"

export default function Footer() {
    return (
        <>
        <footer>
            <Container>
        <div className='footer-row'>
        <div className='footer-logo'>
                <a href=".">
                    <img src={logo2} alt="Ludiverso" />
                </a>
        </div>
                     
        <div className='footer-container'>
        <div className='footer-menu'>
            <h4>Nuestra empresa</h4>
                <a href="#">Quienes somos</a>
                <a href="#">Terminos y condiciones</a>
                <a href="#">Cambios y devoluciones</a>
                <a href="#">Contacto</a>
        </div>   
        </div>

        <div className="footer-container">
        <div className='footer-menu'>
            <h4>Nuestra empresa</h4>
                <a href="#">Quienes somos</a>
                <a href="#">Terminos y condiciones</a>
                <a href="#">Cambios y devoluciones</a>
                <a href="#">Contacto</a>
        </div>      
        </div>

        <div className="footer-container">
            <h4>Síguenos</h4>
                <div className='social-links'>
                <a href="#"><img src={redesSociales} alt="redes sociales" /></a>
                </div> 
        </div>  
        </div>
        
            </Container>
        </footer>
                <div className="footer-container-2">
                <p>&copy; 2025 Ludiverso. Todos los derechos reservados. Creado por la Célula Lúdicos.</p>
                </div>
        </>                   
    )
}      
        
        
        
      





    
