import { useState, useEffect } from "react";
import Container from 'react-bootstrap/Container'
import Form from 'react-bootstrap/Form'
import logo from "../assets/logo-wireframe.svg"
import HeaderMenu from "../components/HeaderMenu"

export default function Header() {
    const [darkMode, setDarkMode] = useState(false);
    
    useEffect(() => {
        if (darkMode) {
            document.documentElement.classList.add("dark")
            localStorage.setItem("theme", "dark")
        } else {
            document.documentElement.classList.remove("dark")
            localStorage.setItem("theme", "light")
        }
    }, [darkMode])

    useEffect(() => {
        const storedTheme = localStorage.getItem("theme")
        if (storedTheme === "dark") setDarkMode(true)
    }, [])

    return (
        <>
        <header>
            <Container>
                <div className='header-row'>
                    <div className='header-logo'>
                            <a href=".">
                                <img src={logo} alt="Ludiverso" />
                            </a>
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
                            <button onClick={() => setDarkMode(!darkMode)}>
                                <i className={darkMode ? "bi bi-sun-fill" : "bi bi-moon-stars-fill"}></i>
                                <span>{darkMode ? "Modo claro" : "Modo oscuro"}</span>
                            </button>
                        </div>
                        <div className='header-cart'>
                            <button><i className='bi bi-cart-fill'></i></button>
                        </div>
                </div>
                <div className='menu-row'>
                    <HeaderMenu />
                </div>
            </Container>
        </header>
        </>
    )
}