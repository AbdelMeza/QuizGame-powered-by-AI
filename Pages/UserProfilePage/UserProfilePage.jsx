import './userProfilePage.css'
import { useEffect, useState } from 'react'
import userHistory from '../../GSM/usageHistory'
import authentificationVerif from '../../GSM/Authentification'
import { useNavigate } from 'react-router-dom'
import quizManagement from '../../GSM/quizManagement'

export default function ProfilePage() {
    const { history, getHistory } = userHistory()
    const { setUsername, getUsername } = authentificationVerif()
    const [currentSession, setCurrentSession] = useState(null)
    const navigate = useNavigate()
    const { restartQuiz } = quizManagement()

    useEffect(() => {
        getUsername()
    }, [])

    useEffect(() => {
        if (setUsername) {
            getHistory(setUsername)
        }
    }, [setUsername])

    return (
        <div className="profile-page">
            <h1>Welcome {setUsername}, here's your quiz history</h1>

            {history.length === 0 ? (
                <p>No history found.</p>
            ) : (
                <>
                    <div className="history-container">
                        {history.map((session, index) => (
                            <div className="quiz-small-details" key={index} onClick={() => setCurrentSession(index)}>
                                <p><strong>Date:</strong> {session.playingDate}</p>
                                <p><strong>Score:</strong> {session.score}</p>
                            </div>
                        ))}
                    </div>
                    <div className="history-details">
                        {currentSession === null ?
                            <code>Select a quiz history</code> :
                            <div className="session-details">
                                <h2>Result</h2>
                                {history[currentSession].questions.map((q, i) => (
                                    <li key={i} className={`${q.isCorrect ? "correct" : "wrong"}`}>
                                        {q.questionAsked}
                                    </li>
                                ))}
                                <button onClick={() => { navigate(`/${history[currentSession].relatedQuiz}`), restartQuiz(history[currentSession].relatedQuiz) }}>Restart quiz</button>
                            </div>
                        }
                    </div>
                </>
            )}
        </div>
    );
}
