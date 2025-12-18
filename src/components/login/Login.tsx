import {Link} from "react-router"
import Container from "react-bootstrap/Container"
import Button from "react-bootstrap/Button"

// type CredentialsProps = { 
//     email: string,
//     password: string,
//     recordarSesion: boolean
// }

export default function Login() {
    return (
        <>
        <Container>
            <section className="container-form-login">
            <form>
                    <h1>Inicia sesión</h1>

                    <div className="box-input">
                        <label>Ingresa tu correo</label>
                        <input
                        type="email"
                        name="correo"
                        required
                        />
                    </div>

                    <div className="box-input">
                        <label>Crea tu contraseña</label>
                        <input
                        type="password"
                        name="contrasena"
                        required
                        />
                    </div>

                    <Button type="submit">Iniciar sesión</Button>
                </form>
            <p>Si no tienes una cuenta registrada puedes <Link to="/new-account"><strong>registrarte aqui.</strong></Link></p>
        </section>
        </Container>
        </>
    )
} 