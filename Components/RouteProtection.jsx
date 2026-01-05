import { useEffect } from "react"
import { useNavigate } from "react-router-dom"

export default function RouteProtection({ children }) {
    const navigate = useNavigate()
    const hasToken = localStorage.getItem("userToken")

    useEffect(() => {
        if (!hasToken || hasToken.trim() === "") {
            navigate("/sign-up")
        }
    }, [hasToken])

    if (hasToken && hasToken.trim() !== "") {
        return children
    }

    return null
}
