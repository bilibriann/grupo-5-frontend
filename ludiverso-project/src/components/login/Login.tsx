import {Link} from "react-router"

// type CredentialsProps = { 
//     email: string,
//     password: string,
//     recordarSesion: boolean
// }

export default function Login() {
    return (
        <>
        <section className="main-login">
            <div className="main-login__container">
                <h1>Iniciar sesión</h1>
                <p>Si no tienes una cuenta registrada puedes <Link to="/new-account">registrarte aqui.</Link></p>
            </div>
        </section>
        </>
    )
} 