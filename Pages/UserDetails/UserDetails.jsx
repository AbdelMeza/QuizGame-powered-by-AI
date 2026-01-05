import { useEffect, useState } from "react"
import { useParams } from "react-router-dom"
import userHistory from "../../GSM/usageHistory"
import './UserDetails.css'

export default function UserDetails() {
    const { id } = useParams()
    const { history, getHistory } = userHistory()
    const [correctQuestionsRatio, setCorrectQuestionsRatio] = useState(0)
    const [wrongQuestionsRatio, setQuestionsWrongRatio] = useState(0)
    const [getQuestionsNumber, setQuestionsNumber] = useState(0)
    const [getQuizNumber, setQuizNumber] = useState(0)
    const [correctQuizRatio, setCorrectQuizRatio] = useState(0)
    const [wrongQuizRatio, setWrongQuizRatio] = useState(0)
    const [currentHistory, setCurrentHistory] = useState()

    useEffect(() => {
        if (id) {
            getHistory(id)
        }
    }, [id])

    useEffect(() => {
        calculateQuestionsRatio()
        calculateQuizRatio()
    }, [history])

    const calculateQuizRatio = () => {
        let quizNumber = 0
        let setCorrect = 0
        let setWrong = 0

        if (history) {
            history.map((element) => {
                let countCorrect = 0
                let countWrong = 0
                quizNumber++

                element.questions.map((question) => {
                    if (question.isCorrect) {
                        countCorrect++
                    } else {
                        countWrong++
                    }

                })

                if (countCorrect > countWrong) {
                    setCorrect++
                } else {
                    setWrong++
                }
            })
        }

        setCorrectQuizRatio(setCorrect)
        setWrongQuizRatio(setWrong)
        setQuizNumber(quizNumber)
    }

    const calculateQuestionsRatio = () => {
        let countCorrect = 0
        let countWrong = 0
        let questionNumber = 0

        if (history) {
            history.map((element) => {
                element.questions.map((question) => {
                    questionNumber++

                    if (question.isCorrect) {
                        countCorrect++
                    } else {
                        countWrong++
                    }
                })
            })
        }

        setQuestionsNumber(questionNumber)
        setCorrectQuestionsRatio(countCorrect)
        setQuestionsWrongRatio(countWrong)
    }

    console.log(currentHistory)

    return (
        <div className="user-details-container">

            <div className="upper-content">
                <h1 className="username">{id}</h1>
            </div>

            <div className="middle-content">
                <div className="inner-content quizzes-infos-container">
                    <div className="innner-upper-content">
                        <h5>Quiz number</h5>
                        <h1>{getQuizNumber}</h1>
                    </div>
                    <div className="inner-lower-content">
                        <span>{`(${correctQuizRatio}-${wrongQuizRatio})`}</span>
                        <div className="progress-bar">
                            <span className="ratio-correct" style={{ width: `${(correctQuizRatio * 100) / getQuizNumber}%` }}></span>
                            <span className="ratio-wrong" style={{ width: `${(wrongQuizRatio * 100) / getQuizNumber}%` }}></span>
                        </div>
                    </div>
                </div>
                <div className="inner-content questions-infos-container">
                    <div className="innner-upper-content">
                        <h5>Questions number</h5>
                        <h1>{getQuestionsNumber}</h1>
                    </div>
                    <div className="inner-lower-content">
                        <span>{`(${correctQuestionsRatio}-${wrongQuestionsRatio})`}</span>
                        <div className="progress-bar">
                            <span className="ratio-correct" style={{ width: `${(correctQuestionsRatio * 100) / getQuestionsNumber}%` }}></span>
                            <span className="ratio-wrong" style={{ width: `${(wrongQuestionsRatio * 100) / getQuestionsNumber}%` }}></span>
                        </div>
                    </div>
                </div>
            </div>

            <div className="middle-content history-carrousel">
                {history && history.length > 0 ?
                    history.map((attempt, index) => (
                        <div key={index} className="quiz-attempt" onClick={() => setCurrentHistory(index)}>
                            <div className="quiz-meta">
                                <p>
                                    <strong>Date :</strong>{" "}
                                    {attempt.playingDate}
                                </p>

                                <p>
                                    <strong>Score :</strong>{" "}
                                    {attempt.score} / {attempt.questions.length}
                                </p>

                                <p>
                                    <strong>Quiz :</strong> {attempt.relatedQuiz}
                                </p>
                            </div>
                        </div>
                    )) : <code>This User has no history</code>}
            </div>
            <div className="lower-content">
                <div className="questions-details-container">
                    <div className="questions-list">
                        {history && history.length > 0 && currentHistory !== undefined ?
                            history[currentHistory].questions.map((q, index) => (
                                <div
                                    key={index}
                                    className={`question-item ${q.isCorrect ? "correct" : "wrong"
                                        }`}
                                >
                                    <div className="question-text">
                                        {q.questionAsked}
                                    </div>

                                    <div className="question-result">
                                        {q.isCorrect ? "✔ Correct" : "✖ Wrong"}
                                    </div>
                                </div>
                            )) : <code>Select a history</code>}
                    </div>
                </div>
            </div>
        </div>
    )
}
