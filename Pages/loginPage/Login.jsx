import { useNavigate } from "react-router-dom"
import authentificationVerif from "../../GSM/Authentification"
import { useState } from "react"

export default function LoginInPage() {
    const navigate = useNavigate()
    const [username, setUsername] = useState('')
    const [password, setPassword] = useState('')

    const { logIn, isVerified, errorMessage, setError } = authentificationVerif()

    const handleNavigate = (path) => {
        setError("")
        navigate(`/${path}`)
    }

    if (isVerified) {
        handleNavigate('')
    }

    return <div className="login-in-page">
        <div className="log-in-container">
            <h2 className="title">Login</h2>
            <div className="content">
                <div className="upper-content">
                    <div className="username-container">
                        <label htmlFor="username">Username</label>
                        <input type="text" className={`username-input ${errorMessage !== "" ? "error" : ""}`} id="username" onChange={(e) => setUsername(e.target.value)} value={username} />
                        <span className="error-message">{errorMessage}</span>
                    </div>
                    <div className="password-container">
                        <label htmlFor="password">Password</label>
                        <input type="password" className={`password-input ${errorMessage !== "" ? "error" : ""}`} id="password" onChange={(e) => setPassword(e.target.value)} value={password} />
                        <span className="switch-sign-up">You dont have an account ? <button onClick={() => handleNavigate('sign-up')}>Sign up</button></span>
                    </div>
                </div>
                <div className="lower-content">
                    <button className="log-in" onClick={() => logIn({ username, password })}>Log in</button>
                </div>
            </div>
        </div>
    </div>
}