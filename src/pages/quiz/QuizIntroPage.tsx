import { useNavigate } from "react-router"
import Button from "react-bootstrap/Button"

export default function QuizIntroPage() {
    const navigate = useNavigate()
    
    return (
        <section className="quiz-content intro">
            <h1>¡Encuentra tu Juego de Mesa Perfecto!</h1>
            <h2>¿Te cuesta elegir entre tantos juegos?</h2>
            <h2>¡No te preocupes!</h2>
            <h3>Responde 5 preguntas rápidas.</h3>
            <p>Usaremos tus respuestas para mostrarte solo los juegos que encajan perfecto con tu forma de jugar.</p>
            <Button className="btn-secondary" onClick={() => navigate("/quiz/q/1")}>Iniciar Quiz</Button>
        </section>
  )
}
