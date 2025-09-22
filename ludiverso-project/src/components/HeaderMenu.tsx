import {Link} from "react-router-dom"

export default function HeaderMenu() {
    return (
        <>
        <nav>
            <ul>
                <li className="quiz">
                    <Link to="/quiz">QUIZ</Link>
                </li>
                <li>
                    <Link to="/catalog">Catálogo</Link>
                </li>
                <li>
                    <Link to="/">Por objetivo o beneficio</Link>
                </li>
                <li>
                    <Link to="/">Por nivel de complejidad</Link>
                </li>
                <li>
                    <Link to="/">Por modo de juego</Link>
                </li>
            </ul>
        </nav>
        </>
    )
}