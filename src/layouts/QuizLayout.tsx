import { Outlet, useNavigate } from "react-router"
import iconQuizClose from "../assets/icon-quiz-close.svg"
import logo from '../assets/logo-footer.svg'
import bgQuiz from '../assets/bg-quiz.jpg'

export default function QuizLayout() {
    const navigate = useNavigate()
    
    const handleClose = () => {
        navigate("/");
    }
    
    return (
        <div className="quiz-layout" style={{backgroundImage: `url(${bgQuiz})`}}>
            <button className="quiz-close" onClick={handleClose}>
                <img src={iconQuizClose} alt="Cerrar Quiz" />
            </button>
            <main className="quiz-container">
                <div className="head-logo">
                    <img src={logo} alt="Ludomentor" />
                </div>
                <div className="quiz-main">
                    <Outlet />
                </div>
            </main>
        </div>
    )
}
