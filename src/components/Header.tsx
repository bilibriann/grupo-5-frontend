// import { useState, useEffect } from "react";
import Container from 'react-bootstrap/Container'
import Form from 'react-bootstrap/Form'
import logo from "../assets/logo.svg"
// import NavMenu from "./NavMenu"
import {Link} from "react-router"
import { useSelector } from "react-redux";
import type { RootType } from "../redux/store";

export default function Header() {
    // const [darkMode, setDarkMode] = useState(false);
    const { productList } = useSelector((state: RootType) => state.products);

    const totalItems = productList.reduce((acc, p) => acc + p.cantidad, 0);
    
    // useEffect(() => {
    //     if (darkMode) {
    //         document.documentElement.classList.add("dark")
    //         localStorage.setItem("theme", "dark")
    //     } else {
    //         document.documentElement.classList.remove("dark")
    //         localStorage.setItem("theme", "light")
    //     }
    // }, [darkMode])

    // useEffect(() => {
    //     const storedTheme = localStorage.getItem("theme")
    //     if (storedTheme === "dark") setDarkMode(true)
    // }, [])

    return (
        <>
        <header>
            <Container>
                <div className="nav-header">
                    <div className="nav-header__left">
                        <div className="header-logo">
                            <Link to="/">
                                <img src={logo} alt="Ludiverso" />
                            </Link>
                        </div>
                        <div className="btn-quiz">
                            <Link to="/quiz">Quiz</Link>
                        </div>
                        <div className='header-search'>
                            <i className='bi bi-search'></i>
                            <Form.Control 
                                id='input-search'
                                type='text'
                                placeholder='¿Qué juego necesitas?'>
                            </Form.Control>
                        </div>
                    </div>
                    <div className="nav-header__right">
                        <div className='header-catalog'>
                            <Link to="/catalog">
                                <span>Catálogo</span>
                            </Link>
                        </div>
                         <div className='header-login'>
                            <Link to="/login">
                                <i className='bi bi-person-fill'></i>
                                <span>Regístrate aquí</span>
                            </Link>
                        </div>
                        {/* <div className='header-dark-mode'>
                            <button onClick={() => setDarkMode(!darkMode)}>
                                <i className={darkMode ? "bi bi-sun-fill" : "bi bi-moon-stars-fill"}></i>
                                <span>{darkMode ? "Modo claro" : "Modo oscuro"}</span>
                            </button>
                        </div> */}
                        <div className='header-cart'>
                            <Link to="/cart">
                                <i className='bi bi-cart'></i>
                                {totalItems > 0 && (
                                    <span className='globe-cart'>{totalItems}</span>
                                )}
                                <span>Carrito</span>
                            </Link>
                        </div>
                        {/* <div className='menu-row'>
                            <NavMenu />
                        </div> */}
                    </div>
                </div>
            </Container>
        </header>
        </>
    )
}