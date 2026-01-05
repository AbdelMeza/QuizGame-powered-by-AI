import { useNavigate } from "react-router-dom"
import authentificationVerif from "../../GSM/Authentification"
import { useEffect, useState } from "react"

export default function SignUpPage() {
    const navigate = useNavigate()
    const [username, setUsername] = useState("")
    const [password, setPassword] = useState("")
    const [password2, setPassword2] = useState("")

    useEffect(() => {
        getUsername()
    }, [])

    const { getUsername, isVerified, singUp, errorMessage, setError } = authentificationVerif()

    const handleNavigate = (path) => {
        setError("")
        navigate(`/${path}`)
    }

    if (isVerified) {
        navigate('/')
    }

    return <div className="login-in-page">
        <div className="log-in-container">
            <h2 className="title">Sign up</h2>
            <div className="content">
                <div className="upper-content">
                    <div className="username-container">
                        <label htmlFor="username">Username</label>
                        <input type="text" className={`username-input ${errorMessage !== "" ? "error" : ""}`} id="username" onChange={(e) => setUsername(e.target.value)} value={username} />
                        {errorMessage ? <span className="error-message">{errorMessage}</span> : null}
                    </div>
                    <div className="password-container">
                        <label htmlFor="password">Password</label>
                        <input type="password" className={`password-input ${errorMessage !== "" ? "error" : ""}`} id="password" onChange={(e) => setPassword(e.target.value)} value={password} />
                        <label htmlFor="password">Repeat password</label>
                        <input type="password" className={`repeat-password-input ${errorMessage ? "error" : ""}`} id="repeat-password" onChange={(e) => setPassword2(e.target.value)} value={password2} />
                        <span className="switch-sign-up">Already have an account ? <button onClick={() => handleNavigate('log-in')}>Login</button></span>
                    </div>
                </div>
                <div className="lower-content">
                    <button className="log-in" onClick={() => { singUp({ username: username, password: password, password2: password2 }) }}>Sign up</button>
                </div>
            </div>
        </div>
    </div>
}