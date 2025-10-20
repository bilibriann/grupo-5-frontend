import {NavLink} from "react-router"

export default function NavMenu() {
    return (
        <>
        <nav>
            <ul>
                <li className="quiz">
                    <NavLink className={({isActive}) => {return isActive ? "link-active" : "link-disabled"}} to="/quiz">QUIZ</NavLink>
                </li>
                <li>
                    <NavLink to="/catalog">Catálogo</NavLink>
                </li>
                <li>
                    <NavLink to="/">Por objetivo o beneficio</NavLink>
                </li>
                <li>
                    <NavLink to="/">Por nivel de complejidad</NavLink>
                </li>
                <li>
                    <NavLink to="/">Por modo de juego</NavLink>
                </li>
            </ul>
        </nav>
        </>
    )
}