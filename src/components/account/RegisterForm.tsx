import { useState } from "react"
import type { User } from "../../types/User"
import Container from "react-bootstrap/Container"
import Button from "react-bootstrap/Button"

type RegisterPayload = {
  correo: string
  nombre: string
  contrasena: string
}

export default function RegisterForm() {
    const [form, setForm] = useState<RegisterPayload>({
        correo: "",
        nombre: "",
        contrasena: "",
    })

    const [loading, setLoading] = useState(false)
    const [error, setError] = useState<string | null>(null)
    const [success, setSuccess] = useState(false)

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        setForm({
        ...form,
        [e.target.name]: e.target.value,
        })
    }

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setError(null);
        setLoading(true);

        try {
        const response = await fetch(
            "http://18.116.203.40:4000/autenticacion/registro",
            {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
            },
            body: JSON.stringify(form),
            }
        );

        if (!response.ok) {
            throw new Error("Error al registrar usuario")
        }

        const user = (await response.json()) as User
        console.log("Usuario registrado:", user)

        setSuccess(true);
        setForm({ correo: "", nombre: "", contrasena: "" })
        } catch (err) {
        setError((err as Error).message)
        } finally {
        setLoading(false)
        }
    }

    return (
        <Container>
            <div className="container-form-register">
                <form onSubmit={handleSubmit}>
                    <h1>Regístrate</h1>

                    <div className="box-input">
                        <label>Ingresa tu correo</label>
                        <input
                        type="email"
                        name="correo"
                        value={form.correo}
                        onChange={handleChange}
                        required
                        />
                    </div>

                    <div className="box-input">
                        <label>Ingresa tu nombre</label>
                        <input
                        type="text"
                        name="nombre"
                        value={form.nombre}
                        onChange={handleChange}
                        required
                        />
                    </div>

                    <div className="box-input">
                        <label>Crea tu contraseña</label>
                        <input
                        type="password"
                        name="contrasena"
                        value={form.contrasena}
                        onChange={handleChange}
                        required
                        />
                    </div>

                    <Button type="submit" disabled={loading}>
                        {loading ? "Registrando..." : "Registrar"}
                    </Button>

                    {error && <p style={{ color: "red" }}>{error}</p>}
                    {success && <p style={{ color: "green" }}>Usuario registrado correctamente</p>}
                </form>
            </div>
        </Container>
    )

}
