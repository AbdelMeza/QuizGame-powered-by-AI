import { useEffect, useState } from 'react'
import './HomePage.css'
import quizManagement from '../../GSM/quizManagement.jsx'
import authentificationVerif from '../../GSM/Authentification.jsx'
import { useNavigate, useParams } from 'react-router-dom'

export default function HomePage() {
    const { id } = useParams()
    const navigate = useNavigate()
    const [questionNumber, setQuestionNumber] = useState("")
    const [category, setCategory] = useState("")
    const [currentStep, setCurrentStep] = useState(1)
    const [currentQuestion, setCurrentQuestion] = useState(0)

    const [selectedAnswers, setSelectedAnswers] = useState([])

    const { score, finalResult, quiz, createQuiz, getResult } = quizManagement()
    const { setUsername, getUsername, isAdmin } = authentificationVerif()

    useEffect(() => {
        if (id) {
            setCurrentStep(2)
        }

        getUsername()
    }, [])

    const HandleStart = async () => {
        const qstNumberInput = document.querySelector('#qstnumber')
        const categoryInput = document.querySelector('#category')
        const userContainer = document.querySelector('.user-container')

        setUsername === null ? userContainer.classList.add('error') :
            setUsername === undefined ? userContainer.classList.add('error') :
                userContainer.classList.remove('error')

        questionNumber < 3 ? qstNumberInput.classList.add('error') :
            questionNumber > 7 ? qstNumberInput.classList.add('error') :
                questionNumber === "" ? qstNumberInput.classList.add('error') : qstNumberInput.classList.remove('error')

        category === "" ? categoryInput.classList.add('error') :
            categoryInput.classList.remove('error')

        if (userContainer.classList.contains('error') ||
            qstNumberInput.classList.contains('error') ||
            categoryInput.classList.contains('error')) {
            return
        }

        setCurrentStep(currentStep + 1)
        await createQuiz(setUsername, category, questionNumber)
    }

    const handleCurrentQuestion = (direction) => {
        if (direction === 'next') {
            if (currentQuestion === quiz.length - 1) {
                handleResult()
                setCurrentStep(3)
                return
            }
            setCurrentQuestion(currentQuestion + 1)
        }

        else if (direction === 'back') {
            if (currentQuestion > 0) {
                setCurrentQuestion(currentQuestion - 1)
            }
        }
    }

    const selectOption = (index) => {
        const updated = [...selectedAnswers]
        updated[currentQuestion] = index
        setSelectedAnswers(updated)
    }

    const handleResult = async () => {
        await getResult(setUsername, selectedAnswers)
        setCurrentStep(3)
    }

    return <div className="home-page">
        <div className="upper-content">
            <div className="user-container" onClick={() => navigate('/user')}>
                {setUsername ? <span>{setUsername}</span> :
                    <svg xmlns="http://www.w3.org/2000/svg" width={20} fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="size-6">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 6a3.75 3.75 0 1 1-7.5 0 3.75 3.75 0 0 1 7.5 0ZM4.501 20.118a7.5 7.5 0 0 1 14.998 0A17.933 17.933 0 0 1 12 21.75c-2.676 0-5.216-.584-7.499-1.632Z" />
                    </svg>
                }
            </div>
            {isAdmin && <div className="admin-dashboard" onClick={() => navigate('/dashboard')}>Dashboard</div>}
        </div>
        <div className="quiz-container">
            <div className="steps-caroussel">

                {/* STEP 1 */}
                {currentStep === 1 &&
                    <div className="step-container quiz-infos-selection">
                        <div className="informations-container">
                            <div className="information">
                                <label htmlFor="category">Category</label>
                                <input type="text" id="category" onChange={(e) => setCategory(e.target.value)} value={category} />
                            </div>
                            <div className="information">
                                <label htmlFor="category">Questions number</label>
                                <input type="number" id="qstnumber" onChange={(e) => setQuestionNumber(e.target.value)} value={questionNumber} min={3} max={7} />
                            </div>
                        </div>
                        <div className="buttons-container">
                            <button className="start-quiz" onClick={() => HandleStart()}>Start the quiz</button>
                        </div>
                    </div>
                }

                {/* STEP 2 */}
                {currentStep === 2 && (
                    quiz.length === 0 ? (
                        <div className="loader">
                            <span className="spinner"></span> Generating the quiz...
                        </div>
                    ) : (
                        <div className="step-container questions-wrapper">
                            <div className="question-container">
                                <div className="step-indicator">
                                    <div
                                        className="progression"
                                        style={{ width: `${((currentQuestion + 1) / quiz.length) * 100}%` }}
                                    ></div>
                                </div>

                                <div className="questions-display">
                                    <span className="question">
                                        {quiz ? quiz[currentQuestion].question : null}
                                    </span>

                                    <div className="options-container">
                                        {[0, 1, 2].map(i => (
                                            <span
                                                key={i}
                                                className={`option ${selectedAnswers[currentQuestion] === i ? "selected" : ""}`}
                                                onClick={() => selectOption(i)}
                                            >
                                                {quiz ? quiz[currentQuestion].options[i] : null}
                                            </span>
                                        ))}
                                    </div>
                                </div>
                            </div>

                            <div className="button-container">
                                <button className="question-back" onClick={() => handleCurrentQuestion('back')}>Back</button>
                                <button className="question-next" onClick={() => handleCurrentQuestion('next')}>Next</button>
                            </div>
                        </div>
                    )
                )}


                {/* STEP 3 */}
                {currentStep === 3 &&
                    <div className="step-container result-container">
                        <div className="result">
                            <span>
                                Correct answers: <span className="correct-answers">{score}/{quiz.length}</span>
                            </span>
                            <span>
                                Final score: <span className="score">{Math.round(finalResult)}%</span>
                            </span>
                        </div>

                        <div className="buttons-container">
                            <button className="restart" onClick={() => window.location.reload()}>
                                Do another quiz
                            </button>
                        </div>
                    </div>
                }
            </div>
        </div>
    </div>
}
