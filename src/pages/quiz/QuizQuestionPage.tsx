import { useParams, useNavigate } from "react-router"
import { useEffect, useState } from "react";
import Button from "react-bootstrap/Button"

type QuizOption = {
  label: string
  detail: string
};

type QuizQuestion = {
  title: string
  options: QuizOption[]
};

const QUESTIONS: QuizQuestion[] = [
    {
        title: "1. ¿Cuál es tu meta principal cuando juegas?",
        options: [
            { label: "Estrategia:", detail: "Quiero ganar a los otros usando mi plan." },
            { label: "Jugar juntos:", detail: "Quiero trabajar en equipo para lograr una meta común." },
            { label: "Historia/Tema:", detail: "Quiero explorar un mundo o vivir una aventura." },
            { label: "Diversión rápida:", detail: "Quiero algo ligero para reír y pasar el rato." },
            { label: "Ninguna de las anteriores", detail: "" }
        ]
    },
    {
        title: "2. ¿Qué tan fácil o difícil quieres que sea aprender el juego?",
        options: [
            { label: "Muy fácil:", detail: "Las reglas se explican en menos de 5 minutos." },
            { label: "Medio:", detail: "Necesito 10-15 minutos para entender las reglas básicas." },
            { label: "Difícil:", detail: "No me importa dedicar tiempo a leer reglas complejas." },
            { label: "Ninguna de las anteriores", detail: "" }
        ]
    },
    {
        title: "3. ¿Cuánto tiempo tienes para una partida completa?",
        options: [
            { label: "Corto:", detail: "Menos de 30 minutos." },
            { label: "Normal:", detail: "Entre 30 y 60 minutos." },
            { label: "Largo:", detail: "Más de 60 minutos (una hora)." },
            { label: "Ninguna de las anteriores", detail: "" }
        ]
    },
    {
        title: "4. ¿Con cuántas personas prefieres jugar?",
        options: [
            { label: "1 o 2 jugadores.", detail: "(Individual o duelos)" },
            { label: "3 o 4 jugadores.", detail: "" },
            { label: "5 o más jugadores.", detail: "" },
            { label: "Ninguna de las anteriores", detail: "" }
        ]
    },
    {
        title: "5. ¿Hay algo que NO te gusta o que quieres evitar en un juego?",
        options: [
            { label: "Mucha suerte:", detail: "Prefiero poca o ninguna intervención de dados o azar." },
            { label: "Mentir / Engañar:", detail: "No me gustan los juegos de roles ocultos o deducción social." },
            { label: "Conflicto directo:", detail: "Prefiero no atacar o quitar cosas a otros jugadores." },
            { label: "Temas sensibles:", detail: "Evito temas como la guerra, la violencia o el terror." },
            { label: "Ninguna de las anteriores", detail: "" }
        ]
    }
];


export default function QuizQuestionPage() {
    const { step } = useParams<{ step: string }>()
    const navigate = useNavigate()

    const index = Number(step) - 1
    const question = QUESTIONS[index]
    
    const [selected, setSelected] = useState<number | null>(null)

    useEffect(() => {
        setSelected(null)
    }, [index])
    
    if (!question) return null
    
    const handleNext = () => {
        if (selected === null) return
        
        if (index === QUESTIONS.length - 1) {
            navigate("/catalog")
        } else {
            navigate(`/quiz/q/${index + 2}`)
        }
    }

  return (
    <section className="quiz-content">
        <h1>{question.title}</h1>

        <div className="quiz-options">
            {question.options.map((opt, i) => (
            <label key={i} className="quiz-option">
                <input 
                type="radio" 
                checked={selected === i} 
                onChange={() => setSelected(i)}/>
                <span><strong>{opt.label}</strong> {opt.detail}</span>
            </label>
            ))}
        </div>

        <Button className="btn-secondary" onClick={handleNext} disabled={selected === null}>Siguiente</Button>
    </section>
  )
}