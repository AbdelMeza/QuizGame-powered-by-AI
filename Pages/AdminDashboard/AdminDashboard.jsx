import { useEffect, useState } from "react"
import dashboardInfos from "../../GSM/Dashboardinfos"
import "./AdminDashboard.css"
import { useNavigate } from "react-router-dom"

export default function AdminDashboard() {
    const navigate = useNavigate()
    const {
        getQuizzesInformations,
        getUsers,
        quizzesInfos,
        gamesInfos,
        usersInfos
    } = dashboardInfos()

    const [activeSection, setActiveSection] = useState(null)

    useEffect(() => {
        getQuizzesInformations()
        getUsers()
    }, [])

    return (
        <div className="dashboard">
            <div className="dashboard-header">
                <h3>Dashboard</h3>
            </div>
            <div className="overview">
                <div
                    className="users-count-container"
                    onClick={() => setActiveSection("users")}
                >
                    <span className="title">User(s) registrated</span>
                    <span className="count">{usersInfos.usersCount}</span>
                </div>

                <div
                    className="questions-count-container"
                    onClick={() => setActiveSection("quizzes")}
                >
                    <span className="title">Question generated</span>
                    <span className="count">{quizzesInfos.quizzesCount}</span>
                </div>

                <div
                    className="games-count-container"
                    onClick={() => setActiveSection("games")}
                >
                    <span className="title">Games played</span>
                    <span className="count">{gamesInfos.gamesCount}</span>
                </div>
            </div>

            <div className={`dashboard-content ${activeSection ? "visible" : ""}`}>
                {activeSection === "users" && (
                    <div className="section users-section">
                        <h2>Users list</h2>

                        <table>
                            <colgroup>
                                <col width={"80%"}></col>
                            </colgroup>
                            <thead>
                                <tr>
                                    <th>Username</th>
                                    <th>Admin</th>
                                    <th>Creation Date</th>
                                </tr>
                            </thead>
                            <tbody>
                                {usersInfos.usersList?.map((user, index) => (
                                    <tr key={index} onClick={() => navigate(`/user/${user.username}`)}>
                                        <td>{user.username}</td>
                                        <td>{user.isAdmin ? "Yes" : "No"}</td>
                                        <td>
                                            {new Date(user.creationDate).toLocaleDateString()}
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                )}

                {activeSection === "quizzes" && (
                    <div className="section quizzes-section">
                        <h2>Quizzes list</h2>

                        <ul>
                            {quizzesInfos.quizzesList?.map((quiz, index) => (
                                <li key={index}>{quiz.question}</li>
                            ))}
                        </ul>
                    </div>
                )}

                {activeSection === "games" && (
                    <div className="section games-section">
                        <h2>Games list</h2>

                        <ul>
                            {gamesInfos.gamesList?.map((game, gameIndex) => (
                                <li className="quiz-container" key={gameIndex}>
                                    <h4>Game ID : {game.groupId}</h4>

                                    <ul>
                                        {game.questions.map((question, questionIndex) => (
                                            <span key={questionIndex}>{question}</span>
                                        ))}
                                    </ul>
                                </li>
                            ))}
                        </ul>
                    </div>
                )}
            </div>
        </div>
    )
}
